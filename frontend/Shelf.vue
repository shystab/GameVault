<script setup lang="ts">
import {ref,computed,watch,nextTick,onBeforeUnmount} from 'vue'
import {ChevronLeft,ChevronRight,X,ArrowUpRight,Volume2,VolumeX} from 'lucide-vue-next'

type Item={title:string,url:string,cover?:string,art?:string,original?:string,dev?:string}
const props=defineProps<{items:Item[],original:boolean}>()
const dialog=ref<HTMLDialogElement>(),index=ref(0),direction=ref(1),loaded=ref(false),full=ref(false),failed=ref(false),containWidth=ref('1600px')
const uiVisible=ref(true),manuallyHidden=ref(false),muted=ref(localStorage.getItem('gamevault-immersive-muted')==='true')
const current=computed(()=>props.items[index.value])
const label=(item:Item)=>props.original&&item.original||item.title
const subtitle=computed(()=>{
  if(!current.value)return ''
  const original=current.value.original
  return original&&original!==label(current.value)?original:current.value.dev||''
})
const artwork=(item:Item)=>item.art||item.cover||''
const number=(n:number)=>String(n).padStart(2,'0')
const transition=computed(()=>direction.value>0?'immersive-next':'immersive-prev')
let idleTimer:ReturnType<typeof setTimeout>|undefined
let gesture:{x:number,y:number}|null=null,swiped=false,lastWheel=0
const audioStore=globalThis as unknown as {__gvAudio?:AudioContext}

function wake(){
  if(manuallyHidden.value)return
  uiVisible.value=true
  clearTimeout(idleTimer)
  idleTimer=setTimeout(()=>{uiVisible.value=false},3200)
}
function toggleInterface(){
  manuallyHidden.value=uiVisible.value
  uiVisible.value=!manuallyHidden.value
  if(!manuallyHidden.value)wake()
  else clearTimeout(idleTimer)
}
function ensureAudio(){
  if(muted.value||document.hidden)return null
  try{
    const current=audioStore.__gvAudio
    if(!current||current.state==='closed')audioStore.__gvAudio=new AudioContext()
    const ctx=audioStore.__gvAudio
    if(ctx.state==='suspended')void ctx.resume()
    return ctx
  }catch{return null}
}
function tone(frequency:number,duration:number,volume:number,delay=0){
  const ctx=ensureAudio();if(!ctx)return
  const start=ctx.currentTime+delay,osc=ctx.createOscillator(),gain=ctx.createGain()
  osc.type='sine';osc.frequency.setValueAtTime(frequency,start)
  gain.gain.setValueAtTime(.0001,start)
  gain.gain.exponentialRampToValueAtTime(volume,start+.018)
  gain.gain.exponentialRampToValueAtTime(.0001,start+duration)
  osc.connect(gain).connect(ctx.destination);osc.start(start);osc.stop(start+duration+.02)
}
function sweep(){
  const ctx=ensureAudio();if(!ctx)return
  const length=Math.floor(ctx.sampleRate*.16),buffer=ctx.createBuffer(1,length,ctx.sampleRate),data=buffer.getChannelData(0)
  for(let i=0;i<length;i++)data[i]=(Math.random()*2-1)*(1-i/length)
  const source=ctx.createBufferSource(),filter=ctx.createBiquadFilter(),gain=ctx.createGain(),now=ctx.currentTime
  source.buffer=buffer;filter.type='bandpass';filter.Q.value=.7
  filter.frequency.setValueAtTime(direction.value>0?520:760,now)
  filter.frequency.exponentialRampToValueAtTime(direction.value>0?920:420,now+.15)
  gain.gain.setValueAtTime(.0001,now);gain.gain.exponentialRampToValueAtTime(.018,now+.025);gain.gain.exponentialRampToValueAtTime(.0001,now+.16)
  source.connect(filter).connect(gain).connect(ctx.destination);source.start(now)
  tone(direction.value>0?196:174,.13,.012,.025)
}
function toggleMute(){
  muted.value=!muted.value
  localStorage.setItem('gamevault-immersive-muted',String(muted.value))
  if(!muted.value)tone(330,.16,.018)
  wake()
}
function chooseFit(img:HTMLImageElement){
  if(!current.value||img.getAttribute('src')!==artwork(current.value))return
  const ratio=img.naturalWidth/img.naturalHeight,viewport=innerWidth/innerHeight
  full.value=img.naturalWidth>=1280&&img.naturalHeight>=720&&ratio>1.35&&ratio<2.25&&Math.abs(ratio-viewport)<.55
  if(!full.value)containWidth.value=img.naturalWidth<1100?Math.round(Math.min(1080,Math.max(700,img.naturalWidth*1.85)))+'px':'1600px'
  failed.value=false;loaded.value=true
}
function imageError(img:HTMLImageElement){
  if(!current.value||img.getAttribute('src')!==artwork(current.value))return
  failed.value=true;full.value=false;loaded.value=true
}
function move(n:number){
  const next=Math.min(props.items.length-1,Math.max(0,index.value+n))
  if(next===index.value)return
  direction.value=n>0?1:-1;loaded.value=false;failed.value=false;index.value=next;sweep();wake()
}
function down(e:PointerEvent){
  if(e.button===0)gesture={x:e.clientX,y:e.clientY}
  wake()
}
function up(e:PointerEvent){
  if(!gesture)return
  const dx=e.clientX-gesture.x,dy=e.clientY-gesture.y
  swiped=Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)
  if(swiped)move(dx<0?1:-1)
  gesture=null
}
function stageClick(){
  if(swiped){swiped=false;return}
  toggleInterface()
}
function wheel(e:WheelEvent){
  const delta=Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.deltaY
  if(Math.abs(delta)<3||performance.now()-lastWheel<380)return
  lastWheel=performance.now();move(delta>0?1:-1);wake()
}
function visit(){if(current.value)location.hash=current.value.url}
function keys(e:KeyboardEvent){
  const key=e.key.toLowerCase()
  if(key==='h'){e.preventDefault();toggleInterface();return}
  if(key==='m'){e.preventDefault();toggleMute();return}
  if(e.key==='Enter'&&!(e.target as HTMLElement).closest('button')){e.preventDefault();visit();return}
  wake()
}
async function open(startId?:string){
  const at=startId?props.items.findIndex(x=>x.id===startId):-1
  index.value=at>=0?at:0;direction.value=1;loaded.value=false;failed.value=false;manuallyHidden.value=false;uiVisible.value=true
  dialog.value?.showModal();dialog.value?.focus({preventScroll:true})
  await nextTick()
  const img=dialog.value?.querySelector<HTMLImageElement>('.immersiveArt')
  if(img?.complete&&img.naturalWidth)chooseFit(img)
  wake();tone(220,.24,.012);tone(330,.28,.009,.055)
}
function close(){
  clearTimeout(idleTimer);manuallyHidden.value=false;uiVisible.value=true
  const ctx=audioStore.__gvAudio
  if(ctx?.state==='running')void ctx.suspend()
}
watch(()=>props.items,()=>{index.value=0;dialog.value?.close()})
watch(index,async()=>{await nextTick();requestAnimationFrame(()=>{if(!current.value||!artwork(current.value))loaded.value=true})})
onBeforeUnmount(()=>{clearTimeout(idleTimer);const ctx=audioStore.__gvAudio;if(ctx?.state==='running')void ctx.suspend()})
defineExpose({open})
</script>

