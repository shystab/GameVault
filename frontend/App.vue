<script setup lang="ts">
import {ref,shallowRef,computed,onMounted,nextTick} from 'vue'
import {LibraryBig, Building2,Layers,Folder,Settings2,Search,Plus,SlidersHorizontal,
  ArrowDownWideNarrow, X, Minus, Square, RefreshCw,PanelsTopLeft,Check,FolderOpen,Grid3x3,Languages,GalleryHorizontalEnd,Terminal} from 'lucide-vue-next'
import Studio from './Studio.vue'
import Room from './Room.vue'
import Wall from './Wall.vue'
import Shelf from './Shelf.vue'
import Viewer from './Viewer.vue'
import ImportFlow from './ImportFlow.vue'
import Assistant from './Assistant.vue'
import {start} from './library.js'

type Entry={id:string,title:string,url:string,original?:string,dev?:string,cover?:string,art?:string,count?:number,roles?:string,
  color?:string,pictures?:string[],homepage?:string}
const room=ref<InstanceType<typeof Room>>()
const wall=ref<InstanceType<typeof Wall>>()
const shelf=ref<InstanceType<typeof Shelf>>()
const firm=shallowRef()
const viewer=ref<InstanceType<typeof Viewer>>()
const importer=ref<InstanceType<typeof ImportFlow>>()
const assistant=ref<InstanceType<typeof Assistant>>()
const page=shallowRef({route:'',title:'我的收藏',list:false,homepage:''})
const items=shallowRef<Entry[]>([]),collection=shallowRef<Entry[]>([]),filters=shallowRef<{index:number,label:string}[]>([])
const nav=[['','收藏',LibraryBig],['studios','厂商',Building2],['series','系列',Layers],['groups','分组',Folder]] as const
const parents:Record<string,string>={studio:'studios',group:'groups'}
const active=computed(()=>parents[page.value.route]??page.value.route)
const empty=ref(false),ready=ref(false),error=ref(''),settings=ref<HTMLDialogElement>()
const native=ref(false),masked=ref(false)
const desktop=new URLSearchParams(location.search).has('desktop')
const $=(id:string)=>document.getElementById(id)!
async function command(action:string,display?:unknown){
  const r=await fetch('/api/window',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action,display})})
  if(!r.ok)throw Error('窗口操作失败')
  return r.json()
}
function attachWindow(detail:HTMLElement){
  if(native.value){
    const controls=$('frame').cloneNode(true) as HTMLElement
    controls.removeAttribute('id')
    detail.prepend(controls)
  }
}
function mask(value:boolean){
  masked.value=value
  document.documentElement.classList.toggle('masked',value)
}
const original=ref(localStorage.originalTitle==='true')
async function toggleTitle(){
  const value=!original.value
  if(native.value)await command(value?'original':'translated')
  else localStorage.originalTitle=String(value)
  original.value=value
}
// WebView2 receives a different origin after each launch. Desktop preferences live beside the collection.
function restore(raw:any){
  const pins:string[]=Array.isArray(raw?.pins)?raw.pins.filter((v:unknown)=>typeof v==='string'):[]
  return {rack:raw?.rack===true,spot:raw?.spot===true,dev:raw?.dev!==false,
    scale:[85,100,115,130].includes(raw?.scale)?raw.scale:100,
    mode:['immersive','flow','album'].includes(raw?.mode)?raw.mode:'immersive',
    pins:[...new Set(pins)],poses:raw?.poses&&typeof raw.poses==='object'?raw.poses:null}
}
const display=ref(restore(null))
if(!desktop)try{display.value=restore(JSON.parse(localStorage.gvDisplay||'null'))}catch{}
let rerender:(()=>void)|undefined
let saving=Promise.resolve()
function update(patch:Partial<typeof display.value>){
  const next={...display.value,...patch}
  display.value=next
  saving=saving.then(async()=>{
    if(native.value)await command('display',next)
    else localStorage.gvDisplay=JSON.stringify(next)
  }).catch(()=>{error.value='无法保存陈列偏好，请检查本地存储空间或目录权限。'})
}
function repin(pins:string[]){
  wall.value?.capture()
  update({pins})
  rerender?.()
}
function styleChange(patch:Partial<typeof display.value>){
  wall.value?.capture()
  update(patch)
}
const roomItems=computed(()=>{
  const rank=new Map(display.value.pins.map((id,i)=>[id,i]))
  return [...collection.value].sort((a,b)=>(rank.get(a.id)??Infinity)-(rank.get(b.id)??Infinity))
})

