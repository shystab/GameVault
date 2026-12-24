<script setup lang="ts">
import {computed, nextTick, ref} from 'vue'
import {Check, ChevronRight, FileBox, FolderOpen, Maximize2, Minimize2, RotateCcw, Square, Terminal, Undo2, X} from 'lucide-vue-next'

type Scope={path:string,kind:'root'|'folder'|'exe'}
type Step={label:string,name:string,status:string,summary:string,arguments?:unknown,result?:unknown}
type Message={role:string,content:string}
type Job={
  id:string,session_id:string,status:string,messages:Message[],steps:Step[],error:string|null,
  changed:{label:string,summary:string}[],confirmation:null|{summary:string,details?:Record<string,unknown>},
  retry_of:string|null,created_at?:string
}
type Status={configured:boolean,has_key:boolean,base_url:string,model:string,runtime?:{name:string,version:string|null,available:boolean}}
const props=defineProps<{desktop:boolean,count:number}>()
const emit=defineEmits<{configure:[]}>()

const dialog=ref<HTMLDialogElement>()
const terminal=ref<HTMLElement>()
const input=ref<HTMLTextAreaElement>()
const draft=ref('')
const jobs=ref<Job[]>([])
const status=ref<Status>({configured:false,has_key:false,base_url:'',model:''})
const scope=ref<Scope|null>(null)
const busy=ref(false)
const expanded=ref(false)
const error=ref('')
const notice=ref('')
const helpVisible=ref(false)
const finishedChanged=ref(false)
const hiddenJobCount=ref(0)
const history=ref<string[]>([])
let historyIndex=0
let timer:ReturnType<typeof setTimeout>|null=null
let polling=''
const commands=['/import','/scan','/missing','/undo','/clear','/model','/help']
const sessionId=ref(localStorage.aiTerminalSession||crypto.randomUUID())
localStorage.aiTerminalSession=sessionId.value
try{scope.value=JSON.parse(localStorage.aiTerminalScope||'null')}catch{scope.value=null}
try{history.value=JSON.parse(localStorage.aiTerminalHistory||'[]')}catch{history.value=[]}
historyIndex=history.value.length

const current=computed(()=>jobs.value.at(-1)||null)
const visibleJobs=computed(()=>jobs.value.slice(hiddenJobCount.value))
function cacheKey(){return 'aiTerminalJobs:'+sessionId.value}
function readCache():Job[]{
  try{
    const rows=JSON.parse(localStorage.getItem(cacheKey())||'[]')
    if(!Array.isArray(rows))return []
    return rows.filter(x=>x&&typeof x.id==='string').map((x:Job)=>['queued','running','needs_confirmation'].includes(x.status)
      ? {...x,status:'stopped',error:'应用已重启，任务已中断',confirmation:null}:x)
  }catch{return[]}
}
function writeCache(){
  try{localStorage.setItem(cacheKey(),JSON.stringify(visibleJobs.value.slice(-12)))}catch{}
}
const active=computed(()=>!!current.value&&['queued','running','needs_confirmation'].includes(current.value.status))
const scopeLabel=computed(()=>scope.value?({root:'批量根目录',folder:'游戏目录',exe:'EXE 主程序'}[scope.value.kind]+' · '+scope.value.path):'当前收藏')

