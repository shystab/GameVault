# -*- coding: utf-8 -*-
"""
GameVault CLI — AI 可调用的游戏名片工具
用法:  python vault.py <command> [args]

命令:
  scan                        扫描 已配置的游戏目录，为未建档的游戏生成 pending 名片
  list [--status S] [--json]  列出名片
  get <id>                    查看单张名片（JSON）
  upsert <id> --file patch.json   按 JSON 合并字段（也可 --set key=jsonvalue）
  assets <id> --cover URL [--shot URL ...]   下载图片到 assets/<id>/
  missing                     列出还没有 verified 的名片
  validate                    校验所有名片
  export                      聚合所有名片到 ui/cards.json
  stats                       统计
"""
import os
import re
import sys
import json
import time
import shutil
import datetime
import argparse
import collections
import urllib.parse
import requests

from pathlib import Path
import uuid
import versions
import catalog
import research
# Tests and embedders may redirect the entire Vault before importing this module.
# Normal desktop/CLI behaviour is unchanged when the variable is absent.
BASE = (Path(os.environ['GAMEVAULT_VAULT_BASE']).resolve() if os.environ.get('GAMEVAULT_VAULT_BASE')
        else Path(sys.executable if getattr(sys,'frozen',False) else __file__).resolve().parent)
ROOT = str(BASE)
CONFIG = BASE/'config.local.json'
def library_root():
    if CONFIG.exists():
        return json.loads(CONFIG.read_text(encoding='utf-8-sig')).get('games_dir','')
    return ''

CARDS = os.path.join(ROOT, 'cards')
ASSETS = os.path.join(ROOT, 'assets')
GAL = library_root()

# 不作为游戏扫描的目录
EXCLUDE_DIRS = {'archive', 'Cheat Engine', '_备份', '_解包临时', '_资料', '压缩包', '解包资源'}
EXCLUDE_PREFIX = ('【REDACTED】',)
# 非游戏 exe
EXE_SKIP = {'unitycrashhandler64.exe', 'notification_helper.exe', 'unins000.exe', 'uninstall.exe',
            'uninstaller.exe', 'vcredist_x86.exe', 'vcredist_x64.exe', 'dxsetup.exe'}

PATCH_REQUIRED = ['id', 'title_cn', 'title_jp', 'dev', 'release', 'platforms', 'genres',
                  'langs', 'desc', 'links', 'sources', 'assets', 'local_path', 'status']

try:
    sys.stdout.reconfigure(encoding='utf-8')
except Exception:
    pass


def now():
    return datetime.datetime.now().strftime('%Y-%m-%d %H:%M')


def today():
    return datetime.date.today().isoformat()


def ensure_dirs():
    os.makedirs(CARDS, exist_ok=True)
    os.makedirs(ASSETS, exist_ok=True)


def card_path(cid):
    if not cid or Path(cid).name != cid or ':' in cid or cid in ('.','..'):
        raise ValueError('非法名片 ID')
    return os.path.join(CARDS, cid + '.json')


def resolve_id(arg):
    """精确匹配；找不到时按子串/标题匹配（唯一才返回）"""
    target = aliases().get(arg, arg)
    if arg not in card_ids() and target in card_ids():
        return target
    if arg in card_ids():
        return arg
    ensure_dirs()
    hits = []
    for fn in os.listdir(CARDS):
        if not fn.endswith('.json'):
            continue
        cid = fn[:-5]
        if arg.lower() in cid.lower():
            hits.append(cid)
            continue
        try:
            c = json.load(open(os.path.join(CARDS, fn), encoding='utf-8'))
            if arg.casefold() in [a.casefold() for a in c.get('aliases',[])] or arg.lower() in (c.get('title_cn', '') + ' ' + c.get('title_jp', '')).lower():
                hits.append(cid)
        except Exception:
            pass
    if len(hits) == 1:
        print(f'[resolve] {arg} -> {hits[0]}', file=sys.stderr)
        return hits[0]
    if len(hits) > 1:
        print('匹配到多张: ' + ', '.join(hits[:8]), file=sys.stderr)
    return arg


def load_card(cid):
    if not isinstance(cid,str) or Path(cid).name!=cid or ':' in cid:
        return None
    p = card_path(cid)
    if not os.path.exists(p):
        return None
    with open(p, encoding='utf-8') as f:
        return json.load(f)


def _san(obj):
    if isinstance(obj, str):
        try:
            obj.encode('utf-8')
            return obj
        except UnicodeEncodeError:
            return obj.encode('utf-8', 'ignore').decode('utf-8')
    if isinstance(obj, list):
        return [_san(x) for x in obj]
    if isinstance(obj, dict):
        return {k: _san(v) for k, v in obj.items()}
    return obj


def save_card(card):
    ensure_dirs()
    card['updated'] = now()
    card = _san(card)
    p = card_path(card['id'])
    tmp = p + '.tmp'
    with open(tmp, 'w', encoding='utf-8') as f:
        json.dump(card, f, ensure_ascii=False, indent=1)
    os.replace(tmp, p)


def all_cards():
    ensure_dirs()
    out = []
    for fn in sorted(os.listdir(CARDS)):
        if fn.endswith('.json'):
            try:
                out.append(json.load(open(os.path.join(CARDS, fn), encoding='utf-8')))
            except Exception as e:
                print(f'[warn] 读取失败 {fn}: {e}')
    return out


def safe_id(name):
    s = re.sub(r'[\\/:*?"<>|]', '_', name).strip().strip('.')
    return s[:80] or 'game'


def split_title(folder):
    """'多娜多娜（ドーナドーナ）' -> ('多娜多娜', 'ドーナドーナ')"""
    m = re.match(r'^(.*?)[（(]([^（）()]+)[）)]\s*$', folder)
    if m:
        return m.group(1).strip(), m.group(2).strip()
    return folder.strip(), ''


