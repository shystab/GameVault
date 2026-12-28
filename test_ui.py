"""Use a disposable Edge profile, only on the local test page."""
import json, subprocess, tempfile, threading, time
from pathlib import Path
import requests, websocket
import os, shutil, base64, io
from PIL import Image

source=Path(__file__).resolve().parent
if not (source/'.test-fixture').is_file():
    _tmp=tempfile.TemporaryDirectory(dir=source,ignore_cleanup_errors=True)
    home=Path(_tmp.name)
    os.environ['GAMEVAULT_VAULT_BASE']=str(home)
    (home/'ui').mkdir()
    for f in ('index.html','app.js','editor.js','style.css'):
        shutil.copy(source/'ui'/f,home/'ui'/f)
    import vault
    vault.ensure_dirs()
    img=io.BytesIO()
    Image.new('RGB',(800,480),'teal').save(img,'PNG')
    photo=base64.b64encode(img.getvalue()).decode()
    c=vault.edit_card('create',patch={'title_cn':'Fixture A'},manual=True,cover=photo)
    vault.catalog.change_gallery(vault,c['id'],add=[photo])
    portrait=io.BytesIO()
    Image.new('RGB',(440,680),'navy').save(portrait,'PNG')
    vault.edit_card('create',patch={'title_cn':'Fixture B'},manual=True,cover=base64.b64encode(portrait.getvalue()).decode())
import server

