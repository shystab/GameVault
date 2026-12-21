# GameVault · 本地游戏库

GameVault 为用户自己的 AI Agent 提供 MCP、CLI 和可贡献的 [GameLookup](lookup/README.md) 线索库。桌面端可以单独浏览、搜索、分组、打开目录和启动本地游戏。应用不内置模型、不收集 API Key，速记只保存在本地。Agent 的模型、费用和网络权限由用户自己的客户端管理。

收藏墙可主动进入陈列模式，用方向键或滚轮切换，Esc 退出。隐蔽模式下不显示该入口。厂商页可编辑简介、官网和本地标志。Agent 使用 vault_studio 列出厂商，按 id 读取资料，再以 expected 和 patch 补充已核实的字段。

## 默认桌面版 · Tauri

解压 GameVault-Tauri-windows-x64.zip 后，保留 _runtime、tauri.conf.json、ui 等配套文件，双击 GameVault.exe。在已有开发目录内可用 GameVault-Tauri.exe 并排试用。1.0 使用 PyTauri 驱动 Tauri 窗口，继续使用本机 Python 数据服务，浏览和扫描无需额外安装 Python。依赖 Windows WebView2。

- 点击收藏墙右上角「＋ → 选择目录并扫描新增」，按一级子目录扫描。切换根目录会保留原名片。再次选择同一路径仅扫描新增目录，不覆盖已有副本。
- 收藏墙按原比例显示封面。按 / 搜索，点击作品进入详情，Esc 返回。详情页方向键切换游戏截图。
- 设置里的隐蔽模式遮住收藏墙的封面和标题，进入详情仍显示原始资料。寻源交给外部 Agent。公共线索不等同于确认身份，尤其要核对同名作品。社区数据与个人记录分别保存在 lookup 和 clues.private.json。
- Agent 先调用 find_game，传 dlsite=false 和 steam=false 可仅查公共线索。matched 标明命中字段，note 命中可能是排除线索。再核对官网、作者与平台 ID。可用 lookup_record 传 card_id、query、finding 及可选的 https 证据 url，写入后在应用点击刷新。此操作不会提交公共条目。
- 从源码启动使用 python tauri_desktop.py，打包使用 python release.py。依赖见 requirements-desktop.txt。

前端源码位于 frontend/，Vue 3 + TypeScript + Vite。使用 Node 22.12+ 执行 npm ci 和 npm run build 即可重新生成 ui/app.js。构建保留 ui 下的本机数据，普通使用不需要 Node 或联网。

## 手动维护收藏

点击「添加作品」只填标题即可保存。详情页「编辑资料」可更换封面、设置系列、商店网址、开发商与发行商，每家公司单独占一行。在详情「•••」中点击「关联目录」选择已配置游戏根目录下的单款游戏文件夹。还没有根目录时，可先在应用目录的 config.local.json 配置 games_dir。程序只读取游戏目录。建议先核对本地副本中推测出的 exe。

普通保存不弹确认框。手动锁定的字段仍可在桌面编辑，Agent 或 CLI 碰到冲突会拒绝整次资料修改。「撤销上次修改」回退一个版本，每卡保留最近 20 次编辑的资料快照。归档会隐藏作品并停用启动，原文件、分组和图片保留。前端不提供归档入口。历史不包括分组、线索和单独的版本检查，旧图不会自动删除。

作品出处展示商店入口，调查经过在「资料溯源」内增改。自动匹配只算建议，在编辑页选定公共条目才建立明确关联。厂商页统计作品及发行版本的角色。未整理的旧厂商字符串会原样显示，可手动拆成多行。

## 独立 GameLookup

解压 GameLookup-skill.zip，使用支持 SKILL.md 的 Agent 读取 gamelookup 文件夹。也可在该目录运行 python tools/lookup.py find "5149970"。脚本只需 Python 标准库。私人草稿可用 draft save、draft list、draft remove 管理，详见 [SKILL.md](SKILL.md)。

## 旧桌面版（仅显式 python release.py --legacy 构建）

1. 将 ZIP 完整解压到可写的独立目录，保留 _internal 和 ui。双击 GameVault.exe，无需安装 Python。使用 Windows x64 和 [WebView2 Runtime](https://developer.microsoft.com/microsoft-edge/webview2/)，程序未签名。
2. 在窗口左上角「游戏库 → 选择游戏目录并扫描…」选择存放游戏的父目录。一级子文件夹各生成一张待整理名片，目录内的游戏文件只读。先用小目录试用，启动前核对推测出的 exe。
3. 「待整理」查看新游戏。按 / 搜索，Esc 返回，方向键切换截图。Agent 修改数据后用菜单「刷新名片」重载。按需新建自己的分组。

目前只激活一个根目录。切换时旧名片保留，原目录下的启动按钮将失效。同名目录冲突会跳过。扫描不下载元数据。桌面应用在 127.0.0.1 随机端口运行，关闭窗口后退出。

## 使用自己的 Agent

使用 CLI 或 MCP 需要 Python 3.11+。在便携版目录或解压后的源码目录运行：

```powershell
python -m pip install -r requirements.txt
python vault.py scan "D:\Games"
python vault.py validate
python vault.py doctor
python vault.py export
python server.py
```

目录为示例。首次扫描会保存 config.local.json。无游戏时可跳过扫描。浏览器模式也可用「打开卡片墙.bat」。外部查询工具按需联网，遵循 HTTPS_PROXY 等环境变量。

在「设置 → 使用帮助」可复制当前目录的 MCP 配置。也可将以下 stdio 配置合入自己的 Agent 客户端，替换两个绝对路径。使用与桌面版同一目录下的 mcp_server.py 即可共享游戏库。

```json
{"mcpServers":{"gamevault":{"command":"C:/Python313/python.exe","args":["D:/GameVault/mcp_server.py"]}}}
```

建议先让 Agent 调用 vault_stats 和 vault_missing，核对结果后再授权写入。先查 find_game（离线只查线索库时传 dlsite=false、steam=false），再查官方来源。找不到的信息留空，禁止修改游戏目录、名片 ID 和启动路径。工具清单见 tools/list。界面不会主动调用 Agent。请勿将私人路径、速记或图片提交到公共线索库。

## 构建与验证

在干净的 Windows x64 Python 3.13 虚拟环境中执行：

```powershell
python -m pip install -r requirements-desktop.txt
python tauri_desktop.py
python test_catalog.py
python test_skill.py
python test_api.py
python test_mcp.py
python test_ui.py
python test_portable.py
python tools/lookup.py validate
python release.py
```

release.py 使用 PyInstaller 生成 dist 下的 Tauri 便携包、独立源码包与 GameLookup-skill.zip，按允许列表收集文件，不包含历史记录；旧 pywebview 壳只在显式加 --legacy 时构建。源码版也可双击 GameVault.bat。test_portable.py 会在干净临时副本里再跑一遍技能包、本机 API 与 Edge 无头编辑回归（新建 → 编辑 → 撤销），所以需要本机有 Edge。桌面包在本机用 GameVault.exe --smoke 隐藏启动，成功时 desktop-test.log 会记录 Tauri OK。

## 隐私与备份

备份 .history、lookup-drafts.private.json、cards、assets、series、studios、groups.json、aliases.json、notes.private.json、clues.private.json、config.local.json。升级时先备份，再将私人数据复制到新解压的应用目录。ui 下的 JSON 可重新导出。只在可信设备使用，选择可信的游戏目录。

公共线索含成人向作品资料，仅供成年人使用。请参阅 [贡献说明](CONTRIBUTING.md)。发布前由维护者确定项目许可证并核对第三方分发声明。
