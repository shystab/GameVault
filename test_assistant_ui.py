"""Browser acceptance for the task terminal, using fictional data and a mock model."""
import json
import shutil
import subprocess
import tempfile
import threading
import time
from pathlib import Path
from unittest.mock import patch

import requests
import websocket

import test_assistant as fixture
import assistant
import server
import vault


def check():
    source_ui = Path(__file__).resolve().parent / 'ui'
    with fixture.isolated() as (base, library):
        ui = base / 'ui'
        ui.mkdir(exist_ok=True)
        for name in ('index.html', 'app.js', 'editor.js', 'style.css'):
            shutil.copy(source_ui / name, ui / name)
        vault.cmd_export(None)
        assistant.save_config({'clear': True})
        mock = fixture.MockOpenAI()
        blocked = threading.Event()
        release = threading.Event()
        calls = {}
        fail_task = {'enabled': True}

        def respond(payload):
            # Each test uses a new task in the same persistent terminal session.
            # Select the latest user input rather than the first message in memory.
            users = [fixture.message_text(m) for m in payload['messages'] if m['role'] == 'user']
            incoming = next((text for text in reversed(users) if 'New task:' in text), users[-1])
            message = next((text for text in ('报告缺口', '失败任务', '停止任务', '写入收藏')
                            if text in incoming), incoming)
            calls[message] = calls.get(message, 0) + 1
            n = calls[message]
            if message == '报告缺口':
                return fixture.tool('vault_missing', {}) if n == 1 else fixture.content('界面闭环完成')
            if message == '失败任务':
                if fail_task['enabled']:
                    raise RuntimeError('intentional mock failure')
                return fixture.content('重试成功')
            if message == '停止任务':
                blocked.set()
                assert release.wait(8)
                return fixture.content('不应覆盖停止状态')
            if message == '写入收藏':
                if n == 1:
                    return fixture.tool('vault_card', {
                        'action': 'create', 'patch': {'title_cn': '界面虚构名片'}})
                return fixture.content('已写入')
            return fixture.content('未知测试消息：' + message)

        mock.responder = respond
        with patch.object(server, 'UI', str(ui)), patch.object(server, 'ROOT', str(base)), \
                patch.object(server, 'ASSETS', str(base / 'assets')):
            http = server.ThreadingHTTPServer(('127.0.0.1', 0), server.Handler)
            thread = threading.Thread(target=http.serve_forever, daemon=True)
            thread.start()
            with tempfile.TemporaryDirectory(dir=base, prefix='.browser-',
                                             ignore_cleanup_errors=True) as profile:
                edge = r'C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe'
                proc = subprocess.Popen([
                    edge, '--headless=new', '--no-first-run', '--disable-background-networking',
                    '--disable-gpu', '--remote-debugging-port=0', '--user-data-dir=' + profile,
                    f'http://127.0.0.1:{http.server_port}/ui/'
                ], stderr=subprocess.DEVNULL)
                ws = None
                try:
                    active = Path(profile) / 'DevToolsActivePort'
                    for _ in range(100):
                        if active.exists():
                            break
                        time.sleep(.1)
                    port = active.read_text().splitlines()[0]
                    pages = requests.get('http://127.0.0.1:' + port + '/json').json()
                    page = next(p for p in pages if p['type'] == 'page' and '127.0.0.1' in p['url'])
                    ws = websocket.create_connection(page['webSocketDebuggerUrl'],
                                                     suppress_origin=True, timeout=12)
                    serial = {'id': 0}

                    def call(method, **params):
                        serial['id'] += 1
                        ident = serial['id']
                        ws.send(json.dumps(dict(id=ident, method=method, params=params)))
                        while True:
                            data = json.loads(ws.recv())
                            assert data.get('method') != 'Runtime.exceptionThrown', data
                            if data.get('id') == ident:
                                return data['result']

                    def js(expression):
                        result = call('Runtime.evaluate', expression=expression, returnByValue=True)
                        assert 'exceptionDetails' not in result, result
                        return result['result'].get('value')

                    def wait(expression, timeout=12):
                        deadline = time.time() + timeout
                        while time.time() < deadline:
                            if js(expression):
                                return
                            time.sleep(.08)
                        detail = js("document.querySelector('.assistant')?.textContent")
                        preference_detail = js("document.querySelector('.prefs')?.textContent")
                        jobs = [assistant.get(k) for k in list(assistant._jobs)]
                        raise AssertionError(expression + '\nUI: ' + str(detail) +
                                             '\nPreferences: ' + str(preference_detail) +
                                             '\nJobs: ' + json.dumps(jobs, ensure_ascii=False))

                    def set_draft(value):
                        js("(()=>{const e=document.querySelector('.termInput textarea');"
                           "e.value=" + json.dumps(value, ensure_ascii=False) + ";"
                           "e.dispatchEvent(new Event('input',{bubbles:true}));return e.value})()")

                    def key(name, ctrl=False, shift=False):
                        js("document.querySelector('.termInput textarea').dispatchEvent("
                           "new KeyboardEvent('keydown',{key:" + json.dumps(name) +
                           ",ctrlKey:" + str(ctrl).lower() + ",shiftKey:" + str(shift).lower() +
                           ",bubbles:true,cancelable:true}))")

                    def send(message):
                        set_draft(message)
                        key('Enter')

                    def no_secret():
                        assert not js('document.documentElement.innerHTML.includes(' +
                                      json.dumps(fixture.SECRET) + ')')

                    call('Runtime.enable')
                    wait("document.readyState==='complete' && !!document.querySelector('#assistant')")
                    no_secret()

                    # The entry remains visible without a model and leads to configuration.
                    js("document.querySelector('#assistant').click()")
                    wait("document.querySelector('.assistant').open && !!document.querySelector('.termSetup')")
                    assert js("document.querySelector('.termInput textarea').disabled")
                    js("document.querySelector('.termSetup button').click()")
                    wait("document.querySelector('.prefs').open && !document.querySelector('.assistant').open")
                    js("document.querySelector('.aiSettings summary').click()")
                    wait("document.querySelector('.aiSettings').open")
                    time.sleep(.25)  # Let preferences() finish loading the current model state.
                    js("(()=>{const e=document.querySelector('.aiConfig select');e.value='custom';e.dispatchEvent(new Event('change',{bubbles:true}))})()")
                    selectors = ['.aiConfig input[type=url]', '.aiConfig input[type=password]', '.aiModelRow input']
                    values = [mock.url, fixture.SECRET, 'mock-chat']
                    for selector, value in zip(selectors, values):
                        js("(()=>{const e=document.querySelector(" + json.dumps(selector) + ");"
                           "e.value=" + json.dumps(value) + ";e.dispatchEvent(new Event('input',{bubbles:true}))})()")
                    optional = [mock.url, 'demo']
                    js("[...document.querySelectorAll('.optionalAI input')].forEach((el,i)=>{el.value="+
                       json.dumps(optional)+"[i];el.dispatchEvent(new Event('input',{bubbles:true}))})")
                    entered = js("[...document.querySelectorAll('.aiConfig input')].map(e=>({type:e.type,value:e.value,valid:e.checkValidity()}))")
                    assert [row['value'] for row in entered] == values+optional, entered
                    assert all(row['valid'] for row in entered), entered
                    js("[...document.querySelectorAll('.aiConfig button')].find(b=>b.textContent.includes('读取模型')).click()")
                    wait("document.querySelector('.aiConfig [role=status]').textContent.includes('已读取 2 个模型')")
                    assert js("document.querySelectorAll('#aiModelOptions option').length") == 2
                    js("[...document.querySelectorAll('.aiConfig button')].find(b=>b.textContent.includes('测试连接')).click()")
                    wait("document.querySelector('.aiConfig [role=status]').textContent.includes('连接成功')")
                    js("document.querySelector('.aiConfig').requestSubmit()")
                    wait("document.querySelector('.aiConfig [role=status]').textContent.includes('已保存，可以使用')")
                    assert js("document.querySelector('.aiConfig input[type=password]').value") == ''
                    assert js("document.querySelector('.aiModelRow input').value") == 'mock-chat'
                    assert js("document.querySelectorAll('.optionalAI').length")== 1
                    assert assistant.status()["mcp_tools"] == "demo" and "has_vision_key" not in assistant.status()
                    no_secret()
                    js("document.querySelector('.prefs [aria-label=关闭设置]').click()")

                    js("document.querySelector('#assistant').click()")
                    wait("document.querySelector('.assistant').open && !document.querySelector('.termSetup')")
                    wait("document.querySelector('.termRuntime').title.includes('smolagents')")
                    assert not js("document.querySelector('.termInput textarea').disabled")
                    js("document.querySelector('[aria-label=全屏终端]').click()")
                    wait("document.querySelector('.assistant').classList.contains('expanded')")
                    js("document.querySelector('[aria-label=退出全屏]').click()")
                    wait("!document.querySelector('.assistant').classList.contains('expanded')")

                    assert not js("document.querySelector('.termQuick')!==null")
                    assert js("getComputedStyle(document.querySelector('.termInput textarea')).fontSize") == '16px'
                    key('+', ctrl=True)
                    wait("getComputedStyle(document.querySelector('.termLog')).fontSize==='17px'")
                    key('0', ctrl=True)
                    wait("getComputedStyle(document.querySelector('.termLog')).fontSize==='16px'")
                    set_draft('/')
                    wait("document.querySelectorAll('.termMenu button').length===8")
                    key('ArrowDown')
                    key('Tab')
                    wait("document.querySelector('.termNotice')?.textContent.includes('请先使用上方按钮选择目录')")
                    assert js("document.querySelector('.termInput textarea').value") == ''
                    set_draft('/')
                    key('Escape')
                    wait("!document.querySelector('.termMenu') && document.querySelector('.assistant').open")
                    send('/new')
                    wait("document.querySelector('.termNotice')?.textContent.includes('已开始新会话')")
                    js("(()=>{const dt=new DataTransfer();dt.items.add(new File(['fixture'],'fixture.png',{type:'image/png'}));"
                       "document.querySelector('.assistant').dispatchEvent(new DragEvent('drop',{dataTransfer:dt}))})()")
                    wait("document.querySelector('.pictureTag')?.textContent.includes('fixture.png')")
                    js("document.querySelector('.pictureTag button').click()")
                    wait("!document.querySelector('.pictureTag')")
                    # Enter sends; tool arguments and results are visible on demand.
                    send('报告缺口')
                    wait("[...document.querySelectorAll('.termAnswer pre')].at(-1)?.textContent==='界面闭环完成'")
                    assert js("document.querySelectorAll('.termUser').length") == 1
                    assert js("document.querySelectorAll('.termStep.success').length") == 1
                    assert not js("document.querySelector('.termTrace').open")
                    js("document.querySelector('.termTrace>summary').click()")
                    js("document.querySelector('.termStep summary').click()")
                    wait("document.querySelector('.termStep').open")
                    assert 'vault_missing' in js("document.querySelector('.termStep').textContent")
                    assert '调用参数' in js("document.querySelector('.termDetail').textContent")
                    assert '返回结果' in js("document.querySelector('.termDetail').textContent")

                    # Closing and reopening restores the recent task from the same session.
                    js("document.querySelector('[aria-label=关闭任务终端]').click()")
                    wait("!document.querySelector('.assistant').open")
                    js("document.querySelector('#assistant').click()")
                    wait("document.querySelector('.assistant').open && "
                         "[...document.querySelectorAll('.termAnswer pre')].at(-1)?.textContent==='界面闭环完成'")

                    # Slash help, Tab completion, history, and clear-screen keyboard controls.
                    send('/help')
                    wait("!!document.querySelector('.termHelp')")
                    assert '/import' in js("document.querySelector('.termHelp').textContent")
                    set_draft('/mod')
                    key('Tab')
                    wait("document.querySelector('.termNotice')?.textContent.includes('当前模型')")
                    assert js("document.querySelector('.termInput textarea').value") == ''
                    set_draft('')
                    key('ArrowUp')
                    assert js("document.querySelector('.termInput textarea').value") == '/help'
                    key('ArrowUp')
                    assert js("document.querySelector('.termInput textarea').value") == '报告缺口'
                    key('ArrowDown')
                    assert js("document.querySelector('.termInput textarea').value") == '/help'
                    key('l', ctrl=True)
                    wait("!document.querySelector('.termUser') && "
                         "document.querySelector('.termNotice')?.textContent.includes('屏幕已清空')")

                    # A failed task can be retried without losing its original user message.
                    send('失败任务')
                    wait("[...document.querySelectorAll('.termError')].some(e=>e.textContent.includes('mock failure')||e.textContent.includes('HTTP')||e.textContent.includes('500'))")
                    fail_task['enabled'] = False
                    js("[...document.querySelectorAll('.termDone button')].find(b=>b.textContent.includes('重试')).click()")
                    wait("[...document.querySelectorAll('.termAnswer pre')].at(-1)?.textContent==='重试成功'")

                    # Ctrl+C requests interruption and the stopped state is not overwritten.
                    send('停止任务')
                    assert blocked.wait(8)
                    wait("[...document.querySelectorAll('.termHints button')].some(b=>b.textContent.includes('停止')&&!b.disabled)")
                    wait("!!document.querySelector('.termProgress')")
                    key('c', ctrl=True)
                    current_id = next(reversed(assistant._jobs))
                    deadline = time.time() + 8
                    while time.time() < deadline and assistant.get(current_id)['status'] != 'stopped':
                        time.sleep(.02)
                    assert assistant.get(current_id)['status'] == 'stopped', assistant.get(current_id)
                    release.set()
                    wait("[...document.querySelectorAll('.termError')].some(e=>e.textContent.includes('停止'))")

                    # A mutating job offers undo and refreshes the isolated collection on close.
                    send('写入收藏')
                    wait("[...document.querySelectorAll('.termAnswer pre')].at(-1)?.textContent==='已写入'")
                    wait("[...document.querySelectorAll('.termDone span')].some(e=>e.textContent.includes('项变更已记录'))")
                    assert js("[...document.querySelectorAll('.termDone button')].some(b=>b.textContent.includes('撤销本次任务'))")
                    no_secret()
                    js("window.__terminalOldDocument=true;document.querySelector('[aria-label=关闭任务终端]').click()")
                    wait("!window.__terminalOldDocument && document.readyState==='complete' && "
                         "[...document.querySelectorAll('.game')].some(x=>x.textContent.includes('界面虚构名片'))")
                    no_secret()
                    ws.send(json.dumps(dict(id=999, method='Browser.close')))
                    proc.wait(timeout=30)
                    print('Assistant task terminal UI OK')
                finally:
                    release.set()
                    if ws is not None:
                        try:
                            ws.close()
                        except Exception:
                            pass
                    if proc.poll() is None:
                        proc.terminate()
                        proc.wait(timeout=15)
            http.shutdown()
            http.server_close()
            thread.join(timeout=5)
            mock.close()


if __name__ == '__main__':
    check()