def check():
    http=server.ThreadingHTTPServer(('127.0.0.1',0),server.Handler)
    threading.Thread(target=http.serve_forever,daemon=True).start()
    with tempfile.TemporaryDirectory(dir=server.ROOT,prefix='.browser-',ignore_cleanup_errors=True) as tmp:
        edge=r'C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe'
        proc=subprocess.Popen([edge,'--headless=new','--no-first-run','--disable-background-networking',
            '--disable-gpu','--remote-debugging-port=0','--user-data-dir='+tmp,
            f'http://127.0.0.1:{http.server_port}/ui/'],stderr=subprocess.DEVNULL)
        try:
            active=Path(tmp)/'DevToolsActivePort'
            for _ in range(100):
                if active.exists():break
                time.sleep(.1)
            port=active.read_text().splitlines()[0]
            pages=requests.get('http://127.0.0.1:'+port+'/json').json()
            page=next(p for p in pages if p['type']=='page' and '127.0.0.1' in p['url'])
            ws=websocket.create_connection(page['webSocketDebuggerUrl'],suppress_origin=True,timeout=6)
            def call(method,**params):
                ws.send(json.dumps(dict(id=1,method=method,params=params)))
                while True:
                    data=json.loads(ws.recv())
                    assert data.get('method')!='Page.javascriptDialogOpening',data['params']['message']
                    assert data.get('method')!='Runtime.exceptionThrown',data
                    if data.get('id'):return data['result']
            def js(expression):
                result=call('Runtime.evaluate',expression=expression,returnByValue=True)
                assert 'exceptionDetails' not in result,result
                return result['result'].get('value')
            call('Page.enable')
            call('Runtime.enable')
            def wait(expr):
                for _ in range(60):
                    if js(expr):return
                    time.sleep(.1)
                raise AssertionError(expr)
            wait("!!document.querySelector('.game,.welcome')")
            if (server.vault.BASE/'.test-fixture').is_file():
                js("document.querySelector('[popovertarget=addMenu]').click()")
                wait("addMenu.matches(':popover-open')")
                js("addCard.click()")
                wait("editor.open && !!editor.querySelector('details.extra') && !editor.querySelector('[name=lock]')")
                js("document.getElementById('edit-title_cn').value='Example Title';document.getElementById('edit-developers').value='Studio A';editor.querySelector('form').requestSubmit()")
                time.sleep(.8)
                wait("detail.open && detail.querySelector('h1').textContent==='Example Title'")
                js("document.getElementById('editCard').click()")
                wait("editor.open")
                js("document.getElementById('edit-title_cn').value='Edited';editor.querySelector('form').requestSubmit()")
                time.sleep(.8)
                wait("detail.querySelector('h1')?.textContent==='Edited'")
                js("document.querySelector('[data-card=undo]').click()")
                time.sleep(.8)
                wait("detail.querySelector('h1')?.textContent==='Example Title'")
                assert not js("!!document.querySelector('[data-card=archive],a[href*=archive]')")
                # Fixture only. Exercise gallery edits without replacing a draft form.
                js("document.getElementById('manageShots').click()")
                wait("editor.open && !!document.querySelector('#galleryAdd')")
                js('''(()=>{const dt=new DataTransfer(),c=document.createElement('canvas');
                  for(const color of ['red','blue']){
                    const ctx=c.getContext('2d');ctx.fillStyle=color;ctx.fillRect(0,0,300,150);
                    const bytes=Uint8Array.from(atob(c.toDataURL().split(',')[1]),s=>s.charCodeAt(0));
                    dt.items.add(new File([bytes],color+'.png',{type:'image/png'}))
                  }
                  document.getElementById('edit-title_cn').value='draft'
                  const f=document.querySelector('#galleryAdd');f.files=dt.files;f.dispatchEvent(new Event('change'))
                })()''')
                wait("editor.querySelectorAll('.galleryGrid figure').length===2")
                js("window.firstShot=editor.querySelector('.galleryGrid img').src;editor.querySelector('[data-act=right]').click()")
                wait("editor.querySelector('.galleryGrid img').src.split('&v=')[0]!==window.firstShot.split('&v=')[0]")
                assert js("document.getElementById('edit-title_cn').value==='draft'")
                js("editor.close();window.dispatchEvent(new Event('vault-changed'))")
                wait("detail.querySelectorAll('#film button').length===2")
                js("document.getElementById('shelfFromDetail').click()")
                wait("document.querySelector('.shelf').open && !!document.querySelector('.shotSwitch')")
                js("document.querySelector('.shelf').dispatchEvent(new KeyboardEvent('keydown',{key:'ArrowDown'}))")
                wait("document.querySelector('.shotSwitch').textContent.includes('2 / 2')")
                for tab,selector in enumerate(['.sleeve.center .frontArt','.printArt img','.immersiveArt'],1):
                    js(f"document.querySelectorAll('.presentationTabs button')[{tab%3}].click()")
                    wait(f"!!document.querySelector('{selector}') && document.querySelector('.shotSwitch').textContent.includes('2 / 2')")
                js("document.querySelector('.exitImmersive').click()")
                wait("!document.querySelector('.shelf').open")
                print('Gallery write, refresh and vertical browse OK')
                js("location.hash='/studio/demo'")
                wait("!!document.querySelector('.editFirm')")
                js("document.querySelector('.editFirm').click()")
                wait("document.querySelector('.firmEditor').open")
                js("document.querySelector('.firmEditor textarea').value='After';document.querySelector('.firmEditor form').requestSubmit()")
                time.sleep(.8)
                wait("document.querySelector('.firm p')?.textContent==='After'")
                js("location.hash='/'")
                wait("!document.querySelector('.firm') && !!grid.querySelector('.game')")
                print('Editor round trip OK')
            data=server.vault.read(server.vault.BASE/'ui/cards.json')
            expected=sum(c['status']!='ignored' and not c.get('archived') and not c.get('duplicate_of') for c in data)
            assert js("document.querySelectorAll('.game').length")==expected
            if not expected:
                js("document.querySelector('#addCard').click()")
                wait("editor.open")
                return
            # Pin the last entry. It must lead both the wall and the fullscreen sequence.
            js("window.lead=[...grid.querySelectorAll('.game')].at(-1).hash;[...grid.querySelectorAll('.pinAction')].at(-1).click()")
            wait("grid.querySelector('.pinned .game')?.hash===window.lead")
            js("document.querySelector('.chooseView').click()")
            wait("views.matches(':popover-open')")
            def click_style(index):
                # Use pointer hit testing: .click() also works on a button clipped by the popover.
                x,y,visible=js('''(()=>{const b=views.querySelectorAll('.viewTypes button')[%d];
                    const rect=b.getBoundingClientRect(),menu=views.getBoundingClientRect();
                    const x=rect.x+rect.width/2,y=rect.y+rect.height/2;
                    return [x,y,rect.left>=menu.left && rect.right<=menu.right &&
                        views.scrollWidth<=views.clientWidth && b.contains(document.elementFromPoint(x,y))]})()''' % index)
                assert visible,'Display option is clipped or obscured'
                for event in ('mousePressed','mouseReleased'):
                    call('Input.dispatchMouseEvent',type=event,x=x,y=y,button='left',clickCount=1)
                wait("!!document.querySelector('main.cabinet')==="+('true' if index else 'false'))
            click_style(1)
            click_style(0)
            click_style(1)
            js("views.querySelector(':scope > button').click()")
            wait("!!document.querySelector('main.cabinet .spotTitle') && grid.querySelector('.spotTitle').hash===lead")
            js("views.hidePopover();exhibition.click()")
            wait("document.querySelector('.room').open && !!document.querySelector('.exhibit.tacked')")
            js("document.querySelector('.editRoom').click()")
            wait("!!document.querySelector('.roomStage.editing')")
            js("document.querySelector('.exhibit').dispatchEvent(new KeyboardEvent('keydown',{key:'ArrowRight'}))")
            wait("JSON.parse(localStorage.gvDisplay).poses && document.querySelector('.exhibit').style.left!=='17.3%'")
            js("document.querySelector('.room').close()")
            call('Page.reload')
            time.sleep(.45)
            wait("!!document.querySelector('main.cabinet .spotTitle')")
            js("exhibition.click()")
            wait("document.querySelector('.exhibit.tacked')?.style.left==='18.3%'")
            js("document.querySelector('.room').close();views.querySelector('.viewTypes button').click();views.querySelector(':scope > button').click()")
            wait("!document.querySelector('.spotlight') && !!grid.querySelector('.pinned')")
            js("grid.querySelector('.pinAction').click()")
            wait("!grid.querySelector('.pinned')")
            print('Wall, spotlight, cabinet and saved exhibition OK')
            assert not js("document.querySelector('.shelf').open")
            js("document.querySelector('button[aria-label=全屏浏览]').click()")
            wait("document.querySelector('.shelf').open && !!document.querySelector('.immersiveArt,.immersivePlaceholder')")
            if expected>1:
                js("document.querySelector('.shelf .immersiveChapter [aria-label=下一部]').click()")
                wait("document.querySelector('.shelf .immersiveChapter strong').textContent.includes('02')")
            js("document.querySelector('.immersive [aria-label=返回收藏]').click()")
            for tab,selector in [(1,'.sleeve.center'),(2,'.indices button[aria-current=true]'),(0,'.immersiveWorld')]:
                js("document.querySelector('.shelfEntry').click()")
                wait("!!document.querySelector('.shelf[open] .presentationTabs')")
                js(f"document.querySelectorAll('.presentationTabs button')[{tab}].click()")
                wait(f"!!document.querySelector('{selector}')")
                if tab==1 and expected>1:
                    js("document.querySelector('.filmRail button:nth-child(2)').click()")
                    wait("document.querySelector('.filmRail button:nth-child(2)').getAttribute('aria-current')==='true'")
                js("document.querySelector('.exitImmersive').click()")
                wait("!document.querySelector('.shelf').open")
                time.sleep(.12)
            js("document.querySelector('#settings').click()")
            wait("document.querySelector('.prefs').open")
            wait("document.querySelector('.prefs textarea').value.includes('mcp_server.py')")
            js("document.querySelector('.density').click()")
            wait("grid.classList.contains('compact')")
            js("document.querySelector('.density').click()")
            wait("!grid.classList.contains('compact')")
            js("document.querySelector('#privacy').click()")
            wait("document.documentElement.classList.contains('masked')")
            assert not js("!!document.querySelector('button[aria-label=全屏浏览],#exhibition,.spotlight,.pinAction,.game img')")
            js("document.querySelector('#privacy').click()")
            wait("!document.documentElement.classList.contains('masked')")
            js("document.querySelector('.prefs [aria-label=关闭设置]').click()")
            time.sleep(.2)
            if js("!!grid.querySelector('.game .box > img')"):
                call('Emulation.setEmulatedMedia',features=[dict(name='prefers-reduced-motion',value='no-preference')])
                js("window.sample=grid.querySelector('.game:has(.box > img)'); sample.scrollIntoView({block:'center'})")
                wait("sample.querySelector('.box > img').naturalWidth>0")
                time.sleep(.3)  # Let the enlarged gallery layout settle before synthesizing hover.
                x,y=js("(()=>{const r=sample.getBoundingClientRect();return [r.left+35,r.top+30]})()")
                call('Input.dispatchMouseEvent',type='mouseMoved',x=x,y=y)
                wait("!!sample.querySelector('.box.lit') && !!document.querySelector('.wallGlow.lit')")
                assert js("sample.click();true") is True
                wait("detail.open")
                wait("!document.querySelector('.flyingCover')")
                assert js("getComputedStyle(detail.querySelector('.art img')).visibility==='visible'")
                assert js("detail.querySelector('[data-close]').click();!!document.querySelector('.flyingCover')")
                wait("!detail.open && !document.querySelector('.flyingCover')")
                assert js("!document.querySelector('.landing') && getComputedStyle(sample.querySelector('.box > img')).visibility==='visible'")
                call('Emulation.setEmulatedMedia',features=[dict(name='prefers-reduced-motion',value='reduce')])
                call('Input.dispatchMouseEvent',type='mouseMoved',x=x+2,y=y)
                wait("!document.querySelector('.wallGlow.lit')")
                js("sample.click()")
            else:
                js("document.querySelector('.game').click()")
            wait("detail.open")
            if js("!!detail.querySelector('.art')"):
                js("detail.querySelector('.art').click()")
                wait("zoom.open && zoom.querySelector('.stage img')?.naturalWidth>0")
                js("zoom.querySelector('[aria-label=放大]').click()")
                wait("zoom.querySelector('.stage img').style.transform.includes('scale(1.5)')")
                if js("!!zoom.querySelector('.viewerFilm')"):
                    js("zoom.querySelector('[aria-label=下一张]').click()")
                    wait("zoom.querySelector('.stage img').alt==='截图 1' && zoom.querySelector('.stage img').naturalWidth>0")
                assert js("zoom.scrollWidth<=zoom.clientWidth && zoom.querySelector('.stage').clientHeight>100")
                js("zoom.querySelector('[aria-label=关闭大图]').click()")
                wait("!zoom.open && detail.open")
                print('Gallery OK')
            call('Page.reload')
            time.sleep(.6)
            wait('detail.open')
            js("detail.close()")
            time.sleep(.3)
            call('Emulation.setDeviceMetricsOverride',width=390,height=844,deviceScaleFactor=1,mobile=True)
            for route in ['studios','series','groups','']:
                js("location.hash='/"+route+"'")
                time.sleep(.25)
                assert js("document.documentElement.scrollWidth<=390"),route
                print(route,js('grid.children.length'))
            js("document.querySelector('#search').value="+json.dumps(next(c['id'] for c in data if c['status']!='ignored' and not c.get('archived') and not c.get('duplicate_of')))+";document.querySelector('#search').dispatchEvent(new Event('input'))")
            wait("!!document.querySelector('.game')")
            ws.send(json.dumps(dict(id=2,method='Browser.close')))
            proc.wait(timeout=30)
        finally:
            if proc.poll() is None:proc.terminate()
            http.shutdown()
            http.server_close()

if __name__=='__main__':check()
