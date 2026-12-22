# -*- coding: utf-8 -*-
"""
GameLookup CLI — 公共「找游戏线索」库
用法:
  python tools/lookup.py list
  python tools/lookup.py get <id>
  python tools/lookup.py find "关键词"        # 匹配 id / 标题 / 别名 / 平台 ID / dev
  python tools/lookup.py validate             # 校验所有条目
  python tools/lookup.py add <file.json>      # 新增/覆盖一条（自动校验）
"""
import os
import re
import sys
import json
import argparse
import datetime
import unicodedata
from pathlib import Path
import uuid

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
LOOKUP = os.path.join(ROOT, 'lookup')
GAMES = os.path.join(LOOKUP, 'games')

TYPES = {'dlsite_work', 'dlsite_circle', 'steam_app', 'steam_dev', 'itch', 'official',
         'author_home', 'twitter', 'ci_en', 'pixiv', 'discord', 'github', 'keyword', 'note'}
OFFICIAL_TYPES = {'dlsite_work', 'steam_app', 'itch', 'official'}
STATUS = {'verified', 'pending', 'needs-review'}


def load_all():
    out = []
    if not os.path.isdir(GAMES):
        return out
    for fn in sorted(os.listdir(GAMES)):
        if fn.endswith('.json'):
            try:
                out.append(json.load(open(os.path.join(GAMES, fn), encoding='utf-8')))
            except Exception as e:
                print(f'[warn] 读取失败 {fn}: {e}')
    return out


def validate_entry(e, fn=''):
    errs = []
    for k in ('id', 'title_cn', 'status', 'lookup', 'updated'):
        if not e.get(k):
            errs.append(f'缺 {k}')
    if fn and fn != e.get('id', '') + '.json':
        errs.append(f'文件名与 id 不一致: {fn} != {e.get("id")}.json')
    if e.get('status') not in STATUS:
        errs.append(f'status 非法: {e.get("status")}')
    for it in e.get('lookup') or []:
        t = it.get('type')
        if it.get('polarity','unverified') not in ('supports','excludes','unverified','keyword'):
            errs.append('证据判断无效')
        if t not in TYPES:
            errs.append(f'lookup type 非法: {t}')
        if t in ('keyword', 'note'):
            if not it.get('value'):
                errs.append(f'{t} 缺 value')
        else:
            if not it.get('url'):
                errs.append(f'{t} 缺 url')
    if e.get('status') == 'verified':
        if not any(it.get('type') in OFFICIAL_TYPES for it in (e.get('lookup') or [])):
            errs.append('verified 但缺少官方页（dlsite_work / steam_app / itch / official）')
    ids = e.get('ids') or {}
    dl = ids.get('dlsite')
    if dl and not re.match(r'^[RV]J\d{6,8}$', str(dl)):
        errs.append(f'dlsite id 格式不对: {dl}')
    st = ids.get('steam')
    if st and not str(st).isdigit():
        errs.append(f'steam id 应为数字: {st}')
    return errs


def cmd_list(args):
    for e in load_all():
        print(f"{e.get('status',''):<13} {e['id']:<26} {e.get('title_cn','')} / {e.get('title_jp','')}")


def cmd_get(args):
    if Path(args.id).name!=args.id or ':' in args.id:
        raise ValueError('条目 ID 无效')
    p = os.path.join(GAMES, args.id + '.json')
    if not os.path.exists(p):
        print('找不到: ' + args.id); sys.exit(1)
    print(json.dumps(json.load(open(p, encoding='utf-8')), ensure_ascii=False, indent=2))


def normalize(text):
    return ''.join(unicodedata.normalize('NFKC',str(text)).casefold().split())


def evidence(e, query):
    """Keep negative evidence (notes) separate from identity matches."""
    q = normalize(query)
    if not q:
        return []
    hits=[]
    def consider(field,value,kind,source=None):
        if not value:
            return
        norm=normalize(value)
        if q in norm or (field in ('alias','title_jp','title_cn','dlsite','steam') and len(norm)>=3 and norm in q):
            hits.append(dict(field=field,value=value,polarity=kind,source=source))
    for k in ('id','title_cn','title_jp','dev'):
        consider(k,e.get(k),'identity')
    for value in e.get('aliases',[]):
        consider('alias',value,'keyword')
    for k,value in (e.get('ids') or {}).items():
        consider(k,value,'identity')
    for item in e.get('lookup',[]):
        field=item['type']
        if field=='keyword':
            default='keyword'
        elif field=='note':
            default='unverified'
        else:
            default='supports' if e.get('status')=='verified' else 'unverified'
        kind=item.get('polarity',default)
        consider(field,item.get('value') or item.get('url'),kind,item.get('source') or item.get('url'))
    return hits


def match(e, q):
    return bool(evidence(e,q))


def search(query):
    return [dict(e,matched=hits) for e in load_all() if (hits:=evidence(e,query))]


def drafts(action='list',id='',query='',finding='',url='',polarity='unverified',base=None):
    path=Path(base or ROOT)/'lookup-drafts.private.json'
    data=json.loads(path.read_text(encoding='utf8')) if path.exists() else {}
    if action=='list':
        return list(data.values())
    if action=='remove':
        if id not in data:
            raise ValueError('草稿不存在')
        del data[id]
        result=dict(removed=id)
    elif action=='save':
        if id and id not in data:
            raise ValueError('草稿不存在')
        if not query.strip() or polarity not in ('supports','excludes','unverified') or (url and not url.startswith('https://')):
            raise ValueError('请提供原始线索、有效判断和可选的 HTTPS 来源')
        id=id or uuid.uuid4().hex
        result=data[id]=dict(id=id,query=query,finding=finding,url=url,polarity=polarity,updated=str(datetime.date.today()))
    else:
        raise ValueError('草稿操作无效')
    tmp=path.with_suffix('.'+uuid.uuid4().hex)
    tmp.write_text(json.dumps(data,ensure_ascii=False,indent=2),encoding='utf8')
    tmp.replace(path)
    return result


