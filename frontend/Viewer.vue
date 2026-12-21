<script setup lang="ts">
import {ref,shallowRef,computed,nextTick} from 'vue'
import {ChevronLeft,ChevronRight,ZoomIn,ZoomOut,Scan,X} from 'lucide-vue-next'
type Photo={url:string,thumb:string,label:string}
const dialog=ref<HTMLDialogElement>(),stage=ref<HTMLElement>(),image=ref<HTMLImageElement>(),film=ref<HTMLElement>()
const photos=shallowRef<Photo[]>([]),index=ref(0),title=ref(''),failed=ref(false)
const current=computed(()=>photos.value[index.value])
const scale=ref(1),x=ref(0),y=ref(0)
let select:(n:number)=>void
let drag:{id:number,x:number,y:number}|undefined
function reset(){
  scale.value=1;x.value=0;y.value=0;drag=undefined
}
function move(dx:number,dy:number){
  const img=image.value,area=stage.value
  if(!img||!area)return
  const clamp=(v:number,max:number)=>Math.sign(v)*Math.min(Math.abs(v),Math.max(0,max/2))
  x.value=clamp(dx,img.clientWidth*scale.value-area.clientWidth)
  y.value=clamp(dy,img.clientHeight*scale.value-area.clientHeight)
}
function zoom(amount:number,e?:MouseEvent){
  if(!image.value?.naturalWidth||!stage.value)return
  const rect=stage.value.getBoundingClientRect()
  const px=e?e.clientX-rect.left-rect.width/2:0,py=e?e.clientY-rect.top-rect.height/2:0
  const prev=scale.value
  scale.value=Math.max(1,Math.min(5,prev+amount))
  move(px+(x.value-px)*scale.value/prev,py+(y.value-py)*scale.value/prev)
}
function down(e:PointerEvent){
  if(e.button||scale.value===1)return
  stage.value?.setPointerCapture(e.pointerId)
  drag={id:e.pointerId,x:e.clientX-x.value,y:e.clientY-y.value}
}
function endDrag(){drag=undefined}
function pan(e:PointerEvent){
  if(drag?.id===e.pointerId)move(e.clientX-drag.x,e.clientY-drag.y)
}
async function jump(n:number){
  if(!photos.value.length)return
  index.value=(n+photos.value.length)%photos.value.length
  reset();failed.value=false
  select(index.value)
  await nextTick()
  film.value?.children[index.value]?.scrollIntoView({block:'nearest',inline:'nearest'})
}
function open(name:string,rows:Photo[],initial:number,onSelect:(n:number)=>void){
  title.value=name;photos.value=rows;select=onSelect
  jump(initial)
  dialog.value?.showModal()
}
function keys(e:KeyboardEvent){
  if(e.key==='ArrowLeft')jump(index.value-1)
  else if(e.key==='ArrowRight')jump(index.value+1)
  else if(e.key==='+'||e.key==='=')zoom(.5)
  else if(e.key==='-')zoom(-.5)
  else if(e.key==='0')reset()
  else return
  e.preventDefault()
}
defineExpose({open})
</script>
<template>
  <dialog id="zoom" ref="dialog" aria-label="作品画廊" @keydown.stop="keys" @close="photos=[]">
    <div class="viewerTop">
      <strong>{{title}}</strong>
      <small aria-live="polite">{{current?.label}}　{{index+1}} / {{photos.length}}</small>
      <button aria-label="缩小" :disabled="scale===1" @click="zoom(-.5)"><ZoomOut/></button>
      <button aria-label="还原大小" :title="'还原大小 (0)'" @click="reset"><Scan v-if="scale===1"/><span v-else>{{scale}}×</span></button>
      <button aria-label="放大" :disabled="scale===5" @click="zoom(.5)"><ZoomIn/></button>
      <button aria-label="关闭大图" autofocus @click="dialog?.close()"><X/></button>
    </div>
    <div class="viewerBody">
      <button v-if="photos.length>1" aria-label="上一张" @click="jump(index-1)"><ChevronLeft/></button>
      <div ref="stage" class="stage" :class="{magnified:scale>1}"
        @wheel.prevent="zoom($event.deltaY < 0 ? .5 : -.5,$event)" @dblclick="scale===1?zoom(1,$event):reset()"
        @pointerdown="down" @pointermove="pan" @lostpointercapture="endDrag">
        <p v-if="failed">图片无法加载</p>
        <img v-else-if="current" ref="image" :key="current.url" :src="current.url" :alt="current.label" draggable="false"
          :style="{transform:'translate('+x+'px,'+y+'px) scale('+scale+')'}" @error="failed=true">
      </div>
      <button v-if="photos.length>1" aria-label="下一张" @click="jump(index+1)"><ChevronRight/></button>
    </div>
    <div v-if="photos.length>1" class="viewerFilm" ref="film">
      <button v-for="(photo,n) in photos" :key="n" :aria-current="index===n" @click="jump(n)">
        <img :src="photo.thumb" :alt="photo.label" loading="lazy">
      </button>
    </div>
  </dialog>
</template>