def find_exe(folder):
    best = None
    best_size = -1
    for root, dirs, files in os.walk(folder):
        depth = root[len(folder):].count(os.sep)
        if depth > 4:
            dirs[:] = []
            continue
        for fn in files:
            if not fn.lower().endswith('.exe'):
                continue
            if fn.lower() in EXE_SKIP:
                continue
            p = os.path.join(root, fn)
            try:
                sz = os.path.getsize(p)
            except OSError:
                continue
            if sz > best_size:
                best, best_size = p, sz
    return best


def folder_size(folder):
    total = 0
    for root, dirs, files in os.walk(folder):
        for fn in files:
            try:
                total += os.path.getsize(os.path.join(root, fn))
            except OSError:
                pass
    return total


# ---------------- scan ----------------
def config_data():
    if not CONFIG.exists():
        return {}
    try:
        data = read(CONFIG)
    except Exception:
        return {}
    return data if isinstance(data, dict) else {}


def _valid_root(path):
    p = Path(path).resolve()
    return p.is_dir() and p != BASE and p != p.parent and p not in BASE.parents and BASE not in p.parents


def extra_roots():
    roots = []
    for row in config_data().get('extra_roots') or []:
        try:
            p = Path(row).resolve()
        except (OSError, ValueError):
            continue
        if _valid_root(p) and p not in roots:
            roots.append(p)
    return roots


def library_roots():
    roots = []
    if GAL:
        p = Path(GAL).resolve()
        if p.is_dir():
            roots.append(p)
    for p in extra_roots():
        if p not in roots:
            roots.append(p)
    return roots


def set_library(folder):
    global GAL
    path = Path(folder).resolve(strict=True)
    if not folder or not _valid_root(path):
        raise ValueError('请选择游戏库目录，不要选择磁盘根目录或应用目录')
    cfg = config_data()
    previous = cfg.get('games_dir')
    if previous and previous != str(path):
        try:
            old = Path(previous).resolve()
            if _valid_root(old) and old != path:
                extras = [Path(x).resolve() for x in cfg.get('extra_roots') or [] if Path(x).is_dir()]
                if old not in extras:
                    extras.append(old)
                cfg['extra_roots'] = [str(p) for p in extras]
        except (OSError, ValueError):
            pass
    cfg['games_dir'] = str(path)
    write(CONFIG, cfg)
    GAL = str(path)


def add_extra_root(folder):
    """Allow launching cards outside the active library root without rescanning."""
    path = Path(folder).resolve(strict=True)
    if not _valid_root(path):
        raise ValueError('无效的游戏目录')
    cfg = config_data()
    roots = [Path(x).resolve() for x in cfg.get('extra_roots') or [] if Path(x).is_dir()]
    if not any(path == r for r in roots):
        roots.append(path)
    cfg['extra_roots'] = [str(p) for p in roots]
    write(CONFIG, cfg)


def cmd_scan(args):
    if getattr(args,'folder',None):
        set_library(args.folder)
    if not GAL or not Path(GAL).is_dir():
        raise ValueError('请先运行 python vault.py scan "游戏库目录"')
    ensure_dirs()
    registered = {Path(x['path']) for c in all_cards() for x in copies(c) if x.get('path')}
    created = updated = skipped = 0
    for name in sorted(os.listdir(GAL)):
        full = os.path.join(GAL, name)
        if not os.path.isdir(full) or Path(full).resolve()!=Path(full) or Path(full)==BASE or Path(full) in BASE.parents:
            continue
        if name in EXCLUDE_DIRS or name.startswith(EXCLUDE_PREFIX):
            skipped += 1
            continue
        if Path(full) in registered:
            continue
        cid = safe_id(name)
        existing = load_card(cid)
        exe = find_exe(full)
        if existing:
            if existing.get('local_path') and Path(existing['local_path']) != Path(full):
                skipped += 1
                continue
            if existing.get('local') or existing.get('exe'):
                continue
            # 只同步本地字段，不动 AI 填写的元数据
            changed = False
            if existing.get('local_path') != full:
                existing['local_path'] = full
                changed = True
            if exe and existing.get('exe') != os.path.relpath(exe, full):
                existing['exe'] = os.path.relpath(exe, full)
                changed = True
            if changed:
                save_card(existing)
                updated += 1
            continue

        cn, jp = split_title(name)
        card = {
            'id': cid,
            'title_cn': cn,
            'title_jp': jp,
            'dev': '',
            'publisher': '',
            'release': '',
            'platforms': [],
            'genres': [],
            'langs': [],
            'rating': None,
            'sales': None,
            'desc': '',
            'links': {},
            'sources': [],
            'assets': {'cover': '', 'shots': []},
            'local_path': full,
            'exe': os.path.relpath(exe, full) if exe else '',
            'size_mb': round(folder_size(full) / 1048576, 1),
            'status': 'pending',
            'notes': '',
        }
        save_card(card)
        created += 1
    print(f'scan 完成: 新建 {created} 张, 更新 {updated} 张, 跳过 {skipped} 个非游戏目录')


# ---------------- guided import ----------------
IMPORT_FIELDS = {'title_cn', 'title_jp', 'dev', 'developers', 'publisher', 'publishers',
                 'release', 'genres', 'langs', 'platforms', 'aliases', 'desc', 'notes',
                 'rating', 'links', 'sources'}


def registered_paths():
    out = {}
    for c in all_cards():
        for x in copies(c):
            if not x.get('path'):
                continue
            try:
                out[Path(x['path']).resolve()] = c['id']
            except OSError:
                continue
    return out


