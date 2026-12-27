# GameVault — AI 操作手册（给任何 LLM / Agent 看）

> DeepSeek / Codex 接手先读 [最新交接](CODEX_REPORT.md)。旧交接的阶段安排仅作历史参考。
> 竞品与参考项目调研（NS Vault / PotatoVN / Vnite / LunaTranslator，含实机体验、源码审阅、可借鉴设计）见 [RESEARCH_NOTES.md](RESEARCH_NOTES.md)。

> GameVault 是「本地 galgame 名片库」。用户自己的 Agent 负责探索、检索与判断，工具负责落盘、校验、下载。
> 读完本文件后，按「标准工作流」一节操作即可。

## 当前接口约定

- Tauri 是默认入口，开发目录从 GameVault.bat 启动。服务只监听本机，桌面独有 /api/library、/api/bind、/api/ready、/api/window；/api/card 实现新增、编辑、归档、恢复和撤销（归档/恢复仅保留在接口与 MCP，桌面不提供入口），/api/clue 用于本机调查线索，/api/studio 编辑厂商资料，/api/mcp-config 提供本机 MCP 配置。不要用任意路径替代原生目录选择器。
- 可选内置助手由 assistant.py、ai_capabilities.py 和 assistant_bridge.py 提供。模型循环使用 smolagents ToolCallingAgent（Apache-2.0），模型与供应商适配使用 LiteLLMModel / LiteLLM（MIT）；模型 ID 和可选接口地址由用户填写，不固定 DeepSeek。配置在 ai.private.json（含 Key，禁止读取、回显、记录或打包）。内置助手另有 shell（PowerShell）和 python，工作目录为本任务 work/。游戏目录只读是助手规则，操作系统不强制隔离。禁止写游戏目录、启动游戏或自行安装包。修改收藏只走 vault_card 等正式接口。外部 MCP 和 DSH 插件不开放这两个执行工具。同一终端 session 以 reset=False 保留多轮上下文，重试沿用原会话，任务记录可关闭后恢复。
- MCP 有 22 个工具。vault_card 支持 create、edit、archive、restore、undo。创建示例 `{"action":"create","patch":{"title_cn":"收藏标题"}}`。用准确 id 编辑，dry_run 可预览差异，expected 可传预览返回的 revision 防止覆盖并发修改。封面可用 patch._assets.cover 传公开图片 URL，或顶层 cover 传本地图片 base64（PNG/JPEG/WebP，≤8MB）。CLI 等价用法为 `python vault.py card edit <id> --file patch.json --dry-run`。
- aliases、genres、developers、publishers、releases 等列表传数组为整体替换，传 `{"add":["A"],"remove":["B"]}` 为局部更新。厂商按角色分开，作品和 releases 均可含 credits 数组，每项含 studio_id 和 role（developer / publisher）。保留旧字段。锁定由桌面管理，冲突时不绕过。
- find_game 传 dlsite=false、steam=false 时只离线查线索库；matched 表示命中字段与证据极性，不保证身份。lookup_draft 在没有名片时保存草稿。lookup_record 绑定已有名片，action 支持 add/list/edit/remove，后两者用 key。lookup_id 仅用于明确关联。lookup-drafts.private.json、clues.private.json 与 .history 不公开。
- 其余 MCP 工具：dlsite_probe、steam_probe、lookup_get、lookup_validate、lookup_contribute、vault_list、vault_query、vault_get、vault_missing、vault_identify、vault_versions、vault_stats、vault_doctor、vault_validate、vault_export、card_alias_resolve、vault_studio、vault_group（action：list/create/rename/set_color/delete/add_game/remove_game，可改名和换色）。旧 vault_fill 与 group_* 已从 MCP 移除（CLI 保留），写名片统一用 vault_card。
- 内容维护：`vault_missing` 返回所有未完成或缺字段的名片及 `gaps`（status/title_jp/dev/release/rating/desc/langs/genres/links/cover/shots），按缺口多少排序；`vault_studio` 无参数列表带 `type` 与 `gaps`（desc/homepage/links/logo）。优先只补 gaps 里有的字段，避免整卡重读。
- 公共线索贡献：`lookup_contribute`（或 `python tools/lookup.py contribute 文件.json`）只接受公开字段（id/title_cn/title_jp/aliases/ids/dev/series/status/lookup/sources），校验后写到 `lookup-contributions/<id>.json`（已 gitignore），**不会写入 `lookup/games` 或自动公开**；同名公共条目已存在会拒绝，需用户核对后自己复制去提 PR。
- 联网工具（find_game 的 DLsite/Steam 搜索、dlsite_probe、steam_probe）：优先用 `GAMEVAULT_PROXY`，其次系统 `HTTP(S)_PROXY`，都没有时自动探测本机 `127.0.0.1:7890`（Clash 等）；`GAMEVAULT_NO_PROXY=1` 可关闭自动探测。dlsite_probe 先调官方 `product/info/ajax` 取 maker_id / 评分 / 销量 / 类型，再回退解析商品页，图片按千位桶规则补全。
- 厂商资料最小集：id、名称、别名、type（company/circle/person/unknown），desc 与 logo 可选；links 里放一个官方作品页即可（dlsite=DLsite 社团/全部作品页、steam=Steam 开发者页、official=官网），页面会显示成「DLsite 全部作品」等入口。不维护库外全量作品列表，也不要为逗号拼接的 publisher 字符串自动建厂商。个人作者没有可复用官方页时在名片里保留为文本、不建独立页；有官方页且库内 ≥2 部或以后会复用时，才建 studios/<id>.json。
- 旧说明若有差异，以本节及 README 为准。

