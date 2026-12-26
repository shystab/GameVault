"""Read-only tools shared by MCP, desktop and the embedded agent."""
import re
import unicodedata
from collections import Counter
from pathlib import Path

QUERY = dict(name="vault_query", description="本地收藏查询。标题/原名/别名、厂商、类型、年份下限和状态可组合，支持厂商统计。offset 从0起。",
    inputSchema=dict(type="object", additionalProperties=False, required=[], properties={
        **{k: {"type":"string"} for k in ("query","developer","publisher","genre","status")},
        "since":{"type":"integer","description":"含此发售年份，未知日期不计"},
        "group_by":{"type":"string","enum":["developer","publisher","genre","status"]},
        "sort":{"type":"string","enum":["title","newest"]},
        "limit":{"type":"integer","minimum":1,"maximum":50},
        "offset":{"type":"integer","minimum":0}}))


def norm(s):
    return " ".join(unicodedata.normalize("NFKC", str(s or "")).casefold().split())


def query(cards, **args):
    for key, value in args.items():
        spec = QUERY["inputSchema"]["properties"].get(key)
        if not spec or type(value) is not (int if spec["type"]=="integer" else str):
            raise ValueError("查询参数错误: "+key)
        if "enum" in spec and value not in spec["enum"]:
            raise ValueError("不支持的查询方式: "+key)
    limit, start = args.get("limit",20), args.get("offset",0)
    if not 1 <= limit <= 50 or start < 0:
        raise ValueError("limit 为 1–50，offset 不得为负")
    q = norm(args.get("query"))
    rows, counts, matched = [], Counter(), 0
    group = args.get("group_by")
    for c in cards:
        if c.get("status") == "ignored" and args.get("status") != "ignored":
            continue
        names = [norm(t) for t in [c.get("title_cn"),c.get("title_jp"),c.get("id"),*(c.get("aliases") or [])]]
        if q and not any(q in n for n in names):
            continue
        year = re.match(r"\d{4}",str(c.get("release") or ""))
        if "since" in args and (not year or int(year[0]) < args["since"]):
            continue
        fields = dict(developer=c.get("developers") or [c.get("dev")],
                      publisher=c.get("publishers") or [c.get("publisher")],
                      genre=c.get("genres") or [],status=[c.get("status")])
        if any(norm(args.get(k)) and not any(norm(args[k]) in norm(v) for v in values)
               for k,values in fields.items()):
            continue
        matched += 1
        if group:
            counts.update({v for v in fields[group] if v})
        else:
            rank = 0 if not q or q in names else 1
            rows.append((rank, {k:c.get(k) for k in ("id","title_cn","title_jp","dev","publisher","release","genres","status")}))
    if group:
        items = [{"name":k,"count":v} for k,v in sorted(counts.items(), key=lambda x:(-x[1],norm(x[0])))]
    else:
        if args.get("sort") == "newest":
            rows.sort(key=lambda r:str(r[1]["release"] or ""),reverse=True)
        else:
            rows.sort(key=lambda r:(r[0],norm(r[1]["title_cn"])))
        items = [item for _,item in rows]
    return dict(total=len(items), matched_cards=matched, items=items[start:start+limit],
                next_offset=start+limit if start+limit<len(items) else None)


def hints(folder):
    base = Path(folder)
    title = unicodedata.normalize("NFKC",base.name)
    ids = re.findall(r"(?i)(?:RJ|VJ)\d{5,10}",title)
    clean = re.sub(r"(?i)(?:RJ|VJ)\d{5,10}|[\[【(](?:汉化|中文|简中|繁中|汉化版|机翻|汉化补丁|汉化组|v\d[\d.]*)[\]】)]|(?:^|\s)v\d+(?:\.\d+)+\s*$"," ",title)
    engines = {"Unity":"UnityPlayer.dll","Ren'Py":"renpy","RPG Maker MV":"www/data/System.json",
               "RPG Maker MZ":"data/System.json","Unreal":"Engine/Binaries"}
    return dict(search_title=" ".join(clean.split()).strip(" []【】_-"), ids=list(dict.fromkeys(i.upper() for i in ids)),
                possible_engines=[k for k,path in engines.items() if (base/path).exists()])


def find_game(find, lookup, query, dlsite=True, steam=True):
    text = unicodedata.normalize("NFKC",query).strip()
    if not text or len(text)>300:
        raise ValueError("请提供不超过300字的标题或编号")
    dl = re.search(r"(?i)(?:RJ|VJ)\d{5,10}",text)
    st = re.search(r"(?i)(?:store\.steampowered\.com/app/|steam\s*(?:appid)?\s*[:# ]\s*|appid\s*[:# ]\s*)(\d+)",text)
    key = dl[0].upper() if dl else st[1] if st else text
    rows = [dict(e,source="lookup",title=e.get("title_cn")) for e in lookup.search(key)]
    if dl or st:
        if (dl and dlsite) or (st and steam):
            rows.append(dict(source="dlsite" if dl else "steam",id=key,verified=False,
                             next_tool="dlsite_probe" if dl else "steam_probe"))
        return rows
    candidates, failures = [], []
    for enabled,src,fn in [(dlsite,"dlsite",find.dl_search),(steam,"steam",find.steam_search)]:
        if enabled:
            try:
                candidates.extend(fn(text))
            except Exception as exc:
                failures.append({"source":src,"error":type(exc).__name__})
    candidates.sort(key=lambda x:norm(x.get("title"))!=norm(text))
    return rows + candidates + failures
