<script setup lang="ts">
import {ref,reactive,computed} from 'vue'
import {X,FolderOpen,FileBox,FolderSearch,LoaderCircle,Check,ImagePlus,ArrowRight,RotateCcw} from 'lucide-vue-next'

type Item={
  path:string;folder:string;name:string;title_cn:string;title_jp:string;
  exe:string;exe_name?:string;size_mb:number;id:string;registered?:string|null;
  excluded?:boolean;state:'pending'|'ready'|'existing'|'error';error?:string;included:boolean;
}
type Phase='choose'|'probing'|'detected'|'review'|'importing'|'done'
const props=defineProps<{desktop:boolean}>()

const dialog=ref<HTMLDialogElement>()
const fileInput=ref<HTMLInputElement>()
const phase=ref<Phase>('choose')
const modeKind=ref<'batch'|'single'>('batch')
const root=ref('')
const items=ref<Item[]>([])
const probed=ref(0)
const probingName=ref('')
const error=ref('')
const busy=ref(false)
const imported=ref(0)
const skipped=ref(0)
const failed=ref(0)
const changed=ref(false)
const lastId=ref('')
const reviewIndex=ref(0)
const importDone=ref(0)
const modalError=ref('')
let runToken=0

const form=reactive({title_cn:'',title_jp:'',dev:'',release:'',genres:'',desc:''})
const cover=ref<{base64:string,url:string,name:string}|null>(null)

const readyItems=computed(()=>items.value.filter(it=>it.state==='ready'))
const includedReady=computed(()=>items.value.filter(it=>it.state==='ready'&&it.included))
const queue=computed(()=>items.value.filter(it=>it.state==='ready'&&it.included))
const current=computed(()=>queue.value[reviewIndex.value])
const existingCount=computed(()=>items.value.filter(it=>it.state==='existing').length)
const failedProbe=computed(()=>items.value.filter(it=>it.state==='error').length)
const progress=computed(()=>items.value.length?Math.round(probed.value/items.value.length*100):0)
const importProgress=computed(()=>includedReady.value.length?Math.round(importDone.value/includedReady.value.length*100):0)

function reset(){
  runToken++
  phase.value='choose';modeKind.value='batch';root.value='';items.value=[];probed.value=0;probingName.value=''
  error.value='';busy.value=false;imported.value=0;skipped.value=0;failed.value=0;changed.value=false
  lastId.value='';reviewIndex.value=0;importDone.value=0;modalError.value=''
  clearCover()
}
function open(){
  reset()
  dialog.value?.showModal()
  dialog.value!.scrollTop=0
}
async function post(key:string,body:unknown){
  const r=await fetch('/api/import/'+key,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)})
  const data=await r.json().catch(()=>({error:'请求失败'}))
  if(!r.ok)throw Error(data.error||'请求失败')
  return data
}
const lines=(value:string)=>[...new Set(value.split(/[\n,，、]/).map(s=>s.trim()).filter(Boolean))]

async function choose(mode:'root'|'folder'|'exe'){
  if(!props.desktop)return
  error.value=''
  try{
    const picked=await post('pick',{mode})
    if(!picked.path)return
    if(mode==='root'){
      const scan=await post('scan',{folder:picked.path})
      if(!scan.items.length){
        error.value=scan.skipped?'没有发现可以导入的游戏文件夹。':'这个目录里没有子文件夹，可以改用「单个游戏」直接选择。'
        return
      }
      modeKind.value='batch';root.value=scan.root
      items.value=scan.items.map((it:any)=>({
        path:it.path,folder:it.folder,name:it.name,title_cn:it.title_cn,title_jp:it.title_jp,
        exe:'',exe_name:'',size_mb:0,id:it.id,registered:it.registered,
        state:it.registered?'existing':'pending',included:false
      }))
    }else{
      modeKind.value='single';root.value=''
      items.value=[{path:picked.path,folder:'',name:'',title_cn:'',title_jp:'',exe:'',exe_name:'',
        size_mb:0,id:'',state:'pending',included:true}]
    }
    await probeAll()
  }catch(e){error.value=(e as Error).message||String(e)}
}

