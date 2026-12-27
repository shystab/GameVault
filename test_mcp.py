import json, os, shutil, sys, subprocess, tempfile
from pathlib import Path
from unittest.mock import patch

# Use only synthetic cards and studios; never copy the owner's private library.
_BOOTSTRAP=tempfile.TemporaryDirectory(prefix='.mcp-bootstrap-',dir=str(Path(__file__).resolve().parent))
os.environ['GAMEVAULT_VAULT_BASE']=_BOOTSTRAP.name
import vault, versions

def check():
    assert versions.compare('1.03','v1.3') is False
    assert versions.compare('v1.03','1.10') is True
    assert versions.compare('0.47D','1.0') is None
    with patch('versions.requests.get',side_effect=versions.requests.Timeout):
        versions.run(vault,vault.argparse.Namespace(check=True,dry_run=True))
    library=Path(vault.BASE)/'fixture-library'
    folder=library/'MCP 虚构作品'
    folder.mkdir(parents=True)
    (folder/'play.exe').write_bytes(b'fixture')
    vault.GAL=str(library)
    vault.write(vault.CONFIG,{'games_dir':str(library),'extra_roots':[str(library)]})
    seed=vault.edit_card('create',patch={'title_cn':'MCP 虚构作品','title_jp':'Fictional MCP',
                                        'dev':'Fixture Studio'},manual=True,
                         binding={'path':str(folder),'exe':'play.exe','size_mb':0.0})
    vault.cmd_export(None)
    vault.write(Path(vault.BASE)/'aliases.json',{'aliases':{}})
    studios=Path(vault.BASE)/'studios'
    studios.mkdir(exist_ok=True)
    vault.write(studios/'fixture.json',dict(id='fixture',name_cn='虚构工作室',name_jp='Fixture',
                                           type='company',aliases=[],desc='',
                                           homepage='',links={}))
    with tempfile.TemporaryDirectory(dir=vault.BASE) as tmp:
        shutil.copytree(Path(vault.CARDS),Path(tmp)/'cards')
        shutil.copytree(studios,Path(tmp)/'studios')
        vault.write(Path(tmp)/'aliases.json',{'aliases':{}})
        code="""import mcp_server as m,sys
from pathlib import Path
v=m.vault
base=Path(sys.argv[1])
(base/'ui').mkdir()
v.write(base/'groups.json',dict(version=1,groups=[]))
v.write(base/'aliases.json',v.read(v.BASE/'aliases.json'))
v.BASE=base
v.ROOT=str(base)
v.CARDS=str(base/'cards')
v.ASSETS=str(base/'assets')
m.main()"""
        proc=subprocess.Popen([sys.executable,'-X','utf8','-c',code,tmp,seed['id']],stdin=subprocess.PIPE,stdout=subprocess.PIPE,text=True,encoding='utf8')
        def request(method,**params):
            print(json.dumps(dict(jsonrpc='2.0',id=1,method=method,params=params)),file=proc.stdin,flush=True)
            return json.loads(proc.stdout.readline())['result']
        def call(tool,error=False,**args):
            result=request('tools/call',name=tool,arguments=args)
            assert result['isError']==error,(tool,result)
            if not error:
                return json.loads(result['content'][0]['text'])
        try:
            request('initialize')
            names=request('tools/list')['tools']
            tools={x['name'] for x in names}
            assert len(tools)==22 and len(tools)==len(names),sorted(tools)
            assert {'vault_card','vault_studio','vault_group','find_game','lookup_draft','lookup_contribute'}<tools
            assert not tools&{'vault_fill','lookup_find','group_create','group_list'}
            cid=seed['id']
            for key in ['vault_stats','vault_doctor','vault_versions','vault_list','vault_validate','vault_export','lookup_validate']:
                call(key)
            missing=call('vault_missing')
            assert missing and all({'id','title_cn','status','gaps'}<=set(x) and x['gaps'] for x in missing)
            assert any('rating' in x['gaps'] or 'links' in x['gaps'] for x in missing)
            for key in ['vault_identify','card_alias_resolve','vault_get']:
                call(key,id=cid)
            assert call('vault_query',limit=1)['total']>=1
            assert call('find_game',query='Steam: 12345')[-1]['next_tool']=='steam_probe'
            call('vault_identify',True,id='../invalid')
            assert call('find_game',query='5149970',steam=False,dlsite=False)[0]['matched'][0]['field']=='note'
            assert call('find_game',query='Ｅlectronic　Store',steam=False,dlsite=False)[0]['id']=='3c-store'
            for _ in range(2):
                rows=call('lookup_record',card_id=cid,query='fixture',finding='temporary test')
                assert len(rows)==1
            call('lookup_record',True,card_id=cid,query='fixture',finding='test',url='file:///x')
            call('vault_export')
            assert next(c for c in vault.read(vault.Path(tmp)/'ui/cards.json') if c['id']==cid)['clues']==rows
            saved=call('lookup_record',action='edit',card_id=cid,key=rows[0]['key'],query='fixture',finding='revised')
            assert not call('lookup_record',action='remove',card_id=cid,key=saved[0]['key'])
            assert call('find_game',query='5149970',dlsite=False,steam=False)[0]['matched'][0]['polarity']=='excludes'
            draft=call('lookup_draft',action='save',query='只有一张截图')
            assert call('lookup_draft',action='list')==[draft]
            call('lookup_draft',action='remove',id=draft['id'])
            call('lookup_draft',True,action='save',query=123)
            created=call('vault_card',action='create',patch={'title_cn':'MCP 新卡'})
            assert created['id'].startswith('work-') and created['status']=='draft'
            preview=call('vault_card',action='edit',id=created['id'],patch={'notes':'预览'},dry_run=True)
            assert preview['dry_run'] and preview['diff']['notes']['new']=='预览'
            assert not vault.read(vault.Path(tmp)/'cards'/(created['id']+'.json')).get('notes')
            after=call('vault_card',action='edit',id=created['id'],patch={'notes':'已保存'},expected=preview['revision'])
            assert after['diff']['notes']['new']=='已保存'
            from PIL import Image
            import base64, io
            buf=io.BytesIO()
            Image.new('RGB',(600,400),(40,80,120)).save(buf,'PNG')
            covered=call('vault_card',action='edit',id=created['id'],cover=base64.b64encode(buf.getvalue()).decode(),expected=after['revision'])
            assert covered['changed'] and covered['assets']['cover']
            call('vault_card',True,action='edit',id=created['id'],cover=123)
            call('vault_list',True,status='bogus')
            call('vault_list',True,extra='x')
            call('dlsite_probe',True,rj='bad')
            call('steam_probe',True,appid='abc')
            call('vault_card',True,action='edit',id='missing',patch={'notes':'x'})
            call('find_game',query='游戏',dlsite=False,steam=False)
            call('lookup_get',id=next((Path(__file__).resolve().parent/'lookup/games').glob('*.json')).stem)
            firms=call('vault_studio')
            assert len(firms)==1 and all('gaps' in x and 'type' in x for x in firms)
            firm=call('vault_studio',id='fixture')
            updated=call('vault_studio',id='fixture',expected=firm['revision'],patch={'desc':'test profile'})
            assert updated['desc']=='test profile' and call('vault_studio',id='fixture')['desc']=='test profile'
            call('vault_studio',True,id='fixture',expected=firm['revision'],patch={'desc':'stale'})
            assert call('vault_group',action='list')==[]
            assert call('vault_group',action='create',name='测试')[0]['name']=='测试'
            call('vault_group',action='rename',id='测试',name='改名')
            assert call('vault_group',action='set_color',id='改名',color='#112233')[0]['color']=='#112233'
            for action in ['add_game','remove_game']:
                call('vault_group',action=action,id='改名',card_id=cid)
            call('vault_group',True,action='add_game',id='不存在',card_id=cid)
            call('vault_group',True,action='list',bad='x')
            assert call('vault_group',action='delete',id='改名')==[]
            contrib=call('lookup_contribute',entry={'id':'test-contribution','title_cn':'测试条目','status':'pending',
                'lookup':[{'type':'keyword','value':'test'}]})
            assert contrib['ok'] and contrib['id']=='test-contribution' and vault.Path(contrib['path']).is_file()
            assert 'lookup-contributions' in contrib['path']
            call('lookup_contribute',True,entry={'id':'erewhon','title_cn':'x','status':'pending','lookup':[{'type':'keyword','value':'x'}]})
            call('lookup_contribute',True,entry={'id':'test-two','title_cn':'x','notes':'private','lookup':[{'type':'keyword','value':'x'}]})
            call('lookup_contribute',True,entry={'id':'Bad_ID','title_cn':'x','status':'pending','lookup':[{'type':'keyword','value':'x'}]})
            print('MCP OK',len(names))
        finally:
            proc.stdin.close()
            proc.wait(timeout=5)

if __name__=='__main__':check()
