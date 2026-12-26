# -*- coding: utf-8 -*-
"""
GameVault 本地服务：静态 UI + 图片接口（避开中文路径/编码问题）
用法: python server.py [--port 8765] [--no-open]
"""
import os
import sys
import json
import subprocess, re, vault
import assistant
import assistant_web
import catalog
from pathlib import Path
import uuid

import argparse
import threading
lock = threading.Lock()
# Assistant writes share the same lock as manual desktop edits.
assistant.dispatcher._lock = lock
import webbrowser
import urllib.parse
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler

ROOT = vault.ROOT
UI = os.path.join(ROOT, 'ui')
ASSETS = os.path.join(ROOT, 'assets')


class Handler(SimpleHTTPRequestHandler):
    def __init__(self, *a, **kw):
        super().__init__(*a, directory=UI, **kw)

    def log_message(self, fmt, *args):
        pass

    def do_HEAD(self):
        self.send_error(405)

    def end_headers(self):
        self.send_header('Content-Security-Policy', "default-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; frame-ancestors 'none'; base-uri 'none'")
        self.send_header('Referrer-Policy','no-referrer')
        super().end_headers()

    def do_GET(self):
        if self.headers.get('Host')!='127.0.0.1:'+str(self.server.server_port):
            return self.send_error(403)
        parsed = urllib.parse.urlparse(self.path)
        if parsed.path=='/api/assistant/image':
            return self._assistant_image((urllib.parse.parse_qs(parsed.query).get('url') or [''])[0])
        if parsed.path=='/api/mcp-config':
            return self.reply(200,dict(mcpServers=dict(gamevault=dict(
                command='python',args=[str(vault.BASE/'mcp_server.py')]))))
        if parsed.path=='/api/assistant/status':
            return self.reply(200,assistant.status())
        if parsed.path=='/api/assistant/job':
            job_id=urllib.parse.parse_qs(parsed.query).get('id',[''])[0]
            try:
                return self.reply(200,assistant.get(job_id))
            except KeyError:
                return self.reply(404,dict(error='任务不存在'))
        if parsed.path=='/api/assistant/session':
            session_id=urllib.parse.parse_qs(parsed.query).get('id',[''])[0]
            try:
                return self.reply(200,assistant.get_session(session_id))
            except ValueError as e:
                return self.reply(400,dict(error=str(e)))
        if parsed.path=='/api/notes':
            return self.reply(200,notes())
        if re.fullmatch('/api/(cards|studios|series|groups|meta)',parsed.path):
            return self._json_file(os.path.join(UI, parsed.path[5:]+'.json'))
        if parsed.path in ('/img','/thumb'):
            return self._img(parsed.query,parsed.path=='/thumb')
        if parsed.path in ('/','/ui'):
            self.send_response(302)
            self.send_header('Location','/ui/')
            self.end_headers()
            return
        if parsed.path not in ('/ui/','/ui/index.html','/ui/app.js','/ui/editor.js','/ui/style.css'):
            return self.send_error(404)
        self.path = parsed.path[3:]
        super().do_GET()

    def reply(self,status,obj):
        data = json.dumps(obj).encode()
        self.send_response(status)
        self.send_header('Content-Type','application/json')
        self.send_header('Cache-Control','no-store')
        self.send_header('Content-Length',str(len(data)))
        self.end_headers()
        self.wfile.write(data)

    def do_POST(self):
        host = '127.0.0.1:'+str(self.server.server_port)
        if self.headers.get('Host')!=host or self.headers.get('Origin','http://'+host)!='http://'+host:
            return self.reply(403,dict(error='来源无效'))
        try:
            size = int(self.headers.get('Content-Length',0))
            limit = 60000000 if self.path=='/api/gallery' else (12000000 if self.path in ('/api/card','/api/studio','/api/assistant/run') else (16384 if self.path.startswith('/api/assistant/') else 8192))
            if self.headers.get_content_type()!='application/json' or not 0<size<=limit:
                raise ValueError('请求格式错误')
            body = json.loads(self.rfile.read(size))
            if not isinstance(body,dict):
                raise ValueError('需要 JSON 对象')
            if self.path.startswith('/api/assistant/'):
                if self.headers.get('Origin')!='http://'+host:
                    return self.reply(403,dict(error='来源无效'))
                action=self.path.removeprefix('/api/assistant/')
                if action=='config':
                    if set(body)-{'base_url','model','api_key','clear','mcp_url','mcp_tools'}:
                        raise ValueError('配置参数无效')
                    result=assistant.configure(body)
                elif action=='models':
                    if set(body)-{'base_url','api_key'}:
                        raise ValueError('模型列表参数无效')
                    result=assistant.list_models(body.get('base_url'),body.get('api_key'))
                elif action=='test':
                    if set(body)-{'base_url','model','api_key'}:
                        raise ValueError('测试参数无效')
                    result=assistant.test_connection(body.get('base_url'),body.get('model'),body.get('api_key'))
                elif action=='run':
                    if 'message' not in body or set(body)-{'message','session_id','scope','image'}:
                        raise ValueError('对话参数无效')
                    result=assistant.run(body.get('message'),session_id=body.get('session_id','default'),
                                         scope=body.get('scope'),image=body.get('image'))
                elif action in ('stop','retry','undo'):
                    if set(body)!={'id'}:
                        raise ValueError('任务参数无效')
                    result=getattr(assistant,action)(body.get('id'))
                elif action=='confirm':
                    if set(body)!={'id','approved'}:
                        raise ValueError('确认参数无效')
                    result=assistant.confirm(body.get('id'),body.get('approved'))
                else:
                    return self.reply(404,dict(error='未知助手接口'))
            elif self.path=='/api/groups' and body.get('action')!='list':
                with lock:
                    result = vault.change(**body)
            elif self.path=='/api/clue':
                if self.headers.get('Origin')!='http://'+host:
                    raise ValueError('来源无效')
                with lock:
                    result=vault.record_clue(**body)
            elif self.path=='/api/studio':
                if self.headers.get('Origin')!='http://'+host or set(body)!={'id','expected','patch'}:
                    raise ValueError('无效的厂商请求')
                with lock:
                    result=vault.studio_profile(**body)
            elif self.path=='/api/gallery':
                if set(body)-{'id','expected','add','remove','cover'} or self.headers.get('Origin')!='http://'+host:
                    raise ValueError('无效的图片编辑请求')
                with lock:
                    result=catalog.change_gallery(vault,**body)
            elif self.path=='/api/card':
                if set(body)-{'action','id','patch','expected','cover','dry_run'} or self.headers.get('Origin')!='http://'+host:
                    raise ValueError('无效的编辑请求')
                with lock:
                    result=vault.edit_card(manual=True,**body)
            elif self.path=='/api/notes':
                with lock:
                    result = notes(**body)
            elif self.path=='/api/launch':
                result = launch(**body)
            else:
                return self.reply(404,dict(error='未知接口'))
        except (ValueError,TypeError,OSError,RuntimeError,KeyError) as e:
            return self.reply(400,dict(error=str(e)))
        self.reply(200,result)

    def _assistant_image(self, url):
        try:
            url = assistant_web._check_public_url(url)
        except ValueError:
            return self.send_error(400)
        try:
            response, session = assistant_web._get(url, timeout=15, stream=True)
            try:
                ctype = (response.headers.get('Content-Type') or '').split(';')[0].strip().lower()
                if response.status_code != 200 or not ctype.startswith('image/'):
                    return self.send_error(404)
                data = bytearray()
                for chunk in response.iter_content(65536):
                    data.extend(chunk)
                    if len(data) > 5 * 1024 * 1024:
                        return self.send_error(413)
            finally:
                session.close()
        except Exception:
            return self.send_error(404)
        self.send_response(200)
        self.send_header('Content-Type', ctype)
        self.send_header('Cache-Control', 'max-age=3600')
        self.send_header('Content-Length', str(len(data)))
        self.end_headers()
        self.wfile.write(bytes(data))

    def _json_file(self, path):
        try:
            data = open(path, 'rb').read()
        except Exception:
            self.send_error(404)
            return
        self.send_response(200)
        self.send_header('Content-Type', 'application/json; charset=utf-8')
        self.send_header('Cache-Control', 'no-store')
        self.send_header('Content-Length', str(len(data)))
        self.end_headers()
        self.wfile.write(data)

    def _img(self, query, thumb):
        q = urllib.parse.parse_qs(query)
        cid = (q.get('id') or [''])[0]
        fn = (q.get('f') or [''])[0]
        if cid not in vault.card_ids() or not re.fullmatch(r'[\w.-]+\.(?:jpg|jpeg|webp|png|gif)',fn,re.I) or '/' in fn or '\\' in fn or '..' in fn:
            self.send_error(400)
            return
        base = Path(ASSETS)/cid/('thumb' if thumb else '')
        p = (base/fn).resolve()
        if p.parent != base or (thumb and p.suffix!='.webp'):
            return self.send_error(400)
        if not os.path.isfile(p):
            self.send_error(404)
            return
        ext = os.path.splitext(fn)[1].lower()
        ctype = {'.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png',
                 '.webp': 'image/webp', '.gif': 'image/gif'}.get(ext, 'application/octet-stream')
        data = open(p, 'rb').read()
        self.send_response(200)
        self.send_header('Content-Type', ctype)
        self.send_header('Cache-Control', 'max-age=86400')
        self.send_header('Content-Length', str(len(data)))
        self.end_headers()
        self.wfile.write(data)


