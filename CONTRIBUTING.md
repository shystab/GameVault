# 参与贡献（CONTRIBUTING）

感谢愿意帮忙！这个项目有两个可以贡献的部分：

## 1. GameLookup — 找游戏线索库（最欢迎）
> 目的：让「找不到的游戏」变少。每条记录一款游戏的原名/别名/平台 ID/社团，以及**从哪能找到它**。

- 位置：`lookup/games/<id>.json`
- 规范：`lookup/SCHEMA.md`；模板：`lookup/.template.json`
- 新增一条：
  1. 复制 `.template.json` 为 `lookup/games/<id>.json`（id 用小写连字符，如 `seaven-days`）
  2. 填 `title_cn / title_jp / aliases / ids / dev / lookup / sources`
  3. 本地校验：`python tools/lookup.py validate`
  4. 提交 PR

**什么样的线索有价值：**
- 一个搜不到的游戏，**你是怎么找到的**：作者主页、Discord、社团页、特殊搜索词、平台的隐藏作品找回方法
- 一个游戏的**别名/错译/英文名/罗马音**（很多人就是搜错词才找不到）
- 官方页（DLsite / Steam / itch / 官网）的链接

**不要放：**
- 网盘、盗版资源、破解、密钥
- 个人隐私（账号/邮箱/本地路径）
- 露骨描写（目录级元数据即可）

## 2. 工具 / 代码
- 工具在 `vault.py`、`tools/`、`server.py`、`ui/`
- 改动前先看 `AGENT.md`；改完跑：
  ```
  python vault.py validate
  python tools/lookup.py validate
  ```
- **不要提交**：`cards/`（含个人库数据）、`assets/`、`*.json` 里的个人路径

## PR 检查清单
- [ ] `python tools/lookup.py validate` 通过
- [ ] 没有包含个人路径 / 本地账号 / 盗版链接
- [ ] 新条目有至少一个可验证来源（`sources` 或官方页）
- [ ] 成人向内容只写目录级信息
