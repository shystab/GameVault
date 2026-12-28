"""GameVault preview. Tauri hosts the UI, Python owns the local library."""
import ctypes
from ctypes import wintypes
import json
import sys
import threading
import traceback
import server
import vault


def select_folder(title='选择游戏库根目录'):
    # No paths or commands are accepted from the webview.
    class BrowseInfo(ctypes.Structure):
        _fields_ = [('owner', wintypes.HWND), ('root', ctypes.c_void_p),
                    ('display', wintypes.LPWSTR), ('title', wintypes.LPCWSTR),
                    ('flags', wintypes.UINT), ('callback', ctypes.c_void_p),
                    ('param', wintypes.LPARAM), ('image', ctypes.c_int)]
    shell = ctypes.windll.shell32
    ole = ctypes.windll.ole32
    ole.OleInitialize(None)
    shell.SHBrowseForFolderW.restype = ctypes.c_void_p
    display = ctypes.create_unicode_buffer(260)
    info = BrowseInfo(None, None, ctypes.cast(display,wintypes.LPWSTR), title, 0x41)
    item = ctypes.c_void_p(shell.SHBrowseForFolderW(ctypes.byref(info)))
    try:
        path = ctypes.create_unicode_buffer(260)
        if item and shell.SHGetPathFromIDListW(item,path):
            return path.value
    finally:
        ole.CoTaskMemFree(item)
        ole.OleUninitialize()


def select_file(title='选择游戏可执行文件'):
    class OpenFileName(ctypes.Structure):
        _fields_ = [('lStructSize', wintypes.DWORD), ('hwndOwner', wintypes.HWND),
                    ('hInstance', wintypes.HINSTANCE), ('lpstrFilter', wintypes.LPCWSTR),
                    ('lpstrCustomFilter', wintypes.LPWSTR), ('nMaxCustFilter', wintypes.DWORD),
                    ('nFilterIndex', wintypes.DWORD), ('lpstrFile', wintypes.LPWSTR),
                    ('nMaxFile', wintypes.DWORD), ('lpstrFileTitle', wintypes.LPWSTR),
                    ('nMaxFileTitle', wintypes.DWORD), ('lpstrInitialDir', wintypes.LPCWSTR),
                    ('lpstrTitle', wintypes.LPCWSTR), ('Flags', wintypes.DWORD),
                    ('nFileOffset', wintypes.WORD), ('nFileExtension', wintypes.WORD),
                    ('lpstrDefExt', wintypes.LPCWSTR), ('lCustData', wintypes.LPARAM),
                    ('lpfnHook', ctypes.c_void_p), ('lpTemplateName', wintypes.LPCWSTR),
                    ('pvReserved', ctypes.c_void_p), ('dwReserved', wintypes.DWORD),
                    ('FlagsEx', wintypes.DWORD)]
    ole = ctypes.windll.ole32
    ole.OleInitialize(None)
    try:
        buf = ctypes.create_unicode_buffer(32768)
        filt = ctypes.create_unicode_buffer('可执行文件 (*.exe)\0*.exe\0所有文件 (*.*)\0*.*\0\0')
        info = OpenFileName()
        info.lStructSize = ctypes.sizeof(OpenFileName)
        info.lpstrFilter = ctypes.cast(filt, wintypes.LPCWSTR)
        info.nFilterIndex = 1
        info.lpstrFile = ctypes.cast(buf, wintypes.LPWSTR)
        info.nMaxFile = len(buf)
        info.lpstrTitle = title
        info.lpstrDefExt = 'exe'
        info.Flags = 0x80000 | 0x1000 | 0x800 | 0x8 | 0x4
        if ctypes.windll.comdlg32.GetOpenFileNameW(ctypes.byref(info)):
            return buf.value
    finally:
        ole.OleUninitialize()


