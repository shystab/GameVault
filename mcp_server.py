# -*- coding: utf-8 -*-
"""
GameVault MCP Server（stdio, JSON-RPC 2.0, 每行一条消息）
任何支持 MCP 的 harness 都可以把它加进来，然后直接调用工具整理游戏名片。

用法:  python mcp_server.py
"""
import os
import re
import sys
import json
import importlib.util
import argparse, io, contextlib
import versions

ROOT = os.path.dirname(os.path.abspath(__file__))
TOOLS = os.path.join(ROOT, 'tools')
sys.path.insert(0, TOOLS)


def _load(name, fn):
    spec = importlib.util.spec_from_file_location(name, os.path.join(TOOLS, fn))
    m = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(m)
    return m


find = _load('find', 'find.py')
dls = _load('dls', 'dlsite_probe.py')
stm = _load('steam_probe.py', 'steam_probe.py')
spec = importlib.util.spec_from_file_location('vault', os.path.join(ROOT, 'vault.py'))
vault = importlib.util.module_from_spec(spec)
sys.modules[spec.name]=vault
spec.loader.exec_module(vault)

lookup = _load('lookup','lookup.py')
TOOL_DEFS = [vault.research.QUERY,
    {
        'name': 'find_game',
        'description': '查游戏线索：先返回 GameLookup 命中依据（matched 含字段、值与证据极性），默认再搜 DLsite 和 Steam。两个开关设 false 可离线仅查线索库。note 可能记录同名误认，不可直接认定作品。',
        'inputSchema': {'type': 'object', 'properties': {
            'query': {'type': 'string', 'description': '游戏名（原文或中文都行）'},
            'dlsite': {'type': 'boolean', 'default': True},
            'steam': {'type': 'boolean', 'default': True},
        }, 'required': ['query']},
    },
    {
        'name': 'dlsite_probe',
        'description': '抓取 DLsite 商品页（RJ号），返回 原名/社团/发售日/评分/销量/语言/类型/封面/截图/简介原文。',
        'inputSchema': {'type': 'object', 'properties': {'rj': {'type': 'string'}}, 'required': ['rj']},
    },
    {
        'name': 'steam_probe',
        'description': '抓取 Steam appid 的详情：开发商/发行商/发售/语言/类型/封面/截图/简介。',
        'inputSchema': {'type': 'object', 'properties': {'appid': {'type': 'string'}}, 'required': ['appid']},
    },
    {
        'name': 'vault_list',
        'description': '列出游戏名片。可按 status 过滤：pending / draft / verified / needs-review / ignored。',
        'inputSchema': {'type': 'object', 'properties': {'status': {'type': 'string'}}},
    },
    {
        'name': 'vault_get',
        'description': '读取一张名片的完整 JSON。id 可以是完整目录名，也可以是子串/标题。',
        'inputSchema': {'type': 'object', 'properties': {'id': {'type': 'string'}}, 'required': ['id']},
    },
    {
        'name': 'vault_missing',
        'description': '列出待补内容的名片：未完成状态（pending/draft/needs-review）或缺少关键字段（title_jp/dev/release/rating/desc/langs/genres/links/cover/shots）。每项返回 {id,title_cn,status,gaps}，按缺口多少排序，便于只补需要的卡片。',
        'inputSchema': {'type': 'object', 'properties': {}},
    },
    {
        'name': 'vault_validate',
        'description': '校验所有名片及别名/分组一致性，返回 {ok,total,problems:[{id,errors}],integrity[]}。',
        'inputSchema': {'type': 'object', 'properties': {}},
    },
]