def import_candidates(folder):
    """List first-level folders under a candidate library root without writing anything."""
    if not isinstance(folder, str) or not folder:
        raise ValueError('请选择游戏库目录')
    root = Path(folder).resolve(strict=True)
    if not _valid_root(root):
        raise ValueError('请选择游戏库目录，不要选择磁盘根目录或应用目录')
    registered = registered_paths()
    items = []
    skipped = 0
    with os.scandir(root) as entries:
        rows = sorted(entries, key=lambda e: e.name.lower())
    for entry in rows:
        if not entry.is_dir(follow_symlinks=False):
            continue
        full = Path(entry.path).resolve()
        if full.parent != root:
            continue
        name = entry.name
        if name in EXCLUDE_DIRS or name.startswith(EXCLUDE_PREFIX):
            skipped += 1
            continue
        cn, jp = split_title(name)
        items.append(dict(path=str(full), folder=str(full), name=name,
                          title_cn=cn, title_jp=jp, id=safe_id(name),
                          registered=registered.get(full)))
    return dict(root=str(root), total=len(items), skipped=skipped, items=items)


def probe_import_path(path):
    """Inspect a game folder or a chosen executable without changing the library."""
    if not isinstance(path, str) or not path:
        raise ValueError('请选择游戏文件夹或可执行文件')
    raw = Path(path)
    if not raw.exists():
        raise ValueError('路径不存在')
    chosen_exe = None
    if raw.is_file():
        if raw.suffix.lower() != '.exe':
            raise ValueError('请选择 .exe 可执行文件或游戏文件夹')
        chosen_exe = raw.resolve()
        folder = chosen_exe.parent
    else:
        folder = raw.resolve()
    if not folder.is_dir() or folder == BASE or folder in BASE.parents or BASE in folder.parents:
        raise ValueError('不能导入应用目录或盘符根目录')
    if folder == folder.parent:
        raise ValueError('请选择游戏文件夹，而不是磁盘根目录')
    if chosen_exe is not None:
        exe = chosen_exe
    else:
        exe = find_exe(str(folder))
    name = folder.name
    cn, jp = split_title(name)
    registered = registered_paths().get(folder)
    return dict(path=path, folder=str(folder), name=name, hints=research.hints(folder), title_cn=cn, title_jp=jp,
                exe=str(Path(exe).relative_to(folder)) if exe else '',
                exe_name=Path(exe).name if exe else '',
                size_mb=round(folder_size(str(folder)) / 1048576, 1),
                id=safe_id(name), registered=registered,
                excluded=name in EXCLUDE_DIRS or name.startswith(EXCLUDE_PREFIX))


def import_game(path, root=None, patch=None, cover=None):
    """Create one pending card for a local game folder (or exe), optionally with cover."""
    info = probe_import_path(path)
    if info['registered']:
        raise ValueError('这部作品已经在收藏中')
    folder = Path(info['folder'])
    if root:
        root_path = Path(root).resolve(strict=True)
        if not _valid_root(root_path) or root_path not in folder.parents:
            raise ValueError('所选目录不包含这部作品')
        if not GAL or Path(GAL).resolve() != root_path:
            set_library(str(root_path))
    roots = library_roots()
    if not any(r in folder.parents for r in roots):
        parent = folder.parent
        try:
            if not GAL or not Path(GAL).is_dir():
                set_library(str(parent))
            else:
                add_extra_root(str(parent))
        except (ValueError, OSError) as exc:
            raise ValueError('无法登记游戏目录：请使用批量导入并选择游戏所在的文件夹') from exc
    rel = folder.relative_to(next(r for r in library_roots() if r in folder.parents))
    if rel.parts[0] in EXCLUDE_DIRS or rel.parts[0].startswith(EXCLUDE_PREFIX):
        raise ValueError('这个目录被排除在游戏库之外')
    if patch is None:
        patch = {}
    if not isinstance(patch, dict) or set(patch) - IMPORT_FIELDS:
        invalid = sorted(set(patch) - IMPORT_FIELDS) if isinstance(patch, dict) else []
        raise ValueError('导入字段无效' + ('：' + '、'.join(invalid) if invalid else ''))
    if cover is not None and (not isinstance(cover, str) or not cover):
        raise ValueError('封面数据无效')
    for k in ('title_cn', 'title_jp', 'dev', 'publisher', 'release', 'desc', 'notes'):
        if k in patch and (not isinstance(patch[k], str) or len(patch[k]) > (4000 if k == 'desc' else 500)):
            raise ValueError('字段格式错误: ' + k)
    if 'title_cn' in patch and not patch['title_cn'].strip():
        raise ValueError('请填写标题')
    patch = json.loads(json.dumps(patch, ensure_ascii=False))
    for k in ('title_cn', 'title_jp', 'dev', 'release', 'desc', 'notes'):
        if k in patch:
            patch[k] = patch[k].strip()
    base_id = safe_id(folder.name)
    cid = base_id
    n = 2
    while os.path.exists(card_path(cid)):
        cid = f'{base_id}-{n}'
        n += 1
    base = {
        'id': cid,
        'title_cn': patch.get('title_cn') or info['title_cn'] or folder.name,
        'title_jp': patch.get('title_jp', info['title_jp']),
        'dev': '', 'publisher': '', 'release': '', 'platforms': [], 'genres': [],
        'langs': [], 'rating': None, 'sales': None, 'desc': '', 'links': {},
        'sources': [], 'assets': {'cover': '', 'shots': []},
        'local_path': info['folder'], 'exe': info['exe'], 'size_mb': info['size_mb'],
        'status': 'pending', 'notes': '',
    }
    save_card(base)
    try:
        remaining = {k: v for k, v in patch.items() if not (k == 'title_cn' and v == base['title_cn'])
                     and not (k == 'title_jp' and v == base['title_jp'])}
        if remaining or cover:
            edit_card('edit', cid, remaining, manual=True, cover=cover)
        cmd_export(None)
    except Exception:
        try:
            os.remove(card_path(cid))
        except OSError:
            pass
        raise
    card = load_card(cid)
    card['revision'] = catalog.revision(card)
    return dict(id=cid, card=card, created=True)