class DesktopHandler(server.Handler):
    def do_POST(self):
        if self.path not in ('/api/library','/api/ready','/api/bind','/api/window',
                             '/api/import/pick','/api/import/scan','/api/import/probe','/api/import/confirm'):
            return super().do_POST()
        host = f'127.0.0.1:{self.server.server_port}'
        if (self.headers.get('Host')!=host or self.headers.get('Origin')!='http://'+host or
                self.headers.get_content_type()!='application/json'):
            return self.reply(403,dict(error='来源无效'))
        if self.path=='/api/window':
            try:
                size=int(self.headers.get('Content-Length',0))
                if not 0<size<=524288:
                    raise ValueError()
                request=json.loads(self.rfile.read(size))
                action=request['action']
                display=vault.BASE/'display.private.json'
                if action=='display':
                    prefs=request['display']
                    if not isinstance(prefs,dict) or set(prefs)-{'rack','spot','dev','scale','mode','pins','poses'}:
                        raise ValueError()
                    vault.write(display,prefs)
                    return self.reply(200,dict(ok=True))
                if size>128:
                    raise ValueError()
                w=self.server.window()
                private=vault.BASE/'.private-display'
                compact=vault.BASE/'.compact-display'
                original=vault.BASE/'.original-title'
                sort=vault.BASE/'.wall-sort'
                if action.startswith('sort:') and action[5:] in ('0','1','2','3','4','5'):
                    sort.write_text(action[5:],encoding='ascii')
                    return self.reply(200,dict(ok=True))
                if action=='init':
                    w.set_decorations(False)
                    self.server.frame_ready=True
                    try:
                        prefs=vault.read(display)
                    except (OSError, ValueError, RecursionError):
                        prefs={}
                    return self.reply(200,dict(display=prefs,sort=sort.read_text(encoding='ascii') if sort.exists() else '0',private=private.exists(),compact=compact.exists(),original=original.exists()))
                if action in ('hide','show'):
                    if action=='hide':
                        private.touch()
                    else:
                        private.unlink(missing_ok=True)
                elif action in ('compact','standard','original','translated'):
                    flag=compact if action in ('compact','standard') else original
                    if action in ('compact','original'):
                        flag.touch()
                    else:
                        flag.unlink(missing_ok=True)
                elif action in ('fullscreen','windowed'):
                    if action=='fullscreen':
                        if not hasattr(self.server,'prior_fullscreen'):
                            self.server.prior_fullscreen=w.is_fullscreen()
                        w.set_fullscreen(True)
                    elif hasattr(self.server,'prior_fullscreen'):
                        w.set_fullscreen(self.server.prior_fullscreen)
                        del self.server.prior_fullscreen
                elif action=='maximize':
                    (w.unmaximize if w.is_maximized() else w.maximize)()
                elif action in ('close','minimize','start_dragging'):
                    getattr(w,action)()
                else:
                    raise ValueError()
                return self.reply(200,dict(ok=True))
            except (KeyError,ValueError,TypeError,OSError,RuntimeError,AttributeError):
                return self.reply(400,dict(error='窗口操作失败'))
        if self.path=='/api/ready':
            self.server.ready.set()
            return self.reply(200,dict(ok=True))
        try:
            if self.server.smoke:
                raise ValueError('测试期间禁用扫描')
            if self.path.startswith('/api/import/'):
                def read_body(limit):
                    length=int(self.headers.get('Content-Length',0))
                    if not 0<length<=limit:
                        raise ValueError('请求无效')
                    data=json.loads(self.rfile.read(length))
                    if not isinstance(data,dict):
                        raise ValueError('请求无效')
                    return data
                if self.path=='/api/import/pick':
                    mode=read_body(256).get('mode')
                    if mode in ('root','folder'):
                        path=select_folder('选择游戏库根目录（批量导入）' if mode=='root' else '选择游戏文件夹')
                    elif mode=='exe':
                        path=select_file('选择游戏可执行文件')
                    else:
                        raise ValueError('导入方式无效')
                    return self.reply(200,dict(path=path or ''))
                if self.path=='/api/import/scan':
                    body=read_body(4096)
                    with server.lock:
                        result=vault.import_candidates(body.get('folder'))
                    return self.reply(200,result)
                if self.path=='/api/import/probe':
                    body=read_body(4096)
                    with server.lock:
                        result=vault.probe_import_path(body.get('path'))
                    return self.reply(200,result)
                if self.path=='/api/import/confirm':
                    body=read_body(12000000)
                    if set(body)-{'path','root','patch','cover'}:
                        raise ValueError('导入参数无效')
                    with server.lock:
                        result=vault.import_game(body.get('path'),root=body.get('root'),
                                                 patch=body.get('patch'),cover=body.get('cover'))
                    return self.reply(200,result)
            if self.path=='/api/bind':
                length=int(self.headers.get('Content-Length',0))
                if not 0<length<=2048:
                    raise ValueError('请求无效')
                cid=json.loads(self.rfile.read(length))['id']
                if cid not in vault.card_ids() or not vault.GAL:
                    raise ValueError('请先设置游戏根目录并选中有效名片')
                folder=select_folder()
                if not folder:
                    return self.reply(200,dict(changed=False))
                if not vault.paths(dict(path=folder))[0]:
                    raise ValueError('请在当前游戏根目录内选择游戏子目录')
                exe=vault.find_exe(folder)
                item=dict(path=folder,exe=str(vault.Path(exe).relative_to(folder)) if exe else '',
                          size_mb=round(vault.folder_size(folder)/1048576,1))
                with server.lock:
                    vault.edit_card('edit',cid,manual=True,binding=item)
                return self.reply(200,dict(changed=True))
            folder = select_folder()
            if folder:
                with server.lock:
                    vault.set_library(folder)
                    vault.cmd_scan(None)
                    vault.cmd_export(None)
            self.reply(200,dict(changed=bool(folder)))
        except (OSError,ValueError,RuntimeError) as exc:
            self.reply(400,dict(error=str(exc)))


