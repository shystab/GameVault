"""Exercise real Edge and smolagents against a disposable local site."""
import base64
import json
import os
import threading
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from unittest.mock import patch
import test_assistant as fixture
import assistant
from assistant_tools import Workspace


class Site(BaseHTTPRequestHandler):
    def log_message(self,*args):
        pass

    def do_GET(self):
        self.send_response(200)
        if self.path=="/cover.png":
            self.send_header("Content-Type","image/png")
            self.end_headers()
            self.wfile.write(base64.b64decode(fixture.png_base64()))
            return
        self.send_header("Content-Type","text/html")
        self.end_headers()
        self.wfile.write(b"""<input id="q"><button onclick="document.title=document.querySelector('input').value">ok</button>
        <a href="/next">next</a><div style="height:2000px;background-image:url(/cover.png)">fixture</div>""")


def check():
    with fixture.isolated() as (base,library):
        (base/"SKILL.md").write_text("fixture")
        (library/"readme.txt").write_text("fixture")
        (library/"sample.png").write_bytes(base64.b64decode(fixture.png_base64()))
        scope=dict(kind="folder",path=str(library))
        w=Workspace(scope)
        mock=fixture.MockOpenAI()
        server=ThreadingHTTPServer(("127.0.0.1",0),Site)
        threading.Thread(target=server.serve_forever,daemon=True).start()
        try:
            assert w.files("read","game/readme.txt")=="fixture"
            w.files("write","work/note.txt","hello")
            assert w.files("search","work/","note")["entries"]==["note.txt"]
            assert w.skill("read")=="fixture"
            result=w.shell("Write-Output (Get-Location).Path; [Console]::Error.WriteLine('err'); exit 7")
            assert result["exit_code"]==7 and str(w.work) in result["stdout"] and "err" in result["stderr"],result
            assert w.shell("Start-Sleep -Seconds 8",timeout=1)["timed_out"]
            result=w.python("import requests,PIL,pathlib;print(pathlib.Path.cwd());pathlib.Path('child.txt').write_text('OK');print('x'*13000);raise SystemExit(9)")
            assert result["exit_code"]==9 and str(w.work) in result["stdout"] and "截断" in result["stdout"],result["stderr"]
            assert w.files("read","work/child.txt")=="OK"
            w.files("write","note2.txt","abc")
            assert w.files("read","work/work/note2.txt")=="abc"
            w.resolve("picture.png").write_bytes(base64.b64decode(fixture.png_base64()))
            assert w.image("info","picture.png",cfg={},job={})["pictures"][0]["width"]==640
            assert w.cover("game/sample.png")==fixture.png_base64()
            for name in ("work/../game/bad.txt","game/readme.txt","work/C:/bad.txt"):
                try:
                    w.files("write",name,"bad")
                    raise AssertionError(name)
                except ValueError:
                    pass
            assert (library/"readme.txt").read_text()=="fixture"
            with patch.dict(os.environ,GAMEVAULT_WEB_ALLOW_LOCAL="1"):
                url=f"http://127.0.0.1:{server.server_port}/"
                page=w.browser("open",url=url)
                assert page["controls"]
                ref=next(i["path"] for i in page["image_candidates"] if i["file"]=="cover.png")
                pic=w.image("view",ref,cfg={},job={})["pictures"][0]
                assert pic["width"]==640 and w.resolve(pic["path"]).exists()
                compare={"_card_images":{}}
                preview=w.preview_art(page,"game/sample.png",compare)
                assert len(preview["pictures"])==1 and len(compare["_frames"])==1
                w.browser("input",selector="#q",text="test")
                assert w.browser("click",selector="button")["title"]=="test"
                assert w.browser("click",selector="a")["url"]==url+"next"
                assert w.browser("back")["url"]==url
                w.browser("scroll")
                w.browser("screenshot")
                assert w.resolve("work/screen.jpg").stat().st_size>100
            fixture.configure(mock.url)
            def respond(req):
                if len(mock.requests)==1:
                    return fixture.tool("image",dict(action="view",path="game/sample.png"))
                if len(mock.requests)==2:
                    return fixture.tool("files",dict(action="list"))
                if len(mock.requests)==3:
                    return fixture.tool("files",dict(action="search",text="none"))
                return fixture.content("done")
            mock.responder=respond
            job=fixture.wait_job(assistant.run("查看图片",scope=scope),timeout=25)
            assert job["status"]=="completed",job["error"]
            assert "data:image/" in json.dumps(mock.requests[-1]["messages"])
            assert "base64," not in json.dumps(job)
            runtime=assistant._sessions[job["session_id"]]
            assert not any(getattr(step,"observations_images",None) for step in runtime["agent"].memory.steps)
            mock.responder=lambda _:{"choices":[{"message":{"content":"second"}}],
                                     "usage":{"prompt_tokens":123,"completion_tokens":4}}
            record={"usage":dict(assistant._empty_usage(),context_tokens=321)}
            result=w.image("compare","game/sample.png\nwork/screen.jpg",cfg=assistant._vision_config(record,assistant._read_config()),job=record)
            assert result["visual"]=="second" and len(record["_frames"])==2
            assert record["usage"]["total_tokens"]==127 and record["usage"]["vision_calls"]==1
            assert record["usage"]["context_tokens"]==321
            assert len(mock.requests[-1]["messages"][0]["content"])==3
            mock.requests.clear()
            def compare_flow(req):
                n=len(mock.requests)
                if n==1:
                    return fixture.tool("image",dict(action="compare",path="game/sample.png"))
                if n==2:
                    return {"choices":[{"message":{"content":"画面清晰"}}],
                            "usage":{"prompt_tokens":245,"completion_tokens":10}}
                if n in (3,4):
                    return fixture.tool("files",dict(action="list"),call_id=f"list-{n}")
                return fixture.content("对比完成")
            mock.responder=compare_flow
            jid=assistant.run("对比图片",scope=scope,session_id="compare-flow")
            result=fixture.wait_job(jid,timeout=25)
            assert result["status"]=="completed" and len(mock.requests)==5
            assert result["usage"]["vision_calls"]==1 and result["usage"]["total_tokens"]>=255
            assert "data:image/" in json.dumps(mock.requests[-1]["messages"])
            steps=assistant._sessions["compare-flow"]["agent"].memory.steps
            assert not any(getattr(step,"observations_images",None) for step in steps)
        finally:
            server.shutdown()
            server.server_close()
            w.close()
            mock.close()
        print("Workspace, Edge interaction and vision OK")


if __name__=="__main__":
    check()
