# 开发、测试与发布

## 从源码运行

- 桌面端（默认）：Python 3.11+（本机构建用 3.13）+ `pip install -r requirements-desktop.txt`，然后 `python tauri_desktop.py`。需要 Windows 10/11 x64 与 WebView2 Runtime。
- 仅浏览器模式：`python server.py` 或双击 `打开卡片墙.bat`（依赖 `requirements.txt`）。
- 前端：Node 22.12+；在仓库根目录 `npm ci && npm run build`。Vue 3 + TypeScript + Vite 源码在 `frontend/`，构建输出 `ui/app.js`（不要清空 `ui/`，里面有本机导出数据）。`npm run dev` 提供只读预览。
- 首次扫描会把游戏根目录写入 `config.local.json` 的 `games_dir`；切换根目录只保留旧名片，旧目录的启动按钮失效。
- 可选 Agent 运行时固定为 `smolagents[litellm]==1.26.1` 与 `litellm==1.115.0`。GameVault 只实现受限 Tool 适配、任务／会话、确认与脱敏外壳，没有复制或改标上游源码；原始许可和来源见 `notices/AGENT-RUNTIME.txt`、`notices/smolagents/LICENSE`、`notices/litellm/LICENSE`。测试使用本机 MockOpenAI，不需要真实 API Key。

## 测试

需要本机有 Edge（`test_ui.py` 与 `test_portable.py` 使用无头 Edge）：

```powershell
python test_catalog.py
python test_skill.py
python test_api.py
python test_mcp.py
python test_ui.py
python test_portable.py
python test_assistant.py
python test_assistant_api.py
python test_assistant_ui.py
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

1. **公开仓库用干净内容**：不要推送当前私有数据仓库的历史——`cards/`、`studios/`、`series/`、`assets/` 和私人文件都在里面。建议新建公开仓库，把源码文件（或用 `GameVault-Tauri-source.zip` 解压后的内容）作为首个提交；`cards/`、`studios/`、`series/`、`assets/`、`config.local.json`、`.history/`、`clues.private.json`、`notes.private.json`、`lookup-drafts.private.json`、`lookup-contributions/` 都不要入库。
2. **许可证**：仓库已附 `LICENSE`（MIT + NO CLAUDE License / MITNC-1.0，版权行改为 `shystab`；源自 https://github.com/the-shop/mitnc ，非 OSI 开源许可）；如修改条款需同步 README 的「许可」一节。第三方组件（Vue、Vite、Lucide、PyTauri 等）声明见 `ui/NOTICES.txt` 和打包产物 `notices/`。
3. **更新版本并打 tag**：修改 `tauri.conf.json` 的 `version` 后提交，在公开仓库打 `v1.0.0` 并推送。
4. **创建 Release**：把 `dist/` 三个 zip 上传。保持资产文件名稳定，README 和 Agent 才能用直链：
   `https://github.com/shystab/GameVault/releases/latest/download/GameVault-Tauri-windows-x64.zip`
   网页端 Draft a new release 或 `gh release create v1.0.0 dist/GameVault-Tauri-windows-x64.zip dist/GameVault-Tauri-source.zip dist/GameLookup-skill.zip --title "GameVault v1.0.0" --notes-file RELEASE_NOTES.md`。
5. **Release 说明**：写清 Windows 10/11 x64 + WebView2、exe 未签名（SmartScreen 可能提示）、下载包不含任何游戏/资源，以及三个资产的 SHA256（`release.py` 输出）。
6. **发布后自检**：从 Release 重新下载三个 zip；Windows 包解压到空目录能启动并显示空库欢迎页；`GameLookup-skill.zip` 解压后 `python tools/lookup.py validate` 通过；按 README 里的 Agent 安装提示走一遍。
7. 仓库 About 区建议填：`AI Agent 维护的本地游戏收藏展柜 + MCP + GameLookup 找游戏线索库`，Topics：`mcp`、`ai-agent`、`local-first`、`tauri`、`vue`、`game-library`、`galgame`。成人向提示写进 README 顶部，仓库里不放露骨图片。

## 备份与私有数据

需要备份：`cards/`、`assets/`、`series/`、`studios/`、`groups.json`、`aliases.json`、`notes.private.json`、`clues.private.json`、`lookup-drafts.private.json`、`.history/`、`config.local.json`。`ai.private.json` 含有明文 API Key，默认不纳入公开备份或源码包；如需迁移，应只通过受信任的私人备份渠道处理。`ai-undo.private.json` 保存 AI 操作撤销记录，不含 Key，但属于私人收藏数据，也只应随私人备份迁移。

运行时生成的私有文件（均已 gitignore）：`.history/`、`clues.private.json`、`notes.private.json`、`lookup-drafts.private.json`、`lookup-contributions/`、`.private-display`、`.compact-display`、`.original-title`。`ai.private.json`（内置助手的本地模型配置与 Key）和 `ai-undo.private.json`（跨进程撤销记录）也已 gitignore，并由发布白名单排除。`ui/*.json` 可以随时用 `python vault.py export` 重新生成。

升级时先备份，再把私有数据复制到新解压目录；静态资源 `GameLookup-skill.zip` 不包含任何私人文件。
