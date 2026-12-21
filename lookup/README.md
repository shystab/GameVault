# GameLookup — 共用的「找游戏线索」数据

> 目的：让**找不到的游戏变得能找到**。
> GameLookup 是一个纯 JSON 的公共知识库：每条记录一款游戏（或一个系列）的
> **别名、平台 ID、社团、以及「从哪能找到它」的入口**（作者主页 / Discord / 社团页 / 搜索关键词 / 找回方法）。
>
> 任何人可以提 PR 增补；CI 会自动校验格式（`tools/lookup.py validate`）。

## 目录

```
lookup/
├─ README.md          本文件
├─ SCHEMA.md          字段规范
├─ sources.json       通用「找游戏途径」清单（站点 / 数据库 / 论坛 / 工具）
├─ games/             每款游戏一条线索
│   └─ <id>.json
└─ .template.json     新条目模板
```

## 一条线索长什么样

```json
{
  "id": "seaven-days",
  "title_cn": "Seaven Days",
  "title_jp": "セヴンデイズ 見知らぬJKと密室生活",
  "aliases": ["セヴンデイズ", "Seven Days", "七日"],
  "ids": { "dlsite": "RJ01333591", "steam": null, "itch": null },
  "dev": "ぽめ屋",
  "series": null,
  "status": "verified",
  "lookup": [
    { "type": "dlsite_work", "url": "https://www.dlsite.com/maniax/work/=/product_id/RJ01333591.html" },
    { "type": "dlsite_circle", "url": "https://www.dlsite.com/maniax/circle/profile/=/maker_id/RG01038414.html" },
    { "type": "keyword", "value": "セヴンデイズ 見知らぬJK" },
    { "type": "note", "value": "DLsite 页面在本地区被隐藏（RegionHiddenFilter）；资料可用 DLsite JSON 接口取得，封面图在 RJ01334000 图片桶" }
  ],
  "updated": "2026-12-20"
}
```

### lookup.type 允许值
| type | 含义 | 字段 |
|---|---|---|
| `dlsite_work` / `dlsite_circle` | DLsite 作品页 / 社团页 | url |
| `steam_app` / `steam_dev` | Steam 商店页 / 开发者页 | url |
| `itch` / `official` | itch.io 页 / 官网 | url |
| `author_home` / `twitter` / `ci_en` / `pixiv` / `discord` / `github` | 作者主页 / 社交 | url |
| `keyword` | 值得一试的搜索词（原文 / 简写 / 中英别名） | value |
| `note` | 找回方法、坑、说明 | value |

## 贡献流程（PR）

1. 在 `games/` 下新建 `<id>.json`（复制 `.template.json`），或修改已有条目
2. `id` 用小写英文/拼音/连字符；`ids` 里能填的填上（DLsite RJ/VJ、Steam appid、itch slug）
3. 本地校验：
   ```
   python tools/lookup.py validate
   ```
4. 开 PR；CI 会再跑一遍校验
5. 找不到证据的条目：`status` 设 `pending`，`lookup` 里写已试过的关键词与下一步方向

## 规则
- **只放公开可查的官方/信息页**；不放网盘、盗版资源、破解链接
- 成人向元数据请保持「目录/资料」级别，不要写露骨描写
- 不记录任何个人隐私（账号、邮箱、本地路径等）
- 真实、可验证优先：`status: verified` 的条目必须至少有一个 `dlsite_work` / `steam_app` / `official` / `itch` 链接