# ---------------- list ----------------
def cmd_list(args):
    cards = all_cards()
    if args.status:
        cards = [c for c in cards if c.get('status') == args.status]
    if args.json:
        print(json.dumps(cards, ensure_ascii=False, indent=1))
        return
    print(f'{"状态":<10} {"名称":<34} {"开发商":<18} {"中文":<6} id')
    print('-' * 100)
    for c in cards:
        langs = ','.join(c.get('langs') or [])
        cn = '值' if ('简中' in langs or '繁中' in langs or '中文' in langs) else ''
        print(f'{c.get("status", ""):<10} {str(c.get("title_cn", ""))[:32]:<34} '
              f'{str(c.get("dev", ""))[:16]:<18} {cn:<6} {c["id"]}')


# ---------------- get ----------------
def cmd_get(args):
    args.id = resolve_id(args.id)
    c = load_card(args.id)
    if not c:
        print('找不到名片: ' + args.id)
        sys.exit(1)
    print(json.dumps(c, ensure_ascii=False, indent=2))


# ---------------- upsert ----------------
def deep_merge(a, b):
    for k, v in b.items():
        if isinstance(v, dict) and isinstance(a.get(k), dict):
            deep_merge(a[k], v)
        else:
            a[k] = v
    return a


def cmd_upsert(args):
    args.id = resolve_id(args.id)
    c = load_card(args.id)
    if not c:
        print('找不到名片: ' + args.id)
        sys.exit(1)
    patch = {}
    if args.file:
        with open(args.file, encoding='utf-8') as f:
            patch = json.load(f)
        if 'id' in patch and patch['id'] != args.id:
            print('patch 里的 id 与参数不一致，拒绝写入')
            sys.exit(1)
        patch.pop('id', None)
    for kv in args.set or []:
        if '=' not in kv:
            print('--set 需要 key=value: ' + kv)
            sys.exit(1)
        k, v = kv.split('=', 1)
        try:
            patch[k] = json.loads(v)
        except Exception:
            patch[k] = v
    if args.status:
        patch['status'] = args.status
    print(edit_card('edit',args.id,patch))


def edit_card(*args,**kwargs):
    return catalog.change(sys.modules[__name__],*args,**kwargs)


# ---------------- assets ----------------
IMG_EXT = {'image/jpeg': '.jpg', 'image/png': '.png', 'image/webp': '.webp', 'image/gif': '.gif'}


def download_image(url, dst_base):
    r = requests.get(url, headers={'User-Agent': 'Mozilla/5.0', 'Referer': url},
                     timeout=40, stream=True)
    r.raise_for_status()
    ctype = (r.headers.get('Content-Type') or '').split(';')[0].strip().lower()
    data = r.content
    if len(data) < 3000:
        raise RuntimeError(f'文件太小 ({len(data)} bytes)')
    if ctype not in IMG_EXT:
        # 有些站返回 octet-stream，按魔数判断
        if data[:3] == b'\xff\xd8\xff':
            ctype = 'image/jpeg'
        elif data[:8] == b'\x89PNG\r\n\x1a\n':
            ctype = 'image/png'
        elif data[:4] == b'RIFF' and data[8:12] == b'WEBP':
            ctype = 'image/webp'
        elif data[:6] in (b'GIF87a', b'GIF89a'):
            ctype = 'image/gif'
        else:
            raise RuntimeError(f'不是图片 content-type={ctype} head={data[:8].hex()}')
    p = dst_base + IMG_EXT[ctype]
    with open(p, 'wb') as f:
        f.write(data)
    return p


def cmd_assets(args):
    args.id = resolve_id(args.id)
    c = load_card(args.id)
    if not c:
        print('找不到名片: ' + args.id)
        sys.exit(1)
    print(edit_card('edit',args.id,{'_assets':dict(cover=args.cover,shots=args.shot)},append_shots=True))


# ---------------- missing / validate ----------------
# ---------------- fill（一条龙） ----------------
def cmd_fill(args):
    """从 stdin 或 --file 读一个 JSON（含 _assets: {cover, shots}），一次完成：
    合并字段 -> 下载图片 -> 校验 -> 导出"""
    args.id = resolve_id(args.id)
    c = load_card(args.id)
    if not c:
        print('找不到名片: ' + args.id)
        sys.exit(1)
    raw = ''
    if args.file and args.file != '-':
        raw = open(args.file, encoding='utf-8').read()
    else:
        data = sys.stdin.buffer.read()
        for enc in ('utf-8-sig', 'utf-8', 'gbk'):
            try:
                raw = data.decode(enc)
                break
            except Exception:
                continue
    patch = json.loads(raw)
    print(edit_card('edit',args.id,patch))


def cmd_card(args):
    patch=read(Path(args.file)) if args.file else {}
    result=edit_card(args.action,args.id,patch,dry_run=args.dry_run)
    print(json.dumps(result,ensure_ascii=False))


def cmd_thumbs(args):
    """为每张图生成 480px 宽的 webp 缩略图（assets/<id>/thumb/）"""
    try:
        from PIL import Image
    except Exception as e:
        print('需要 Pillow:', e)
        sys.exit(1)
    width = args.width or 480
    n = 0
    for c in all_cards():
        a = c.get('assets') or {}
        files = ([a.get('cover')] if a.get('cover') else []) + list(a.get('shots') or [])
        if not files:
            continue
        src_dir = os.path.join(ASSETS, c['id'])
        dst_dir = os.path.join(src_dir, 'thumb')
        os.makedirs(dst_dir, exist_ok=True)
        for f in files:
            src = os.path.join(src_dir, f)
            if not os.path.exists(src):
                continue
            dst = os.path.join(dst_dir, os.path.splitext(f)[0] + '.webp')
            try:
                im = Image.open(src).convert('RGB')
                if im.width > width:
                    im = im.resize((width, int(im.height * width / im.width)), Image.LANCZOS)
                im.save(dst, 'WEBP', quality=80, method=4)
                n += 1
            except Exception as e:
                print('thumb fail', c['id'], f, e)
    print(f'生成缩略图 {n} 张')


