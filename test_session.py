"""Socket, restart and HTTP compatibility tests using only local mock services."""
import json
import threading
from pathlib import Path
import requests
import websocket
import test_assistant as fixture
import assistant as a
import server


def restart():
    a._reset_runtime_sessions()
    with a._jobs_lock:
        a._jobs.clear()
        a._load_history()


def check():
    with fixture.isolated() as (base,_):
        mock=fixture.MockOpenAI()
        http=server.ThreadingHTTPServer(("127.0.0.1",0),server.Handler)
        threading.Thread(target=http.serve_forever,daemon=True).start()
        origin="http://127.0.0.1:"+str(http.server_port)
        endpoint=origin.replace("http:","ws:")+"/api/assistant/ws"
        path=base/a._history_name
        client=requests.Session()
        client.trust_env=False
        def connect():
            return websocket.create_connection(endpoint,timeout=15,origin=origin)
        def receive(ws):
            data=ws.recv()
            assert fixture.SECRET not in data
            return json.loads(data)
        try:
            fixture.configure(mock.url)
            mock.responder=lambda req:fixture.content("蓝星冒险")
            first=a.run("请记住作品名 "+fixture.SECRET)
            assert fixture.wait_job(first)["status"]=="completed"
            a._jobs[first]["messages"].append({"role":"tool","content":"data:image/png;base64,EXAMPLE"})
            a._save_history()
            raw=path.read_text(encoding="utf8")
            assert fixture.SECRET not in raw and "base64" not in raw and "Authorization" not in raw
            restart()
            assert a.get_session()["jobs"][-1]["id"]==first
            try:
                websocket.create_connection(endpoint,origin="https://example.org",timeout=4)
                raise AssertionError("bad origin")
            except websocket.WebSocketBadStatusException as exc:
                assert exc.status_code==403
            ws=connect()
            assert receive(ws)["jobs"][-1]["id"]==first
            seen=[]
            def respond(req):
                seen.append(fixture.request_text(req))
                if len(seen)==1:
                    return fixture.tool("vault_missing",{})
                return fixture.content("继续完成")
            mock.responder=respond
            ws.ping("check")
            ws.send(json.dumps(dict(seq=1,action="run",body=dict(message="继续刚才那部"))))
            job=None
            for _ in range(30):
                data=receive(ws)
                if data.get("seq")==1:
                    job=data["result"]
                row=data.get("job") or (data.get("jobs") or [{}])[-1]
                if job and row.get("id")==job and row.get("status")=="completed":
                    assert row["steps"][0]["name"]=="vault_missing"
                    break
            else:
                raise AssertionError("missing task completion")
            assert "蓝星冒险" in seen[0]
            ws.close()
            ws=connect()
            assert receive(ws)["jobs"][-1]["id"]==job
            ws.send(json.dumps(dict(seq=2,action="/new",body={})))
            fresh=receive(ws)["result"]
            ws.close()
            restart()
            assert fresh["session_id"]!="default" and a.get_session()==fresh
            mock.responder=lambda req:fixture.content("fresh")
            response=client.post(origin+"/api/assistant/run",json={"message":"new task"},headers={"Origin":origin})
            assert fixture.wait_job(response.json())["session_id"]==fresh["session_id"]
            assert "蓝星冒险" not in fixture.request_text(mock.requests[-1])
            assert client.get(origin+"/api/assistant/session").json()["jobs"][-1]["status"]=="completed"
            data=json.loads(path.read_text(encoding="utf8"))
            data["jobs"][0]["status"]="running"
            path.write_text(json.dumps(data),encoding="utf8")
            restart()
            assert a.get_session()["jobs"][0]["status"]=="stopped"
            path.write_bytes(b"{broken")
            restart()
            assert not a.get_session()["jobs"]
            print("Restart, context, WS push, reconnect, /new, fallback and corrupt history OK")
        finally:
            client.close()
            http.shutdown()
            http.server_close()
            mock.close()


if __name__=="__main__":
    check()
