# -*- coding: utf-8 -*-
"""
找游戏链接（AI 副手）：
  python tools/find.py "リリア"           # DLsite + Steam 都搜
  python tools/find.py "リリア" --dlsite  # 只搜 DLsite
输出 JSON: [{source, id, title, maker, url}]
"""
import re
import sys
import json
import html as H2
import argparse
import requests
import net

PROXY = None  # kept for callers that patch it; None lets net.proxies() decide per request
UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36'
H = {'User-Agent': UA, 'Accept-Encoding': 'identity', 'Accept-Language': 'ja', 'Cookie': 'adultchecked=1'}


def clean(s):
    s = re.sub(r'<[^>]+>', '', s or '')
    s = H2.unescape(s)
    return re.sub(r'\s+', ' ', s).strip()


def dl_search(q, limit=8):
    u = 'https://www.dlsite.com/maniax/fsr/=/keyword/' + requests.utils.quote(q) + '/'
    r = requests.get(u, headers=H, proxies=PROXY or net.proxies(), timeout=30)
    r.raise_for_status()
    r.encoding = 'utf-8'
    blocks = r.text.split('data-component="search-result-item"')[1:]
    out = []
    for b in blocks:
        pid = re.search(r'data-list_item_product_id="(RJ\d+)"', b) or re.search(r'product_id/(RJ\d+)', b)
        if not pid:
            continue
        title = ''
        m = re.search(r'class="work_name"[^>]*>(.*?)</dt>', b, re.S)
        if m:
            title = clean(m.group(1))
        if not title:
            m = re.search(r'title="([^"]+)"', b)
            title = H2.unescape(m.group(1)) if m else ''
        maker = ''
        m = re.search(r'/circle/profile/=/maker_id/RG\d+\.html"[^>]*>([^<]+)</a>', b)
        if m:
            maker = clean(m.group(1))
        out.append({'source': 'dlsite', 'id': pid.group(1), 'title': title, 'maker': maker,
                    'url': f'https://www.dlsite.com/maniax/work/=/product_id/{pid.group(1)}.html'})
        if len(out) >= limit:
            break
    # 去重
    seen = set(); res = []
    for o in out:
        if o['id'] in seen:
            continue
        seen.add(o['id']); res.append(o)
    return res


def steam_search(q, limit=6):
    r = requests.get('https://store.steampowered.com/api/storesearch/',
                     params={'term': q, 'cc': 'us', 'l': 'schinese'}, headers=H, proxies=PROXY or net.proxies(), timeout=30)
    r.raise_for_status()
    items = r.json().get('items', [])
    out = []
    for it in items[:limit]:
        out.append({'source': 'steam', 'id': str(it.get('id')), 'title': it.get('name', ''), 'maker': '',
                    'url': f'https://store.steampowered.com/app/{it.get("id")}/'})
    return out


def lookup_search(q):
    """先查公共线索库，返回命中字段与证据极性（与 MCP find_game 同源）。"""
    import lookup as clues
    return [dict(e, source='lookup', title=e.get('title_cn')) for e in clues.search(q)]


def main():
    try:
        sys.stdout.reconfigure(encoding='utf-8')
    except Exception:
        pass
    ap = argparse.ArgumentParser()
    ap.add_argument('query')
    ap.add_argument('--dlsite', action='store_true')
    ap.add_argument('--steam', action='store_true')
    a = ap.parse_args()
    do_dl = a.dlsite or not a.steam
    do_st = a.steam or not a.dlsite
    res = []
    try:
        res += lookup_search(a.query)
    except Exception:
        pass
    if do_dl:
        try:
            res += dl_search(a.query)
        except Exception as e:
            res.append({'source': 'dlsite', 'error': str(e)[:80]})
    if do_st:
        try:
            res += steam_search(a.query)
        except Exception as e:
            res.append({'source': 'steam', 'error': str(e)[:80]})
    print(json.dumps(res, ensure_ascii=False, indent=1))


if __name__ == '__main__':
    main()