def doctor_report():
    """结构化体检结果：{ok,total,issues:[...]}"""
    import collections
    ensure_dirs()
    issues = integrity()
    cards = []
    for fn in sorted(os.listdir(CARDS)):
        if not fn.endswith('.json'):
            continue
        try:
            cards.append(json.load(open(os.path.join(CARDS, fn), encoding='utf-8')))
        except Exception as e:
            issues.append(f'坏 JSON: {fn}: {e}')
    moji = re.compile(r'[ÃÂãæåéèç]|�')
    for c in cards:
        for k in ('title_cn', 'title_jp', 'dev', 'publisher', 'desc', 'notes'):
            v = c.get(k) or ''
            if isinstance(v, str) and moji.search(v):
                issues.append(f'疑似乱码 {c["id"]}.{k}: {v[:40]}')
        if c.get('status') == 'verified':
            for k in ('title_cn', 'title_jp', 'dev', 'desc', 'sources'):
                if not c.get(k):
                    issues.append(f'verified 缺 {k}: {c["id"]}')
            a = c.get('assets') or {}
            for f in ([a.get('cover')] if a.get('cover') else []) + list(a.get('shots') or []):
                if not os.path.exists(os.path.join(ASSETS, c['id'], f)):
                    issues.append(f'图片缺失 {c["id"]}/{f}')
        sid = c.get('studio_id')
        if sid and not os.path.exists(os.path.join(ROOT, 'studios', sid + '.json')):
            issues.append(f'studio 文件缺失 {sid} ({c["id"]})')
        lp = c.get('local_path')
        if lp and not os.path.exists(lp):
            issues.append(f'本地路径不存在 {c["id"]}: {lp}')

    # 重复：同一个平台 ID 出现在多张卡（已用 duplicate_of 标记的跳过）
    dup_of = {c['id']: c.get('duplicate_of') for c in cards}
    seen = collections.defaultdict(list)
    for c in cards:
        for r in c.get('releases') or []:
            if r.get('platform_id'):
                seen[(r.get('platform'), r['platform_id'])].append(c['id'])
    for k, ids in seen.items():
        rem = [i for i in ids if dup_of.get(i) not in ids]
        if len(rem) > 1:
            issues.append(f'重复作品 {k}: ' + ' / '.join(ids))
    return {'ok': not issues, 'total': len(cards), 'issues': issues}


def cmd_doctor(args):
    """体检：坏 JSON、疑似乱码、缺图、重复作品、社团缺失、本地路径失效"""
    r = doctor_report()
    if r['ok']:
        print(f'体检通过: {r["total"]} 张名片, 0 个问题')
        return
    print(f'体检: {r["total"]} 张名片, {len(r["issues"])} 个问题')
    for i in r['issues']:
        print('  -', i)
    return 1


def cmd_identify(args):
    """从本地目录里的文件找线索：steam_appid.txt / app.info / package.json / System.json / readme / .url"""
    cid = resolve_id(args.id)
    c = load_card(cid)
    if not c:
        print('找不到名片: ' + args.id); sys.exit(1)
    base = c.get('local_path') or ''
    print('名片:', cid)
    print('目录:', base)
    if not os.path.isdir(base):
        print('  (本地路径不存在)')
        return
    hints = list(research.hints(base).items())
    for root, dirs, files in os.walk(base):
        depth = root[len(base):].count(os.sep)
        if depth > 4:
            dirs[:] = []
            continue
        for fn in files:
            low = fn.lower()
            p = os.path.join(root, fn)
            try:
                if low == 'steam_appid.txt':
                    hints.append(('steam_appid', open(p, encoding='utf-8', errors='ignore').read().strip()))
                elif low == 'app.info':
                    lines = [x.strip() for x in open(p, encoding='utf-8', errors='ignore').read().splitlines() if x.strip()]
                    hints.append(('app.info', lines[:3]))
                elif low == 'package.json':
                    try:
                        j = json.load(open(p, encoding='utf-8'))
                        hints.append(('package.json', f"name={j.get('name')} version={j.get('version')}"))
                    except Exception:
                        pass
                elif low == 'system.json':
                    try:
                        j = json.load(open(p, encoding='utf-8'))
                        hints.append(('System.json', f"gameTitle={j.get('gameTitle')}"))
                    except Exception:
                        pass
                elif low.startswith('readme') and low.endswith('.txt'):
                    txt = open(p, encoding='utf-8', errors='ignore').read(400)
                    if txt.strip():
                        hints.append(('readme:' + fn, txt.strip().splitlines()[:4]))
                elif low.endswith('.url'):
                    hints.append(('.url:' + fn, open(p, encoding='utf-8', errors='ignore').read(200).strip()))
                elif low.endswith('.exe'):
                    hints.append(('exe', fn))
            except Exception:
                pass
    seen = set()
    for k, v in hints:
        key = (k, str(v))
        if key in seen:
            continue
        seen.add(key)
        if isinstance(v, list):
            print(f'  [{k}] ' + ' | '.join(str(x) for x in v[:4])[:240])
        else:
            print(f'  [{k}] {str(v)[:200]}')


def cmd_missing(args):
    cards = [c for c in all_cards() if c.get('status') in ('pending', 'draft', 'needs-review')]
    for c in cards:
        print(f'{c.get("status"):<12} {c["id"]}')
    print(f'共 {len(cards)} 张待处理（pending/draft/needs-review）')