const compact=ref(localStorage.compactDisplay==='true')
const config=ref(''),copyStatus=ref('')
const aiProviders=[{id:'deepseek',label:'DeepSeek',base:'https://api.deepseek.com'},{id:'openai',label:'OpenAI',base:'https://api.openai.com/v1'},{id:'openrouter',label:'OpenRouter',base:'https://openrouter.ai/api/v1'},{id:'custom',label:'自定义（OpenAI 兼容）',base:''}] as const
const extra=ref({mcp_url:'',mcp_tools:''})
const aiConfigured=ref(false),aiHasKey=ref(false),aiBase=ref(''),aiModel=ref(''),aiProvider=ref('deepseek')
const aiKey=ref(''),aiConfigStatus=ref(''),aiSaving=ref(false),aiTesting=ref(false),aiLoadingModels=ref(false)
const aiModels=ref<{id:string,name:string}[]>([])
function providerBase(id:string){return aiProviders.find(p=>p.id===id)?.base||''}
function inferProvider(base:string,model:string){
  const b=(base||'').toLowerCase(),m=(model||'').toLowerCase()
  if(b.includes('deepseek.com'))return 'deepseek'
  if(b.includes('openai.com'))return 'openai'
  if(b.includes('openrouter.ai'))return 'openrouter'
  if(m.startsWith('deepseek/'))return 'deepseek'
  if(m.startsWith('openai/'))return 'openai'
  if(m.startsWith('openrouter/'))return 'openrouter'
  return base?'custom':'deepseek'
}
function onProviderChange(){
  aiBase.value=providerBase(aiProvider.value)
  aiModels.value=[];aiConfigStatus.value=''
}
async function loadAI(){
  try{
    const r=await fetch('/api/assistant/status')
    if(!r.ok)throw Error()
    const state=await r.json()
    extra.value={mcp_url:state.mcp_url||'',mcp_tools:state.mcp_tools||''}
    aiConfigured.value=!!state.configured;aiHasKey.value=!!state.has_key
    aiBase.value=state.base_url||'';aiModel.value=state.model||''
    if(!aiBase.value&&!aiModel.value&&!aiHasKey.value){aiProvider.value='deepseek';aiBase.value=providerBase('deepseek')}
    else aiProvider.value=inferProvider(aiBase.value,aiModel.value)
  }catch{aiConfigured.value=false}
}
async function loadModels(){
  aiLoadingModels.value=true;aiConfigStatus.value='正在读取模型列表…'
  try{
    const r=await fetch('/api/assistant/models',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({base_url:aiBase.value,api_key:aiKey.value})})
    const data=await r.json()
    if(!r.ok)throw Error(data.error||'读取模型失败')
    aiModels.value=Array.isArray(data.models)?data.models:[]
    aiConfigStatus.value=aiModels.value.length?`已读取 ${aiModels.value.length} 个模型，可在输入框中选择`:'服务商返回了空模型列表，可直接输入模型名'
  }catch(e){aiConfigStatus.value=(e as Error).message}
  finally{aiLoadingModels.value=false}
}
async function testAI(){
  if(!aiModel.value.trim()){aiConfigStatus.value='请先选择或填写模型';return}
  aiTesting.value=true;aiConfigStatus.value='正在测试连接…'
  try{
    const r=await fetch('/api/assistant/test',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({base_url:aiBase.value,model:aiModel.value,api_key:aiKey.value})})
    const data=await r.json()
    if(!r.ok)throw Error(data.error||'测试失败')
    aiConfigStatus.value='连接成功，模型可用'
  }catch(e){aiConfigStatus.value=(e as Error).message}
  finally{aiTesting.value=false}
}
async function saveAI(){
  aiSaving.value=true;aiConfigStatus.value=''
  try{
    const r=await fetch('/api/assistant/config',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...extra.value,base_url:aiBase.value,model:aiModel.value,api_key:aiKey.value})})
    const data=await r.json()
    if(!r.ok)throw Error(data.error||'保存失败')
    await loadAI()
    aiKey.value='';aiConfigured.value=!!data.configured;aiHasKey.value=!!data.has_key
    aiConfigStatus.value=data.configured?'已保存，可以使用内置助手':'已保存；填写 API Key 后可启用'
  }catch(e){aiConfigStatus.value=(e as Error).message}
  finally{aiSaving.value=false}
}
async function clearAI(){
  if(!window.confirm('停用内置助手并清除本地保存的 API Key？'))return
  aiSaving.value=true;aiConfigStatus.value=''
  try{
    const r=await fetch('/api/assistant/config',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({clear:true})})
    const data=await r.json()
    if(!r.ok)throw Error(data.error||'停用失败')
    await loadAI()
    aiKey.value='';aiConfigured.value=false;aiHasKey.value=false;aiModels.value=[]
    aiProvider.value='deepseek';aiBase.value=providerBase('deepseek');aiModel.value=''
    aiConfigStatus.value='已停用并清除 Key'
  }catch(e){aiConfigStatus.value=(e as Error).message}
  finally{aiSaving.value=false}
}
async function density(value:boolean){
  if(native.value)await command(value?'compact':'standard')
  else localStorage.compactDisplay=String(value)
  compact.value=value
}
async function preferences(){
  copyStatus.value='';aiConfigStatus.value='';aiKey.value='';aiModels.value=[]
  await loadAI()
  settings.value?.showModal()
  settings.value!.scrollTop=0
  try{
    const response=await fetch('/api/mcp-config')
    if(!response.ok)throw Error()
    config.value=JSON.stringify(await response.json(),null,2)
  }catch{copyStatus.value='配置读取失败，请查看 README'}
}
async function copyConfig(){
  try{
    await navigator.clipboard.writeText(config.value)
    copyStatus.value='已复制'
  }catch{
    settings.value?.querySelector('textarea')?.select()
    copyStatus.value='请按 Ctrl+C 复制'
  }
}
async function toggle(){
  const value=!masked.value
  if(native.value)await command(value?'hide':'show')
  else localStorage.setItem('privateDisplay',String(value))
  mask(value)
}
onMounted(async()=>{
  try{
    loadAI()
    if(desktop){
      try{
        const state=await command('init')
        native.value=true
        display.value=restore(state.display)
        $('sort').selectedIndex=Number(state.sort)||0
        compact.value=!!state.compact
        original.value=!!state.original
        document.documentElement.classList.add('desktop')
        mask(state.private)
      }catch{mask(localStorage.privateDisplay==='true')}
    }else mask(localStorage.privateDisplay==='true')
    const isDrag=(e:Event)=>e.target instanceof Element&&!!e.target.closest('.drag')
    let pressed:{x:number,y:number}|null=null,dragging=false
    document.addEventListener('mousedown',e=>{
      if(e.button!==0||!isDrag(e))return
      if(e.detail>=2){pressed=null;command('maximize');return}
      pressed={x:e.screenX,y:e.screenY};dragging=false
    })
    document.addEventListener('mousemove',e=>{
      if(!pressed||dragging||!(e.buttons&1))return
      if(Math.abs(e.screenX-pressed.x)+Math.abs(e.screenY-pressed.y)<4)return
      dragging=true;pressed=null
      command('start_dragging')
    })
    const release=()=>{pressed=null;dragging=false}
    document.addEventListener('mouseup',release)
    window.addEventListener('blur',release)
    document.addEventListener('click',e=>{
      const action=(e.target as Element).closest<HTMLElement>('[data-win]')?.dataset.win
      if(action)command(action)
    })
    await nextTick()
    rerender=await start({pinned:()=>display.value.pins,page,firm,items,collection,empty,filters,attachWindow,viewer:viewer.value,
      shelf:()=>shelf.value,saveSort:native.value?(n:number)=>command('sort:'+n):null})
    ready.value=true
  }catch(e){error.value=String(e)}
})
</script>
<template>
  <Viewer ref="viewer"/>
  <Assistant ref="assistant" :desktop="desktop" :count="collection.length" @configure="preferences"/>
  <ImportFlow ref="importer" :desktop="desktop"/>
  <Room v-if="!masked" ref="room" :items="roomItems" :original="original" :pins="display.pins" :saved="display.poses" @save="update({poses:$event})"/>
  <Shelf :presentation="display.mode" @presentation="update({mode:$event})" v-if="!masked" ref="shelf" :native="native" :command="command" :items="items" :original="original"/>
  <div id="frame" v-if="native" class="frame">
    <div class="drag"></div>
    <button data-win="minimize" aria-label="最小化"><Minus/></button>
    <button data-win="maximize" aria-label="最大化或还原"><Square/></button>
    <button data-win="close" aria-label="关闭"><X/></button>
  </div>
  <nav aria-label="主导航" :class="{ivory:display.rack&&!page.list&&!masked}">
    <a class="brand" href="#/" aria-label="GameVault 首页" title="GameVault"><b>GV</b></a>
    <span class="navRule" aria-hidden="true"></span>
    <a v-for="[key,label,icon] in nav" :key="key" :href="'#/'+key" :class="{active:active===key}" :aria-label="label" :title="label">
      <component :is="icon"/><span>{{label}}</span>
    </a>
    <button v-if="!masked" id="exhibition" title="私人展厅" @click="room?.open()"><PanelsTopLeft/><span>展厅</span></button>
    <button id="assistant" aria-label="助手 / 任务终端" title="助手 / 任务终端" @click="assistant?.open()"><Terminal/><span>终端</span></button>
    <button id="settings" @click="preferences" aria-label="设置" title="设置"><Settings2/><span>设置</span></button>
  </nav>
  <main :class="{cabinet:display.rack&&!page.list&&!masked}">
    <header>
      <div class="heading"><div class="titleLine"><h1>{{page.title}}</h1><span class="count" v-if="ready">{{String(items.length).padStart(2,'0')}}</span></div></div>
      <div class="search"><Search/><input type="search" id="search" placeholder="搜索收藏" aria-label="搜索"><kbd>/</kbd></div>
      <div class="controls" v-show="!page.list">
        <label class="sort" title="排序"><ArrowDownWideNarrow/><select id="sort" aria-label="排序"><option>默认排序</option><option>评分最高</option><option>最新发售</option><option>名称</option><option>最近更新</option><option>体积最大</option></select></label>
        <button id="filter" title="筛选" aria-label="筛选" :class="{on:filters.length}"><SlidersHorizontal/></button>
        <button v-if="!masked&&items.length" class="shelfEntry" title="全屏浏览" aria-label="全屏浏览" @click="shelf?.open(wall?.featuredId())"><GalleryHorizontalEnd/><span>全屏</span></button>
        <button class="chooseView" popovertarget="views" aria-label="视图" title="视图"><Grid3x3/></button>
        <div id="views" popover>
          <strong>陈列样式</strong>
          <div class="viewTypes">
            <button :aria-pressed="!display.rack" @click="styleChange({rack:false})">画廊</button>
            <button :aria-pressed="display.rack" @click="styleChange({rack:true})">藏品架</button>
          </div>
          <button v-if="!page.route&&!masked" :aria-pressed="display.spot" @click="styleChange({spot:!display.spot})">置顶主视觉<Check v-if="display.spot"/></button>
          <small v-if="!page.route&&!masked&&!display.pins.length">悬停作品，点击图钉置顶</small>
          <button :aria-pressed="display.dev" @click="update({dev:!display.dev})">显示厂商<Check v-if="display.dev"/></button>
          <button class="density" :aria-pressed="compact" @click="wall?.capture();density(!compact)">紧凑排列<Check v-if="compact"/></button>
          <label>封面大小 <input type="range" min="85" max="130" step="15" :value="display.scale" @input="styleChange({scale:Number(($event.target as HTMLInputElement).value)})"></label>
        </div>

        <button class="accent" popovertarget="addMenu" title="添加与管理" aria-label="添加与管理"><Plus/></button>
        <div id="addMenu" popover @click="($event.currentTarget as HTMLElement).hidePopover()">
          <button v-if="desktop" id="importGames" @click="importer?.open()"><FolderOpen/>导入游戏…</button>
          <button id="addCard"><Plus/>添加作品</button>
          <button id="refresh"><RefreshCw/>刷新收藏</button>
        </div>
      </div>
      <button v-if="page.route==='groups'" class="accent" data-op="create" aria-label="新建分组" title="新建分组"><Plus/></button>
    </header>
    <Studio v-if="firm" :key="firm.id" :firm="firm" :title="page.title" :background="masked?undefined:items.find(i=>i.cover)?.cover"/>
    <div id="chips" v-if="!page.list && filters.length"><button v-for="f in filters" :data-index="f.index" :key="f.index">{{f.label}} ×</button><button data-reset>重置</button></div>
    <p v-if="error" role="alert">{{error}}</p>
    <section id="grid" :class="{list:page.list,compact:compact&&!page.list,laidOut:!page.list&&items.length}">
      <template v-if="page.list">
        <article v-for="item in items" :key="item.id">
          <a :href="item.url">
            <div class="strip" v-if="item.pictures?.length"><img v-for="pic in item.pictures" :src="pic" loading="lazy" alt=""></div>
            <h2>{{item.title}}</h2><small>{{item.count}} 部作品　{{item.roles}}</small>
          </a>
          <a v-if="item.homepage" :href="item.homepage" target="_blank" rel="noreferrer" class="gold">官网 ↗</a>
          <div v-if="page.route==='groups'" class="tools" :data-id="item.id">
            <input type="color" aria-label="换色" :value="item.color"><button data-op="rename">重命名</button><button data-op="delete">删除</button>
          </div>
        </article>
      </template>
      <Wall v-else-if="items.length" ref="wall" :items="items" :home="!page.route" :original="original"
        :masked="masked" :compact="compact" :display="display" @pins="repin" @browse="shelf?.open($event)"/>
      <article v-if="ready&&!items.length" class="welcome">
        <LibraryBig/>
        <h2>{{empty?'收藏第一部作品':page.route==='groups'?'还没有分组':'没有匹配的内容'}}</h2>
        <template v-if="empty&&!page.list"><p>从本地游戏目录导入，或手动添加作品。</p>
          <button v-if="desktop" class="accent" @click="importer?.open()">导入游戏</button>
          <button :class="{accent:!desktop}" @click="$('addCard').click()">添加作品</button>
        </template>
        <button v-else-if="page.route==='groups'" data-op="create">新建分组</button>
        <button v-else data-reset>清空搜索和筛选</button>
      </article>
    </section>
  </main>
  <dialog ref="settings" class="prefs">
    <div class="row prefsHead"><h2>设置</h2><button type="button" @click="settings?.close()" aria-label="关闭设置"><X/></button></div>
    <section>
      <button role="switch" :aria-checked="original" @click="toggleTitle"><Languages/>优先显示原名<i/></button>
      <p>收藏墙缺少原名时显示收藏标题。</p>
      <button id="privacy" role="switch" :aria-checked="masked" @click="toggle"><EyeOff/>隐蔽模式<i/></button>
      <p>隐藏收藏墙的封面和标题，详情仍可查看。</p>
    </section>
    <details class="aiSettings"><summary>内置 AI 助手（可选）</summary>
      <form class="aiConfig" @submit.prevent="saveAI">
        <p>选择服务商并填入自己的 API Key，模型可以自动读取。DeepSeek、OpenAI 或其他 OpenAI 兼容接口都可以；作品资料和本地路径会发送给你选择的模型。</p>
        <label>服务商<select v-model="aiProvider" @change="onProviderChange"><option v-for="p in aiProviders" :key="p.id" :value="p.id">{{p.label}}</option></select></label>
        <label>接口地址<input v-model="aiBase" type="url" maxlength="2048" :placeholder="aiProvider==='custom'?'https://your-provider.example/v1':'默认接口地址'"></label>
        <label>API Key<input v-model="aiKey" type="password" autocomplete="new-password" maxlength="512" :placeholder="aiHasKey?'已保存（留空保持不变）':'输入自己的 API Key'"></label>
        <label>模型
          <div class="aiModelRow">
            <input v-model="aiModel" list="aiModelOptions" required maxlength="200" placeholder="可手动输入，或点右侧读取模型列表">
            <datalist id="aiModelOptions"><option v-for="m in aiModels" :key="m.id" :value="m.id">{{m.name||m.id}}</option></datalist>
            <button type="button" :disabled="aiLoadingModels||aiSaving" @click="loadModels">{{aiLoadingModels?'读取中…':'读取模型'}}</button>
          </div>
        </label>
        <small v-if="aiModels.length">已读取 {{aiModels.length}} 个模型，可从列表选择；不需要手动加服务商前缀。</small>
        <details class="optionalAI"><summary>外部 MCP 工具</summary>
          <p>仅连接受信任的 Streamable HTTP 服务。助手可读取已选工具的说明，调用前会展示参数并请求确认。外部操作无法撤销。</p>
          <label>服务地址<input type="url" v-model.trim="extra.mcp_url" placeholder="http://127.0.0.1:8000/mcp"></label>
          <label>允许的工具<input v-model.trim="extra.mcp_tools" placeholder="以逗号分隔工具名"></label>
          <small>地址和工具名都清空后保存即可停用。</small>
        </details>
        <small>Key 只保存在本目录的 ai.private.json，不回显、不进入日志或发布包。</small>
        <div class="row">
          <button class="accent" type="submit" :disabled="aiSaving||aiTesting">保存配置</button>
          <button type="button" :disabled="aiSaving||aiTesting||!aiModel.trim()" @click="testAI">{{aiTesting?'测试中…':'测试连接'}}</button>
          <button v-if="aiHasKey" type="button" :disabled="aiSaving" @click="clearAI">停用并清除 Key</button>
        </div>
        <small role="status">{{aiConfigStatus}}</small>
      </form>
    </details>
    <details class="help"><summary>使用帮助 · GameVault 1.0</summary>
    <section>
      <h3>导入游戏</h3>
      <p>点击收藏页右上角的 ＋ 选择「导入游戏…」。可以批量识别游戏库根目录下的文件夹，识别完成后逐个确认并补充标题、简介和封面；也可以直接选择单个游戏文件夹或 <code>.exe</code> 主程序。导入只读取游戏目录，不会写入或移动游戏文件。</p>
      <p>列表里没有出现的游戏，可以用「添加作品」手动收藏；已有作品可在详情页「关联目录」绑定本地副本。</p>

      <h3>浏览与快捷键</h3>
      <ul>
        <li><kbd>/</kbd> 搜索，<kbd>Esc</kbd> 清空搜索或关闭当前窗口。</li>
        <li>详情页用 <kbd>←</kbd> <kbd>→</kbd> 切换画廊截图。</li>
        <li>全屏浏览中用方向键、滚轮或拖拽切换作品，<kbd>H</kbd> 隐藏界面，<kbd>M</kbd> 静音，<kbd>Esc</kbd> 返回收藏。</li>
      </ul>

      <h3>使用 AI 整理收藏</h3>
      <p>左侧“终端”始终可见。未配置时可在终端里打开模型设置；填写 LiteLLM 模型 ID 与自己的 API Key 后，可用自然语言或 / 命令导入作品、补资料、整理分组和报告缺口。支持目录／EXE 作用域、多轮会话、停止、重试和任务撤销。助手可运行 PowerShell 和 Python。游戏目录只读是助手规则，系统不强制隔离。</p>
      <p>也可以通过 MCP 把收藏交给外部 Agent。内置助手和 DSH 插件使用同一套受限写入能力，不自动公开私人资料。</p>
      <div class="row"><button :disabled="!config" @click="copyConfig">复制 MCP 配置</button><small role="status">{{copyStatus}}</small></div>
      <details><summary>如何连接</summary>
        <p>安装 Python 3.11 或更新版本，在 GameVault 目录运行 <code>python -m pip install -r requirements.txt</code>。把下面的配置合并到支持 stdio 的 MCP 客户端，必要时将 python 换成解释器绝对路径。完整字段与工具约定见目录中的 AGENT.md。</p>
        <textarea readonly aria-label="MCP 配置" :value="config" rows="7"></textarea>
        <p>只连接可信客户端。Agent 能读取和修改名片，资料可能发送给你选择的模型。</p>
      </details>

      <h3>备份与迁移</h3>
      <p>关闭应用和 Agent 后，复制整个 GameVault 文件夹即可保留名片、封面和分组。游戏本体和存档不在这里，需要单独备份。</p>

      <h3>常见问题</h3>
      <ul>
        <li>导入后没有「启动游戏」按钮：没有识别到主程序。可以重新用 exe 导入，或在详情页「关联目录」里指定。</li>
        <li>游戏提示目录不可用：检查游戏是否被移动，或重新关联本地目录。</li>
        <li>标题、简介或封面缺失：在详情页「编辑资料」补充，或交给 Agent 用 MCP 查询后补全。</li>
      </ul>
    </section></details>
  </dialog>
</template>
