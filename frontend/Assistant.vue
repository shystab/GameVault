<script setup lang="ts">
import {chatClient} from './chat.js'
import {computed, nextTick, ref, watch,onUnmounted} from 'vue'
import {ImagePlus, Check, ChevronRight, FileBox, FolderOpen, Maximize2, Minimize2, RotateCcw, Square, Terminal, Undo2, X} from 'lucide-vue-next'

type Scope={path:string,kind:'root'|'folder'|'exe'}
type Step={label:string,name:string,status:string,summary:string,arguments?:unknown,result?:unknown}
type Message={role:string,failure?:boolean,content:string}
type Usage={vision_calls?:number,calls?:number,input_tokens?:number,output_tokens?:number,total_tokens?:number,cost_usd?:number,cost_known?:boolean,context_tokens?:number,context_limit?:number|null}
type Job={
  has_image?:boolean,id:string,session_id:string,status:string,messages:Message[],steps:Step[],error:string|null,
  changed:{label:string,summary:string}[],confirmation:null|{summary:string,details?:Record<string,unknown>},
  retry_of:string|null,created_at?:string,compacted?:boolean|string,usage?:Usage
}
type Status={configured:boolean,has_key:boolean,base_url:string,model:string,mcp_url?:string,mcp_tools?:string,runtime?:{name:string,version:string|null,available:boolean}}
const props=defineProps<{desktop:boolean,count:number}>()
const emit=defineEmits<{configure:[]}>()