def validate_report():
    """结构化校验结果：{ok,total,problems:[{id,errors}],integrity:[...]}"""
    cards = all_cards()
    problems = []
    for c in cards:
        errs = []
        for k in PATCH_REQUIRED:
            if k not in c:
                errs.append(f'缺字段 {k}')
        if c.get('status') == 'verified':
            if not c.get('title_jp'):
                errs.append('verified 但缺 title_jp')
            if not c.get('dev'):
                errs.append('verified 但缺 dev')
            if not c.get('desc'):
                errs.append('verified 但缺 desc')
            if not c.get('sources'):
                errs.append('verified 但缺 sources')
            cover = (c.get('assets') or {}).get('cover')
            if cover and not os.path.exists(os.path.join(ASSETS, c['id'], cover)):
                errs.append('cover 文件不存在: ' + cover)
        sid = c.get('studio_id')
        if sid and not os.path.exists(os.path.join(ROOT, 'studios', sid + '.json')):
            errs.append('studio 不存在: ' + sid)
        for r in c.get('releases') or []:
            if not r.get('platform'):
                errs.append('release 缺 platform')
        if errs:
            problems.append({'id': c['id'], 'errors': errs})
    errors = integrity()
    return {'ok': not problems and not errors, 'total': len(cards),
            'problems': problems, 'integrity': errors}


def cmd_validate(args):
    r = validate_report()
    for p in r['problems']:
        print(f'[x] {p["id"]}: ' + '; '.join(p['errors']))
    for error in r['integrity']:
        print(error)
    bad = len(r['problems']) + len(r['integrity'])
    print(f'校验完成: {r["total"]} 张, {bad} 张有问题')
    return int(bool(bad))





def read(path):
    return json.loads(path.read_text(encoding='utf-8-sig'))


def write(path, data):
    tmp = path.with_suffix('.'+uuid.uuid4().hex)
    tmp.write_bytes(json.dumps(data, ensure_ascii=False, indent=1).encode('utf8'))
    tmp.replace(path)


def card_ids():
    return {p.stem for p in Path(CARDS).glob('*.json')}


def aliases():
    return read(BASE/'aliases.json')['aliases'] if (BASE/'aliases.json').exists() else {}


def groups():
    return read(BASE/'groups.json')['groups'] if (BASE/'groups.json').exists() else []


def integrity():
    ids = card_ids()
    errors = [f'名片 ID 不一致 {i}' for i in ids if load_card(i)['id'] != i]
    errors.extend(f'别名无效 {a}' for a,t in aliases().items() if t not in ids or a in ids)
    seen = set()
    for g in groups():
        members = g['ids']
        if g['id'] in seen or g['name'] in seen or set(members)-ids or len(set(members)) != len(members):
            errors.append('分组异常 '+g['id'])
        seen.update([g['id'],g['name']])
    return errors


def change(action, id='', name='', color='#7ee0c3', desc='', card_id=''):
    data = groups()
    if action == 'list':
        return data
    if not all(isinstance(x,str) and len(x)<=n for x,n in
               [(id,80),(name,80),(desc,500),(color,7),(card_id,255)]):
        raise ValueError('字段类型或长度错误')
    if not re.fullmatch('#[0-9a-fA-F]{6}',color):
        raise ValueError('颜色格式错误')
    name = name.strip()
    if action in ('create','rename') and (not name or any(name in (g['name'],g['id']) for g in data)):
        raise ValueError('组名为空或重复')
    if action == 'create':
        group = dict(id=uuid.uuid4().hex,name=name,color=color,desc=desc,ids=[])
        data.append(group)
    else:
        group = next((g for g in data if id in (g['name'],g['id'])),None)
        if not group:
            raise ValueError('分组不存在')
        members = group['ids']
        if action == 'delete':
            data.remove(group)
        elif action == 'rename':
            group['name'] = name
        elif action == 'set_color':
            group['color'] = color
        elif action in ('add_game','remove_game') and card_id in card_ids():
            if action == 'add_game' and card_id not in members:
                members.append(card_id)
            elif action == 'remove_game' and card_id in members:
                members.remove(card_id)
        else:
            raise ValueError('操作或名片无效')
    group['updated'] = now()
    write(BASE/'groups.json',dict(version=1,groups=data))
    (BASE/'ui').mkdir(exist_ok=True)
    write(BASE/'ui/groups.json',data)
    return data


def cmd_group(a):
    op = {'add':'create','remove':'delete'}.get(a.action,a.action.replace('-','_'))
    if op in ('add_game','remove_game'):
        a.card_id = resolve_id(a.card_id)
    print(json.dumps(change(op,**{k:v for k,v in vars(a).items() if k not in ('cmd','action')}),ensure_ascii=False))


def paths(item):
    roots = library_roots()
    if not roots or not item.get('path'):
        return None,None
    folder = Path(item['path']).resolve()
    if not folder.is_dir():
        return None,None
    root = next((r for r in roots if r in folder.parents), None)
    if root is None:
        return None,None
    rel = folder.relative_to(root)
    if rel.parts[0] in EXCLUDE_DIRS or rel.parts[0].startswith(EXCLUDE_PREFIX):
        return None,None
    exe = (folder/(item.get('exe') or '')).resolve()
    valid = folder in exe.parents and exe.suffix.lower()=='.exe' and exe.is_file()
    return folder,exe if valid else None


def copies(c):
    return c.get('local') or ([dict(path=c['local_path'],exe=c.get('exe'),size_mb=c.get('size_mb'))] if c.get('local_path') else [])


def record_clue(cid,query='',finding='',url='',action='add',key='',polarity='unverified'):
    if action not in ('add','edit','remove','list') or polarity not in ('supports','excludes','unverified'):
        raise ValueError('无效线索操作')
    if action in ('remove','list'):
        query=finding='skip'
    if cid not in card_ids() or not all(isinstance(x,str) and len(x)<=n for x,n in
            [(query,250),(finding,1500),(url,2048),(key,64)]) or not query.strip() or not finding.strip():
        raise ValueError('线索字段无效')
    if url:
        parsed = urllib.parse.urlsplit(url)
        if parsed.scheme!='https' or not parsed.hostname or parsed.username:
            raise ValueError('证据链接需要 HTTPS')
    path = BASE/'clues.private.json'
    data = read(path) if path.exists() else {}
    rows = data.setdefault(cid,[])
    new = dict(query=query.strip(),finding=finding.strip(),url=url,polarity=polarity)
    if action=='add':
        if not any(all(row.get(k,'unverified')==v for k,v in new.items()) for row in rows):
            rows.append(dict(new,updated=now()))
    elif action!='list':
        pos=next((i for i,row in enumerate(rows) if catalog.revision(row)==key),None)
        if pos is None:
            raise ValueError('记录已变更，请刷新')
        if action=='edit':
            rows[pos]=dict(new,updated=now())
        else:
            rows.pop(pos)
    if action!='list':
        write(path,data)
        cmd_export(None)
    return [dict(row,key=catalog.revision(row)) for row in rows]


