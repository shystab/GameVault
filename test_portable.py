"""Exercise a clean install with a disposable, non-runnable fixture."""
import json
from pathlib import Path
from tempfile import TemporaryDirectory
from unittest.mock import patch
import threading
import subprocess
import sys
import requests

import release

def test_clean():
    with TemporaryDirectory(dir=release.ROOT) as temp:
        root=Path(temp)
        home=root/'空白安装'
        folder=root/'游戏目录'/'测试游戏'
        folder.mkdir(parents=True)
        (folder/'demo.exe').write_bytes(b'fixture')
        for f in release.FILES:
            dest=home/f
            dest.parent.mkdir(exist_ok=True,parents=True)
            dest.write_bytes((release.ROOT/f).read_bytes())
        (home/'lookup/games').mkdir(parents=True,exist_ok=True)
        for p in (release.ROOT/'lookup/games').glob('*.json'):
            (home/'lookup/games'/p.name).write_bytes(p.read_bytes())
        def cli(*args):
            subprocess.run([sys.executable,'-X','utf8','vault.py',*args],cwd=home,check=True)
        (home/'studios').mkdir(exist_ok=True)
        (home/'studios'/'demo.json').write_text(json.dumps(dict(id='demo',name_cn='Studio A',desc='Before',aliases=[])),encoding='utf8')
        subprocess.run([sys.executable,'-c', '''
import mcp_server as m
def profile(**args):
    return m.call_tool('vault_studio',dict(id='demo',**args))
before=profile()
after=profile(expected=before['revision'],patch={'homepage':'https://example.org/'})
assert after['homepage']=='https://example.org/' and after['desc']=='Before'
try:
    profile(expected=before['revision'],patch={'desc':'Stale'})
except ValueError:
    pass
else:
    raise AssertionError('stale write')
'''],cwd=home,check=True)
        cli('doctor')
        cli('export')
        cli('scan',str(folder.parent))
        cli('group','add','独立测试')
        cli('group','add-game','独立测试',folder.name)
        for op in ['validate','doctor','export']:
            cli(op)
        assert json.loads((home/'ui/cards.json').read_text(encoding='utf8'))[0]['copies'][0]['exe_ok']
        subprocess.run([sys.executable,'-X','utf8','test_skill.py'],cwd=home,check=True)
        subprocess.run([sys.executable,'-X','utf8','test_portable.py','--api'],cwd=home,check=True)
        (home/'.test-fixture').write_text('fixture',encoding='utf8')
        subprocess.run([sys.executable,'-X','utf8','test_ui.py'],cwd=home,check=True)
        req=[dict(jsonrpc='2.0',id=1,method='initialize'),
             dict(jsonrpc='2.0',id=2,method='tools/list'),
             dict(jsonrpc='2.0',id=3,method='tools/call',params=dict(name='vault_stats',arguments={}))]
        r=subprocess.run([sys.executable,'mcp_server.py'],cwd=home,check=True,capture_output=True,
                         input=''.join(json.dumps(x)+'\n' for x in req),encoding='utf8')
        init,tools,stats=[json.loads(x)['result'] for x in r.stdout.splitlines()]
        assert len(tools['tools'])>=21 and not stats['isError']
        assert [x.name for x in folder.iterdir()]==['demo.exe']
        print('Portable OK')

def check_display():
    import server, tauri_desktop
    from unittest.mock import Mock
    prefs={'rack':True,'spot':True,'dev':False,'mode':'flow','pins':['example'],'poses':{}}
    with TemporaryDirectory(dir=release.ROOT) as isolated, patch.object(server.vault,'BASE',Path(isolated)):
        for startup in range(2):
            http=server.ThreadingHTTPServer(('127.0.0.1',0),tauri_desktop.DesktopHandler)
            http.window=Mock()
            threading.Thread(target=http.serve_forever,daemon=True).start()
            url=f'http://127.0.0.1:{http.server_port}'
            def send(action,origin=url):
                return requests.post(url+'/api/window',headers={'Origin':origin},
                                     json={'action':action,'display':prefs} if action=='display' else {'action':action},timeout=4)
            try:
                if startup==0:
                    (Path(isolated)/'display.private.json').write_text('{bad')
                    assert not send('init').json()['display']
                    assert send('display','https://example.org').status_code==403
                    assert send('display').ok
                else:
                    assert send('init').json()['display']==prefs
            finally:
                http.shutdown()
                http.server_close()
    print('Desktop layout persistence OK')


def check_api():
    check_display()
    import server
    http=server.ThreadingHTTPServer(('127.0.0.1',0),server.Handler)
    threading.Thread(target=http.serve_forever,daemon=True).start()
    url=f'http://127.0.0.1:{http.server_port}/api/'
    client=requests.Session()
    client.trust_env=False
    try:
        assert client.get(url+'groups').json()[0]['ids']==['测试游戏']
        with patch('server.subprocess.Popen') as run:
            body=dict(id='测试游戏',action='launch')
            assert client.post(url+'launch',json=body,headers={'Origin':'https://example.org'}).status_code==403
            assert client.post(url+'launch',json=body).ok
            run.assert_called_once()
    finally:
        http.shutdown()
        http.server_close()

if __name__=='__main__':
    check_api() if '--api' in sys.argv else test_clean()
