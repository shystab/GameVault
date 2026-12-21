import json, tempfile, threading, requests
from contextlib import ExitStack
from unittest.mock import patch
import server, vault
from pathlib import Path

def test_api():
    http = server.ThreadingHTTPServer(('127.0.0.1',0),server.Handler)
    threading.Thread(target=http.serve_forever,daemon=True).start()
    url = 'http://127.0.0.1:'+str(http.server_port)
    client = requests.Session()
    client.trust_env = False
    def post(endpoint,headers=None,**body):
        return client.post(url+'/api/'+endpoint,json=body,headers=headers)
    try:
        assert client.get(url+'/ui/').ok and client.get(url+'/ui/editor.js').ok
        for key in ('cards','meta','groups','studios','series'):
            assert client.get(url+'/api/'+key).json()==vault.read(vault.BASE/'ui'/(key+'.json'))
        cards = vault.read(vault.BASE/'ui/cards.json')
        for c in cards:
            if c['status']=='verified':
                for endpoint,key in [('img','assets'),('thumb','thumbs')]:
                    assert client.get(url+'/'+endpoint,params=dict(id=c['id'],f=c[key]['cover'])).ok,c['id']
        i = next(c['id'] for c in cards if c['copies'] and c['copies'][0]['exe_ok'])
        assert client.get(url+'/thumb',params=dict(id=i,f='../cover.webp')).status_code==400
        assert post('launch',id='../x',action='launch').status_code==400
        with patch('server.subprocess.Popen') as run:
            assert post('launch',id=i,action='launch').ok
            run.assert_called_once()
        with tempfile.TemporaryDirectory(dir=vault.BASE) as tmp,ExitStack() as stack:
            root=Path(tmp)
            for key,path in [('BASE',root),('ROOT',str(root)),('CARDS',str(root/'cards')),('ASSETS',str(root/'assets'))]:
                stack.enter_context(patch.object(vault,key,path))
            (vault.BASE/'ui').mkdir()
            vault.ensure_dirs()
            vault.write(vault.BASE/'groups.json',dict(version=1,groups=[]))
            origin={'Origin':url}
            memo=post('notes',text='中文测试').json()[0]
            assert client.get(url+'/api/notes').json()==[memo]
            extra=post('notes',text='待删').json()[0]
            assert post('notes',remove=extra['id']).json()==[memo]
            preview=post('card',headers=origin,action='create',patch={'title_cn':'预览'},dry_run=True)
            assert preview.ok and preview.json()['dry_run'] and not vault.card_ids()
            assert post('card',action='create',patch={'title_cn':'缺少来源'}).status_code==400
            assert post('card',headers=origin,action='create',patch={'title_cn':'无来源','status':'verified'}).status_code==400
            created=post('card',headers=origin,action='create',patch={'title_cn':'手动收藏'})
            assert created.ok,created.text
            card=created.json()
            assert card['id'].startswith('work-') and vault.load_card(card['id'])['status']=='draft'
            assert post('groups',action='create',name='测试').ok
            for action in ['add_game','add_game','remove_game','delete']:
                data=post('groups',action=action,id='测试',card_id=card['id']).json()
                if action=='add_game':
                    assert data[0]['ids']==[card['id']]
            assert data==[]
            edited=post('card',headers=origin,action='edit',id=card['id'],expected=card['revision'],patch={'aliases':{'add':['别名']}})
            assert edited.ok and '别名' in vault.load_card(card['id'])['aliases']
            assert post('card',headers=origin,action='edit',id=card['id'],expected=card['revision'],patch={'notes':'过期'}).status_code==400
            clue=post('clue',headers=origin,cid=card['id'],query='截图',finding='待核对')
            assert clue.ok and clue.json()[0]['polarity']=='unverified'
            assert post('clue',headers=origin,cid=card['id'],action='edit',key=clue.json()[0]['key'],
                        query='截图',finding='已核对',polarity='supports').ok
            row=next(c for c in json.loads((root/'ui/cards.json').read_text(encoding='utf8')) if c['id']==card['id'])
            assert row['clues'][0]['finding']=='已核对' and row['clues'][0]['polarity']=='supports'
            assert post('clue',headers=origin,cid=card['id'],action='remove',key=row['clues'][0]['key']).json()==[]
            assert post('clue',cid=card['id'],query='x',finding='y').status_code==400
        print('API OK')
    finally:
        http.shutdown()
        http.server_close()

def test_bind():
    import tauri_desktop
    http=server.ThreadingHTTPServer(('127.0.0.1',0),tauri_desktop.DesktopHandler)
    http.smoke=False
    http.ready=threading.Event()
    threading.Thread(target=http.serve_forever,daemon=True).start()
    url='http://127.0.0.1:'+str(http.server_port)
    client=requests.Session()
    client.trust_env=False
    try:
        with tempfile.TemporaryDirectory(dir=vault.BASE) as tmp,ExitStack() as stack:
            root=Path(tmp)
            library=root/'library'
            folder=library/'演示游戏'
            folder.mkdir(parents=True)
            (folder/'demo.exe').write_bytes(b'fixture')
            for key,path in [('BASE',root),('ROOT',str(root)),('CARDS',str(root/'cards')),('ASSETS',str(root/'assets')),('GAL',str(library))]:
                stack.enter_context(patch.object(vault,key,path))
            (root/'ui').mkdir()
            vault.ensure_dirs()
            cid=vault.edit_card('create',patch={'title_cn':'绑定测试'})['id']
            stack.enter_context(patch.object(tauri_desktop,'select_folder',return_value=str(folder)))
            assert client.post(url+'/api/bind',json={'id':cid}).status_code==403
            r=client.post(url+'/api/bind',json={'id':cid},headers={'Origin':url})
            assert r.ok,r.text
            c=vault.load_card(cid)
            assert c['local'][0]['exe']=='demo.exe' and c['local_path']==str(folder)
        print('Bind OK')
    finally:
        http.shutdown()
        http.server_close()

if __name__=='__main__':
    test_api()
    test_bind()