async function api(path:string,body?:unknown){
  const r=await fetch('/api/assistant/'+path,body===undefined?undefined:{
    method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)
  })
  const data=await r.json().catch(()=>({error:'助手服务返回无效'}))
  if(!r.ok)throw Error(data.error||'助手请求失败')
  return data
}
async function loadStatus(){
  try{status.value=await api('status') as Status}
  catch(e){error.value=(e as Error).message}
}
async function restore(){
  try{
    let serverJobs:Job[]=[]
    try{serverJobs=(await api('session?id='+encodeURIComponent(sessionId.value)) as {jobs:Job[]}).jobs||[]}catch{}
    const cached=readCache()
    const merged=[...cached.filter(c=>!serverJobs.some(s=>s.id===c.id)),...serverJobs]
      .sort((a,b)=>String(a.created_at||'').localeCompare(String(b.created_at||'')))
    jobs.value=merged.slice(-12)
    hiddenJobCount.value=Math.min(hiddenJobCount.value,jobs.value.length)
    if(current.value&&['queued','running','needs_confirmation'].includes(current.value.status))poll(current.value.id)
    writeCache()
    await scroll()
  }catch(e){error.value=(e as Error).message}
}
async function scroll(){
  await nextTick()
  terminal.value?.scrollTo({top:terminal.value.scrollHeight,behavior:'smooth'})
}
function upsert(next:Job){
  const index=jobs.value.findIndex(row=>row.id===next.id)
  if(index<0)jobs.value.push(next)
  else jobs.value[index]=next
  writeCache()
}
async function poll(id:string){
  if(timer)clearTimeout(timer)
  polling=id
  try{
    const next=await api('job?id='+encodeURIComponent(id)) as Job
    if(polling!==id)return
    upsert(next)
    await scroll()
    if(['queued','running','needs_confirmation'].includes(next.status))timer=setTimeout(()=>poll(id),600)
    else if(next.changed.length)finishedChanged.value=true
  }catch(e){if(polling===id)error.value=(e as Error).message}
}
async function open(){
  error.value='';notice.value=''
  if(!dialog.value?.open)dialog.value?.showModal()
  await Promise.all([loadStatus(),restore()])
  input.value?.focus()
}
function clearScreen(){
  hiddenJobCount.value=jobs.value.length
  helpVisible.value=false;notice.value='屏幕已清空；会话上下文仍保留。'
}
function commandText(command:string){
  const target=scope.value?`${scope.value.path}（${scope.value.kind}）`:''
  if(command==='/import')return `请导入当前作用域中的作品：${target}。先识别，再按受限流程导入，最后报告资料缺口。`
  if(command==='/scan')return `请只读扫描并识别当前作用域：${target}，先告诉我发现了什么，不要导入。`
  if(command==='/missing')return '请检查当前收藏的资料、封面和关联数据缺口，给出简洁报告。'
  return ''
}
async function execute(raw:string){
  if(raw==='/clear'){clearScreen();return}
  if(raw==='/help'){helpVisible.value=!helpVisible.value;return}
  if(raw==='/model'){notice.value=status.value.configured?`当前模型：${status.value.model} · ${status.value.base_url||'默认接口'}`:'尚未配置模型，请打开模型设置。';return}
  if(raw==='/undo'){await undo();return}
  if(raw.startsWith('/')){
    if(!commands.includes(raw)){notice.value='未知命令。输入 /help 查看可用命令。';return}
    if(['/import','/scan'].includes(raw)&&!scope.value){notice.value='请先使用上方按钮选择目录或 EXE。';return}
  }
  if(!status.value.configured){notice.value='请先完成模型配置。';return}
  const message=commandText(raw)||raw
  busy.value=true;error.value='';notice.value='';helpVisible.value=false
  try{
    const id=await api('run',{message,session_id:sessionId.value,scope:scope.value}) as string
    await restore()
    await poll(id)
  }catch(e){error.value=(e as Error).message}
  finally{busy.value=false}
}
async function quick(command:string){
  if(!status.value.configured||active.value||busy.value)return
  if(['/import','/scan'].includes(command)&&!scope.value){notice.value='请先使用上方按钮选择目录或 EXE。';return}
  draft.value=''
  await execute(command)
}
function newSession(){
  if(active.value||busy.value)return
  sessionId.value=crypto.randomUUID();localStorage.aiTerminalSession=sessionId.value
  jobs.value=[];hiddenJobCount.value=0;notice.value='已开始新会话';error.value='';helpVisible.value=false;finishedChanged.value=false
}
async function send(){
  const raw=draft.value.trim()
  if(!raw||busy.value||active.value)return
  history.value=[...history.value.filter(row=>row!==raw),raw].slice(-50)
  localStorage.aiTerminalHistory=JSON.stringify(history.value)
  historyIndex=history.value.length
  draft.value=''
  await execute(raw)
}
async function stop(){
  if(!current.value)return
  busy.value=true;error.value=''
  try{upsert(await api('stop',{id:current.value.id}) as Job);notice.value='已请求停止；当前网络请求结束后生效。'}
  catch(e){error.value=(e as Error).message}
  finally{busy.value=false}
}
async function retry(){
  if(!current.value)return
  busy.value=true;error.value=''
  try{
    const id=await api('retry',{id:current.value.id}) as string
    await restore();await poll(id)
  }catch(e){error.value=(e as Error).message}
  finally{busy.value=false}
}
async function confirmOperation(approved:boolean){
  if(!current.value)return
  busy.value=true;error.value=''
  try{
    upsert(await api('confirm',{id:current.value.id,approved}) as Job)
    poll(current.value.id)
  }catch(e){error.value=(e as Error).message}
  finally{busy.value=false}
}
async function undo(){
  const target=current.value
  if(!target||!target.changed.length)return
  if(!window.confirm('撤销这次任务记录的改动？编辑会逐步回退，新导入的名片会归档，不会删除游戏文件。'))return
  busy.value=true;error.value=''
  try{
    await api('undo',{id:target.id})
    finishedChanged.value=true
    await restore()
    notice.value='本次任务的已记录改动已撤销。'
  }catch(e){error.value=(e as Error).message}
  finally{busy.value=false}
}
async function choose(kind:'root'|'folder'|'exe'){
  if(!props.desktop||active.value)return
  error.value='';notice.value=''
  try{
    const response=await fetch('/api/import/pick',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({mode:kind})})
    const picked=await response.json()
    if(!response.ok)throw Error(picked.error||'目录选择失败')
    if(!picked.path)return
    scope.value={path:picked.path,kind}
    localStorage.aiTerminalScope=JSON.stringify(scope.value)
    notice.value='作用域已更新，输入 /scan 可只读识别，输入 /import 可开始导入。'
  }catch(e){error.value=(e as Error).message}
}
function clearScope(){
  scope.value=null;localStorage.removeItem('aiTerminalScope');notice.value='作用域已切换为当前收藏。'
}
function configure(){
  dialog.value?.close()
  emit('configure')
}
function close(){dialog.value?.close()}
function onClose(){if(finishedChanged.value)location.reload()}
function backdrop(e:MouseEvent){if(e.target===dialog.value)close()}
function onKeydown(e:KeyboardEvent){
  if(e.isComposing)return
  if(e.ctrlKey&&e.key.toLowerCase()==='c'){
    e.preventDefault()
    if(active.value)stop()
    else if(draft.value)draft.value=''
    return
  }
  if(e.ctrlKey&&e.key.toLowerCase()==='l'){e.preventDefault();clearScreen();return}
  if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();send();return}
  if(e.key==='Tab'){
    const match=commands.find(command=>command.startsWith(draft.value.trim())&&draft.value.trim())
    if(match){e.preventDefault();draft.value=match;input.value?.focus()}
    return
  }
  if(e.key==='ArrowUp'&&!e.shiftKey){
    e.preventDefault();historyIndex=Math.max(0,historyIndex-1)
    draft.value=history.value[historyIndex]||'';return
  }
  if(e.key==='ArrowDown'&&!e.shiftKey){
    e.preventDefault();historyIndex=Math.min(history.value.length,historyIndex+1)
    draft.value=history.value[historyIndex]||''
  }
}
function format(value:unknown){
  if(value===undefined||value===null||value==='')return '—'
  return typeof value==='string'?value:JSON.stringify(value,null,2)
}
defineExpose({open})
</script>