const dialog=ref<HTMLDialogElement>()
const terminal=ref<HTMLElement>()
const input=ref<HTMLTextAreaElement>()
const draft=ref('')
const picture=ref<File|null>(null)
const picker=ref<HTMLInputElement>()
function attach(file?:File){
  if(!file||active.value||busy.value)return
  if(!['image/png','image/jpeg','image/webp'].includes(file.type)||file.size>6000000){
    error.value='请选择不超过 6 MB 的 PNG、JPEG 或 WebP 图片。';scroll();return
  }
  picture.value=file;error.value='';notice.value='';input.value?.focus()
}
function pasteImage(e:ClipboardEvent){
  const file=e.clipboardData?.files[0]
  if(file){e.preventDefault();attach(file)}
}
function encodeImage(file:File){
  return new Promise<string>((resolve,reject)=>{
    const reader=new FileReader()
    reader.onload=()=>resolve(String(reader.result).split(',')[1])
    reader.onerror=()=>reject(Error('无法读取图片'))
    reader.readAsDataURL(file)
  })
}
function candidates(job:Job){
  return job.steps.filter(s=>s.name==='image_search').flatMap(s=>{
    const data=s.result as {candidates?:{title:string,source:string,image:string}[]}
    return (data?.candidates||[]).filter(x=>/^https?:\/\//i.test(x.source)&&/^https?:\/\//i.test(x.image))
  }).slice(0,8)
}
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
const clearedThrough=ref('')
const history=ref<string[]>([])
let historyIndex=0
let timer:ReturnType<typeof setTimeout>|null=null
let pushVersion=0
const descriptions:Record<string,string>={
  '/scan':'只读识别所选目录或 EXE', '/import':'导入所选作品', '/missing':'查看收藏缺少哪些资料',
  '/new':'开始新对话', '/clear':'清屏，保留上下文', '/undo':'撤销最近任务的改动',
  '/model':'查看当前模型', '/help':'查看快捷键与命令'
}
const commands=Object.keys(descriptions)
const selected=ref(0)
const dismissed=ref(false)
const fontSize=ref(Math.min(23,Math.max(13,Number(localStorage.terminalFont)||16)))
const menu=computed(()=>{
  const q=draft.value.trim()
  return !dismissed.value&&q.startsWith('/')&&!commands.includes(q)
    ?commands.filter(c=>c.startsWith(q)):[]
})
watch(draft,()=>{selected.value=0;dismissed.value=false},{flush:'sync'})
function complete(command:string){
  draft.value=''
  void execute(command)
}
function resetFont(){fontSize.value=16;localStorage.terminalFont='16'}
function shortcuts(e:KeyboardEvent){
  if(e.isComposing)return
  if(e.key==='Escape'&&menu.value.length){
    e.preventDefault();e.stopPropagation();dismissed.value=true;return
  }
  if(!e.ctrlKey&&!e.metaKey)return
  if(['=','+','-','0'].includes(e.key)){
    e.preventDefault();e.stopPropagation()
    fontSize.value=e.key==='0'?16:Math.max(13,Math.min(23,fontSize.value+(e.key==='-'?-1:1)))
    localStorage.terminalFont=String(fontSize.value)
  }
  if(e.key.toLowerCase()==='c'&&active.value&&!window.getSelection()?.toString()){
    e.preventDefault();e.stopPropagation();stop()
  }
}
const activity:Record<string,string>={
  browser:'正在浏览网页',image:'正在查看图片',files:'正在处理文件',skill:'正在查阅技能说明',
  vault_query:'正在筛选收藏',image_view:'正在辨认截图中的文字和画面',image_search:'正在查找图片出处',
  mcp_list:'正在查看已允许的外部工具',mcp_call:'正在等待外部工具返回',
  web_search:'正在搜索公开资料',web_fetch:'正在阅读网页',find_game:'正在比对作品线索',
  steam_probe:'正在核对 Steam 商店页',dlsite_probe:'正在核对 DLsite 商品页',
  vault_missing:'正在检查收藏缺少哪些资料',vault_identify:'正在识别本地作品',
  import_scan:'正在扫描所选目录',import_probe:'正在识别游戏文件',import_confirm:'正在导入作品',
  vault_card:'正在处理作品名片',vault_get:'正在读取名片',vault_list:'正在查找收藏'
}
function formatUsage(usage?:Usage){
  if(!usage||!usage.calls)return ''
  const num=(value?:number)=>Math.max(0,Number(value)||0)
  const short=(value:number)=>value>=1000000?(value/1000000).toFixed(2)+'M':value>=1000?(value/1000).toFixed(value>=100000?0:1)+'k':String(value)
  const parts=[`输入 ${short(num(usage.input_tokens))}`,`输出 ${short(num(usage.output_tokens))}`]
  if(usage.vision_calls)parts.push('含视觉 '+usage.vision_calls+' 次')
  if(usage.cost_known){const cost=num(usage.cost_usd);parts.push(`估算 $${cost>=0.01?cost.toFixed(4):cost.toFixed(6)}`)}
  if(num(usage.context_tokens)>0&&num(usage.context_limit)>0){
    const percent=Math.min(100,Math.round(num(usage.context_tokens)/num(usage.context_limit)*100))
    parts.push(`上下文 ${percent}% (${short(num(usage.context_tokens))}/${short(num(usage.context_limit))})`)
  }else if(num(usage.context_tokens)>0){
    parts.push(`本轮上下文 ${short(num(usage.context_tokens))}`)
  }
  return '模型用量：'+parts.join(' · ')
}
function progress(job:Job){
  const last=job.steps.at(-1)
  if(!last)return '正在准备回复…'
  const done=[...job.steps].reverse().find(s=>s.status==='success')
  let finding=''
  if(done){
    const data=done.result as any
    if(done.name==='web_search'&&Array.isArray(data))finding='找到 '+data.length+' 条网页线索'
    else if(done.name==='web_fetch'&&data?.title)finding=(data.notice?'读到页面标题':'已阅读')+'《'+String(data.title).slice(0,54)+'》'
    else if(done.name==='import_scan'&&typeof data?.total==='number')finding='发现 '+data.total+' 个游戏目录'
    else if(done.name==='vault_missing')finding='已检查收藏资料'
    else if(done.name==='import_probe')finding=data?.exe_name?'找到主程序 '+data.exe_name:'暂未识别出主程序'
    else if(done.name==='import_confirm'&&Array.isArray(data?.ids))finding='已导入 '+data.ids.length+' 部作品'
    else if(done.name==='vault_card'&&data?.dry_run)finding='已生成名片预览，尚未保存'
    else if(done.name==='find_game'&&Array.isArray(data)){
      const n=data.filter(x=>x&&!x.error).length
      finding=n?'找到 '+n+' 个候选作品':'暂时没有匹配的作品'
    }
  }
  const now=last.status==='running'?(activity[last.name]||'正在处理'+last.label)
    :last.status==='error'?'这一步没成功，正在检查原因':'正在整理结果'
  return finding?finding+'，'+now:now
}
const sessionId=ref('')
try{scope.value=JSON.parse(localStorage.aiTerminalScope||'null')}catch{scope.value=null}

const current=computed(()=>jobs.value.at(-1)||null)
const visibleJobs=computed(()=>jobs.value.slice(hiddenJobCount.value))
watch(()=>!busy.value&&!['queued','running','needs_confirmation'].includes(current.value?.status||''),ready=>{
  if(ready&&dialog.value?.open)nextTick(()=>input.value?.focus({preventScroll:true}))
})
const active=computed(()=>!!current.value&&['queued','running','needs_confirmation'].includes(current.value.status))
const scopeLabel=computed(()=>scope.value?({root:'批量根目录',folder:'游戏目录',exe:'EXE 主程序'}[scope.value.kind]+' · '+scope.value.path):'当前收藏')

async function api(path:string,body?:unknown){
  if(body!==undefined){
    const pending=channel.send(path,body)
    if(pending)return pending
  }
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
function loadSession(state:{session_id:string,jobs:Job[]}){
  if(sessionId.value!==state.session_id){
    history.value=state.jobs.flatMap(j=>j.messages.filter(m=>m.role==='user').map(m=>m.content))
    historyIndex=history.value.length
    clearedThrough.value=''
  }
  sessionId.value=state.session_id
  jobs.value=state.jobs
  hiddenJobCount.value=clearedThrough.value?jobs.value.findIndex(row=>row.id===clearedThrough.value)+1:0
}
async function restore(){
  const before=pushVersion
  try{
    const data=await api('session')
    if(pushVersion===before)loadSession(data)
    fallback()
    await scroll()
  }catch(e){error.value=(e as Error).message;fallback()}
}
function fallback(){
  if(timer)clearTimeout(timer)
  if(!channel.online()&&active.value)timer=setTimeout(restore,1800)
}
const channel=chatClient((packet:any)=>{
  pushVersion++
  if(timer)clearTimeout(timer)
  const el=terminal.value
  const follow=!el||el.scrollHeight-el.scrollTop-el.clientHeight<72
  if(packet.type==='session')loadSession(packet)
  else if(packet.job.session_id===sessionId.value)upsert(packet.job)
  if(!active.value&&current.value?.changed.length){
    finishedChanged.value=true
    window.dispatchEvent(new Event('vault-changed'))
  }
  if(follow)scroll()
},fallback)
onUnmounted(()=>{channel.close();if(timer)clearTimeout(timer)})
async function scroll(){
  await nextTick()
  terminal.value?.scrollTo({top:terminal.value.scrollHeight,behavior:'smooth'})
}
function upsert(next:Job){
  const index=jobs.value.findIndex(row=>row.id===next.id)
  if(index<0)jobs.value.push(next)
  else jobs.value[index]=next
}
async function open(){
  error.value='';notice.value=''
  if(!dialog.value?.open)dialog.value?.showModal()
  channel.connect()
  await Promise.all([loadStatus(),restore()])
  input.value?.focus()
}
function clearScreen(){
  clearedThrough.value=current.value?.id||''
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
  if(raw==='/new'){await newSession();return}
  if(raw==='/clear'){clearScreen();return}
  if(raw==='/help'){helpVisible.value=!helpVisible.value;await scroll();return}
  if(raw==='/model'){notice.value=status.value.configured?`当前模型：${status.value.model} · ${status.value.base_url||'默认接口'}`:'尚未配置模型，请打开模型设置。';return}
  if(raw==='/undo'){await undo();return}
  if(raw.startsWith('/')){
    if(!commands.includes(raw)){notice.value='未知命令。输入 /help 查看可用命令。';return}
    if(['/import','/scan'].includes(raw)&&!scope.value){notice.value='请先使用上方按钮选择目录或 EXE。';return}
  }
  if(!status.value.configured){notice.value='请先完成模型配置。';return}
  const message=raw
  busy.value=true;error.value='';notice.value='';helpVisible.value=false
  try{
    const image=picture.value?await encodeImage(picture.value):undefined
    await api('run',{message,session_id:sessionId.value||undefined,scope:scope.value,image})
    picture.value=null
    if(!channel.online())await restore()
  }catch(e){error.value=(e as Error).message}
  finally{busy.value=false}
}
async function newSession(){
  if(active.value||busy.value)return
  busy.value=true
  try{
    loadSession(await api('new',{}))
    picture.value=null;draft.value='';history.value=[];historyIndex=0
    notice.value='已开始新会话';error.value='';helpVisible.value=false;input.value?.focus()
  }catch(e){error.value=(e as Error).message}
  finally{busy.value=false}
}
async function send(){
  const raw=draft.value.trim()||(picture.value?'请识别这张截图中的游戏，给出线索，不要写入。':'')
  if(!raw||busy.value||active.value)return
  if(menu.value.length){draft.value='';await execute(menu.value[selected.value]);return}
  history.value=[...history.value.filter(row=>row!==raw),raw].slice(-50)
  historyIndex=history.value.length
  draft.value=''
  await execute(raw)
  if(!active.value)await scroll()
}
async function stop(){
  if(!current.value)return
  busy.value=true;error.value=''
  try{upsert(await api('stop',{id:current.value.id}) as Job);notice.value='已请求停止；当前网络请求结束后生效。'}
  catch(e){error.value=(e as Error).message}
  finally{busy.value=false}
}
async function retry(target:Job){
  if(active.value)return
  busy.value=true;error.value=''
  try{
    await api('retry',{id:target.id})
    if(!channel.online())await restore()
  }catch(e){error.value=(e as Error).message}
  finally{busy.value=false}
}
async function confirmOperation(approved:boolean){
  if(!current.value)return
  busy.value=true;error.value=''
  try{
    upsert(await api('confirm',{id:current.value.id,approved}) as Job)
    fallback()
  }catch(e){error.value=(e as Error).message}
  finally{busy.value=false}
}
async function undo(target=current.value){
  if(active.value)return
  if(!target||!target.changed.length){notice.value='这次任务没有可撤销的改动。';return}
  if(!window.confirm('撤销这次任务记录的改动？编辑会逐步回退，新导入的名片会归档，不会删除游戏文件。'))return
  busy.value=true;error.value=''
  try{
    await api('undo',{id:target.id})
    window.dispatchEvent(new Event('vault-changed'))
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
function onClose(){picture.value=null;if(finishedChanged.value){finishedChanged.value=false;window.dispatchEvent(new Event('vault-changed'))}}
function backdrop(e:MouseEvent){if(e.target===dialog.value)close()}
function onKeydown(e:KeyboardEvent){
  if(e.isComposing)return
  if(menu.value.length&&!e.shiftKey){
    if(['ArrowDown','ArrowUp'].includes(e.key)){
      e.preventDefault()
      selected.value=(selected.value+(e.key==='ArrowDown'?1:-1)+menu.value.length)%menu.value.length
      nextTick(()=>dialog.value?.querySelector('.termMenu .chosen')?.scrollIntoView({block:'nearest'}))
      return
    }
    if(e.key==='Tab'||e.key==='Enter'){
      e.preventDefault();complete(menu.value[selected.value]);return
    }
  }
  if(e.ctrlKey&&e.key.toLowerCase()==='c'){
    if(input.value?.selectionStart!==input.value?.selectionEnd||window.getSelection()?.toString())return
    e.preventDefault()
    if(active.value)stop()
    else if(draft.value)draft.value=''
    return
  }
  if(e.ctrlKey&&e.key.toLowerCase()==='l'){e.preventDefault();draft.value='';clearScreen();return}
  if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();send();return}
  if(e.key==='Tab')return
  if(draft.value.includes('\n'))return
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
  <dialog ref="dialog" class="assistant terminalPanel" @dragover.prevent @drop.prevent="attach($event.dataTransfer?.files[0])" :style="{'--term-size':fontSize+'px'}" @keydown.capture="shortcuts" :class="{expanded}" aria-label="AI 收藏任务终端" @close="onClose" @cancel.prevent="close" @click="backdrop">
    <header class="termHead">
      <div><h2><Terminal/>GAMEVAULT <span>/ AGENT</span></h2><small>输入 / 查看命令 · Ctrl 加减键调整字号</small></div>
      <div class="termWindowActions">
        <button class="termFont" title="重置字号 Ctrl+0" @click="resetFont">{{fontSize}}px</button>
        <button type="button" :aria-label="expanded?'退出全屏':'全屏终端'" :title="expanded?'退出全屏':'全屏终端'" @click="expanded=!expanded"><Minimize2 v-if="expanded"/><Maximize2 v-else/></button>
        <button type="button" aria-label="关闭任务终端" title="关闭；任务和会话会保留" @click="close"><X/></button>
      </div>
    </header>
    <div class="termStatus">
      <span class="termLive"><i/>{{status.model||'未配置模型'}}</span>
      <span>{{count}} 项收藏</span>
      <span class="termRuntime" :title="status.runtime?.name+' '+(status.runtime?.version||'')">/new 新对话</span>
    </div>
    <div class="termScope">
      <div><small>SCOPE</small><span :title="scopeLabel">{{scopeLabel}}</span></div>
      <button type="button" :disabled="!desktop||active" title="选择单个游戏目录" @click="choose('folder')"><FolderOpen/>选择目录</button>
      <button type="button" :disabled="!desktop||active" title="选择包含多个游戏的一级根目录" @click="choose('root')">批量根目录</button>
      <button type="button" :disabled="!desktop||active" @click="choose('exe')"><FileBox/>选择 EXE</button>
      <button v-if="scope" type="button" class="termScopeClear" :disabled="active" title="清除目录作用域" @click="clearScope"><X/></button>
    </div>

    <section ref="terminal" class="termLog" aria-label="终端任务记录" aria-live="polite">
      <div v-if="!visibleJobs.length&&status.configured&&!notice" class="termBoot"><span>想找哪部游戏？</span><span>可以直接描述你记得的线索，或选个目录让我看看。</span></div>
      <div v-if="!status.configured" class="termSetup">
        <p><span>!</span> 先连接一个模型</p>
        <p>在设置中选好服务商、填写自己的 API Key 并选择模型后即可使用。</p>
        <button type="button" @click="configure">打开模型设置<ChevronRight/></button>
      </div>
      <div v-if="status.runtime&& !status.runtime.available" class="termError">桌面运行时缺少 smolagents，请重新安装依赖或使用完整打包版本。</div>

      <template v-for="jobItem in visibleJobs" :key="jobItem.id">
        <div v-for="(message,index) in jobItem.messages.filter(row=>row.role==='user')" :key="'u'+index" class="termUser"><span>›</span><pre>{{message.content}}</pre></div>
        <p v-if="jobItem.has_image" class="termNotice">附图 · 原图未保存在对话中</p>
        <details v-if="candidates(jobItem).length" class="imageCandidates" open>
          <summary>{{candidates(jobItem).length}} 张候选图片 · 点击图片查看出处</summary>
          <div class="candidateGrid">
            <figure v-for="(c,n) in candidates(jobItem)" :key="n" class="candidateCard">
              <a :href="c.source" target="_blank" rel="noopener noreferrer"><img :src="'/api/assistant/image?url='+encodeURIComponent(c.image)" loading="lazy" referrerpolicy="no-referrer" alt=""></a>
              <figcaption><a :href="c.source" target="_blank" rel="noopener noreferrer">{{c.title||'来源页'}} ↗</a><a :href="c.image" target="_blank" rel="noopener noreferrer">原图 ↗</a></figcaption>
            </figure>
          </div>
        </details>
        <p v-if="jobItem.compacted" class="termNotice">{{jobItem.compacted==='restored'?'已恢复上次对话摘要，可继续追问。':'对话较长，已保留最近几轮问答节选。'}}</p>
        <p v-if="['queued','running'].includes(jobItem.status)" class="termProgress">{{progress(jobItem)}}</p>
        <p v-if="formatUsage(jobItem.usage)" class="termNotice" title="按当前模型公开单价估算，未计缓存折扣，仅供参考">{{formatUsage(jobItem.usage)}}</p>
        <div class="termProgress" aria-live="polite">
          <p v-for="(line,i) in jobItem.messages.filter(m=>m.role==='progress')" :key="i" :class="{failed:line.failure}">{{line.content}}</p>
        </div>
        <details v-if="jobItem.steps.length" class="termTrace">
          <summary>{{jobItem.steps.length}} 步操作<span v-if="jobItem.steps.some(s=>s.status==='error')"> · {{jobItem.steps.filter(s=>s.status==='error').length}} 步未成功</span></summary>
        <details v-for="(step,index) in jobItem.steps" :key="jobItem.id+'s'+index" class="termStep" :class="step.status">
          <summary><span class="termGlyph">{{step.status==='success'?'✓':step.status==='error'?'✗':step.status==='waiting'?'!':'●'}}</span><b>{{step.label}}</b><small>{{step.summary}}</small></summary>
          <div class="termDetail"><label>工具</label><pre>{{step.name}}</pre><label>调用参数</label><pre>{{format(step.arguments)}}</pre><label>返回结果</label><pre>{{format(step.result)}}</pre></div>
        </details>
        </details>
        <div v-if="jobItem.status==='needs_confirmation'&&jobItem.confirmation" class="termConfirm" role="alert">
          <strong>需要确认 [Y/n]</strong>
          <p>{{jobItem.confirmation.summary}}</p>
          <pre v-if="jobItem.confirmation.details?.service">{{format(jobItem.confirmation.details)}}</pre>
          <div><button type="button" :disabled="busy" @click="confirmOperation(true)">Y / 批准</button><button type="button" :disabled="busy" @click="confirmOperation(false)">n / 拒绝</button></div>
        </div>
        <div v-for="(message,index) in jobItem.messages.filter(row=>row.role==='assistant')" :key="'a'+index" class="termAnswer"><span>✓</span><pre>{{message.content}}</pre></div>
        <p v-if="jobItem.error" class="termError" role="alert">✗ {{jobItem.error}}</p>
        <div v-if="['completed','error','stopped'].includes(jobItem.status)&&(jobItem.changed.length||jobItem.status!=='completed')" class="termDone">
          <button v-if="jobItem.status!=='completed'&&!jobItem.has_image" type="button" :disabled="busy" @click="retry(jobItem)"><RotateCcw/>重试</button>
          <button v-if="jobItem.changed.length" type="button" :disabled="busy" @click="undo(jobItem)"><Undo2/>撤销本次任务</button>
          <span v-if="jobItem.changed.length">{{jobItem.changed.length}} 项变更已记录</span>
        </div>
      </template>
      <div v-if="helpVisible" class="termHelp">
        <p v-for="c in commands" :key="c">{{c}}<span>{{descriptions[c]}}</span></p>
        <p>Ctrl+L<span>清屏</span>　Ctrl+0<span>重置字号</span></p>
      </div>
      <p v-if="notice" class="termNotice">{{notice}}</p>
      <p v-if="error" class="termError" role="alert">✗ {{error}}</p>
    </section>

    <div class="termComposer">
      <div v-if="menu.length" class="termMenu" role="listbox" aria-label="命令">
        <button v-for="(c,i) in menu" :key="c" type="button" role="option" :aria-selected="i===selected" :class="{chosen:i===selected}" @mousedown.prevent @click="complete(c)">
          <b>{{c}}</b><span>{{descriptions[c]}}</span><small v-if="selected===i">Tab</small>
        </button>
      </div>
      <div v-if="picture" class="pictureTag"><span>{{picture.name}} · 由当前模型识别</span><button type="button" aria-label="移除截图" @click="picture=null"><X/></button></div>
      <input ref="picker" type="file" accept="image/jpeg,image/png,image/webp" hidden @change="attach(picker?.files?.[0]);if(picker)picker.value=''">
      <div class="termInput"><span>›</span><textarea @paste="pasteImage" ref="input" v-model="draft" rows="1" maxlength="12000" :disabled="!status.configured||active||busy" aria-label="任务终端输入" placeholder="直接提问，或输入 / 选择命令" @keydown="onKeydown"/><button v-if="status.configured" class="attachShot" type="button" :disabled="active||busy" :title="status.vision_model?'附加截图，也可粘贴':'设置截图识别'" aria-label="附加截图" @click="status.vision_model?picker?.click():configure()"><ImagePlus/></button></div>
      <div class="termHints"><span>{{active?'Ctrl+C 停止':menu.length?'↑↓ 选择 · Tab 补全 · Esc 收起':'Enter 发送 · Shift+Enter 换行 · ↑↓ 历史'}}</span><button v-if="active" type="button" :disabled="busy" @click="stop"><Square/>停止</button><button v-else type="button" :disabled="(!draft.trim()&&!picture)||busy||!status.configured" @click="send">发送<Check/></button></div>
      <small>对话和工具结果会发送给所选模型。游戏目录只读。</small>
    </div>
  </dialog>
</template>
