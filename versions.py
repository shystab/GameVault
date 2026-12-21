"""Conservative version evidence, isolated from dates and engine versions."""
import re
import json
from urllib.parse import urlsplit
import requests

NUM = r'\d{1,3}(?:\.\d+){1,3}(?:-?[a-z])?'
TAG = r'(?:ver(?:sion)?\.?|v|版本号?|バージョン)\s*[:：]?\s*('+NUM+r')(?![\w.-])'

def compare(local, latest):
    def key(value):
        m = re.fullmatch(r'v?(\d+(?:\.\d+)+)',value or '',re.I)
        if m:
            parts = list(map(int,m[1].split('.')))
            while parts and parts[-1]==0:
                parts.pop()
            return parts
    a,b=key(local),key(latest)
    return a<b if a is not None and b is not None else None


def extract(folder,exe):
    values=set()
    uncertain=set()
    if not folder:
        return values,uncertain
    if not re.search('魔改|汉化|補丁|补丁',folder.name):
        m=re.search(TAG,folder.name,re.I) or re.search(r'\s(0\.\d+)$',folder.name)
        if m:
            values.add('v'+m[1])
    for base in {folder,exe.parent if exe else folder}:
        for rel in ['data/System.json','www/data/System.json','System.json','package.json','www/package.json','readme.txt','readme.md']:
            p=base/rel
            try:
                if not p.is_file() or folder not in p.resolve().parents or p.stat().st_size>4000000:
                    continue
                raw=p.read_text(encoding='utf-8-sig',errors='replace')
                if rel.startswith('readme'):
                    uncertain.update('v'+v for v in re.findall(TAG,raw[:400],re.I))
                elif rel.endswith('package.json'):
                    value=json.loads(raw).get('version')
                    if isinstance(value,str) and re.fullmatch(NUM,value,re.I):
                        uncertain.add('v'+value)
                else:
                    values.update('v'+v for v in re.findall(TAG,json.loads(raw).get('gameTitle',''),re.I))
            except (ValueError,AttributeError,TypeError,OSError):
                continue
    return values,uncertain


def official(card):
    urls=set((card.get('links') or {}).values()) | {r.get('url') for r in card.get('releases') or []}
    found={}
    for url in sorted(x for x in urls if isinstance(x,str)):
        u=urlsplit(url)
        host=u.hostname or ''
        steam=re.match(r'/app/(\d+)',u.path)
        if u.scheme!='https' or u.netloc!=host:
            continue
        if host=='store.steampowered.com' and steam:
            url='https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?count=1&appid='+steam[1]
        elif not (re.fullmatch(r'[\w-]+\.itch\.io',host) or
                  (host=='www.dlsite.com' and '/product_id/' in u.path)):
            continue
        try:
            r=requests.get(url,timeout=5,allow_redirects=False,headers={'Cookie':'adultchecked=1','Accept-Encoding':'identity'})
            r.raise_for_status()
            if host=='store.steampowered.com':
                items=r.json()['appnews']['newsitems']
                text=items[0]['title'] if items and items[0].get('feedname')=='steam_community_announcements' else ''
                m=re.fullmatch(TAG+r'\s+(?:released|is live|available now)[!. ]*',text,re.I)
            else:
                text=re.sub(r'\s+',' ',re.sub('<[^>]*>',' ',r.content.decode('utf8','replace')))
                m=re.search(r'(?:Latest version|Current version|最新バージョン|当前版本)\s*[:：]\s*v?('+NUM+r')(?![\w.-])',text,re.I)
            if m:
                found[url]='v'+m[1]
            else:
                print(host,'跳过，未见明确版本')
        except (requests.RequestException,ValueError,KeyError,TypeError,AttributeError) as e:
            print(host,'跳过',type(e).__name__)
    if len(set(found.values()))==1:
        return next(iter(found.items()))
    return None,None


def run(vault,args):
    for c in vault.all_cards():
        if c['status']=='ignored':
            continue
        old=c.get('version_local') or None
        local=old
        clues=set()
        copies=vault.copies(c)
        if len(copies)==1:
            x=copies[0]
            values,clues=extract(*vault.paths(x))
            if x.get('version'):
                values.add(x['version'])
            if len(values)==1 and not old and '魔改' not in x['path']:
                local=values.pop()
            else:
                clues.update(values-{old})
        latest=c.get('version_latest') or None
        source=None
        if args.check:
            source,value=official(c)
            if value:
                latest=value
        update=compare(local,latest)
        stale_source=args.check and not source and bool(c.get('version_source'))
        print(c['id'],local,latest,update,'待核实',sorted(clues) if clues else '-',source or '')
        if not args.dry_run and (old!=local or latest!=(c.get('version_latest') or None) or update!=c.get('update_available') or stale_source):
            c.update(version_local=local,version_latest=latest,update_available=update)
            if args.check:
                if source:
                    c['version_source']=source
                else:
                    c.pop('version_source',None)
            vault.save_card(c)
    if not args.dry_run:
        vault.cmd_export(None)