EXTRA = {
    'vault_identify':('读取本地名片对应目录的识别线索','id'),
    'vault_versions':('检查本地版本，check 联网，dry_run 默认预览',''),
    'vault_stats':('统计名片状态',''),
    'vault_doctor':('体检名片与关联数据，返回 {ok,total,issues[]}',''),
    'vault_export':('刷新离线界面数据，返回 {ok,counts,log}',''),
    'lookup_get':('按线索 ID 获取详情','id'),
    'lookup_validate':('校验线索库',''),
    'card_alias_resolve':('按 ID、别名或唯一标题获取名片 ID','id'),
}
for tool,(desc,fields) in EXTRA.items():
    props={key:dict(type='string',description={'id':'记录 ID','card_id':'游戏名片 ID','name':'名称','query':'搜索词'}[key]) for key in fields.split()}
    if tool=='vault_versions':
        props.update(check=dict(type='boolean',description='访问官方来源'),dry_run=dict(type='boolean',description='仅预览'))
    TOOL_DEFS.append(dict(name=tool,description=desc,inputSchema=dict(type='object',properties=props,required=fields.split(),additionalProperties=False)))


TOOL_DEFS.append(dict(name='vault_group',description='管理自定义分组。list 列出；create 需 name（可选 color、desc）；rename 需 id 和 name；set_color 需 id 和 color；delete 需 id（保留作品）；add_game / remove_game 需 id（组名或 ID）与 card_id。',
    inputSchema=dict(type='object',required=['action'],additionalProperties=False,properties=dict(
        action=dict(type='string',enum=['list','create','rename','set_color','delete','add_game','remove_game']),
        id=dict(type='string',description='分组 ID 或名称'),name=dict(type='string'),color=dict(type='string',description='#RRGGBB'),
        desc=dict(type='string'),card_id=dict(type='string')))))


TOOL_DEFS.append(dict(name='vault_studio',description='无参数列出厂商（含 type 与 gaps：desc/homepage/links/logo）。传 id 读取详情，修改需同时提供 expected（读取的 revision）与 patch。links 整体替换，logo 为本地图片 base64。仅录入有依据的资料。',
    inputSchema=dict(type='object',additionalProperties=False,properties=dict(
        id=dict(type='string'),expected=dict(type='string'),patch=dict(type='object',additionalProperties=False,properties=dict(
            desc=dict(type='string'),homepage=dict(type='string'),links=dict(type='object',additionalProperties=dict(type='string')),logo=dict(type='string')))))))

TOOL_DEFS.append(dict(name='lookup_record',description='本机调查记录，默认 add。先 list 获取 key，再 edit 或 remove。添加或修改时需提供 query 和 finding。不会公开。',
    inputSchema=dict(type='object',required=['card_id'],additionalProperties=False,properties=dict(
        action=dict(type='string',enum=['add','list','edit','remove']),card_id=dict(type='string'),key=dict(type='string'),
        query=dict(type='string'),finding=dict(type='string'),url=dict(type='string'),
        polarity=dict(type='string',enum=['supports','excludes','unverified'])))))


TOOL_DEFS.append(dict(name='vault_card',description='创建、编辑、归档、恢复或撤销一张名片。创建只需 patch.title_cn。编辑用准确 ID。列表传数组整体替换，或传 {add:[],remove:[]} 局部更新。锁定字段不可修改。可用 lookup_id 关联已确认线索。封面可用 patch._assets.cover 传公开图片 URL，或顶层 cover 传本地图片 base64（PNG/JPEG/WebP）。',
    inputSchema=dict(type='object',required=['action'],additionalProperties=False,properties=dict(
        action=dict(type='string',enum=vault.catalog.ACTIONS),id=dict(type='string'),
        patch=dict(type='object',description='只填要改的字段；远程封面/截图可放 _assets.cover / _assets.shots'),
        cover=dict(type='string',description='本地封面图片 base64（PNG/JPEG/WebP，≤8MB）；也可用 patch._assets.cover 传 URL'),
        dry_run=dict(type='boolean',description='预览差异，不写入'),
        expected=dict(type='string',description='上次读取或预览的 revision')))))


TOOL_DEFS.append(dict(name='lookup_contribute',description='校验并生成一条待提交的 GameLookup 公共条目草稿，只接受公开字段（id/title_cn/title_jp/aliases/ids/dev/series/status/lookup/sources），私人字段会报错。不会写入 lookup/games 或自动公开；已有同名公共条目会被拒绝。写完提醒用户核对并提 PR。',
    inputSchema=dict(type='object',required=['entry'],additionalProperties=False,properties=dict(entry=dict(type='object')))))