## 1. 目录结构

```
<GameVault 目录>/
├─ vault.py          CLI 工具（唯一入口）
├─ cards/<id>.json   每款游戏一张名片
├─ assets/<id>/      该游戏的本地图片（cover.jpg / shot-01.jpg ...）
├─ ui/index.html     卡片墙（自动读 ui/cards.json，由 export 生成）
├─ ui/cards.json     导出给前端用的聚合数据
└─ AGENT.md          本文件
```

手动新建使用稳定的 work-UUID。扫描所得 `<id>` = 游戏目录名（去掉非法字符）。例如 `多娜多娜（ドーナドーナ）`。

## 2. 命令速查

Windows AI 包由 release.py 从 [Python 官方发行页](https://www.python.org/downloads/release/python-31312/) 获取 3.13.12 x64 embeddable 并核验 SHA-256。构建机安装 requests 和 Pillow 到独立的 _python/packages，不随包提供 pip。

在 GameVault 目录下执行，`python` 使用 Python 3.11+（系统 PATH 中的解释器或绝对路径均可）：

| 命令 | 作用 |
|---|---|
| `python vault.py scan` | 扫描 config.local.json 中的 games_dir，只为新增目录建 pending 名片 |
| `python vault.py missing` | 列出 state 不是 verified 的名片（待处理的活） |
| `python vault.py list [--status S] [--json]` | 列表 / 机器可读 |
| `python vault.py get <id>` | 读一张名片（JSON） |
| `python vault.py upsert <id> --file patch.json` | 把 patch 深合并进名片（推荐；json 放临时文件） |
| `python vault.py upsert <id> --set 'dev="Foo"' --set 'langs=["简中","日"]'` | 简单字段直接改 |
| `python vault.py assets <id> --cover URL [--shot URL ...]` | 下载图片到 `assets/<id>/` 并写回名片 |
| `python vault.py validate` | 检查所有名片；`verified` 缺关键字段会报错 |
| `python vault.py export` | 生成 `ui/cards.json` 供卡片墙 |
| `python vault.py stats` | 各状态数量 |

## 3.1 Schema v2（2026-12-20 迁移）

名片在原有字段上新增**结构化字段**（旧扁平字段保留兼容）：

| 字段 | 说明 |
|---|---|
| `studio_id` | 指向 `studios/<id>.json`（社团 / 个人 / 公司实体） |
| `series_id` | 系列（可选，空着） |
| `releases[]` | 每个平台一条：`{platform, platform_id, url, release, langs, rating, sales, latest_version, dlc}` |
| `dlcs[]` | 属于作品的 DLC：`{title, type, release, price, platform, local: true/false, link}` |
| `local[]` | 本地副本：`{path, exe, size_mb, version, note}`（同一作品可能有多个副本/旧版本） |
| `version_local` | 本地版本（从目录名/notes 推导，例如 `v1.03`） |
| `version_latest` | 平台最新版本（查不到留空） |
| `update_available` | `true/false/null`（本地版本 < 最新版本时由 AI 标 true） |

**社团实体** `studios/<studio_id>.json`：`id / name_jp / name_cn / type(circle|company|person|unknown) / aliases[] / dlsite_maker_id / steam_developer / homepage / links{} / desc / works[] / updated`

AI 判断规则：
- 同社团合并以 **稳定标识** 为准（DLsite maker_id / Steam developer / 官网域名）；别名全部写进 `aliases`，拿不准标 `needs-review`
- 是不是 DLC：DLsite 标题含「アペンド/Append/DLC/追加コンテンツ」、页面标 DLC、Steam app type=DLC
- 版本：`v1.03` 这种数字规范化再比较；本地旧 → `update_available: true` 并在 `notes` 写最新版本

**图片规范**：`assets/<id>/` 存原图（cover.jpg / shot-NN.jpg），`assets/<id>/thumb/` 存 480px 宽 webp 缩略图（`vault.py thumbs` 生成）；`assets/` 不进 git。

**Git**：GameVault 已 `git init`，每次批量整理后 `git add -A && git commit -m "..."`。

## 2.5 更快的方式（v0.2 新增）

**查链接**（不用自己猜原名）：
```
python tools\find.py "リリア"                 # DLsite + Steam 一起搜
python tools\find.py "リリア" --dlsite        # 只搜 DLsite
python tools\find.py "Mango Party" --steam
```
返回 `[{source,id,title,maker,url}]`。

**一条龙写入 fill**（patch 走 stdin，可带 `_assets` 直接下图）：
```
python vault.py fill <id> --file patch.json      # 或  type patch.json | python vault.py fill <id>
```
patch 示例：
```json
{
  "title_jp": "...", "title_cn": "...", "dev": "...", "langs": ["简中","日"],
  "desc": "...", "sources": ["..."], "links": {"dlsite": "..."}, "status": "verified",
  "_assets": {"cover": "https://...", "shots": ["https://...", "..."]}
}
```
一条命令完成：合并字段 → 下载封面/截图 → validate → export。

**id 可以偷懒**：`vault.py get 白嫖`、`vault.py get リリア` 会按子串/标题自动解析到唯一名片。

**MCP Server**（任何支持 MCP 的 harness 直接加）：
```
python mcp_server.py     # stdio JSON-RPC，工具：find_game / dlsite_probe / steam_probe /
                         # vault_list / vault_get / vault_card / vault_studio / vault_group /
                         # lookup_get / lookup_draft / lookup_record / vault_missing / vault_validate 等 20 个
```

**本地服务 / 卡片墙**：
```
python server.py         # 启动 UI + 图片接口 /img?id=<id>&f=<file>（自动开浏览器）
打开卡片墙.bat            # 同上，双击
```

## 3.2 GameLookup 线索库（公共，可 PR）

`lookup/games/<id>.json` 记录「难找的游戏」怎么找：`title_cn / title_jp / aliases / ids{dlsite,steam,itch} / dev / status / lookup[{type,url|value}] / sources`。
- 校验：`python tools/lookup.py validate`
- `tools/find.py` 会**先查线索库**再搜网络
- 线索类型：`dlsite_work / dlsite_circle / steam_app / steam_dev / itch / official / author_home / twitter / ci_en / pixiv / discord / github / keyword / note`
- 通用来源导航：`lookup/sources.json`；规范：`lookup/SCHEMA.md`；贡献：`CONTRIBUTING.md`
- 新增 cards 时若查到作者主页 / Discord / 特殊找回方法，也请同步写一条 `lookup/games/<id>.json`

## 3. 名片字段规范（cards/<id>.json）

| 字段 | 类型 | 必填(verified) | 说明 |
|---|---|---|---|
| `id` | string | ✔ | 同目录名 slug，不要改 |
| `title_cn` | string | ✔ | 中文名（常用译名） |
| `title_jp` | string | ✔ | **原文标题**（DLsite 写法优先） |
| `dev` | string | ✔ | 开发商 / 社团（DLsite 的サークル名 or Steam developer） |
| `publisher` | string | | 发行商（Steam publisher），没有就留空 |
| `release` | string | | `YYYY-MM-DD`（查不到就 `YYYY` 或 `YYYY-MM`） |
| `platforms` | string[] | | `["DLsite","Steam","itch.io", ...]` |
| `genres` | string[] | | 类型中文：`SLG / RPG / 动作 / ADV / 模拟 / 像素` 等 |
| `langs` | string[] | | 语言：`简中 / 繁中 / 日 / 英`；**官中才写**，第三方汉化写进 `notes` |
| `rating` | number\|null | | 0–5（DLsite 星级换算 / Steam 百分比换算成 5 分制） |
| `sales` | number\|null | | DLsite「販売数」 |
| `desc` | string | ✔ | 2–4 句中文简介（自己概括，不要整段复制） |
| `links` | object | | `{"dlsite":"...","steam":"...","official":"..."}`，只放**官方**页 |
| `sources` | string[] | ✔ | 你实际查过的 URL 列表（官方商品页/评测），用于复核 |
| `assets` | object | | `{"cover":"cover.jpg","shots":["shot-01.jpg", ...]}` 文件名相对 `assets/<id>/` |
| `local_path` | string | | 本地目录（scan 自动填，别手改） |
| `exe` | string | | 主程序相对路径（scan 自动猜，可被覆盖） |
| `size_mb` | number | | 占用（scan 自动填） |
| `status` | string | ✔ | `pending` → `draft` → `verified`，另可 `needs-review` / `ignored` |
| `notes` | string | | 备注：版本、汉化情况、坑（如“第三方 AI 汉化，非官中”） |
| `updated` | string | | 自动写入 |

## 4. 状态机

```
pending        刚扫描，只有目录名
  ↓ AI 开始整理
draft          填了一部分（有 title_jp / links 但还不全）
  ↓ 补齐 + 下载图片
verified       字段齐全、sources 有出处、validate 通过
needs-review   有不确定的信息，等人确认（写清原因到 notes）
ignored        不是游戏 / 不想整理（如工具、非游戏目录）
```

规则：
- 从 `draft` → `verified` 前必须跑一次 `vault.py validate`。
- 官方中文和第三方汉化分开：`langs` 只写官方支持；第三方写 `notes`。
- 查不到的信息**留空**，不要编造；不确定的标 `needs-review` 并在 `notes` 说明。
- 图片只从**官方商品页 / Steam CDN / 发行商官网**下载；不要用盗版资源站的图。

## 5. 标准工作流（一次一款）

1. `python vault.py missing` → 取一个 id
2. `python vault.py get <id>` → 看 `local_path`、`exe`、`size_mb`
3. 用 websearch / webfetch 搜索：`<title_cn> DLsite` 或 `<title_jp>` 或目录里的原名；确认是哪部作品
4. 读官方页，提取：title_jp / dev / publisher / release / platforms / genres / langs / rating / sales / desc / links / sources
5. 找图：官方页的 main 图 = cover；样品图 4–6 张 = shots
6. 写 patch.json，执行：
   ```
   python vault.py upsert <id> --file patch.json --status draft
   python vault.py assets <id> --cover <cover_url> --shot <s1> --shot <s2> ...
   python vault.py upsert <id> --status verified
   python vault.py validate
   python vault.py export
   ```
7. 汇报：一句话说改了什么（标题/社团/中文情况）

### patch.json 示例
```json
{
  "title_jp": "NTRアイドル - 夢の約束",
  "title_cn": "NTR偶像 梦想的约定",
  "dev": "Just Keep Playing",
  "publisher": "Mango Party",
  "release": "2025-08-22",
  "platforms": ["DLsite"],
  "genres": ["SLG", "NTR", "偶像"],
  "langs": ["简中", "繁中", "日"],
  "rating": 4.5,
  "sales": 20594,
  "desc": "玩家扮演经纪人，把有男友的新人偶像艾莉一步步培养成「资深偶像」。",
  "links": {"dlsite": "https://www.dlsite.com/maniax/work/=/product_id/RJ01400992.html"},
  "sources": ["https://www.dlsite.com/maniax/work/=/product_id/RJ01400992.html"],
  "status": "draft"
}
```

## 6. 数据源与技巧

- **DLsite**：`https://www.dlsite.com/maniax/work/=/product_id/RJxxxxxx.html`（商品页有社团、发售日、対応言語、販売数、评分）
- **Steam**：`https://store.steampowered.com/api/appdetails?appids=<id>&cc=us&l=schinese`（开发商、发行商、语言、简介）；截图 `screenshots[].path_full`
- **VNDB**：`https://vndb.org/api/`（评分、发行日、别名）
- **doujinchart**：`https://doujinchart.com/items/<n>`（聚合 DLsite/FANZA 的资料页，可快速拿原名）
- 目录名是中文译名时，先搜 `中文名 + 原名` 或 `中文名 DLsite` 反查原名
- 本机直连 DLsite/itch 常失败，走代理 `http://127.0.0.1:7890`（curl `-x` 或 requests proxies）
- DLsite 请求加 `Accept-Encoding: identity`，否则可能解压报错

## 7. 禁止事项

- 不下载/不记录任何盗版游戏包、破解补丁、密钥
- `links`/`sources` 只放官方或正规评测页；不写网盘/资源站
- 不编造评分、销量、发售日；查不到就留空
- 不修改 `local_path`、不删除游戏文件

## 8. 离线应用与维护

双击 GameVault.bat 使用 Tauri 窗口，打开卡片墙.bat 保留浏览器模式。启动会刷新导出。页面通过本机 /api/ 读取 ui 下 cards、studios、series、groups、meta 五份 JSON。cards 仍是数组，保留原字段，增加 aliases、thumbs、copies（含 folder_ok 与 exe_ok）、links_norm、platforms_norm 和 lookup。works 由名片决定。速记单独保存在 notes.private.json，不进入公共线索库。禁止公开私有名片、分组和速记。

- groups.json 为 version=1 和 groups 数组。成员字段有 id、name、color、desc、ids、updated。用 vault.py group list / add 名称 [--color #rrggbb] [--desc 描述] / rename 组名 新名 / remove 组名 / add-game 组名 名片 / remove-game 组名 名片。组名可替换为组 ID。操作期间避免多个进程同时编辑。
- aliases.json 的 aliases 对象将别名映射到原始名片 ID。精确 ID 优先。改后 validate、doctor、export。
- vault.py versions --dry-run 预览，去掉 --dry-run 才写入。--check 才会联网，遵循环境代理设置。只认明确版本声明，version_source 保存取得版本的来源。目录或 System.json 中明确的版本可写入，包清单和说明文件只列候选。比较按数字分段，后缀不确定则 update_available 为 null。
- MCP 用 tools/list 查看参数（22 个工具）：find_game、dlsite_probe、steam_probe、lookup_get、lookup_validate、lookup_draft、lookup_record、lookup_contribute、vault_list、vault_query、vault_get、vault_missing、vault_card、vault_studio、vault_group、vault_identify、vault_versions（默认预览）、vault_stats、vault_doctor、vault_validate、vault_export、card_alias_resolve。写名片用 vault_card（图片放 patch._assets，禁止写 local_path/exe/id/assets），分组用 vault_group；旧 vault_fill 和 group_* 已移除。用 python test_mcp.py 在临时副本中验证，联网失败由模拟测试覆盖。

本地作品检索优先用 vault_query，支持 query、developer、publisher、genre、since、status、group_by，按 next_offset 翻页。find_game 对明确编号只提供待核实候选，需再调用对应 probe。

## v1.2.0 对话与发布

内置助手通过本机 WebSocket 实时显示任务、步骤与消息，断线自动重连，连接不可用时回退 HTTP。重启后恢复最近对话，输入 `/new` 开始新会话。`assistant-sessions.private.json` 保存有限的历史摘要，只留在本地。请勿分享或提交此文件。

`files` 读取所选游戏范围并在任务工作区写文本，`skill` 读取技能，`browser` 按需启动临时 Edge，`image` 查看和比较原图。图片与相关内容可能发送给所选模型。`game/` 只是 files 和 image 的虚拟前缀。PowerShell（shell）与随包 Python（含 requests、Pillow）从 work/ 启动，读取游戏文件时用作用域内的真实绝对路径。游戏目录只读是助手规则，没有操作系统沙箱。脚本以当前用户权限执行，不得修改游戏或绕过收藏写入接口。只连接可信模型。
