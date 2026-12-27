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
        self.send_header("Content-Type","text/html")
        self.end_headers()
        self.wfile.write(b"""<input id="q"><button onclick="document.title=document.querySelector('input').value">ok</button>
        <a href="/next">next</a><div style="height:2000px">fixture</div>""")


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
                assert w.browser("open",url=url)["controls"]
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
                return fixture.content("done")
            mock.responder=respond
            job=fixture.wait_job(assistant.run("查看图片",scope=scope),timeout=25)
            assert job["status"]=="completed",job["error"]
            assert "data:image/" in json.dumps(mock.requests[-1]["messages"])
            assert "base64," not in json.dumps(job)
            mock.responder=lambda _:{"choices":[{"message":{"content":"second"}}]}
            result=w.image("compare","game/sample.png\nwork/screen.jpg",cfg=assistant._read_config(),job={})
            assert result["visual"]=="second"
            assert len(mock.requests[-1]["messages"][0]["content"])==3
        finally:
            server.shutdown()
            server.server_close()
            w.close()
            mock.close()
        print("Workspace, Edge interaction and vision OK")


if __name__=="__main__":
    check()
