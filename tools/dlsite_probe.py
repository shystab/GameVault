# -*- coding: utf-8 -*-
"""
DLsite 填充助手（AI 的副手）：抓商品页 -> 输出 patch.json + 图片 URL 列表
用法: python tools/dlsite_probe.py RJ01724797
输出到 stdout（JSON）:
  {title_jp, dev, release, price, rating, sales, langs, desc, cover, shots, url, raw_title}
注意：desc 由 AI 自己写，这里只给「作品内容」原文前 200 字作参考。
"""
import re
import sys
import json
import requests
import net

PROXY = None  # kept for callers that patch it; None lets net.proxies() decide per request
UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36'
H = {'User-Agent': UA, 'Accept-Encoding': 'identity', 'Accept-Language': 'ja', 'Cookie': 'adultchecked=1'}


def get(u):
    r = requests.get(u, headers=H, proxies=PROXY or net.proxies(), timeout=30)
    r.raise_for_status()
    r.encoding = 'utf-8'
    return r.text


def info(rj, floor):
    """Official product JSON: maker_id / dl_count / rating. Empty for region-hidden works."""
    try:
        r = requests.get(f'https://www.dlsite.com/{floor}/product/info/ajax', params={'product_id': rj},
                         headers=H, proxies=PROXY or net.proxies(), timeout=20)
        data = r.json() or {}
        return data.get(rj) or data.get(rj.upper()) or {}
    except Exception:
        return {}


WORK_TYPES = {'RPG': 'RPG', 'SLG': 'SLG', 'ACN': '动作', 'ADV': 'ADV', 'PZL': '解谜', 'TBL': '桌游', 'TYP': '其他'}


def clean(s):
    s = re.sub(r'<[^>]+>', '', s or '')
    s = (s.replace('&quot;', '"').replace('&amp;', '&').replace('&lt;', '<')
          .replace('&gt;', '>').replace('&#039;', "'").replace('&times;', '×')
          .replace('&nbsp;', ' '))
    return re.sub(r'\s+', ' ', s).strip()