def notes(text=None,remove=None):
    path = vault.BASE/'notes.private.json'
    rows = vault.read(path) if path.exists() else []
    if text is not None:
        if not isinstance(text,str) or not 0<len(text.strip())<=1500:
            raise ValueError('请输入 1 到 1500 字')
        rows.insert(0,dict(id=uuid.uuid4().hex,text=text.strip(),updated=vault.now()))
    elif remove is not None:
        rows = [r for r in rows if r['id']!=remove]
    else:
        return rows
    vault.write(path,rows)
    return rows


def launch(id,action,index=0):
    if id not in vault.card_ids() or type(index)!=int:
        raise ValueError('名片或副本无效')
    card = vault.load_card(id)
    if card.get('archived') or card.get('status') == 'ignored':
        raise ValueError('收纳目录不可启动')
    items = vault.copies(card)
    if not 0<=index<len(items):
        raise ValueError('副本不存在')
    folder,exe = vault.paths(items[index])
    if action=='launch' and exe:
        subprocess.Popen([str(exe)],cwd=str(exe.parent))
    elif action=='folder' and folder:
        os.startfile(str(folder))
    else:
        raise ValueError('路径不可用或操作无效')
    return dict(ok=True)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--port', type=int, default=8765)
    ap.add_argument('--no-open', action='store_true')
    args = ap.parse_args()
    vault.cmd_export(None)

    port = args.port
    httpd = None
    for i in range(10):
        try:
            httpd = ThreadingHTTPServer(('127.0.0.1', port + i), Handler)
            port = port + i
            break
        except OSError:
            continue
    if httpd is None:
        print('no free port')
        sys.exit(1)

    url = f'http://127.0.0.1:{port}/ui/'
    print('GameVault:', url)
    if not args.no_open:
        threading.Timer(0.8, lambda: webbrowser.open(url)).start()
    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        pass


if __name__ == '__main__':
    main()
