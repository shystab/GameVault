"""Common card operations for the desktop, CLI and MCP."""
import base64
import copy
import hashlib
import io
import json
import tempfile
import uuid
from pathlib import Path
from urllib.parse import urlsplit

TEXT = set('title_cn title_jp dev publisher release desc notes studio_id series_id version_local version_latest duplicate_of lookup_id status'.split())
LISTS = set('aliases genres langs platforms sources developers publishers'.split())
ROWS = {'dlcs','releases','credits'}
EDITABLE = TEXT | LISTS | ROWS | {'links','rating','sales','update_available'}
ACTIONS = ['create','edit','archive','restore','undo']


def revision(c):
    return hashlib.sha256(json.dumps(c,sort_keys=True,ensure_ascii=False).encode()).hexdigest()


def history(v,cid):
    return v.BASE/'.history'/(revision(cid)+'.json')


def blank():
    return dict(id='work-'+uuid.uuid4().hex, title_cn='', title_jp='', dev='', publisher='',
                release='', platforms=[], genres=[], langs=[], rating=None, sales=None,
                desc='', links={}, sources=[], assets={'cover':'','shots':[]},
                local_path='', exe='', local=[], status='draft', notes='')


def valid_url(value):
    u = urlsplit(value)
    return u.scheme in ('http','https') and u.hostname and not u.username


def validate(v,c,keys):
    for k in keys:
        x=c.get(k)
        if k in TEXT and not (isinstance(x,str) or (x is None and k in ('studio_id','series_id','duplicate_of','lookup_id','version_local','version_latest'))):
            raise ValueError(k+' 应为文本')
        if k in LISTS and (not isinstance(x,list) or not all(isinstance(i,str) and i.strip() for i in x)):
            raise ValueError(k+' 应为文本列表')
        if k in ROWS and (not isinstance(x,list) or not all(isinstance(i,dict) for i in x)):
            raise ValueError(k+' 应为对象列表')
    if not (c.get('title_cn') or '').strip():
        raise ValueError('请填写标题')
    if c['status'] not in ('verified','draft','pending','needs-review','ignored'):
        raise ValueError('状态无效')
    if c['status']=='verified':
        for k in ('title_jp','dev','desc','sources'):
            if not c.get(k):
                raise ValueError('已核对名片缺少 '+k)
    for key,table in [('studio_id','studios'),('series_id','series'),('lookup_id','lookup/games')]:
        if c.get(key) and c[key] not in {p.stem for p in (v.BASE/table).glob('*.json')}:
            raise ValueError(key+' 不存在')
    if c.get('duplicate_of') and (c['duplicate_of']==c['id'] or c['duplicate_of'] not in v.card_ids()):
        raise ValueError('主作品无效')
    for k in ('rating','sales'):
        x=c.get(k)
        if k in keys and x is not None and (type(x) not in (int,float) or not 0<=x<1e15 or (k=='rating' and x>5)):
            raise ValueError(k+' 数值无效')
    if 'update_available' in keys and type(c.get('update_available')) not in (type(None),bool):
        raise ValueError('更新标记无效')
    if 'links' in keys and (not isinstance(c['links'],dict) or any(not isinstance(u,str) or not valid_url(u) for u in c['links'].values())):
        raise ValueError('平台网址无效')
    if 'sources' in keys and not all(valid_url(u) for u in c['sources']):
        raise ValueError('来源网址无效')
    if 'releases' in keys and not all(r.get('platform') for r in c['releases']):
        raise ValueError('发行记录缺少平台')
    if any(not isinstance(r.get('title',''),str) for r in c.get('dlcs',[])):
        raise ValueError('DLC 格式无效')
    for row in [c,*c.get('releases',[])]:
        for credit in row.get('credits',[]):
            if not isinstance(credit,dict) or credit.get('role') not in ('developer','publisher') or credit.get('studio_id') not in {p.stem for p in (v.BASE/'studios').glob('*.json')}:
                raise ValueError('厂商或角色无效')


