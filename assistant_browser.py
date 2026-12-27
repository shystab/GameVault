"""One temporary, driverless Edge session per job. Transport: pychrome."""
import base64
import json
import os
from pathlib import Path
import subprocess
import time

import requests
from assistant_web import _check_public_url


class Edge:
    tab = process = None

    def __init__(self, profile):
        self.profile = profile

    def start(self):
        import pychrome
        paths = [Path(os.getenv(x, "")) / "Microsoft/Edge/Application/msedge.exe"
                 for x in ("ProgramFiles(x86)", "ProgramFiles", "LOCALAPPDATA") if os.getenv(x)]
        exe = next((p for p in paths if p.is_absolute() and p.is_file()), None)
        if not exe:
            raise ValueError("未找到 Microsoft Edge")
        self.process = subprocess.Popen([str(exe), "--headless=new", "--no-first-run",
            "--disable-background-networking", "--disable-extensions", "--disable-sync",
            "--remote-debugging-port=0", "--user-data-dir="+str(self.profile), "about:blank"],
            stdin=subprocess.DEVNULL, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL,
            creationflags=getattr(subprocess, "CREATE_NO_WINDOW", 0))
        marker = self.profile/"DevToolsActivePort"
        with requests.Session() as http:
            http.trust_env = False
            for _ in range(100):
                if self.process.poll() is not None:
                    break
                time.sleep(.1)
                if not marker.exists():
                    continue
                try:
                    port = int(marker.read_text().splitlines()[0])
                    tabs = http.get(f"http://127.0.0.1:{port}/json", timeout=1).json()
                    page = next(t for t in tabs if t["type"]=="page")
                except (IndexError,StopIteration,ValueError,requests.RequestException):
                    continue
                # pychrome 0.2.4 can parse an empty WebSocket close frame as JSON.
                class EdgeTab(pychrome.Tab):
                    def _recv_loop(self):
                        try:
                            super()._recv_loop()
                        except json.JSONDecodeError:
                            if not self._stopped.is_set():
                                raise
                self.tab = EdgeTab(**page)
                self.tab.start()
                self.call("Browser.setDownloadBehavior",behavior="deny")
                self.call("Page.enable")
                self.call("Page.setInterceptFileChooserDialog",enabled=True)
                self.tab.set_listener("Fetch.requestPaused",self._route)
                self.call("Fetch.enable",patterns=[{"urlPattern":"*"}])
                self.call("Emulation.setDeviceMetricsOverride",width=1100,height=680,deviceScaleFactor=1,mobile=False)
                return
        raise RuntimeError("Edge 启动失败")

    def _route(self, requestId, request, resourceType, **unused):
        try:
            _check_public_url(request["url"])
            ok = request["method"] in ("GET","HEAD") and resourceType not in ("Media","Font")
        except (ValueError,OSError):
            ok = False
        if ok:
            self.call("Fetch.continueRequest",requestId=requestId)
        else:
            self.call("Fetch.failRequest",requestId=requestId,errorReason="BlockedByClient")

    def call(self, method, **kwargs):
        return self.tab.call_method(method,_timeout=10,**kwargs)

    def evaluate(self, code):
        data = self.call("Runtime.evaluate",expression=code,returnByValue=True)
        if "exceptionDetails" in data:
            raise ValueError("页面元素不可用，请重新读取页面")
        return data["result"].get("value")

    def run(self, action, url="", selector="", text="", amount=0):
        if action=="open":
            url = _check_public_url(url)
        if not self.tab:
            self.start()
        if action=="open":
            result = self.call("Page.navigate",url=url)
            if result.get("errorText"):
                raise ValueError(result["errorText"])
        elif action=="back":
            state=self.call("Page.getNavigationHistory")
            if state["currentIndex"]<1:
                raise ValueError("已是第一页")
            self.call("Page.navigateToHistoryEntry",entryId=state["entries"][state["currentIndex"]-1]["id"])
        elif action in ("click","input"):
            point=self.evaluate("""(s=>{
              const e=/^[0-9]+$/.test(s)?window.__gvControls?.[Number(s)]:document.querySelector(s)
              if(!e || e.matches('input[type=file],input[type=password]'))return null
              e.scrollIntoView({block:'center'});e.focus()
              if(e.select)e.select()
              const r=e.getBoundingClientRect()
              return {x:r.x+r.width/2,y:r.y+r.height/2}
            })("""+json.dumps(selector)+")")
            if not point:
                raise ValueError("元素不存在或不支持")
            if action=="input":
                self.call("Input.insertText",text=text[:1000])
            else:
                for kind in ("mousePressed","mouseReleased"):
                    self.call("Input.dispatchMouseEvent",type=kind,button="left",clickCount=1,**point)
        elif action=="scroll":
            self.call("Input.dispatchMouseEvent",type="mouseWheel",x=500,y=360,deltaX=0,deltaY=amount or 550)
        elif action=="wait":
            time.sleep(min(max(amount or 800,0),5000)/1000)
        elif action=="screenshot":
            shot=self.call("Page.captureScreenshot",format="jpeg",quality=82)
            return base64.b64decode(shot["data"])
        elif action not in ("read","images"):
            raise ValueError("不支持该浏览器操作")
        if action in ("open","back","click","scroll"):
            time.sleep(.65)
        if action=="images":
            return self.evaluate("""(start=>{
              const images=Array.from(document.images,i=>[i.currentSrc||i.src,i.naturalWidth,i.naturalHeight])
              const urls=new Set(images.map(i=>i[0]))
              for(const r of performance.getEntriesByType('resource')){
                if(!urls.has(r.name)&&/[.](webp|avif|png|jpe?g)([?#]|$)/i.test(r.name))images.push([r.name])
              }
              return images.filter(i=>/^https?:/.test(i[0])).slice(start,start+25)
            })("""+str(max(0,amount))+")")
        return self.evaluate("""(s=>{
          const root=s?document.querySelector(s):document.body
          if(!root)return {error:'未找到元素'}
          const controls=Array.from(document.querySelectorAll('a[href],button,input,textarea,[role=button]'))
          window.__gvControls=controls
          return {url:location.href,title:document.title,text:(root.innerText||'').slice(0,3200),
            controls:controls.map((e,i)=>({i,tag:e.tagName,label:(e.innerText||e.placeholder||e.getAttribute('aria-label')||'').slice(0,65),url:e.href}))
              .filter(x=>root.contains(controls[x.i])).slice(0,32)}
        })("""+json.dumps(selector)+")")

    def close(self):
        if self.tab:
            self.tab.stop()
        if self.process and self.process.poll() is None:
            self.process.terminate()
            try:
                self.process.wait(timeout=3)
            except subprocess.TimeoutExpired:
                self.process.kill()
