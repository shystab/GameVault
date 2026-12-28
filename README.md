# GameVault

[![License: MITNC-1.0](https://img.shields.io/badge/License-MITNC--1.0-red.svg)](https://github.com/the-shop/mitnc)

**旮旯给木收藏架。**

把游戏目录交给它，资料整理可以手动完成，也可以交给可选的内置助手或你的 Agent。打开应用时只有一面干净的封面墙，以及一次全屏浏览。模型默认不启用，API Key 只保存在本地且不会回显；应用不提供游戏资源。

![作品详情](docs/screenshots/detail.jpg)
![全屏浏览](docs/screenshots/immersive.jpg)

> **说明**：目前主要面向绅士向同人/单机游戏的个人收藏与整理。公共线索库只保存文字资料与官方链接，不含任何游戏文件、密钥或补丁。

## 它是什么

- **收藏墙与展厅**　封面按原比例排列。悬停作品后点图钉置顶，拖动置顶封面可以排序。右上角「视图」可切换画廊和藏品架，调节封面大小，或开启置顶主视觉。左侧「展厅」可以自由摆放、缩放藏品，移出展厅会保留收藏。
- **全屏欣赏**　左上角切换沉浸、回廊和画册，左右切换作品，上下翻封面与截图。点回廊中央的封面或画册大图进入沉浸。桌面版的视图偏好、置顶和展厅布局保存在本机的 `display.private.json`，浏览器版按站点保存。
- **展柜**：封面墙、搜索（`/`）、筛选与排序、紧凑排列、作品详情、画廊查看器（缩放、拖动、胶片条）和全屏浏览（方向键、滚轮或拖曳切换；`H` 隐藏界面，`M` 静音，`Esc` 返回）。支持厂商、系列和自定义分组，以及遮住封面与标题的隐蔽模式。
- **导入与编辑**：批量识别游戏库目录后逐个确认，可顺手补充标题、类型、简介和封面；也可以直接选择单个游戏文件夹或 exe 主程序。详情页能编辑标题、原名、封面、简介、开发商/发行商、链接、系列和分组，或添加未安装的作品、关联本地目录。
- **可选 AI 助手**：左侧「终端」始终可见；在设置里选择服务商、填入自己的 API Key 并读取模型后，可用自然语言或 `/` 命令导入、查线索、补资料与封面、整理厂商/系列/分组、报告缺口。支持目录／EXE 作用域、多轮会话、工具参数与返回详情、停止、重试和任务撤销；未配置时只显示设置引导，不影响现有功能。运行时采用 Hugging Face **smolagents**（Apache-2.0）与 **LiteLLM**（MIT），不绑定固定模型或供应商；设置支持服务商预设、读取模型列表和测试连接。
- **面向 Agent**：自带 22 个工具的 MCP 服务和 [AGENT.md](AGENT.md)。独立的 [GameVault-dsh](https://github.com/shystab/gamevault-dsh) 提供可安装的 DeepSeek Harness 插件，与内置助手共用同一套受限写入逻辑，DSH 自己管理模型和 Key。
- **GameLookup**：可独立分发的找游戏线索库（别名、平台 ID、官方入口、找回方法），支持 PR 贡献，也可以作为 Skill 单独交给 Agent 使用。

## 调查与可选扩展

- 试试「把 2023 年起发行的 RPG 按开发商统计」。内外置助手均可调用 `vault_query`，按标题、别名、开发商、发行商、类型、状态和起始年份组合筛选。默认跳过 ignored，默认每页 20 条。
- `find_game` 识别 RJ、VJ、Steam 商店链接和 `Steam: 编号`。编号候选还需商店核对。目录中的引擎标志和清洗后的标题仅作提示。
- 在终端说「帮我找这部游戏的封面候选，先别保存」。`image_search` 会把公开关键词发给图片搜索服务，必要时尝试 Steam 和网页元数据。候选在终端里以缩略图网格展示，点击可看原图与出处；缩略图经本机代理读取。匹配标题不代表核实版权或版本。
- 截图识别复用主模型，请选择支持图片输入的模型。支持本机 HTTP 或 HTTPS。选取、粘贴或拖入一张 PNG、JPEG、WebP，最多 6 MB 和 2400 万像素。发送后，应用将重新编码的图片交给视觉服务，识别文字进入主模型和本地会话。原图不写入对话缓存，重试需重新附图。服务商可能保留请求内容。
- 「外部 MCP 工具」可连接一个无需认证的 Streamable HTTP 服务。仅支持本机 HTTP 或 HTTPS，明确填写允许的工具名，以逗号分隔。模型可列出这些工具，每次调用都需用户核对服务、工具和参数。只支持文本和结构化返回。外部服务独立运行，可能产生无法撤销的副作用，仅连接可信查询服务。清空两个输入框后保存即可断开。当前不支持 stdio、旧式 SSE 或 OAuth。
- 上述服务均为可选功能。只使用本地收藏无需配置模型。请勿分享 `ai.private.json`、会话缓存或撤销日志。

## 让 Agent 帮你安装

把下面这句话发给有终端和文件权限的编码 Agent：

> 帮我安装 https://github.com/shystab/GameVault

它会自行查看本 README 和 Releases，下载对应的压缩包、解压并配置 MCP。不同 Agent 的能力不一样，按自己常用的选择即可；目前主要针对绅士向同人游戏做了适配，MCP 与 Skill 仍在完善中。

也可以手动安装：从 [Releases](https://github.com/shystab/GameVault/releases/tag/v1.3.0-ai) 下载 `GameVault-Tauri-windows-x64.zip`，解压后运行 `GameVault.exe`（Windows 10/11 x64，需要 WebView2），再通过右上角的 `＋` 选择游戏目录或添加作品。

## MCP 与 Skill

- **MCP**：`python mcp_server.py`（stdio，22 个工具），包含找线索、DLsite / Steam 官方信息探测、名片与厂商读写、分组、内容缺口报告（`vault_missing`）和公共线索草稿（`lookup_contribute`）。字段规范与约定见 [AGENT.md](AGENT.md)；应用内「设置 → 使用帮助」可以直接复制当前目录的 MCP 配置。
- **DeepSeek Harness**：插件位于独立仓库 [shystab/gamevault-dsh](https://github.com/shystab/gamevault-dsh)，按其中说明用 DSH 安装；插件只调用固定 Python 能力桥，不开放 shell、任意文件操作或公共线索写入。
- **只想找游戏**：使用 [SKILL.md](SKILL.md) 和 `GameLookup-skill.zip`（只用标准库，附带公共线索），不需要安装 GameVault。
- **公共线索库**：格式与说明见 [lookup/README.md](lookup/README.md)，贡献规则见 [CONTRIBUTING.md](CONTRIBUTING.md)。

## Release 里有什么

| 文件 | 用途 |
|---|---|
| `GameVault-Tauri-windows-x64.zip` | Windows x64 便携版（解压即用，需要 WebView2） |
| `GameVault-Tauri-source.zip` | 源码包（白名单文件，不含私人名片与历史） |
| `GameLookup-skill.zip` | 独立的 GameLookup Skill（给 Agent 找游戏用） |

## 隐私与边界

- 收藏数据都在本地，不收集遥测。只有用户主动配置并使用 AI 时，相关资料和本地路径才会发送给所选模型；Key 保存在 `ai.private.json`，不回显、不写日志、不进入发布包。
- 内置助手可以运行 PowerShell 和 Python，命令以当前用户权限执行。游戏目录只读是助手规则，操作系统不强制隔离。收藏修改应通过正式接口完成，撤销不覆盖脚本直接造成的改动。
- AI 版 Windows 发行包自带 Python、requests 和 Pillow，用户无需安装 Python。
- 私人名片、图片、分组、私人线索、草稿和历史不会进入公共线索库。
- 备份清单、隐藏文件与构建方式见 [docs/DEVELOPMENT.md](docs/DEVELOPMENT.md)。

## 文档

| 文档 | 内容 |
|---|---|
| [AGENT.md](AGENT.md) | 给 AI Agent 的字段规范、MCP 工具约定与工作流 |
| [SKILL.md](SKILL.md) | 独立 GameLookup Skill 的使用说明 |
| [lookup/README.md](lookup/README.md) | 公共线索库的格式与说明 |
| [CONTRIBUTING.md](CONTRIBUTING.md) | 公共线索贡献说明 |
| [docs/DEVELOPMENT.md](docs/DEVELOPMENT.md) | 源码运行、测试、打包、发布与备份 |

## 许可

本项目采用社区发起的 [MIT + NO CLAUDE License (MITNC-1.0)](LICENSE)（源自 [the-shop/mitnc](https://github.com/the-shop/mitnc)）：对所有人授予 MIT 式权利，唯独把 Anthropic、其关联方以及 Claude / Claude Code 等产品与系统排除在授权之外，并保留对应的训练与数据挖掘权利。该许可属于源码可得（source-available），不是 OSI 认可的开源许可。第三方组件声明见 `ui/NOTICES.txt` 与打包产物中的 `notices/`。

## v1.3.0 对话与发布

内置助手通过本机 WebSocket 实时显示任务、步骤与消息，断线自动重连，连接不可用时回退 HTTP。多步任务会展示可用的过程说明和失败提示，终端可查看用量及费用估算。重启后恢复最近对话，输入 `/new` 开始新会话。`assistant-sessions.private.json` 保存有限的历史摘要，只留在本地。请勿分享或提交此文件。

`files` 读取所选游戏范围并在任务工作区写文本，`skill` 读取技能，`browser` 按需启动临时 Edge，`image` 查看和比较原图。图片与相关内容可能发送给所选模型。`game/` 只是 files 和 image 的虚拟前缀。PowerShell（shell）与随包 Python（含 requests、Pillow）从 work/ 启动，读取游戏文件时用作用域内的真实绝对路径。游戏目录只读是助手规则，没有操作系统沙箱。脚本以当前用户权限执行，不得修改游戏或绕过收藏写入接口。只连接可信模型。
