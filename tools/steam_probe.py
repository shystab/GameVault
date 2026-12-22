# -*- coding: utf-8 -*-
"""Steam 填充助手：appdetails + 截图/封面 URL
用法: python tools/steam_probe.py 2289720
"""
import re
import sys
import json
import requests
import net

PROXY = None  # kept for callers that patch it; None lets net.proxies() decide per request
UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36'


def clean(s):
    return re.sub(r'\s+', ' ', re.sub(r'<[^>]+>', '', s or '')).strip()


def probe(appid):
    r = requests.get(f'https://store.steampowered.com/api/appdetails?appids={appid}&cc=us&l=schinese',
                     headers={'User-Agent': UA, 'Accept-Encoding': 'identity'}, proxies=PROXY or net.proxies(), timeout=30)
    d = (r.json().get(str(appid)) or {}).get('data') or {}
    if not d:
        return {'appid': appid, 'error': 'no data'}
    langs_raw = clean(d.get('supported_languages', ''))
    langs = []
    if '简体中文' in langs_raw:
        langs.append('简中')
    if '繁体中文' in langs_raw:
        langs.append('繁中')
    if '日语' in langs_raw:
        langs.append('日')
    if '英语' in langs_raw:
        langs.append('英')
    shots = [s.get('path_full') for s in (d.get('screenshots') or [])][:6]
    # 评测好评率 → 5 分制 rating：appreviews 接口有时返回 HTML，改用商店页的评测摘要
    rating = None
    reviews = None
    try:
        rp = requests.get(f'https://store.steampowered.com/app/{appid}/?cc=us&l=schinese',
                          headers={'User-Agent': UA, 'Accept-Language': 'zh-CN', 'Accept-Encoding': 'identity'}, proxies=PROXY or net.proxies(), timeout=25)
        hp = rp.text
        m = re.search(r'(\d+)%\s*为好评', hp) or re.search(r'(\d+)%\s*of the[^<]*reviews are positive', hp)
        if m:
            rating = round(int(m.group(1)) / 100 * 5, 2)
            mr = re.search(r'(\d[\d,]*)\s*篇用户评测', hp) or re.search(r'([\d,]+)\s*user reviews', hp)
            if mr:
                reviews = int(mr.group(1).replace(',', ''))
    except Exception:
        pass
    return {
        'appid': appid,
        'title_jp': d.get('name', ''),
        'dev': ', '.join(d.get('developers', [])),
        'publisher': ', '.join(d.get('publishers', [])),
        'release': ((d.get('release_date') or {}).get('date', '')),
        'coming': (d.get('release_date') or {}).get('coming_soon', False),
        'langs': langs,
        'genres': [g.get('description') for g in (d.get('genres') or [])],
        'desc_raw': clean(d.get('short_description', ''))[:300],
        'cover': d.get('header_image', ''),
        'shots': shots,
        'url': f'https://store.steampowered.com/app/{appid}/',
        'rating': rating,
        'reviews': reviews,
        'dlc': [str(x) for x in (d.get('dlc') or [])],
    }


if __name__ == '__main__':
    try:
        sys.stdout.reconfigure(encoding='utf-8')
    except Exception:
        pass
    for a in sys.argv[1:]:
        try:
            print(json.dumps(probe(a), ensure_ascii=False, indent=1))
        except Exception as e:
            print(json.dumps({'appid': a, 'error': str(e)[:120]}, ensure_ascii=False))
