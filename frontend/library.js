import {lightWall,travel} from './motion.js'
import {setupEditor} from '../ui/editor.js'
const desktop=new URLSearchParams(location.search).has('desktop')
const $=id=>document.getElementById(id), enc=encodeURIComponent
const esc=v=>String(v??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const join=(rows,fn)=>(rows||[]).map(fn).join('')
const link=(u,t)=>/^https?:\/\//i.test(u)?`<a target="_blank" rel="noopener noreferrer" class="gold" href="${esc(u)}">${esc(t)} ↗</a>`:''
async function api(key,body){
  const r=await fetch('/api/'+key,body?{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)}:{})
  const data=await r.json()
  if(!r.ok) throw Error(data.error)
  return data
}
window.onunhandledrejection=e=>alert(e.reason.message)

export async function start(view){
const readAll=()=>Promise.all('cards studios series groups meta'.split(' ').map(k=>api(k)))
let stamp=(await api('changes').catch(()=>null))?.stamp
let [cards,studios,series,groups,meta]=await readAll()
let byId=a=>new Map(a.map(c=>[c.id,c])), games=byId(cards), makers=byId(studios)
const name=c=>c.name_cn||c.name||c.name_jp||c.title_cn||c.id
const studio=c=>makers.get(c.studio_id), dev=c=>studio(c)?name(studio(c)):c.dev
const href=(k,i)=>'#/'+k+'/'+enc(i)
const openEditor=setupEditor({api,esc,series,meta,studios,href,refresh})
const src=(c,f,small)=>'/'+(small?'thumb':'img')+'?id='+enc(c.id)+'&f='+enc(f)+'&v='+enc(c.revision||stamp)
const pic=(c,small=true)=>c?.assets?.cover?`<img loading="lazy" decoding="async" alt="${esc(name(c))}" src="${src(c,small?c.thumbs.cover:c.assets.cover,small)}">`:''
const search=$('search'), grid=$('grid'), detail=$('detail'), options=$('options')
let route='',id='',last='#/',visible=[],slide=0,current
lightWall(grid)
let inputs=[],initial,firms
function facetsUI(){
const prior=new Set(inputs.filter(i=>i.checked).map(i=>JSON.stringify([i.name,i.value])))
const facets=meta.facets
firms=studios.filter(s=>!s.id.startsWith('name-'))
const fields={状态:['收藏中','全部','待确认'],语言:facets.langs,平台:facets.platforms,评分:['≥4','≥3'],其他:['显示重复副本','有 DLC','有本地副本','可更新','已分组'],类型:facets.genres,厂商:firms.map(s=>s.id)}
options.innerHTML=join(Object.entries(fields),([k,values])=>`<h3>${k}</h3>`+join(values,(v,i)=>`<label><input type="${['状态','评分'].includes(k)?'radio':'checkbox'}" name="${k}" value="${esc(v)}" ${k==='状态'&&!i?'checked':''}>${esc(k==='厂商'?name(makers.get(v))+' · '+makers.get(v).card_count:v)}</label>`))
inputs=[...options.querySelectorAll('input')]
initial=inputs[0]
for(const field of inputs)if(prior.has(JSON.stringify([field.name,field.value])))field.checked=true
}
facetsUI()
const normalize=v=>v.normalize('NFKC').toLowerCase().replace(/\s+/g,'')
const match=v=>normalize(JSON.stringify(v)).includes(normalize(search.value))

if(!view.saveSort)$('sort').selectedIndex=Number(localStorage.wallSort)||0
let refreshing=Promise.resolve()
const deferRefresh=()=>document.querySelector('#editor[open],#zoom[open],.firmEditor[open],.shelf[open],.importer[open]')
function refresh(force=false){
  const task=refreshing.then(async()=>{
    if(!force&&deferRefresh())return
    const next=(await api('changes').catch(()=>null))?.stamp
    if(!force&&(!next||next===stamp))return
    const [a,b,c,d,e]=await readAll()
    if(!force&&deferRefresh())return
    cards=a;studios.splice(0,studios.length,...b);series.splice(0,series.length,...c)
    groups=d;Object.assign(meta,e);games=byId(cards);makers=byId(studios);stamp=next
    const y=window.scrollY
    facetsUI();render()
    window.scrollTo(0,y)
    if(detail.open&&current){
      const offset=detail.scrollTop,frame=slide
      const updated=games.get(current.id)
      if(updated){show(updated);gallery(frame);detail.scrollTop=offset}
      else detail.close()
    }
  })
  refreshing=task.catch(()=>{})
  return task
}
const checkUpdates=()=>{if(!document.hidden)refresh().catch(()=>{})}
if(stamp!==undefined){
  setInterval(checkUpdates,4000)
  window.addEventListener('focus',checkUpdates)
  document.addEventListener('visibilitychange',checkUpdates)
  window.addEventListener('vault-changed',checkUpdates)
  document.addEventListener('close',checkUpdates,true)
  window.addEventListener('vault-imported',async e=>{
    await refresh(true)
    if(e.detail)location.hash=href('game',e.detail)
  })
}
$('refresh').onclick=async()=>{if(stamp!==undefined)await api('refresh',{});await refresh(true)}

function reset(){
  inputs.forEach(x=>x.checked=x===initial)
  search.value='';$('sort').selectedIndex=0
  render()
}
function render(){

  const list={studios:firms,series:!id?series:null,groups}[route]
  const parent=byId(({studio:studios,series,group:groups})[route]||[]).get(id)
  view.firm.value=route==='studio'?parent:null
  view.page.value={route,title:parent?name(parent):({studios:'厂商',series:'系列',groups:'分组'}[route]||'我的收藏'),list:!!list,homepage:/^https?:\/\//i.test(parent?.homepage)?parent.homepage:""}
  const entry=(c,developer=dev(c))=>({id:c.id,url:href('game',c.id),title:name(c),original:c.title_jp,dev:developer,year:String(c.release||'').match(/^[0-9]{4}/)?.[0],ratio:c.cover_ratio,
    shots:(c.assets?.shots||[]).map(f=>src(c,f,false)),cover:c.assets?.cover?src(c,c.thumbs.cover,true):null,art:c.assets?.cover?src(c,c.assets.cover,false):null})
  view.collection.value=cards.filter(c=>!c.archived&&!c.duplicate_of&&c.status!=='ignored').map(c=>entry(c))
  if(list){
    view.items.value=list.filter(r=>match(r)).map(r=>{
      const ids=r.works||r.ids
      return {id:r.id,title:name(r),url:href(({studios:'studio',series:'series',groups:'group'})[route],r.id),
        count:ids.length,color:r.color,homepage:/^https?:\/\//i.test(r.homepage)?r.homepage:null,
        roles:r.roles?'开发 '+(r.roles.developer?.length||0)+' · 发行 '+(r.roles.publisher?.length||0):r.type,
        pictures:ids.map(i=>games.get(i)).filter(c=>c?.assets?.cover).slice(0,4).map(c=>src(c,c.thumbs.cover,true))}
    })
    return
  }
  const active=inputs.filter(x=>x.checked&&x!==inputs[0])
  view.filters.value=active.map(x=>({index:inputs.indexOf(x),label:x.parentNode.textContent}))
  const has=(k,v)=>active.some(x=>x.name===k&&x.value===v)
  const any=(k,v)=>!active.some(x=>x.name===k)||active.some(x=>x.name===k&&v?.includes(x.value))
  visible=cards.filter(c=>!c.archived&&(!id||(parent?.works||parent?.ids||[]).includes(c.id))&&
    (has('状态','全部')||(has('状态','待确认')?!['verified','ignored'].includes(c.status):c.status!=='ignored'))&&
    (!c.duplicate_of||has('其他','显示重复副本'))&&match([c.id,c.title_cn,c.title_jp,c.aliases,c.dev,studio(c)?.aliases,dev(c),c.genres,c.publisher,c.developers,c.publishers,c.notes,c.lookup,c.clues,c.links_norm])&&
    any('厂商',c.companies?.map(x=>x.id)||[c.studio_id])&&any('语言',c.langs)&&any('平台',c.platforms_norm)&&any('类型',c.genres)&&
    (!has('其他','有 DLC')||c.dlcs?.length)&&(!has('其他','可更新')||c.update_available)&&
    (!has('其他','有本地副本')||c.copies.some(x=>x.folder_ok))&&(!has('其他','已分组')||groups.some(g=>g.ids.includes(c.id)))&&
    (c.rating||0)>=(has('评分','≥4')?4:has('评分','≥3')?3:0))
  const compare=[null,(a,b)=>b.rating-a.rating,(a,b)=>String(b.release||'').localeCompare(a.release||''),(a,b)=>name(a).localeCompare(name(b),'zh'),(a,b)=>String(b.updated).localeCompare(a.updated),(a,b)=>b.size_mb-a.size_mb][$('sort').selectedIndex]
  if(compare)visible.sort(compare)
  if(!route){
    const ranks=new Map(view.pinned().map((id,index)=>[id,index]))
    visible.sort((a,b)=>(ranks.get(a.id)??Infinity)-(ranks.get(b.id)??Infinity))
  }

  view.empty.value=!cards.length
  view.items.value=visible.map(c=>entry(c,route==='studio'
    ? [['developer','开发'],['publisher','发行']].filter(([k])=>parent?.roles?.[k]?.includes(c.id)).map(([,label])=>label).join(' · ')
    : dev(c)))
}
function gallery(n){
  const shots=current.assets?.shots||[]
  if(!shots.length)return
  slide=(n+shots.length)%shots.length
  $('shot').innerHTML=`<img alt="截图 ${slide+1}" src="${src(current,shots[slide])}">`
  $('shotPosition').textContent=(slide+1)+' / '+shots.length
  ;[...$('film').children].forEach((b,i)=>b.classList.toggle('active',i===slide))
  $('film').scrollLeft=$('film').children[slide].offsetLeft-$('film').children[0].offsetLeft
}
function memberships(){
  $('members').innerHTML=join(groups,g=>`<label><input type="checkbox" data-group="${esc(g.id)}" ${g.ids.includes(current.id)?'checked':''}>${esc(g.name)}</label>`)+'<button data-op="create">＋ 新建并加入</button>'
}
function companyLinks(c,role,label){
  const rows=c.companies?.filter(x=>x.role===role&&makers.has(x.id))||[]
  if(!rows.length)return ''
  return '<div class="company">'+label+'　'+join(rows,x=>x.id.startsWith('name-')?`<span>${esc(name(makers.get(x.id)))}</span>`:`<a href="${href('studio',x.id)}">${makers.get(x.id).logo?`<img alt="" src="data:image/png;base64,${esc(makers.get(x.id).logo)}">`:''}${esc(name(makers.get(x.id)))}</a>`)+'</div>'
}
function platformLink(url){
  try{
    const host=new URL(url).hostname.replace(/^www[.]/,'')
    const [brand,icon,kind]=host==='store.steampowered.com'?['Steam','<svg viewBox="0 0 24 24" width="20" fill="none" stroke="currentColor" stroke-width="2"><circle cx="16" cy="7" r="5"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="3.5"/><path d="M1 14l7 3m0-4 3-6m0 10 6-5"/></svg>','steam']:
      host==='dlsite.com'?['DLsite','DL','dlsite']:host.endsWith('.itch.io')?['itch.io','<svg viewBox="0 0 24 24" width="18" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 8l2-5h14l2 5M4 10v10h16V10M2 8h20M8 16l1-3h6l1 3"/></svg>','itch']:[host,'↗','web']
    if(!/^https?:/.test(url))return ''
    return `<a class="platform ${kind}" title="${esc(host)}" href="${esc(url)}" target="_blank" rel="noopener noreferrer"><b>${icon}</b>${brand}</a>`
  }catch{return ''}
}
function provenance(c){

  const urls=join([...new Set(Object.values(c.links_norm||{}))],platformLink)
  return urls?'<h3>作品出处</h3><div class="tools">'+urls+'</div>':''
}
function inspect(cover){
  const {assets,thumbs}=current
  const offset=assets.cover?1:0
  const photo=(f,t,label)=>({url:src(current,f),thumb:src(current,t,true),label})
  const rows=(assets.shots||[]).map((f,i)=>photo(f,thumbs.shots[i],'截图 '+(i+1)))
  if(offset)rows.unshift(photo(assets.cover,thumbs.cover,'封面'))
  if(rows.length)view.viewer.open(name(current),rows,cover?0:slide+offset,n=>{
    if(n>=offset)gallery(n-offset)
  })
}
let returnPoint
function show(c){
  const opening=!detail.open
  if(opening)returnPoint={y:scrollY,link:[...grid.querySelectorAll('.game')].find(a=>a.hash===location.hash)}
  const pos=visible.indexOf(c)

  current=c
  const related=cards.filter(x=>x!==c&&(x.duplicate_of||x.id)===(c.duplicate_of||c.id))
  const active=c.archived?-1:c.copies.findIndex(x=>x.exe_ok)
  const siblings=c.series_id?cards.filter(x=>x.id!==c.id&&x.series_id===c.series_id&&!x.archived&&!x.duplicate_of&&x.status!=='ignored'):[]
  const large=pic(c,false)
  detail.innerHTML=`<div class="detailNav"><button data-close>←　返回</button>
    <span>${pos>=0&&visible.length>1?(pos+1)+' / '+visible.length:''}</span><button id="editCard">编辑资料</button>${view.shelf()&&pos>=0?'<button id="shelfFromDetail">全屏浏览</button>':''}
    ${desktop||c.can_undo?`<details class="more"><summary aria-label="更多操作">•••</summary><div>
    ${desktop&&!c.archived?'<button id="bind">关联目录</button>':''}
    ${c.can_undo?'<button data-card="undo">撤销上次修改</button>':''}
    </div></details>` : ''}${visible.includes(c)&&visible.length>1?'<button aria-label="上一部" data-next="-1">‹</button><button aria-label="下一部" data-next="1">›</button>':''}</div>
  <div class="hero ${large?'':'noCover'}"><div class="haze" aria-hidden="true">${large}</div>
    ${large?'<button class="art" aria-label="放大封面">'+large+'</button>':''}
    <div class="identity">
    <small class="releaseMeta">${esc([c.release,c.rating!=null?'★ '+c.rating:'',c.sales!=null?'销量 '+c.sales:''].filter(Boolean).join('　 ·　 '))}</small>
    <h1>${esc(name(c))}</h1><p>${c.title_jp!==name(c)?esc(c.title_jp):''}</p>
    ${companyLinks(c,'developer','开发商')}${companyLinks(c,'publisher','发行商')}
    ${c.series_id?`<a href="${href('series',c.series_id)}">查看系列 →</a>`:''}
    <p>${join([...(c.langs||[]),...(c.genres||[])],x=>'<span class="tag">'+esc(x)+'</span>')}</p>
    <div class="tools">${active>=0?`<button class="accent" data-run="launch" data-i="${active}">▶　启动游戏</button>`:''}
    ${c.copies.some(x=>x.folder_ok)?`<button data-run="folder" data-i="${c.copies.findIndex(x=>x.folder_ok)}">打开目录</button>`:''}</div>
    </div></div>
  <div class="body"><div>
  ${c.desc?'<h3>作品简介</h3><p>'+esc(c.desc)+'</p>':''}
  <div class="row shotHeading"><h3>游戏画廊</h3><small id="shotPosition"></small><button id="manageShots">管理图片</button></div>
  ${c.thumbs.shots.length?`<button id="shot" aria-label="放大截图"></button><div class="strip" id="film">${join(c.thumbs.shots,(f,i)=>`<button data-slide="${i}"><img loading="lazy" alt="第 ${i+1} 张" src="${src(c,f,true)}"></button>`)}</div>`:''}
  <p>${esc(c.notes)}</p>
  ${c.dlcs?.length?'<h3>DLC · '+c.dlcs.length+'</h3>':''}
  ${join(c.dlcs,d=>`<p>${d.local?'本地已有':d.local===false?'本地未收录':'未知'} · ${link(d.link,d.title)||esc(d.title)}</p>`)}</div>
  <div>${provenance(c)}
  ${siblings.length?'<h3>同系列收藏</h3>'+join(siblings,x=>`<a class="sibling" href="${href('game',x.id)}">${pic(x)}<span>${esc(name(x))}</span></a>`):''}
  <h3>我的分组</h3><div id="members"></div>
  ${c.copies.length?`<details><summary>本地副本 · ${c.copies.length}　${esc(c.version_local)}</summary>
  <p>最新 ${esc(c.version_latest||'未知')} · ${c.update_available==null?'更新未知':c.update_available?'可更新':'无更新'}</p>
  ${join(c.copies,(x,i)=>`<article><p>${esc(x.path)}<br>${esc(x.exe||'未指定主程序')} · ${esc(x.size_mb??'—')} MB · ${esc(x.version||'版本未知')}</p>
  <button data-run="launch" data-i="${i}" ${x.exe_ok?'':'disabled'}>启动</button> <button data-run="folder" data-i="${i}" ${x.folder_ok?'':'disabled'}>打开目录</button><p>${!x.folder_ok?'目录不可用':!x.exe_ok?'主程序不可用':''}</p></article>`)}
  </details>`:''}
  ${related.length?'<h3>同作品其他副本</h3>'+join(related,x=>`<a href="${href('game',x.id)}">${esc(x.id)}</a>`):''}
  </div></div>`
  view.attachWindow(detail);memberships();detail.showModal();gallery(0);detail.scrollTop=0
  if(opening)travel(returnPoint?.link,detail)
}
function navigate(){
  const [key='',value='']=location.hash.slice(2).split('/')
  if(key==='archive'){location.replace('#/');return}
  const target=decodeURIComponent(value)
  if(key==='game'&&games.has(target)){
    if(!grid.children.length)render()
    $('zoom').close()
    show(games.get(target));return
  }
  $('zoom').close()
  detail.close()
  if(route!==key||id!==target){search.value='';inputs.forEach(x=>x.checked=x===initial);window.scrollTo(0,0)}
  route=key;id=target;last=location.hash||'#/'
  render()
}
detail.onclose=()=>{
  if(detail.open)return
  if(location.hash.startsWith('#/game/'))history.replaceState(null,'',last)
  if(returnPoint&&location.hash===last){
    returnPoint.link?.focus({preventScroll:true})
    window.scrollTo(0,returnPoint.y)
  }
  returnPoint=null
}
detail.addEventListener('click',e=>{if(e.target.closest('a[href^="#/"]')&&!e.target.closest('a').hash.startsWith('#/game/'))reset()})
function leaveDetail(){
  travel(returnPoint?.link,detail,true)
  detail.close()
}
detail.addEventListener('cancel',e=>{e.preventDefault();leaveDetail()})
document.querySelectorAll('dialog').forEach(d=>d.addEventListener('click',e=>{if(e.target===d)d===detail?leaveDetail():d.close()}))
window.onhashchange=navigate
search.oninput=render
options.onchange=render
$('sort').onchange=()=>{
  const n=$('sort').selectedIndex
  if(view.saveSort)view.saveSort(n)
  else localStorage.wallSort=String(n)
  render()
}
$('filter').onclick=()=>$('sheet').showModal()
async function change(body){
  groups=await api('groups',body)
  if(detail.open)memberships()
  render()
}
document.onchange=async e=>{
  const t=e.target
  if(t.type==='color')await change({action:'set_color',id:t.parentNode.dataset.id,color:t.value})
  if(t.dataset.group)try{await change({action:t.checked?'add_game':'remove_game',id:t.dataset.group,card_id:current.id})}finally{memberships()}
}
document.onclick=async e=>{
  const b=e.target.closest('button')
  if(!b)return
  const d=b.dataset
  if('close'in d)b.closest('dialog')===detail?leaveDetail():b.closest('dialog').close()
  if('reset'in d)reset()
  if('index'in d){inputs[d.index].checked=false;if(!inputs.some(x=>x.name==='状态'&&x.checked))inputs[0].checked=true;render()}
  if(d.next)location.replace(href('game',visible[(visible.indexOf(current)+Number(d.next)+visible.length)%visible.length].id))
  if(b.id==='editCard'||b.id==='manageShots')openEditor(current,b.id==='manageShots')
  if(b.id==='shelfFromDetail'){detail.close();view.shelf()?.open(current.id)}
  if(b.id==='bind'){
    const r=await api('bind',{id:current.id})
    if(r.changed)await refresh(true)
  }
  if(d.card==='undo'){

    await api('card',{action:d.card,id:current.id,expected:current.revision})
    await refresh(true)
  }
  if(b.id==='shot'||b.classList.contains('art'))inspect(b.id!=='shot')
  if(d.slide)gallery(+d.slide)
  if(d.run==='launch'&&current.status!=='verified'&&!confirm('主程序由扫描推测，请确认路径正确且文件可信。\n'+current.copies[+d.i].exe))return
  if(d.run)await api('launch',{id:current.id,index:+d.i,action:d.run})
  if(d.op){
    const action=d.op,id=b.parentNode.dataset.id||''
    if(action==='delete'){if(confirm('删除这个分组？游戏和名片会保留。'))await change({action,id});return}
    const name=prompt('分组名称')?.trim()
    if(!name)return
    await change({action,id,name})
    if(detail.open&&action==='create')await change({action:'add_game',id:groups.at(-1).id,card_id:current.id})
  }
}
document.onkeydown=e=>{
  if(detail.open&&!$('zoom').open&&!$('editor').open&&['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();gallery(slide+(e.key==='ArrowLeft'?-1:1))}
  if(document.querySelector('dialog[open]'))return
  if(e.key==='/'&&document.activeElement!==search){e.preventDefault();search.focus()}
  if(e.key==='Escape'&&!document.querySelector(':popover-open')){search.value='';render()}
}
navigate()


if(desktop)await api('ready',{})
return render
}