<template>
  <dialog class="shelf immersive" ref="dialog" tabindex="-1" :class="{interfaceHidden:!uiVisible,full,contain:!full}" :style="{'--contain-width':containWidth}" aria-label="全屏浏览"
    @wheel.prevent="wheel" @keydown.left.prevent="move(-1)" @keydown.right.prevent="move(1)"
    @keydown.home.prevent="move(-items.length)" @keydown.end.prevent="move(items.length)"
    @keydown="keys" @pointermove="wake" @pointerdown="down" @pointerup="up"
    @pointercancel="gesture=null" @close="close">
    <template v-if="current">
      <div class="immersiveWorld" @click="stageClick">
        <Transition :name="transition">
          <div class="immersiveScene" :key="current.url">
            <img class="immersiveHaze" v-if="artwork(current)&&!failed" :src="artwork(current)" alt="" aria-hidden="true">
            <img class="immersiveArt" v-if="artwork(current)&&!failed" :src="artwork(current)" :alt="label(current)"
              :class="{loaded}" draggable="false" @load="chooseFit($event.target as HTMLImageElement)" @error="imageError($event.target as HTMLImageElement)">
            <div v-else class="immersivePlaceholder">{{label(current)}}</div>
          </div>
        </Transition>
      </div>
      <div class="immersiveShade" aria-hidden="true"></div><div class="immersiveGrain" aria-hidden="true"></div>

      <header class="immersiveTop chrome" :inert="!uiVisible">
        <div class="immersiveActions">
          <button class="soundButton" :aria-label="muted?'开启音效':'静音'" :title="muted?'开启音效 · M':'静音 · M'" :aria-pressed="muted" @click.stop="toggleMute">
            <VolumeX v-if="muted"/><Volume2 v-else/>
          </button>
          <button class="exitImmersive" aria-label="返回收藏" title="返回收藏 · Esc" @click="dialog?.close()">返回收藏<X/></button>
        </div>
      </header>

      <button class="edgeStep previous chrome" :inert="!uiVisible" aria-label="上一部" :disabled="!index" @click.stop="move(-1)"><ChevronLeft/></button>
      <button class="edgeStep next chrome" :inert="!uiVisible" aria-label="下一部" :disabled="index===items.length-1" @click.stop="move(1)"><ChevronRight/></button>

      <Transition :name="transition" mode="out-in">
        <section class="immersiveCaption chrome" :key="current.url" :inert="!uiVisible" aria-live="polite">
          <h1>{{label(current)}}</h1>
          <p v-if="subtitle">{{subtitle}}</p>
          <button class="enterWork" @click="visit"><i></i><span>查看详情</span><ArrowUpRight/></button>
        </section>
      </Transition>

      <aside class="immersiveChapter chrome" :inert="!uiVisible">
        <div><strong>{{number(index+1)}}</strong><span>/ {{number(items.length)}}</span></div>
        <footer><button aria-label="上一部" :disabled="!index" @click="move(-1)"><ChevronLeft/></button><button aria-label="下一部" :disabled="index===items.length-1" @click="move(1)"><ChevronRight/></button></footer>
      </aside>

      <footer class="immersiveFooter chrome" :inert="!uiVisible">
        <span class="gestureHint">拖曳或方向键切换</span>
        <div class="immersiveProgress" aria-hidden="true"><i :style="{width:((index+1)/items.length*100)+'%'}"></i></div>
        <div class="immersiveHints"><span><kbd>H</kbd>隐藏界面</span><span><kbd>M</kbd>静音</span><span><kbd>Esc</kbd>返回</span></div>
      </footer>
    </template>
  </dialog>
</template>
