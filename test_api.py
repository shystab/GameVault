import json, os, shutil, tempfile, threading, requests
from contextlib import ExitStack
from unittest.mock import patch
from pathlib import Path

# Never read or mutate the owner's actual collection during API tests.
_BOOTSTRAP=tempfile.TemporaryDirectory(prefix='.api-bootstrap-',dir=str(Path(__file__).resolve().parent))
os.environ['GAMEVAULT_VAULT_BASE']=_BOOTSTRAP.name
import server, vault

def test_api():
    vault.ensure_dirs()
    library=Path(vault.BASE)/'fixture-library'
    folder=library/'虚构游戏'
    folder.mkdir(parents=True)
    (folder/'demo.exe').write_bytes(b'fixture')
    vault.GAL=str(library)
    vault.write(vault.CONFIG,{'games_dir':str(library),'extra_roots':[str(library)]})
    vault.edit_card('create',patch={'title_cn':'API 虚构作品'},manual=True,
                    binding={'path':str(folder),'exe':'demo.exe','size_mb':0.0})
    vault.cmd_export(None)
    for name in ('index.html','app.js','editor.js','style.css'):
        shutil.copy(Path(__file__).resolve().parent/'ui'/name,Path(vault.BASE)/'ui'/name)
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

def test_import_api():
    import base64, io, shutil, tauri_desktop, tempfile
    from PIL import Image
    http=server.ThreadingHTTPServer(('127.0.0.1',0),tauri_desktop.DesktopHandler)
    http.smoke=False
    http.ready=threading.Event()
    threading.Thread(target=http.serve_forever,daemon=True).start()
    url='http://127.0.0.1:'+str(http.server_port)
    client=requests.Session()
    client.trust_env=False
    def post(endpoint,headers=None,**body):
        return client.post(url+'/api/import/'+endpoint,json=body,headers=headers)
    games=tempfile.TemporaryDirectory(prefix='.gv-import-',dir=vault.BASE)
    try:
        with tempfile.TemporaryDirectory(dir=vault.BASE) as tmp,ExitStack() as stack:
            root=Path(tmp)
            library=Path(games.name)/'library'
            game1=library/'第一游戏（Game One）'
            game1.mkdir(parents=True)
            (game1/'play.exe').write_bytes(b'x'*2048)
            game2=library/'第二游戏'
            game2.mkdir()
            (game2/'launch.exe').write_bytes(b'x')
            (library/'archive').mkdir()
            single=Path(games.name)/'single'/'单部作品'
            single.mkdir(parents=True)
            (single/'a.exe').write_bytes(b'x')
            (single/'big.exe').write_bytes(b'x'*4096)
            for key,path in [('BASE',root),('ROOT',str(root)),('CARDS',str(root/'cards')),
                             ('ASSETS',str(root/'assets')),('CONFIG',root/'config.local.json'),('GAL','')]:
                stack.enter_context(patch.object(vault,key,path))
            (root/'ui').mkdir()
            vault.ensure_dirs()
            stack.enter_context(patch.object(tauri_desktop,'select_folder',return_value=str(library)))
            stack.enter_context(patch.object(tauri_desktop,'select_file',return_value=str(single/'a.exe')))
            origin={'Origin':url}
            assert post('pick',mode='root').status_code==403
            assert post('pick',mode='root',headers=origin).json()=={'path':str(library)}
            assert post('pick',mode='exe',headers=origin).json()=={'path':str(single/'a.exe')}
            assert post('scan',folder=str(library)).status_code==403
            assert post('pick',mode='bad',headers=origin).status_code==400
            scan=post('scan',folder=str(library),headers=origin)
            assert scan.ok,scan.text
            data=scan.json()
            assert data['total']==2 and data['skipped']==1 and not vault.card_ids()
            first=next(x for x in data['items'] if x['name']=='第一游戏（Game One）')
            assert first['title_cn']=='第一游戏' and first['title_jp']=='Game One'
            probe=post('probe',path=first['path'],headers=origin)
            assert probe.ok and probe.json()['exe']=='play.exe' and probe.json()['registered'] is None
            image=io.BytesIO()
            Image.new('RGB',(40,20),'red').save(image,'PNG')
            result=post('confirm',path=first['path'],root=str(library),headers=origin,
                        patch={'title_cn':'导入标题','genres':['ADV','纯爱'],'dev':'Studio'},cover=base64.b64encode(image.getvalue()).decode())
            assert result.ok,result.text
            cid=result.json()['id']
            card=vault.load_card(cid)
            assert card['title_cn']=='导入标题' and card['title_jp']=='Game One'
            assert card['status']=='pending' and card['genres']==['ADV','纯爱'] and card['assets']['cover']
            assert (root/'assets'/cid/card['assets']['cover']).is_file()
            assert vault.paths(vault.copies(card)[0])[1].name=='play.exe'
            assert any(c['id']==cid for c in json.loads((root/'ui/cards.json').read_text(encoding='utf8')))
            assert post('confirm',path=first['path'],root=str(library),headers=origin,patch={}).status_code==400
            second=post('confirm',path=game2.as_posix(),root=str(library),headers=origin,patch={})
            assert second.ok,second.text
            # Single exe outside the active root keeps existing cards launchable.
            picked=post('pick',mode='exe',headers=origin).json()['path']
            info=post('probe',path=picked,headers=origin).json()
            assert info['exe']=='a.exe' and info['registered'] is None
            third=post('confirm',path=picked,headers=origin,patch={'title_cn':'单部作品'})
            assert third.ok,third.text
            card3=vault.load_card(third.json()['id'])
            assert card3['exe']=='a.exe'
            assert vault.paths(vault.copies(card3)[0])[1]==single/'a.exe'
            assert vault.paths(vault.copies(card)[0])[1]==game1/'play.exe'
            with patch('server.subprocess.Popen') as run:
                assert client.post(url+'/api/launch',json=dict(id=cid,action='launch')).ok
                run.assert_called_once()
                assert Path(run.call_args[0][0][0])==game1/'play.exe'
            assert post('scan',folder=str(root),headers=origin).status_code==400
            assert post('scan',folder=str(game1),headers=origin).status_code==200
        print('Import API OK')
    finally:
        games.cleanup()
        http.shutdown()
        http.server_close()

if __name__=='__main__':
    test_api()
    test_bind()
    test_import_api()