def main():
    from pytauri_wheel.lib import builder_factory,context_factory
    vault.cmd_export(None)
    http = server.ThreadingHTTPServer(('127.0.0.1',0),DesktopHandler)
    http.smoke = '--smoke' in sys.argv
    http.ready = threading.Event()
    http.frame_ready = False
    url = f'http://127.0.0.1:{http.server_port}/ui/?desktop=1'
    config = vault.read(vault.BASE/'tauri.conf.json')
    config['app']['windows'][0].update(url=url,visible=not http.smoke)
    config['build']['frontendDist'] = url.split('/ui/')[0]
    context = context_factory(vault.BASE,tauri_config=config)
    app = builder_factory().build(context=context,invoke_handler=None)
    handle = app.handle()
    from pytauri import Manager
    http.window = lambda: Manager.get_webview_window(handle,'main')
    threading.Thread(target=http.serve_forever,daemon=True).start()
    def stop():
        http.ready.wait(12)
        handle.exit(0)
    if http.smoke:
        threading.Thread(target=stop,daemon=True).start()
    try:
        code = app.run_return()
        if http.smoke:
            if not http.ready.is_set():
                raise RuntimeError('Tauri did not finish loading the library')
            if not http.frame_ready:
                raise RuntimeError('Tauri frame failed to initialize')
            (vault.BASE/'desktop-test.log').write_text('Tauri OK',encoding='utf8')
        return code
    finally:
        http.shutdown()
        http.server_close()


if __name__ == '__main__':
    try:
        sys.exit(main())
    except Exception as exc:
        (vault.BASE/'desktop-error.log').write_text(traceback.format_exc(),encoding='utf8')
        if '--smoke' not in sys.argv:
            ctypes.windll.user32.MessageBoxW(None,str(exc),'GameVault',16)
        raise