def images(v,c,remote,cover,append,manual=False):
    """Use new filenames so failed downloads and undo never destroy old pictures."""
    from PIL import Image,ImageOps
    warnings=[]
    dest=Path(v.ASSETS)/c['id']
    if dest.resolve()!=dest or (dest/'thumb').is_symlink():
        raise ValueError('图片目录无效')
    with tempfile.TemporaryDirectory(dir=v.BASE) as temp:
        staged=[]
        def prepare(url=None, is_cover=False):
            key=uuid.uuid4().hex
            if url is not None:
                if not valid_url(url):
                    raise ValueError('图片链接无效')
                data=v.download_image(url,str(Path(temp)/key))
            else:
                data=io.BytesIO(base64.b64decode(cover,validate=True))
            path=Path(temp)/(key+'-image.webp')
            with Image.open(data) as im:
                if im.width*im.height>36000000:
                    raise ValueError('图片过大')
                if is_cover and not manual:
                    if max(im.size)<=480 and min(im.size)<=300:
                        raise ValueError("封面是缩略图，请使用原图或在编辑页手动上传")
                    name=assets.get('cover')
                    if name and Path(name).name==name and (dest/name).is_file():
                        try:
                            with Image.open(dest/name) as previous:
                                if im.width*im.height < previous.width*previous.height*.85:
                                    warnings.append(f"新图 {im.width}×{im.height} 小于原图 {previous.width}×{previous.height}，如效果不佳可撤销")
                        except OSError:
                            pass
                image=ImageOps.exif_transpose(im).convert('RGB')
                image.save(path,quality=94)
                image.thumbnail((480,720))
                thumb=Path(temp)/(key+'-small.webp')
                image.save(thumb,quality=84)
            staged.extend([(path,dest/path.name),(thumb,dest/'thumb'/path.name)])
            return path.name
        assets=c['assets']
        if cover or remote.get('cover'):
            assets['cover']=prepare(None if cover else remote['cover'],True)
        if remote.get('shots'):
            assets['shots']=(assets.get('shots',[]) if append else [])+[prepare(u) for u in remote['shots']]
        for src,out in staged:
            out.parent.mkdir(parents=True,exist_ok=True)
            src.replace(out)
    return warnings