def card_gaps(c):
    """Missing fields that an Agent can fill; status is reported separately."""
    gaps=[]
    if c.get('status') in ('pending','draft','needs-review'):
        gaps.append('status')
    if not c.get('title_jp'): gaps.append('title_jp')
    if not (c.get('dev') or c.get('developers') or c.get('studio_id')): gaps.append('dev')
    if not c.get('release'): gaps.append('release')
    if c.get('rating') is None: gaps.append('rating')
    if not c.get('desc'): gaps.append('desc')
    if not c.get('langs'): gaps.append('langs')
    if not c.get('genres'): gaps.append('genres')
    if not any((c.get('links') or {}).values()): gaps.append('links')
    assets=c.get('assets') or {}
    if not assets.get('cover'): gaps.append('cover')
    if not assets.get('shots'): gaps.append('shots')
    return gaps


def missing_report():
    rows=[]
    for c in all_cards():
        gaps=card_gaps(c)
        if gaps:
            rows.append(dict(id=c['id'],title_cn=c.get('title_cn',''),status=c.get('status',''),gaps=gaps))
    rows.sort(key=lambda r:(-len(r['gaps']), r['id']))
    return rows


def studio_gaps(row):
    gaps=[]
    if not row.get('desc'): gaps.append('desc')
    if not row.get('homepage'): gaps.append('homepage')
    if not (row.get('links') or {}) and not row.get('homepage'): gaps.append('links')
    if not row.get('logo'): gaps.append('logo')
    return gaps


def studio_profile(id=None, expected=None, patch=None):
    folder=BASE/'studios'
    paths=[p for p in folder.glob('*.json') if not p.is_symlink() and p.resolve().parent==folder]
    if id is None and patch is None:
        out=[]
        for p in paths:
            row=read(p)
            out.append(dict({k:v for k,v in row.items() if k in ('id','name_cn','name_jp','name','type')},gaps=studio_gaps(row)))
        return out
    for path in paths:
        row=read(path)
        if row['id']==id and not id.startswith('name-'):
            break
    else:
        raise ValueError('请选择已有的独立厂商')
    if patch is not None:
        if expected!=catalog.revision(row):
            raise ValueError('资料已更新，请刷新后重试')
        if not isinstance(patch,dict) or set(patch)-{'desc','homepage','logo','links'}:
            raise ValueError('无效的厂商字段')
        def url(value):
            if not isinstance(value,str) or len(value)>2048:
                raise ValueError('网址格式错误')
            u=urllib.parse.urlsplit(value)
            if u.scheme not in ('http','https') or not u.hostname or u.username:
                raise ValueError('请填写完整的 http 或 https 网址')
            return value
        if 'links' in patch:
            links=patch['links']
            if not isinstance(links,dict) or len(links)>20 or any(not k.strip() or len(k)>64 for k in links):
                raise ValueError('请检查链接名称和数量')
            row['links']={k:url(v) for k,v in links.items()}
        if 'homepage' in patch:
            row['homepage']='' if patch['homepage']=='' else url(patch['homepage'])
        if 'desc' in patch:
            if not isinstance(patch['desc'],str) or len(patch['desc'])>4000:
                raise ValueError('简介最多 4000 字')
            row['desc']=patch['desc'].strip()
        if 'logo' in patch:
            import io,base64
            from PIL import Image
            logo=patch['logo']
            if not isinstance(logo,str) or len(logo)>3000000:
                raise ValueError('标志图片过大')
            if logo:
                with Image.open(io.BytesIO(base64.b64decode(logo,validate=True)),formats=['PNG','JPEG','WEBP']) as img:
                    if img.width*img.height>16000000:
                        raise ValueError('图片尺寸过大')
                    img.thumbnail((320,320))
                    buf=io.BytesIO()
                    img.convert('RGBA').save(buf,'PNG')
                    logo=base64.b64encode(buf.getvalue()).decode()
            row['logo']=logo
        if catalog.revision(read(path))!=expected:
            raise ValueError('资料已更新，请刷新后重试')
        row['updated']=now()
        write(path,row)
        cmd_export(None)
    return dict({k:v for k,v in row.items() if k!='logo'},revision=catalog.revision(row),has_logo=bool(row.get('logo')))


def cover_ratio(cid, thumb):
    # Only inspect generated thumbnails. Old libraries can still measure the image in the UI.
    if not thumb:
        return None
    try:
        from PIL import Image
        card_path(cid)
        with Image.open(BASE/'assets'/cid/'thumb'/thumb) as im:
            return round(im.width / im.height, 5)
    except (OSError, ValueError, ImportError, ZeroDivisionError):
        return None