<template>
  <dialog ref="dialog" class="assistant terminalPanel" :class="{expanded}" aria-label="AI 收藏任务终端" @close="onClose" @cancel.prevent="close" @click="backdrop">
    <header class="termHead">
      <div><h2><Terminal/>GAMEVAULT <span>/ AGENT</span></h2><small>smolagents · LiteLLM · 受限收藏工具</small></div>
      <div class="termWindowActions">
        <button type="button" :aria-label="expanded?'退出全屏':'全屏终端'" :title="expanded?'退出全屏':'全屏终端'" @click="expanded=!expanded"><Minimize2 v-if="expanded"/><Maximize2 v-else/></button>
        <button type="button" aria-label="关闭任务终端" title="关闭；任务和会话会保留" @click="close"><X/></button>
      </div>
    </header>
    <div class="termStatus">
      <span class="termLive"><i/>{{status.model||'未配置模型'}}</span>
      <span>{{count}} 项收藏</span>
      <span class="termRuntime">{{status.runtime?.name||'agent'}} {{status.runtime?.version||''}}</span>
    </div>
    <div class="termScope">
      <div><small>SCOPE</small><span :title="scopeLabel">{{scopeLabel}}</span></div>
      <button type="button" :disabled="!desktop||active" title="选择单个游戏目录" @click="choose('folder')"><FolderOpen/>选择目录</button>
      <button type="button" :disabled="!desktop||active" title="选择包含多个游戏的一级根目录" @click="choose('root')">批量根目录</button>
      <button type="button" :disabled="!desktop||active" @click="choose('exe')"><FileBox/>选择 EXE</button>
      <button v-if="scope" type="button" class="termScopeClear" title="清除目录作用域" @click="clearScope"><X/></button>
    </div>

    <section ref="terminal" class="termLog" aria-label="终端任务记录" aria-live="polite">
      <div class="termBoot"><span>GameVault collection shell</span><span>输入 /help 查看命令；直接输入中文也可以。</span></div>
      <div v-if="!status.configured" class="termSetup">
        <p><span>!</span> agent runtime is not configured</p>
        <p>在设置中选好服务商、填写自己的 API Key 并选择模型后即可使用。入口不会因未配置而消失。</p>
        <button type="button" @click="configure">打开模型设置<ChevronRight/></button>
      </div>
      <div v-if="status.runtime&& !status.runtime.available" class="termError">桌面运行时缺少 smolagents，请重新安装依赖或使用完整打包版本。</div>

      <template v-for="jobItem in visibleJobs" :key="jobItem.id">
        <div v-for="(message,index) in jobItem.messages.filter(row=>row.role==='user')" :key="'u'+index" class="termUser"><span>›</span><pre>{{message.content}}</pre></div>
        <details v-for="(step,index) in jobItem.steps" :key="jobItem.id+'s'+index" class="termStep" :class="step.status">
          <summary><span class="termGlyph">{{step.status==='success'?'✓':step.status==='error'?'✗':step.status==='waiting'?'!':'●'}}</span><b>{{step.label}}</b><small>{{step.summary}}</small></summary>
          <div class="termDetail"><label>工具</label><pre>{{step.name}}</pre><label>调用参数</label><pre>{{format(step.arguments)}}</pre><label>返回结果</label><pre>{{format(step.result)}}</pre></div>
        </details>
        <div v-if="jobItem.status==='needs_confirmation'&&jobItem.confirmation" class="termConfirm" role="alert">
          <strong>需要确认 [Y/n]</strong>
          <p>{{jobItem.confirmation.summary}}</p>
          <div><button type="button" :disabled="busy" @click="confirmOperation(true)">Y / 批准</button><button type="button" :disabled="busy" @click="confirmOperation(false)">n / 拒绝</button></div>
        </div>
        <div v-for="(message,index) in jobItem.messages.filter(row=>row.role==='assistant')" :key="'a'+index" class="termAnswer"><span>✓</span><pre>{{message.content}}</pre></div>
        <p v-if="jobItem.error" class="termError" role="alert">✗ {{jobItem.error}}</p>
        <div v-if="['completed','error','stopped'].includes(jobItem.status)&&(jobItem.changed.length||jobItem.status!=='completed')" class="termDone">
          <button v-if="jobItem.status!=='completed'" type="button" :disabled="busy" @click="retry"><RotateCcw/>重试</button>
          <button v-if="jobItem.changed.length" type="button" :disabled="busy" @click="undo"><Undo2/>撤销本次任务</button>
          <span v-if="jobItem.changed.length">{{jobItem.changed.length}} 项变更已记录</span>
        </div>
      </template>
      <div v-if="helpVisible" class="termHelp">
        <p>/import <span>导入当前目录或 EXE</span></p><p>/scan <span>只读扫描当前作用域</span></p>
        <p>/missing <span>报告收藏缺口</span></p><p>/undo <span>撤销最近任务</span></p>
        <p>/clear <span>清屏但保留上下文</span></p><p>/model <span>显示模型配置</span></p><p>/help <span>显示此帮助</span></p>
      </div>
      <p v-if="notice" class="termNotice">{{notice}}</p>
      <p v-if="error" class="termError" role="alert">✗ {{error}}</p>
    </section>

    <div class="termQuick">
      <button type="button" :disabled="!status.configured||active||busy" @click="quick('/scan')">扫描当前目录</button>
      <button type="button" :disabled="!status.configured||active||busy" @click="quick('/import')">导入并补全</button>
      <button type="button" :disabled="!status.configured||active||busy" @click="quick('/missing')">检查缺口</button>
      <button type="button" :disabled="active||busy" @click="newSession">新会话</button>
    </div>
    <div class="termComposer">
      <div class="termInput"><span>›</span><textarea ref="input" v-model="draft" rows="1" maxlength="12000" :disabled="!status.configured||active||busy" aria-label="任务终端输入" placeholder="输入任务或 / 命令…" @keydown="onKeydown"/><i class="termCursor"/></div>
      <div class="termHints"><span>Enter 发送 · Shift+Enter 换行 · Ctrl+C 停止 · ↑↓ 历史 · Ctrl+L 清屏 · Tab 补全</span><button v-if="active" type="button" :disabled="busy" @click="stop"><Square/>停止</button><button v-else type="button" :disabled="!draft.trim()||busy||!status.configured" @click="send">执行<Check/></button></div>
      <small>资料会发送给所选模型。助手只限收藏相关工具，不是通用 shell；不会写游戏目录、启动程序或自动公开线索。</small>
    </div>
  </dialog>
</template>