def probe(rj):
    floor = 'pro' if rj.upper().startswith('VJ') else 'maniax'
    url = f'https://www.dlsite.com/{floor}/work/=/product_id/{rj}.html'
    h = get(url)
    out = {'rj': rj, 'url': url}
    meta = info(rj, floor)
    if meta:
        maker = meta.get('maker_id') or ''
        if maker:
            out['maker_id'] = maker
            out['maker_url'] = f"https://www.dlsite.com/{'pro' if maker.startswith('V') else 'maniax'}/circle/profile/=/maker_id/{maker}.html"
        if meta.get('rate_average_2dp') is not None:
            out['rating'] = float(meta['rate_average_2dp'])
        if meta.get('rate_count') is not None:
            out['rating_count'] = int(meta['rate_count'])
        if meta.get('dl_count') is not None:
            out['sales'] = int(meta['dl_count'])
        if meta.get('wishlist_count') is not None:
            out['wishlist'] = int(meta['wishlist_count'])
        if meta.get('work_type') in WORK_TYPES:
            out['genres'] = [WORK_TYPES[meta['work_type']]]
        if meta.get('regist_date'):
            out['regist_date'] = str(meta['regist_date'])[:10]
        if meta.get('price') is not None:
            out['price_yen'] = int(meta['price'])

    # 标题：og:title 或 <title>
    m = re.search(r'<title>(.*?)</title>', h, re.S)
    t = clean(m.group(1)) if m else ''
    t = re.sub(r'\s*[|｜]\s*DLsite.*$', '', t)
    t = re.sub(r'^【[^】]*】', '', t).strip()
    out['raw_title'] = t
    # title 形如 "ヤリステ... [にゅう工房]"
    mm = re.match(r'^(.*?)\s*\[([^\]]+)\]\s*$', t)
    if mm:
        out['title_jp'] = mm.group(1).strip()
        out['dev'] = mm.group(2).strip()

    # 社团
    m = re.search(r'class="maker_name"[^>]*>\s*<a[^>]*>([^<]+)</a>', h) or \
        re.search(r'/circle/profile/=/maker_id/[A-Z]{2}\d+\.html"[^>]*>([^<]+)</a>', h)
    if m:
        out['dev'] = clean(m.group(1))
    if 'maker_id' not in out:
        mm = re.search(r'maker_id/([A-Z]{2}\d{5,})', h)
        if mm:
            maker = mm.group(1)
            out['maker_id'] = maker
            out['maker_url'] = f"https://www.dlsite.com/{'pro' if maker.startswith('V') else 'maniax'}/circle/profile/=/maker_id/{maker}.html"

    # 发售日（新版页面：<dt>販売日</dt><dd>...2023年9月1日...）
    m = re.search(r'販売日</dt>.*?(\d{4})年(\d{1,2})月(\d{1,2})日', h, re.S) or \
        re.search(r'販売日[^0-9]{0,80}(\d{4})年(\d{1,2})月(\d{1,2})日', h)
    if m:
        out['release'] = f'{m.group(1)}-{int(m.group(2)):02d}-{int(m.group(3)):02d}'

    # 价格
    m = re.search(r'work_price[^"]*">([\d,]+)<i>円', h) or re.search(r'(\d[\d,]*)\s*円', h)
    if m:
        out['price'] = m.group(1)

    # 评分 / 销量（JSON 未给时回退 HTML）
    if 'rating' not in out:
        m2 = re.search(r'"ratingValue"\s*:\s*"?([\d.]+)', h)
        if m2:
            out['rating'] = float(m2.group(1))
    if 'sales' not in out:
        m3 = re.search(r'販売数[：:]\s*</dt>.*?>\s*([\d,]+)\s*<', h, re.S) or \
            re.search(r'販売数[^0-9]{0,30}([\d,]+)', h)
        if m3:
            out['sales'] = int(m3.group(1).replace(',', ''))

    # 语言
    langs = []
    if '簡体字' in h or '简体字' in h:
        langs.append('简中')
    if '繁体字' in h:
        langs.append('繁中')
    if '英語' in h:
        langs.append('英')
    langs.append('日')
    out['langs'] = langs

    # 类型（作品形式）
    if not out.get('genres'):
        cats = []
        for k, v in [('ロールプレイング', 'RPG'), ('シミュレーション', 'SLG'), ('アクション', '动作'),
                     ('アドベンチャー', 'ADV'), ('パズル', '解谜'), ('その他ゲーム', '其他')]:
            if k in h:
                cats.append(v)
        out['genres'] = cats

    # 简介（作品内容第一段，给 AI 参考）
    m = re.search(r'class="work_parts_container"[^>]*>(.*?)</div>', h, re.S)
    if m:
        out['desc_raw'] = clean(m.group(1))[:300]

    # 图片
    def _bucket(code):
        prefix = code[:2]
        digits = code[2:]
        try:
            n = int(digits)
        except Exception:
            return code
        return prefix + str(((n + 999) // 1000) * 1000).zfill(len(digits))

    og = re.search(r'property="og:image" content="([^"]+)"', h)
    cover = og.group(1) if og else ''
    base = ''
    if cover and 'summary_large_image' not in cover:
        base = re.sub(r'_img_main\.(jpg|png|webp)$', '', cover)
    if not base:
        # 地区隐藏页会返回通用 og 图：用「千位桶」规则拼出作品图
        floor = 'professional' if rj.upper().startswith('VJ') else 'doujin'
        b = _bucket(rj)
        base = f'https://img.dlsite.jp/modpub/images2/work/{floor}/{b}/{rj}'
        cover = base + '_img_main.jpg'
    out['cover'] = cover
    shots = []
    for i in range(1, 9):
        got = False
        for suffix in (f'_img_smp{i}', f'_img_smpa{i}'):
            for ext in ('jpg', 'png'):
                u = f'{base}{suffix}.{ext}'
                try:
                    r = requests.head(u, headers={'User-Agent': UA, 'Cookie': 'adultchecked=1'},
                                      proxies=PROXY or net.proxies(), timeout=10)
                    if r.status_code == 200:
                        shots.append(u)
                        got = True
                        break
                except Exception:
                    pass
            if got:
                break
    out['shots'] = shots[:6]
    return out


if __name__ == '__main__':
    try:
        sys.stdout.reconfigure(encoding='utf-8')
    except Exception:
        pass
    for rj in sys.argv[1:]:
        try:
            print(json.dumps(probe(rj), ensure_ascii=False, indent=1))
        except Exception as e:
            print(json.dumps({'rj': rj, 'error': str(e)[:120]}, ensure_ascii=False))