async function probeAll(){
  phase.value='probing';probed.value=0;probingName.value='';error.value=''
  const token=++runToken
  const list=items.value
  for(let i=0;i<list.length;i++){
    if(token!==runToken)return
    const it=list[i]
    if(it.state==='existing'){probed.value=i+1;continue}
    probingName.value=it.name||it.path
    try{
      const info=await post('probe',{path:it.path})
      if(token!==runToken)return
      Object.assign(it,info)
      it.state=info.registered?'existing':'ready'
      it.included=!info.registered&&(!!info.exe||modeKind.value==='single')
    }catch(e){
      if(token!==runToken)return
      it.state='error';it.error=(e as Error).message;it.included=false
    }
    probed.value=i+1
  }
  if(token!==runToken)return
  probingName.value=''
  if(modeKind.value==='single'){
    if(list[0]?.state==='ready')startReview()
    else phase.value='detected'
  }else phase.value='detected'
}

function cancelProbe(){
  runToken++
  phase.value='choose'
  items.value=[];probed.value=0;probingName.value=''
}

function toggleAll(value:boolean){
  readyItems.value.forEach(it=>it.included=value)
}

function startReview(){
  if(!queue.value.length)return
  reviewIndex.value=0;loadForm();modalError.value='';phase.value='review'
}
function loadForm(){
  const it=current.value
  if(!it)return
  form.title_cn=it.title_cn||it.name
  form.title_jp=it.title_jp||''
  form.dev='';form.release='';form.genres='';form.desc=''
  modalError.value=''
  clearCover()
}
function advance(){
  if(reviewIndex.value+1>=queue.value.length){phase.value='done';return}
  reviewIndex.value++
  loadForm()
}
function skipCurrent(){
  if(busy.value)return
  skipped.value++
  advance()
}

function payloadPatch(){
  const patch:Record<string,unknown>={title_cn:form.title_cn.trim()}
  if(form.title_jp.trim())patch.title_jp=form.title_jp.trim()
  if(form.dev.trim())patch.dev=form.dev.trim()
  if(form.release.trim())patch.release=form.release.trim()
  if(form.desc.trim())patch.desc=form.desc.trim()
  const genres=lines(form.genres)
  if(genres.length)patch.genres=genres
  return patch
}
async function confirmCurrent(){
  const it=current.value
  if(!it||busy.value)return
  if(!form.title_cn.trim()){modalError.value='请填写收藏标题';return}
  busy.value=true;modalError.value=''
  try{
    const res=await post('confirm',{path:it.path,root:modeKind.value==='batch'?root.value:undefined,
      patch:payloadPatch(),cover:cover.value?.base64||null})
    imported.value++;changed.value=true;lastId.value=res.id
    busy.value=false
    advance()
  }catch(e){
    modalError.value=(e as Error).message||'导入失败'
    busy.value=false
  }
}

async function importAll(){
  const list=includedReady.value
  if(!list.length)return
  phase.value='importing';importDone.value=0;modalError.value='';busy.value=true
  let firstId=''
  for(const it of list){
    try{
      const res=await post('confirm',{path:it.path,root:modeKind.value==='batch'?root.value:undefined,patch:{}})
      imported.value++;changed.value=true
      if(!firstId)firstId=res.id
    }catch{failed.value++}
    importDone.value++
  }
  busy.value=false
  lastId.value=firstId
  phase.value='done'
}

function pickCover(e:Event){
  const input=e.target as HTMLInputElement
  const file=input.files?.[0]
  if(!file)return
  if(file.size>8*1024*1024){modalError.value='封面请小于 8 MB';input.value='';return}
  if(!/^image\/(png|jpeg|webp)$/.test(file.type)){modalError.value='请选择 PNG、JPEG 或 WebP 图片';input.value='';return}
  const reader=new FileReader()
  reader.onerror=()=>{modalError.value='读取封面失败'}
  reader.onload=()=>{
    const url=String(reader.result)
    cover.value={base64:url.split(',')[1],url,name:file.name}
    modalError.value=''
  }
  reader.readAsDataURL(file)
  input.value=''
}
function clearCover(){cover.value=null;if(fileInput.value)fileInput.value.value=''}

function backToChoose(){
  if(busy.value)return
  const keepChanged=changed.value
  reset()
  changed.value=keepChanged
}
function finish(){
  if(changed.value){
    if(imported.value===1&&lastId.value)location.hash='#/game/'+encodeURIComponent(lastId.value)
    location.reload()
  }else dialog.value?.close()
}
function onClose(){
  if(changed.value)location.reload()
}
function backdrop(e:MouseEvent){
  if(e.target!==dialog.value||busy.value)return
  if(phase.value==='choose'||phase.value==='done'||phase.value==='detected')dialog.value?.close()
}
function prettySize(mb:number){return mb>=1024?(mb/1024).toFixed(1)+' GB':mb.toFixed(mb>=100?0:1)+' MB'}
function folderLabel(it:Item){return it.folder||it.path}
defineExpose({open})
</script>