def change(v,action,id='',patch=None,*,expected=None,dry_run=False,manual=False,
           cover=None,binding=None,append_shots=False):
    if action not in ACTIONS or type(dry_run)!=bool:
        raise ValueError('名片操作无效')
    if action=='create':
        if id:
            raise ValueError('新名片自动分配 ID')
        old=blank()
        id=old['id']
    else:
        if id not in v.card_ids():
            raise ValueError('请提供准确名片 ID')
        old=v.load_card(id)
    if expected and revision(old)!=expected:
        raise ValueError('名片已被修改，请刷新后重试')
    if not isinstance(patch if patch is not None else {},dict):
        raise ValueError('patch 应为对象')
    patch=copy.deepcopy(patch or {})
    c=copy.deepcopy(old)
    log=history(v,id)
    stack=v.read(log) if log.exists() else []
    remote=patch.pop('_assets',{})
    if not isinstance(remote,dict) or (remote and manual) or (remote.get('shots') and not isinstance(remote['shots'],list)):
        raise ValueError('图片参数无效')
    if action not in ('create','edit') and (patch or remote or cover or binding):
        raise ValueError('该操作不能附带修改')
    if action=='undo':
        if not stack:
            raise ValueError('没有可撤销的版本')
        c=stack.pop()
        if c['id']!=id:
            raise ValueError('历史版本不匹配')
    elif action in ('archive','restore'):
        c['archived']=action=='archive'
    else:
        if manual and 'locked_fields' in patch:
            locks=patch.pop('locked_fields')
            if not isinstance(locks,list) or set(locks)-EDITABLE-{'assets'}:
                raise ValueError('锁定字段无效')
            c['locked_fields']=locks
        if set(patch)-EDITABLE:
            raise ValueError('不支持写入 '+str(set(patch)-EDITABLE))
        if binding is not None and (not isinstance(binding,dict) or set(binding)-{'path','exe','size_mb'}):
            raise ValueError('本地副本参数无效')
        if not manual:
            extra=({'assets'} if remote or cover else set())|({'local','local_path','exe'} if binding else set())
            blocked=(set(patch)|extra) & set(old.get('locked_fields',[]))
            if blocked:
                raise ValueError('用户已锁定 '+', '.join(sorted(blocked)))
        for primary,expanded in [('dev','developers'),('publisher','publishers')]:
            if primary in patch and expanded in old and expanded not in patch and old.get(primary)!=patch[primary]:
                raise ValueError('请同时更新 '+expanded+'，避免旧厂商关系残留')
        for k,value in patch.items():
            if k in LISTS|ROWS and isinstance(value,dict):
                if set(value)-{'add','remove'} or not all(isinstance(x,list) for x in value.values()):
                    raise ValueError('列表操作使用 add / remove 数组')
                rows=[x for x in c.get(k,[]) if x not in value.get('remove',[])]
                for x in value.get('add',[]):
                    if x not in rows:
                        rows.append(x)
                c[k]=rows
            elif k=='links' and isinstance(value,dict):
                links=c.setdefault('links',{})
                for label,url in value.items():
                    if url:
                        links[label]=url
                    else:
                        links.pop(label,None)
            else:
                c[k]=value
        if binding:
            c['local']=list(v.copies(c))
            if not any(Path(x['path'])==Path(binding['path']) for x in c['local']):
                c['local'].append(binding)
            if not c.get('local_path'):
                c.update(local_path=binding['path'],exe=binding['exe'],size_mb=binding['size_mb'])
        if 'dev' in patch and 'studio_id' not in patch and old.get('studio_id') and c['dev']!=old.get('dev'):
            if 'studio_id' in old.get('locked_fields',[]) and not manual:
                raise ValueError('开发商实体已锁定')
            c['studio_id']=None
        validate(v,c,patch)
    if not manual and action=='undo' and any(old.get(k)!=c.get(k) for k in ['locked_fields','local','local_path','exe',*old.get('locked_fields',[])]):
        raise ValueError('撤销会改变已锁字段，请从桌面撤销')
    diff={k:{'old':old.get(k),'new':c.get(k)} for k in c.keys()|old.keys() if old.get(k)!=c.get(k)}
    result=dict(id=id,changed=False,diff=diff,dry_run=dry_run,images_pending=bool(remote or cover),revision=revision(old))
    if dry_run or not (diff or remote or cover):
        return result
    if remote or cover:
        result["warnings"]=images(v,c,remote,cover,append_shots,manual)
    v.ensure_dirs()
    if action!='create':
        if revision(v.load_card(id))!=revision(old):
            raise ValueError('保存期间数据有变，请重试')
        if action!='undo':
            stack.append(old)
        log.parent.mkdir(exist_ok=True)
        v.write(log,stack[-20:])
    c['updated']=v.now()
    v.write(Path(v.card_path(id)),c)
    v.cmd_export(None)
    result.update(changed=True,revision=revision(c),images_pending=False,status=c['status'],assets=c.get('assets'))
    return result


