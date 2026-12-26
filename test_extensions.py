"""Exercise vision and optional MCP against disposable local services only."""
import json

import test_assistant as fixture
import assistant as a
import assistant_extra as ext


def check():
    assert not ext._match(ext._terms("Outer Wilds official cover"), "Outer 户外家具")
    parser=ext.ImageResults()
    parser.feed("""<a m='{"murl":"https://example.org/test.jpg","purl":"https://example.org/","t":"Test"}'></a>""")
    assert parser.rows[0]["title"]=="Test"
    for value in ("bad-data", "YWJj"):
        try:
            ext.prepare_image(value)
            raise AssertionError("invalid image accepted")
        except ValueError:
            pass
    with fixture.isolated():
        text, remote = fixture.MockOpenAI(), fixture.MockOpenAI()
        calls=[]
        def serve(request):
            method=request["method"]
            if method=="initialize":
                result={"protocolVersion":"2025-06-18","capabilities":{"tools":{}}}
            elif method=="notifications/initialized":
                return {}
            elif method=="tools/list":
                result={"tools":[{"name":n,"inputSchema":{"type":"object"}} for n in ("demo","other")]}
            else:
                assert method=="tools/call" and request["params"]=={"name":"demo","arguments":{"query":"test"}}
                calls.append(1)
                result={"content":[{"type":"text","text":"fixture result"}]}
            return {"jsonrpc":"2.0","id":request["id"],"result":result}

        try:
            remote.responder=serve
            cfg=dict(base_url=text.url,model="openai/mock-chat",api_key=fixture.SECRET,
                     mcp_url=remote.url,mcp_tools="demo")
            a.configure(cfg)
            status=a.status()
            assert "has_vision_key" not in status and "vision_model" not in status
            try:
                a.configure(dict(cfg,vision_base="https://example.org"))
                raise AssertionError("legacy vision setting accepted")
            except ValueError:
                pass
            assert [t["name"] for t in ext.mcp(cfg)["tools"]]==["demo"]
            try:
                ext.mcp(cfg,"other",{})
                raise AssertionError("unauthorized tool")
            except ValueError:
                pass
            def image_model(payload):
                if "image_url" in json.dumps(payload):
                    return {"choices":[{"message":{"content":"截图测试线索"}}]}
                return fixture.content("图片测试完成")
            text.responder=image_model
            job=fixture.wait_job(a.run("查图片",image=fixture.png_base64()),timeout=25)
            assert job["status"]=="completed" and job["steps"][0]["name"]=="image_view",job
            assert "截图测试线索" in fixture.request_text(text.requests[-1])
            assert text.authorizations and all(x=="Bearer "+cfg["api_key"] for x in text.authorizations)
            assert any("data:image/jpeg;base64," in json.dumps(req) for req in text.requests)
            assert "base64," not in json.dumps([job,text.requests[1:]])
            for approval in (False,True):
                start=len(text.requests)
                def respond(payload):
                    if len(text.requests)==start+1:
                        return fixture.tool("mcp_call",{"tool":"demo","arguments":{"query":"test"}})
                    return fixture.content("完成")
                text.responder=respond
                ident=a.run("外部测试",session_id="ext"+str(approval))
                waiting=fixture.wait_job(ident,terminal=("needs_confirmation","error","completed"))
                assert waiting["status"]=="needs_confirmation" and not calls,waiting
                assert waiting["confirmation"]["details"]["arguments"]=={"query":"test"}
                a.confirm(ident,approval)
                job=fixture.wait_job(ident)
                assert job["status"]==("completed" if approval else "stopped"),job
            assert calls==[1] and not any(remote.authorizations)
            a.configure({"clear":True})
            assert not a.status()["mcp_url"] and "has_vision_key" not in a.status()
        finally:
            for service in (text,remote):
                service.close()
    print("Vision, image search, MCP consent and key isolation OK")


if __name__=="__main__":
    check()