<template>
  <dialog ref="dialog" class="importer" aria-label="导入游戏" @close="onClose" @click="backdrop">
    <div class="impHead">
      <div>
        <h2>导入游戏</h2>
        <small v-if="phase==='probing'">识别本地目录，不会修改游戏文件</small>
        <small v-else-if="phase==='detected'">选择要加入收藏的作品</small>
        <small v-else-if="phase==='review'">确认作品资料，可只填标题</small>
        <small v-else-if="phase==='importing'">正在写入收藏</small>
        <small v-else-if="phase==='done'">导入完成</small>
        <small v-else>目录只读，资料保存在 GameVault</small>
      </div>
      <button type="button" class="impClose" aria-label="关闭导入" :disabled="busy" @click="dialog?.close()"><X/></button>
    </div>

    <div class="impBody">
      <template v-if="phase==='choose'">
        <p class="impLead">选择一种方式开始。批量导入会识别目录里的游戏文件夹，再交由你逐个确认。</p>
        <div class="impChoices">
          <button type="button" class="impChoice primary" @click="choose('root')">
            <span class="impIcon"><FolderSearch/></span>
            <span><strong>批量导入</strong><small>选择游戏库根目录，自动识别下面的游戏文件夹</small></span>
            <ArrowRight/>
          </button>
          <button type="button" class="impChoice" @click="choose('folder')">
            <span class="impIcon"><FolderOpen/></span>
            <span><strong>选择单个游戏文件夹</strong><small>只导入这一部，自动寻找主程序</small></span>
            <ArrowRight/>
          </button>
          <button type="button" class="impChoice" @click="choose('exe')">
            <span class="impIcon"><FileBox/></span>
            <span><strong>选择 exe 可执行文件</strong><small>直接指定游戏主程序，使用它所在的文件夹</small></span>
            <ArrowRight/>
          </button>
        </div>
        <p v-if="error" class="impError" role="alert">{{error}}</p>
      </template>

      <template v-else-if="phase==='probing'">
        <div class="impProgress">
          <div class="impProgressTop"><span>正在识别{{modeKind==='batch'?'游戏目录':'游戏'}}</span><b>{{probed}} / {{items.length}}</b></div>
          <div class="impBar"><i :style="{width:progress+'%'}"></i></div>
          <p v-if="probingName" class="impCurrentName"><LoaderCircle class="spin"/><span>{{probingName}}</span></p>
        </div>
        <div class="impRows">
          <div v-for="it in items" :key="it.path" class="impRow" :class="it.state">
            <div class="impRowMain"><strong>{{it.name||it.path}}</strong><small>{{it.state==='pending'?'等待识别':it.state==='existing'?'已在收藏':it.state==='error'?'识别失败':(it.exe_name||'未找到主程序')+(it.size_mb?' · '+prettySize(it.size_mb):'')}}</small></div>
            <span class="impBadge" v-if="it.state==='existing'">已有</span>
            <span class="impBadge warn" v-else-if="it.state==='error'">失败</span>
          </div>
        </div>
        <div class="impFoot"><button type="button" @click="cancelProbe">取消</button></div>
      </template>

      <template v-else-if="phase==='detected'">
        <div class="impSummary">
          <span><b>{{items.length}}</b> 个文件夹</span>
          <span><b>{{readyItems.length}}</b> 部待确认</span>
          <span v-if="existingCount"><b>{{existingCount}}</b> 部已在收藏</span>
          <span v-if="failedProbe"><b>{{failedProbe}}</b> 个失败</span>
          <span class="impCheck" v-if="modeKind==='batch'&&readyItems.length">
            <button type="button" @click="toggleAll(true)">全选</button>
            <button type="button" @click="toggleAll(false)">全不选</button>
          </span>
        </div>
        <div class="impRows">
          <label v-for="it in items" :key="it.path" class="impRow" :class="[it.state,{picked:it.included}]">
            <input v-if="it.state==='ready'" type="checkbox" v-model="it.included" :aria-label="'选择 '+it.name">
            <span v-else class="impBadge" :class="{warn:it.state==='error'}">{{it.state==='existing'?'已在收藏':'识别失败'}}</span>
            <div class="impRowMain">
              <strong>{{it.title_cn||it.name}}</strong>
              <small>{{it.title_jp?it.title_jp+' · ':''}}{{it.exe_name||(it.state==='error'?it.error:'未找到主程序')}}{{it.size_mb?' · '+prettySize(it.size_mb):''}}</small>
              <small class="impPath">{{folderLabel(it)}}</small>
            </div>
          </label>
        </div>
        <p v-if="modeKind==='single'&&items[0]?.state==='existing'" class="impError">这部作品已经在收藏中，可以直接关闭或重新选择。</p>
        <div class="impFoot">
          <button type="button" @click="backToChoose">重新选择</button>
          <span class="impSpacer"></span>
          <button v-if="modeKind==='batch'" type="button" :disabled="!includedReady.length" @click="importAll">全部直接导入（{{includedReady.length}}）</button>
          <button type="button" class="accent" :disabled="!queue.length" @click="startReview">逐个确认导入（{{queue.length}}）</button>
        </div>
      </template>

      <template v-else-if="phase==='review'&&current">
        <div class="impProgress">
          <div class="impProgressTop"><span>逐个确认</span><b>{{reviewIndex+1}} / {{queue.length}}</b></div>
          <div class="impBar"><i :style="{width:Math.round((reviewIndex)/queue.length*100)+'%'}"></i></div>
        </div>
        <div class="impGameMeta">
          <strong>{{current.name}}</strong>
          <small>{{folderLabel(current)}}</small>
          <small>{{current.exe_name?'主程序 '+current.exe_name:'未找到主程序，仍可导入后在详情页关联'}}{{current.size_mb?' · '+prettySize(current.size_mb):''}}</small>
        </div>
        <div class="impForm">
          <div class="impCover">
            <div class="impPreview">
              <img v-if="cover" :src="cover.url" alt="封面预览">
              <template v-else><ImagePlus/><span>可选封面</span></template>
            </div>
            <button type="button" class="impCoverBtn" @click="fileInput?.click()">{{cover?'更换封面':'选择封面'}}</button>
            <button v-if="cover" type="button" class="impClear" @click="clearCover">移除</button>
            <input ref="fileInput" class="impFile" type="file" accept="image/png,image/jpeg,image/webp" @change="pickCover">
            <small>PNG · JPEG · WebP，小于 8 MB</small>
          </div>
          <div class="impFields">
            <label>收藏标题<input v-model="form.title_cn" required maxlength="200" placeholder="必填"></label>
            <label>原文名<input v-model="form.title_jp" maxlength="200" placeholder="可留空，之后补充"></label>
            <label>开发商<input v-model="form.dev" maxlength="200" placeholder="可留空"></label>
            <label>发售日期<input v-model="form.release" maxlength="40" placeholder="如 2024-05-24"></label>
            <label class="wide">类型<input v-model="form.genres" maxlength="400" placeholder="用逗号分隔，如 ADV、纯爱"></label>
            <label class="wide">作品简介<textarea v-model="form.desc" rows="3" maxlength="4000" placeholder="可留空，之后在详情页或交给 Agent 补充"></textarea></label>
          </div>
        </div>
        <p v-if="modalError" class="impError" role="alert">{{modalError}}</p>
        <div class="impFoot">
          <button type="button" :disabled="busy" @click="skipCurrent">跳过这部</button>
          <span class="impSpacer"></span>
          <button type="button" class="impGhost" :disabled="busy" @click="phase='detected'">返回列表</button>
          <button type="button" class="accent" :disabled="busy" @click="confirmCurrent">{{busy?'导入中…':'确认并导入'}}</button>
        </div>
      </template>

      <template v-else-if="phase==='importing'">
        <div class="impProgress">
          <div class="impProgressTop"><span>正在导入收藏</span><b>{{importDone}} / {{includedReady.length}}</b></div>
          <div class="impBar"><i :style="{width:importProgress+'%'}"></i></div>
        </div>
        <p class="impLead"><LoaderCircle class="spin"/> 正在写入名片与资料，请稍候。</p>
      </template>

      <template v-else-if="phase==='done'">
        <div class="impDone">
          <span class="impDoneIcon"><Check/></span>
          <h3>已导入 {{imported}} 部作品</h3>
          <p v-if="skipped||failed">跳过 {{skipped}} 部{{failed?'，失败 '+failed+' 部':''}}。其余资料可以稍后在详情页继续补充，或交给你的 Agent。</p>
          <p v-else>资料可以稍后在详情页继续补充，也可以交给你的 Agent 查询和整理。</p>
        </div>
        <div class="impFoot">
          <button type="button" @click="backToChoose">继续导入</button>
          <span class="impSpacer"></span>
          <button type="button" class="accent" @click="finish">完成</button>
        </div>
      </template>
    </div>
  </dialog>
</template>
