# GameLookup 字段规范

## 顶层字段

| 字段 | 类型 | 必填 | 说明 |
|---|---|---|---|
| `id` | string | ✔ | 小写、连字符；文件名 = `<id>.json` |
| `title_cn` | string | ✔ | 中文名 / 常用译名 |
| `title_jp` | string | | 原文名（DLsite / Steam 写法） |
| `aliases` | string[] | | 别名：简写、英文名、罗马音、错别字常见写法（用于搜索命中） |
| `ids` | object | | `{"dlsite": "RJxxxxxx", "steam": "appid", "itch": "slug"}`，没有写 `null` |
| `dev` | string | | 社团 / 开发者（原文名） |
| `series` | string\|null | | 系列 id（可选） |
| `status` | string | ✔ | `verified`（有官方页可证） / `pending`（只是线索） / `needs-review` |
| `lookup` | array | ✔ | 入口列表，见下 |
| `sources` | string[] | | 参考来源 URL |
| `updated` | string | ✔ | `YYYY-MM-DD` |

## lookup 项

```json
{ "type": "dlsite_work", "url": "https://..." }
{ "type": "keyword", "value": "搜索词" }
{ "type": "note", "value": "说明文字" }
```

| type | 用 url 还是 value | 说明 |
|---|---|---|
| `dlsite_work` | url | DLsite 作品页 |
| `dlsite_circle` | url | DLsite 社团页（能顺藤摸瓜找同社团其它作品） |
| `steam_app` / `steam_dev` | url | Steam 商店页 / 开发者页 |
| `itch` / `official` | url | itch.io / 官网 |
| `author_home` | url | 作者个人主页（例如 `https://mousekkkweb.pages.dev/`） |
| `twitter` / `ci_en` / `pixiv` / `discord` / `github` | url | 作者社交 / 发布渠道 |
| `keyword` | value | 可以尝试的搜索词 |
| `note` | value | 找回方法、坑、说明 |

## 校验规则（CI 执行）

1. JSON 可解析；`id` 与文件名一致
2. 必填字段齐全；`status` 在枚举内
3. `lookup` 每项有合法 `type`，且带 `url` 或 `value`
4. `status == verified` 时，`lookup` 里至少有一个 `dlsite_work` / `steam_app` / `itch` / `official`
5. `ids` 里的非空值格式：`dlsite` 匹配 `^[RV]J\d{6,8}$`，`steam` 为数字

## 命中与证据

lookup 项可加 polarity（supports 支持、excludes 排除、keyword 关键词、unverified 未核实）和 source（来源 URL）。未标注时：keyword 默认 keyword；note 等说明默认 unverified；`status == verified` 条目的平台/官网入口默认 supports，其余条目默认 unverified。查询结果 matched 附带命中字段、值、判断及可选来源。identity 只表示命中身份字段，不能代替核实。不要把排除理由中的编号写进目标作品 ids。