TOOL_DEFS.append(dict(name='lookup_draft',description='私人调查草稿，无需名片。save 传 query，新建时不传 id，更新时传 id 和完整内容。list 列出，remove 按 id 移除。',
    inputSchema=dict(type='object',required=['action'],additionalProperties=False,properties=dict(
        action=dict(type='string',enum=['list','save','remove']),id=dict(type='string'),query=dict(type='string'),
        finding=dict(type='string'),url=dict(type='string'),polarity=dict(type='string',enum=['supports','excludes','unverified'])))))


def capture(fn,*args):
    log=io.StringIO()
    with contextlib.redirect_stdout(log):
        try:
            status=fn(*args)
        except SystemExit as e:
            status=e.code
    if status:
        raise ValueError(log.getvalue())
    return log.getvalue()


def call_tool(name, args):
    if name=='vault_studio':
        return vault.studio_profile(**(args or {}))
    args = args or {}
    if name=='vault_group':
        if set(args)-{'action','id','name','color','desc','card_id'} or any(not isinstance(v,str) for v in args.values()):
            raise ValueError('工具参数错误')
        action=args.get('action')
        if action not in ('list','create','rename','set_color','delete','add_game','remove_game'):
            raise ValueError('分组操作无效')
        kw={k:v for k,v in args.items() if k!='action'}
        if action in ('add_game','remove_game'):
            if 'card_id' not in kw or 'id' not in kw:
                raise ValueError('需要分组和名片')
            kw['card_id']=vault.resolve_id(kw['card_id'])
        return vault.change(action,**kw)
    if name in EXTRA:
        schema=next(t['inputSchema'] for t in TOOL_DEFS if t['name']==name)
        if set(schema['required'])-args.keys() or any(k not in schema['properties'] or not isinstance(v,bool if schema['properties'][k]['type']=='boolean' else str) for k,v in args.items()):
            raise ValueError('工具参数错误')
        if name=='lookup_get':
            for e in lookup.load_all():
                if e['id']==args['id']:
                    return e
            raise ValueError('线索不存在')
        if name=='lookup_validate':
            return capture(lookup.cmd_validate,None)
        if name=='card_alias_resolve':
            target=vault.resolve_id(args['id'])
            if target not in vault.card_ids():
                raise ValueError('未匹配唯一名片')
            return target
        if name=='vault_versions':
            return capture(versions.run,vault,argparse.Namespace(check=args.get('check',False),dry_run=args.get('dry_run',True)))
        if name=='vault_validate':
            return vault.validate_report()
        if name=='vault_doctor':
            return vault.doctor_report()
        if name=='vault_export':
            log=capture(vault.cmd_export,None)
            meta=vault.read(vault.BASE/'ui/meta.json')
            return dict(ok=True,counts=meta.get('counts',{}),log=log.strip())
        return capture(getattr(vault,'cmd_'+name[6:]),argparse.Namespace(**args))
    if name=='lookup_contribute':
        if set(args)!={'entry'} or not isinstance(args['entry'],dict):
            raise ValueError('工具参数错误')
        return lookup.contribute(args['entry'],base=vault.BASE)
    if name=='lookup_draft':
        if set(args)-{'action','id','query','finding','url','polarity'} or any(not isinstance(v,str) for v in args.values()):
            raise ValueError('工具参数错误')
        return lookup.drafts(base=vault.BASE,**args)
    if name == 'lookup_record':
        if set(args)-{'action','card_id','key','query','finding','url','polarity'} or any(not isinstance(v,str) for v in args.values()):
            raise ValueError('工具参数错误')
        cid = args.get('card_id')
        if cid not in vault.card_ids():
            raise ValueError('需要准确名片 ID')
        return vault.record_clue(cid,**{k:x for k,x in args.items() if k!='card_id'})
    if name == 'find_game':
        if not isinstance(args.get('query'),str) or set(args)-{'query','dlsite','steam'} or any(not isinstance(v,bool) for k,v in args.items() if k!='query'):
            raise ValueError('工具参数错误')
        return vault.research.find_game(find, lookup, **args)
    if name == 'vault_query':
        return vault.research.query(vault.all_cards(), **args)
    if name == 'dlsite_probe':
        if set(args)-{'rj'} or not isinstance(args.get('rj'),str) or not re.fullmatch(r'(?i)(RJ|VJ)\d+',args['rj'].strip()):
            raise ValueError('需要有效的 DLsite RJ/VJ 编号，例如 RJ386773')
        return dls.probe(args['rj'].strip())
    if name == 'steam_probe':
        if set(args)-{'appid'} or not isinstance(args.get('appid'),(str,int)) or isinstance(args.get('appid'),bool) or not re.fullmatch(r'\d+',str(args['appid'])):
            raise ValueError('需要有效的 Steam AppID（纯数字）')
        return stm.probe(str(args['appid']))
    if name == 'vault_list':
        if set(args)-{'status'} or ('status' in args and args['status'] not in ('pending','draft','verified','needs-review','ignored')):
            raise ValueError('status 仅支持 pending / draft / verified / needs-review / ignored')
        cards = vault.all_cards()
        st = args.get('status')
        if st:
            cards = [c for c in cards if c.get('status') == st]
        return [{'id': c['id'], 'title_cn': c.get('title_cn'), 'status': c.get('status')} for c in cards]
    if name == 'vault_get':
        cid = vault.resolve_id(args['id'])
        c = vault.load_card(cid)
        if not c:
            raise RuntimeError('找不到名片: ' + args['id'])
        return dict(c, revision=vault.catalog.revision(c))
    if name == 'vault_card':
        if set(args)-{'action','id','patch','dry_run','expected','cover'}:
            raise ValueError('不支持此参数')
        if 'cover' in args and not isinstance(args['cover'],str):
            raise ValueError('cover 需为 base64 字符串')
        return vault.edit_card(**args)
    if name == 'vault_missing':
        return vault.missing_report()
    if name == 'vault_validate':
        return vault.validate_report()
    raise RuntimeError('unknown tool: ' + name)