def cmd_draft(args):
    print(json.dumps(drafts(args.action,args.id,args.query,args.finding,args.url,args.polarity),ensure_ascii=False))


PUBLIC_FIELDS = ('id', 'title_cn', 'title_jp', 'aliases', 'ids', 'dev', 'series', 'status', 'lookup', 'sources')


def contribute(entry, base=None):
    """Validate a whitelist-only public entry and stage it as a contribution draft. Never edits lookup/games."""
    if not isinstance(entry, dict):
        raise ValueError('entry 应为对象')
    extra = set(entry) - set(PUBLIC_FIELDS) - {'updated'}
    if extra:
        raise ValueError('包含非公开字段: ' + ', '.join(sorted(extra)))
    cid = entry.get('id', '')
    if not isinstance(cid, str) or not re.fullmatch('[a-z0-9-]+', cid):
        raise ValueError('id 只能是小写字母、数字和连字符')
    if os.path.exists(os.path.join(GAMES, cid + '.json')):
        raise ValueError('同名公共条目已存在，请直接编辑后提 PR')
    clean = {
        'id': cid,
        'title_cn': entry.get('title_cn', ''),
        'title_jp': entry.get('title_jp', '') or '',
        'aliases': list(entry.get('aliases') or []),
        'ids': {k: (entry.get('ids') or {}).get(k) for k in ('dlsite', 'steam', 'itch')},
        'dev': entry.get('dev', '') or '',
        'series': entry.get('series'),
        'status': entry.get('status') or 'pending',
        'lookup': [],
        'sources': list(entry.get('sources') or []),
        'updated': datetime.date.today().isoformat(),
    }
    if not all(isinstance(x, str) and x.strip() for x in clean['aliases']):
        raise ValueError('aliases 应为文本列表')
    if not all(isinstance(x, str) and re.match(r'^https?://[^\s]+$', x) and '@' not in x.split('/')[2] for x in clean['sources']):
        raise ValueError('sources 应为 http(s) 链接')
    if len(clean['sources']) > 20:
        raise ValueError('sources 过多')
    for it in entry.get('lookup') or []:
        if not isinstance(it, dict):
            raise ValueError('lookup 项应为对象')
        clean['lookup'].append({k: it[k] for k in ('type', 'value', 'url', 'polarity', 'source') if k in it})
    errs = validate_entry(clean, cid + '.json')
    if errs:
        raise ValueError('校验失败: ' + '; '.join(errs))
    folder = Path(base or ROOT) / 'lookup-contributions'
    folder.mkdir(parents=True, exist_ok=True)
    target = folder / (cid + '.json')
    tmp = target.with_suffix('.' + uuid.uuid4().hex)
    tmp.write_text(json.dumps(clean, ensure_ascii=False, indent=1), encoding='utf8')
    tmp.replace(target)
    return dict(ok=True, id=cid, path=str(target), entry=clean,
                note='已保存为待提交草稿；核对公开字段后再复制到 lookup/games/ 并提交 PR，不会自动公开')


def cmd_contribute(args):
    raw = sys.stdin.read() if args.file == '-' else open(args.file, encoding='utf-8').read()
    print(json.dumps(contribute(json.loads(raw)), ensure_ascii=False, indent=1))


def cmd_find(args):
    hits = search(args.query)
    if not hits:
        print('[]')
        return
    print(json.dumps(hits, ensure_ascii=False, indent=1))


def cmd_validate(args):
    bad = 0
    entries = load_all()
    for fn in os.listdir(GAMES):
        if not fn.endswith('.json'):
            continue
        e = json.load(open(os.path.join(GAMES, fn), encoding='utf-8'))
        errs = validate_entry(e, fn)
        if errs:
            bad += 1
            print(f'[x] {fn}: ' + '; '.join(errs))
    print(f'lookup 校验: {len(entries)} 条, {bad} 条有问题')
    sys.exit(1 if bad else 0)


def cmd_add(args):
    e = json.load(open(args.file, encoding='utf-8'))
    if not re.fullmatch('[a-z0-9-]+',e.get('id','')):
        print('缺 id'); sys.exit(1)
    e.setdefault('updated', datetime.date.today().isoformat())
    errs = validate_entry(e, e['id'] + '.json')
    if errs:
        print('校验失败: ' + '; '.join(errs)); sys.exit(1)
    os.makedirs(GAMES, exist_ok=True)
    json.dump(e, open(os.path.join(GAMES, e['id'] + '.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    print('已写入', e['id'])


def main():
    try:
        sys.stdout.reconfigure(encoding='utf-8')
    except Exception:
        pass
    ap = argparse.ArgumentParser()
    sub = ap.add_subparsers(dest='cmd', required=True)
    sub.add_parser('list')
    p = sub.add_parser('get'); p.add_argument('id')
    p = sub.add_parser('find'); p.add_argument('query')
    sub.add_parser('validate')
    d=sub.add_parser('draft')
    d.add_argument('action',choices=['list','save','remove'])
    for key in ('id','query','finding','url'):
        d.add_argument('--'+key,default='')
    d.add_argument('--polarity',default='unverified')
    p = sub.add_parser('add'); p.add_argument('file')
    p = sub.add_parser('contribute'); p.add_argument('file')
    a = ap.parse_args()
    {'draft':cmd_draft,'contribute':cmd_contribute,'list': cmd_list, 'get': cmd_get, 'find': cmd_find, 'validate': cmd_validate, 'add': cmd_add}[a.cmd](a)


if __name__ == '__main__':
    main()
