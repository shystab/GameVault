"""Windows desktop entry point. Native commands never accept paths from HTML."""
import ctypes
import sys
import threading
import time
import traceback

import server
import vault


def message(text):
    ctypes.windll.user32.MessageBoxW(None, str(text), 'GameVault', 0x40)


def main():
    import webview
    from webview.menu import Menu, MenuAction

    vault.cmd_export(None)
    http = server.ThreadingHTTPServer(('127.0.0.1', 0), server.Handler)
    url = f'http://127.0.0.1:{http.server_port}/ui/'
    threading.Thread(target=http.serve_forever, daemon=True).start()
    smoke = '--smoke' in sys.argv
    window = webview.create_window('GameVault', url, width=1250, height=820,
                                   min_size=(760, 520), background_color='#10141b', hidden=smoke)

    def refresh(scan=False):
        try:
            with server.lock:
                if scan:
                    vault.cmd_scan(None)
                vault.cmd_export(None)
            window.load_url(url)
        except Exception as exc:
            message(exc)
        finally:
            window.set_title('GameVault')

    def choose():
        try:
            selected = window.create_file_dialog(webview.FileDialog.FOLDER)
            if selected and window.create_confirmation_dialog('设置游戏库',
                    '扫描该目录的一级子文件夹？切换根目录会保留原名片，旧目录的启动功能将停用。\n'+selected[0]):
                vault.set_library(selected[0])
                window.set_title('GameVault · 正在扫描…')
                refresh(True)
        except Exception as exc:
            message(exc)

    def verify():
        try:
            for _ in range(60):
                time.sleep(.25)
                if window.evaluate_js("!!document.querySelector('#grid .game, #grid .welcome')"):
                    status = window.evaluate_js("document.querySelector('#kicker').textContent")
                    (vault.BASE/'desktop-test.log').write_text(status, encoding='utf8')
                    break
        finally:
            window.destroy()

    menu = [Menu('游戏库', [MenuAction('选择游戏目录并扫描…', choose),
            MenuAction('重新扫描', lambda: refresh(True)), MenuAction('刷新名片', refresh)])]
    try:
        webview.start(verify if smoke else None, gui='edgechromium', menu=menu,
                      storage_path=str(vault.BASE/'.webview'), private_mode=False)
    finally:
        http.shutdown()
        http.server_close()


if __name__ == '__main__':
    try:
        main()
    except Exception as exc:
        if '--smoke' not in sys.argv:
            message('启动失败。请确认 WebView2 已安装，且程序目录可写。\n'+str(exc))
        (vault.BASE/'desktop-error.log').write_text(traceback.format_exc(), encoding='utf8')
        raise
