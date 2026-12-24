"""HTTP integration for the optional assistant; fictional data and mock model only."""
import json
import threading
import time

import requests

import test_assistant as fixture
import assistant
import server
import vault


def check():
    with fixture.isolated() as (base, library):
        game=library/'接口虚构作品'
        game.mkdir()
        (game/'play.exe').write_bytes(b'fixture')
        mock=fixture.MockOpenAI()
        http=server.ThreadingHTTPServer(('127.0.0.1',0),server.Handler)
        thread=threading.Thread(target=http.serve_forever,daemon=True)
        thread.start()
        origin='http://127.0.0.1:'+str(http.server_port)
        client=requests.Session()
        client.trust_env=False
        calls={'count':0}
        try:
            def post(action,body,headers=None):
                return client.post(origin+'/api/assistant/'+action,json=body,headers=headers)
            assert post('config',{'base_url':mock.url,'model':'openai/mock-chat','api_key':fixture.SECRET}).status_code==403
            saved=post('config',{'base_url':mock.url,'model':'openai/mock-chat','api_key':fixture.SECRET},{'Origin':origin})
            assert saved.ok,saved.text
            assert saved.json()['configured'] and fixture.SECRET not in saved.text
            status=client.get(origin+'/api/assistant/status')
            assert status.ok and status.json()['has_key'] and fixture.SECRET not in status.text
            assert 'api_key' not in status.text
            assert status.json()['runtime']['name']=='smolagents'
            models=post('models',{'base_url':mock.url,'api_key':''},{'Origin':origin})
            assert models.ok,models.text
            assert [row['id'] for row in models.json()['models']]==['mock-chat','mock-other']
            assert post('models',{'base_url':mock.url},{'Origin':origin}).ok
            mock.responder=lambda payload:{"choices":[{"message":{"role":"assistant","content":"OK"},"finish_reason":"stop"}]}
            tested=post('test',{'base_url':mock.url,'model':'mock-chat','api_key':''},{'Origin':origin})
            assert tested.ok,tested.text
            assert tested.json()['ok'] and tested.json()['runtime_model']=='openai/mock-chat'
            assert fixture.SECRET not in tested.text
            assert post('test',{'base_url':mock.url,'model':''},{'Origin':origin}).status_code==400
            assert post('models',{'base_url':mock.url,'unexpected':1},{'Origin':origin}).status_code==400
            mock.requests.clear(); mock.authorizations.clear()

            def respond(payload):
                calls['count']+=1
                n=calls['count']
                if n==1:return fixture.tool('import_scan',{'folder':str(library)})
                if n==2:return fixture.tool('import_probe',{'path':str(game)})
                if n==3:return fixture.tool('import_confirm',{'path':str(game),'root':str(library)})
                if n==4:
                    cid=fixture.latest_tool_result(payload)['ids'][0]
                    return fixture.tool('vault_card',{'action':'edit','id':cid,'patch':{'desc':'HTTP 虚构资料'}})
                if n==5:return fixture.tool('vault_missing',{})
                return fixture.content('HTTP 闭环完成')
            mock.responder=respond
            scope={'path':str(library),'kind':'root'}
            assert post('run',{'message':'非法字段','unexpected':True},{'Origin':origin}).status_code==400
            started=post('run',{'message':'完成隔离 HTTP 导入闭环','session_id':'http_session','scope':scope},
                         {'Origin':origin})
            assert started.ok,started.text
            job_id=started.json()
            deadline=time.time()+10
            while time.time()<deadline:
                response=client.get(origin+'/api/assistant/job',params={'id':job_id})
                assert response.ok and fixture.SECRET not in response.text
                job=response.json()
                if job['status'] in ('completed','error','stopped'):break
                time.sleep(.03)
            assert job['status']=='completed',job
            assert [x['name'] for x in job['steps']]==['import_scan','import_probe','import_confirm','vault_card','vault_missing']
            assert all('arguments' in x and 'result' in x for x in job['steps'])
            assert job['session_id']=='http_session' and job['scope']==scope
            escaped_library=json.dumps(str(library),ensure_ascii=False)[1:-1]
            assert escaped_library in fixture.request_text(mock.requests[0])
            restored=client.get(origin+'/api/assistant/session',params={'id':'http_session'})
            assert restored.ok and [x['id'] for x in restored.json()['jobs']]==[job_id]
            assert client.get(origin+'/api/assistant/session',params={'id':'bad id'}).status_code==400
            cid=next(iter(vault.card_ids()))
            assert vault.load_card(cid)['desc']=='HTTP 虚构资料'
            assert list(game.iterdir())==[game/'play.exe']
            assert post('stop',{'id':'missing'},{'Origin':origin}).status_code==400
            cleared=post('config',{'clear':True},{'Origin':origin})
            assert cleared.ok and not cleared.json()['configured'] and fixture.SECRET not in cleared.text
            assert vault.read(base/'ai.private.json')['api_key']==''
            assert fixture.SECRET not in client.get(origin+'/api/assistant/job',params={'id':job_id}).text
            restored=client.get(origin+'/api/assistant/session',params={'id':'http_session'})
            assert restored.ok and restored.json()['jobs'][0]['id']==job_id
            print('Assistant HTTP OK')
        finally:
            mock.close()
            http.shutdown()
            http.server_close()
            thread.join(timeout=5)
            assistant.stop(job_id) if 'job_id' in locals() else None


if __name__=='__main__':
    check()
