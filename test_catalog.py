"""Run writes against disposable paths, including the negative cases."""
import base64
import io
import tempfile
from contextlib import ExitStack
from pathlib import Path
from unittest.mock import patch

from PIL import Image
import vault


def rejects(fn,*args,**kw):
    try:
        fn(*args,**kw)
    except (ValueError,RuntimeError):
        return
    raise AssertionError('unexpected write')


def check():
    with tempfile.TemporaryDirectory(dir=vault.BASE) as tmp,ExitStack() as stack:
        root=Path(tmp)
        for key,path in [('BASE',root),('ROOT',str(root)),('CARDS',str(root/'cards')),('ASSETS',str(root/'assets'))]:
            stack.enter_context(patch.object(vault,key,path))
        change=vault.edit_card
        original=dict(title_cn='Example',publishers=['A','B'],developers=['B','C'],locked_fields=['title_cn'])
        preview=change('create',patch=original,manual=True,dry_run=True)
        assert preview['dry_run'] and not vault.card_ids()
        rejects(change,'create',patch={'title_cn':'missing source','status':'verified'})
        assert not vault.card_ids()
        img=io.BytesIO()
        Image.new('RGB',(40,20)).save(img,'PNG')
        result=change('create',patch=original,manual=True,cover=base64.b64encode(img.getvalue()).decode())
        cid=result['id']
        old=vault.load_card(cid)
        assert not vault.copies(old)
        assert (root/'assets'/cid/'thumb'/old['assets']['cover']).is_file()
        firms=vault.read(root/'ui/studios.json')
        assert len(firms)==3 and all(x['card_count']==1 for x in firms)
        assert len(next(x for x in firms if x['name_cn']=='B')['roles'])==2
        rejects(change,'edit',cid,{'title_cn':'overwrite','notes':'partial'})
        rejects(change,'edit',cid,{'exe':'not-allowed'})
        rejects(change,'edit',cid,{'rating':8})
        rejects(change,'edit',cid,{'links':{'steam':'file:///x'}})
        with patch.object(vault,'download_image',side_effect=RuntimeError('offline')):
            rejects(change,'edit',cid,{'notes':'failed','_assets':{'shots':['https://example.org/image']}})
        assert vault.load_card(cid)==old
        assert (root/'assets'/cid/old['assets']['cover']).is_file()
        change('edit',cid,{'aliases':{'add':['ABC','ABC']}})
        assert vault.load_card(cid)['aliases']==['ABC']
        rejects(change,'edit',cid,{'notes':'stale'},expected=result['revision'])
        change('undo',cid)
        assert not vault.load_card(cid).get('aliases')
        change('archive',cid)
        assert vault.load_card(cid)['archived']
        change('restore',cid)
        assert not vault.load_card(cid)['archived']
        rejects(change,'edit',cid,{},binding=dict(path=str(root/'games'/'Demo'),bad=1),manual=True)
        change('edit',cid,{},manual=True,binding=dict(path=str(root/'games'/'Demo'),exe='demo.exe',size_mb=2.5))
        bound=vault.load_card(cid)
        assert [x['exe'] for x in vault.copies(bound)]==['demo.exe'] and bound['local_path']==str(root/'games'/'Demo')
        from catalog import change_gallery
        photo=base64.b64encode(img.getvalue()).decode()
        g=change_gallery(vault,cid,add=[photo,photo])
        first,second=g["assets"]["shots"]
        g=change_gallery(vault,cid,cover=first,order=[second,first],expected=g["revision"])
        assert g["assets"]["shots"]==[second,first]
        g=change_gallery(vault,cid,remove=[first],expected=g["revision"])
        assert g["assets"]["cover"]==first and g["assets"]["shots"]==[second]
        g=change_gallery(vault,cid,replace=second,add=[photo],expected=g["revision"])
        assert second not in g["assets"]["shots"] and len(g["assets"]["shots"])==1
        rejects(change,'edit',cid,{},cover=photo)
        with patch.object(vault,'download_image',return_value=io.BytesIO(img.getvalue())):
            rejects(change,'edit',cid,{'_assets':{'cover':'https://example.org/mini.png'}})
        print('Catalog OK')


if __name__=='__main__':
    check()