def cmd_export(args):
    ui = BASE/'ui'
    ui.mkdir(exist_ok=True)
    cards = all_cards()
    alt = aliases()
    archive = BASE/'clues.private.json'
    clues = read(archive) if archive.exists() else {}
    lookup = {p.stem:read(p) for p in (BASE/'lookup/games').glob('*.json')}
    for c in cards:
        i = c['id']
        c['revision']=catalog.revision(c)
        c['can_undo']=bool(read(catalog.history(sys.modules[__name__],i))) if catalog.history(sys.modules[__name__],i).exists() else False
        c['own_aliases']=c.get('aliases') or []
        for k in 'studio_id series_id version_local version_latest update_available duplicate_of notes'.split():
            c.setdefault(k,None)
        for k in ('releases','dlcs','local'):
            c.setdefault(k,[])
        c['aliases'] = sorted(set(c.get('aliases') or []) | {a for a,t in alt.items() if t==i})
        c['platforms_norm'] = sorted({'itch.io' if x=='itch' else x for x in c.get('platforms') or []})
        links = dict(c.get('links') or {})
        if 'dl' in links:
            links.setdefault('dlsite',links.pop('dl'))
        c['links_norm'] = links
        assets = c.get('assets') or {}
        def thumb(f):
            return Path(f).stem+'.webp' if f else None
        c['thumbs'] = dict(cover=thumb(assets.get('cover')),shots=list(map(thumb,assets.get('shots') or [])))
        c['cover_ratio'] = cover_ratio(i,c['thumbs']['cover'])
        c['copies'] = [dict(x,folder_ok=bool(d) and not c.get('archived') and c.get('status')!='ignored',exe_ok=bool(e) and not c.get('archived') and c.get('status')!='ignored') for x in copies(c) for d,e in [paths(x)]]
        c['clues'] = [dict(row,key=catalog.revision(row)) for row in clues.get(i,[])]
        # Prefer exact platform references over title-only clues.
        urls = set(links.values())
        matches = [v for v in lookup.values() if any(x.get('url') in urls
                   for x in v.get('lookup',[]) if x.get('type') in ('steam_app','dlsite_work','itch','official') and x.get('url'))]
        if not matches:
            matches = [v for k,v in lookup.items() if k.casefold()==i.casefold()
                       or (c.get('title_jp') and v.get('title_jp')==c['title_jp'])]
        c['lookup'] = lookup.get(c['lookup_id']) if c.get('lookup_id') else (matches[0] if len(matches)==1 else None)
        c['lookup_status'] = ('confirmed' if c.get('lookup_id') else 'suggested') if c.get('lookup') else None
    outputs = dict(cards=cards,groups=groups())
    for table,key in [('studios','studio_id'),('series','series_id')]:
        rows = outputs[table] = []
        for p in sorted((BASE/table).glob('*.json')):
            row = read(p)
            works = [c['id'] for c in cards if c.get(key)==row['id']]
            if table=="studios": row["revision"]=catalog.revision(row)
            rows.append(dict(row,works=works,card_count=len(works)))
    catalog.firms(cards,outputs['studios'])
    facets = {k:sorted({x for c in cards for x in c.get(field) or []}) for k,field in
              [('genres','genres'),('langs','langs'),('platforms','platforms_norm')]}
    facets['studios'] = [r['id'] for r in outputs['studios']]
    counts = {k:len(v) for k,v in outputs.items()}
    outputs['meta'] = dict(schema_version=2,generated_at=now(),counts=counts,facets=facets,lookup_ids=sorted(lookup))
    for key,data in outputs.items():
        write(ui/(key+'.json'),data)
    print('导出',counts)


def cmd_stats(args):
    cards = all_cards()
    by = {}
    for c in cards:
        by[c.get('status', '?')] = by.get(c.get('status', '?'), 0) + 1
    print('总数:', len(cards))
    for k, v in sorted(by.items()):
        print(f'  {k}: {v}')


def main():
    ap = argparse.ArgumentParser(prog='vault.py')
    sub = ap.add_subparsers(dest='cmd', required=True)

    sub.add_parser('scan').add_argument('folder',nargs='?')

    p = sub.add_parser('list')
    p.add_argument('--status')
    p.add_argument('--json', action='store_true')

    p = sub.add_parser('get'); p.add_argument('id')

    p = sub.add_parser('upsert')
    p.add_argument('id')
    p.add_argument('--file')
    p.add_argument('--set', action='append')
    p.add_argument('--status')

    p = sub.add_parser('assets')
    p.add_argument('id')
    p.add_argument('--cover')
    p.add_argument('--shot', action='append')

    p = sub.add_parser('fill')
    p.add_argument('id')
    p.add_argument('--file', default='-')

    sub.add_parser('missing')
    sub.add_parser('doctor')
    p = sub.add_parser('identify'); p.add_argument('id')
    p = sub.add_parser('thumbs')
    p.add_argument('--width', type=int, default=480)
    sub.add_parser('validate')
    sub.add_parser('export')
    sub.add_parser('stats')

    card = sub.add_parser('card')
    card.add_argument('action',choices=catalog.ACTIONS)
    card.add_argument('id',nargs='?',default='')
    card.add_argument('--file')
    card.add_argument('--dry-run',action='store_true')
    ver = sub.add_parser('versions')
    ver.add_argument('--check',action='store_true')
    ver.add_argument('--dry-run',action='store_true')
    group = sub.add_parser('group').add_subparsers(dest='action',required=True)
    group.add_parser('list')
    add = group.add_parser('add')
    add.add_argument('name')
    add.add_argument('--color',default='#7ee0c3')
    add.add_argument('--desc',default='')
    for action,field in [('remove',None),('rename','name'),('add-game','card_id'),('remove-game','card_id')]:
        parser = group.add_parser(action)
        parser.add_argument('id')
        if field:
            parser.add_argument(field)
    args = ap.parse_args()
    fn = {
        'versions':lambda a: versions.run(sys.modules[__name__],a), 'card':cmd_card,'group':cmd_group, 'scan': cmd_scan, 'list': cmd_list, 'get': cmd_get, 'upsert': cmd_upsert,
        'assets': cmd_assets, 'fill': cmd_fill, 'missing': cmd_missing, 'thumbs': cmd_thumbs,
        'doctor': cmd_doctor, 'identify': cmd_identify, 'validate': cmd_validate,
        'export': cmd_export, 'stats': cmd_stats,
    }[args.cmd]
    sys.exit(fn(args))


if __name__ == '__main__':
    main()
