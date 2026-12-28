# 开发、测试与发布

## 从源码运行

- 桌面端（默认）：Python 3.11+（本机构建用 3.13）+ `pip install -r requirements-desktop.txt`，然后 `python tauri_desktop.py`。需要 Windows 10/11 x64 与 WebView2 Runtime。
- 仅浏览器模式：`python server.py` 或双击 `打开卡片墙.bat`（依赖 `requirements.txt`）。
- 前端：Node 22.12+；在仓库根目录 `npm ci && npm run build`。Vue 3 + TypeScript + Vite 源码在 `frontend/`，构建输出 `ui/app.js`（不要清空 `ui/`，里面有本机导出数据）。`npm run dev` 提供只读预览。
- 首次扫描会把游戏根目录写入 `config.local.json` 的 `games_dir`；切换根目录只保留旧名片，旧目录的启动按钮失效。

## 测试

需要本机有 Edge（`test_ui.py` 与 `test_portable.py` 使用无头 Edge）：

```powershell
python test_catalog.py
python test_skill.py
python test_api.py
python test_mcp.py
python test_ui.py
python test_portable.py
python tools/lookup.py validate
python vault.py validate
python vault.py doctor
```

`test_portable.py` 会在干净的临时副本里复制发布白名单文件，再跑一次技能包、本机 API 和 Edge 编辑器流程；`test_mcp.py` 在临时目录里验证 21 个 MCP 工具，不会写真实名片。

## 打包

```powershell
python release.py            # Tauri 便携包 + 源码包 + GameLookup-skill.zip
python release.py --legacy   # 旧 pywebview 便携包（仅兼容用途）
```

- 产物在 `dist/`：`GameVault-Tauri-windows-x64.zip`、`GameVault-Tauri-source.zip`、`GameLookup-skill.zip`。`release.py` 只收集白名单文件，并检查文件内容不含仓库绝对路径或用户目录。
- 便携包内的 `GameVault.exe` 用 `--smoke` 可隐藏启动自检，成功时在应用目录写出 `desktop-test.log`（内容 `Tauri OK`）。
- 同步开发目录的 exe 时先关闭正在运行的 GameVault，再把 `.pack/tauri/GameVault/_runtime` 与 `GameVault.exe` **整目录替换**到根目录（不要边删边拷，避免新旧运行库混杂导致 `No pytauri entry point is found`）。

## 发布 GitHub Release

1. 在干净副本里运行 npm run build 和所有 test_*.py，测试使用临时库、无头 Edge 和本地模拟服务。再运行 python release.py。
2. 核对 dist 下三个 zip 的文件清单、隐私扫描和 SHA256。解压空库运行 GameVault.exe --smoke。AI 版构建需要网络获取校验过的 Python 3.13.12 和预置依赖，还需检查 _python/python.exe 能导入 requests、PIL、pychrome。更新程序前备份，仅整目录替换程序及运行库，保留本地数据与设置。
3. 公开仓库只同步源码白名单，基于最新 origin/main 和 origin/ai 分别提交，禁止推送私有仓库历史。轻量版标记 v1.3.0 并设为 latest，AI 版标记 v1.3.0-ai 并设为预发布。分别上传 Windows、源码和 Skill 三个资产，下载验证哈希及最新版本指向。

## 备份与私有数据

需要备份：`display.private.json`（桌面版的视图、置顶顺序与展厅位置）、`cards/`、`assets/`、`series/`、`studios/`、`groups.json`、`aliases.json`、`notes.private.json`、`clues.private.json`、`lookup-drafts.private.json`、`.history/`、`config.local.json`。

运行时生成的私有文件（均已 gitignore）：`.history/`、`clues.private.json`、`notes.private.json`、`lookup-drafts.private.json`、`lookup-contributions/`、`.private-display`、`.compact-display`、`.original-title`。`ui/*.json` 可以随时用 `python vault.py export` 重新生成。

升级时先备份，再把私有数据复制到新解压目录；静态资源 `GameLookup-skill.zip` 不包含任何私人文件。

## v1.3.0 对话与发布

轻量版只提供对话入口，可复制问题给外部助手。兼容的同源服务可通过 WebSocket 对接。此版不含内置助手、脚本执行环境或 AI 会话文件，需要内置功能请下载 [AI 预览版](https://github.com/shystab/GameVault/releases/tag/v1.3.0-ai)。