def send(obj):
    sys.stdout.write(json.dumps(obj, ensure_ascii=False) + '\n')
    sys.stdout.flush()


def main():
    for line in sys.stdin:
        line = line.strip()
        if not line:
            continue
        try:
            req = json.loads(line)
        except Exception:
            continue
        mid = req.get('id')
        method = req.get('method', '')
        if method == 'initialize':
            send({'jsonrpc': '2.0', 'id': mid, 'result': {
                'protocolVersion': '2024-11-05',
                'capabilities': {'tools': {}},
                'serverInfo': {'name': 'gamevault', 'version': '0.2.0'},
            }})
        elif method.startswith('notifications/'):
            continue
        elif method == 'tools/list':
            send({'jsonrpc': '2.0', 'id': mid, 'result': {'tools': TOOL_DEFS}})
        elif method == 'tools/call':
            params = req.get('params') or {}
            try:
                import io, contextlib
                buf = io.StringIO()
                with contextlib.redirect_stdout(buf):
                    res = call_tool(params.get('name'), params.get('arguments'))
                text = json.dumps(res, ensure_ascii=False)
                send({'jsonrpc': '2.0', 'id': mid, 'result': {
                    'content': [{'type': 'text', 'text': text}], 'isError': False}})
            except Exception as e:
                send({'jsonrpc': '2.0', 'id': mid, 'result': {
                    'content': [{'type': 'text', 'text': 'ERROR: ' + str(e)}], 'isError': True}})
        elif method == 'ping':
            send({'jsonrpc': '2.0', 'id': mid, 'result': {}})
        else:
            if mid is not None:
                send({'jsonrpc': '2.0', 'id': mid, 'error': {'code': -32601, 'message': 'method not found'}})


if __name__ == '__main__':
    try:
        sys.stdin.reconfigure(encoding='utf-8')
        sys.stdout.reconfigure(encoding='utf-8')
    except Exception:
        pass
    main()