def change_gallery(v,id,add=None,remove=None,cover=None,expected=None,order=None,replace=None):
    """Add/remove user screenshots or pick a screenshot as cover, with history and thumbnails."""
    from PIL import Image, ImageOps
    if id not in v.card_ids():
        raise ValueError('请提供准确名片 ID')
    old=v.load_card(id)
    if expected and revision(old)!=expected:
        raise ValueError('名片已被修改，请刷新后重试')
    add=add or [];remove=remove or []
    if not isinstance(add,list) or not isinstance(remove,list) or len(add)>16 or len(remove)>40:
        raise ValueError('图片数量无效')
    c=copy.deepcopy(old); assets=c.setdefault('assets',{'cover':'','shots':[]})
    shots=list(assets.get('shots') or [])
    if order is not None:
        if not isinstance(order,list) or sorted(order)!=sorted(shots):
            raise ValueError('截图顺序与现有画廊不符')
        shots=order
    if replace is not None and (replace not in shots or len(add)!=1 or remove):
        raise ValueError('请选择要替换的一张截图')
    if cover and cover!=assets.get('cover') and cover not in shots:
        raise ValueError('封面来源无效')
    for name in remove:
        if not isinstance(name,str) or name not in shots:
            raise ValueError('截图不存在')
    dest=Path(v.ASSETS)/id
    if dest.resolve()!=dest or (dest/'thumb').is_symlink():
        raise ValueError('图片目录无效')
    staged=[];new_names=[]
    with tempfile.TemporaryDirectory(dir=v.BASE) as temp:
        for value in add:
            if not isinstance(value,str) or not 0<len(value)<=11000000:
                raise ValueError('单张图片需小于 8 MB')
            try:
                data=io.BytesIO(base64.b64decode(value,validate=True))
                key=uuid.uuid4().hex
                path=Path(temp)/(key+'-image.webp')
                with Image.open(data) as im:
                    if im.width*im.height>36000000:
                        raise ValueError('图片过大')
                    image=ImageOps.exif_transpose(im).convert('RGB')
                    image.save(path,quality=94)
                    image.thumbnail((480,720))
                    thumb=Path(temp)/(key+'-small.webp')
                    image.save(thumb,quality=84)
            except ValueError:
                raise
            except Exception:
                raise ValueError('图片无效，请使用 PNG、JPEG 或 WebP') from None
            staged.extend([(path,dest/path.name),(thumb,dest/'thumb'/path.name)])
            new_names.append(path.name)
        remaining=[s for s in shots if s not in remove]
        if len(remaining)+len(new_names)-int(replace is not None)>40:
            raise ValueError('截图最多保留 40 张')
        if replace is not None:
            remaining[remaining.index(replace)]=new_names.pop()
        assets['shots']=remaining+new_names
        # Gallery membership is independent of the selected cover file.
        if revision(v.load_card(id))!=revision(old):
            raise ValueError('名片已被修改，请刷新后重试')
        if cover:
            assets['cover']=cover
        for src,out in staged:
            out.parent.mkdir(parents=True,exist_ok=True)
            src.replace(out)
    log=history(v,id)
    stack=v.read(log) if log.exists() else []
    stack.append(old)
    log.parent.mkdir(exist_ok=True)
    v.write(log,stack[-20:])
    c['updated']=v.now()
    v.write(Path(v.card_path(id)),c)
    v.cmd_export(None)
    return dict(id=id,revision=revision(c),assets=c['assets'])

def firms(cards,studios):
    """Use explicit names or unambiguous exact matches. Never split legacy strings."""
    by_id={row['id']:row for row in studios}
    index={}
    for row in studios:
        for key in [row['id'],row.get('name_cn'),row.get('name_jp'),*row.get('aliases',[])]:
            if key:
                index.setdefault(key.strip().casefold(),set()).add(row['id'])
        row.update(works=[],roles={})
    for card in cards:
        card['companies']=[]
        def add(sid,role,label=None):
            if not sid and label:
                key=label.strip().casefold()
                matches=index.get(key,set())
                sid=next(iter(matches)) if len(matches)==1 else 'name-'+revision(key)[:20]
                if sid not in by_id:
                    row=dict(id=sid,name_cn=label,works=[],roles={})
                    by_id[sid]=row
                    studios.append(row)
            row=by_id.get(sid)
            if not row:
                return
            link=dict(id=sid,role=role)
            if link not in card['companies']:
                card['companies'].append(link)
            if card.get('archived') or card['status']=='ignored':
                return
            if card['id'] not in row['works']:
                row['works'].append(card['id'])
            ids=row['roles'].setdefault(role,[])
            if card['id'] not in ids:
                ids.append(card['id'])
        if card.get('studio_id'):
            add(card['studio_id'],'developer')
        elif not card.get('developers'):
            add(None,'developer',card.get('dev'))
        for role,field,legacy in [('developer','developers',None),('publisher','publishers',card.get('publisher'))]:
            for name in card.get(field) or ([legacy] if legacy else []):
                add(None,role,name)
        for item in [card,*card.get('releases',[])]:
            for credit in item.get('credits',[]):
                add(credit['studio_id'],credit['role'])
    for row in studios:
        row['card_count']=len(row['works'])
