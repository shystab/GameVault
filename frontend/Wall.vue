<script setup lang="ts">
import {computed,ref,shallowReactive,onMounted,onBeforeUnmount,onUpdated,watch,nextTick} from 'vue'
import {Pin,PinOff,EyeOff,ChevronLeft,ChevronRight,Expand} from 'lucide-vue-next'

type Game={id:string,url:string,title:string,original?:string,year?:string,dev?:string,cover?:string,art?:string,ratio?:number}
const props=defineProps<{items:Game[],home:boolean,original:boolean,masked:boolean,compact:boolean,
  display:{pins:string[],scale:number,rack:boolean,spot:boolean,dev:boolean}}>()
const emit=defineEmits<{pins:[ids:string[]],browse:[id:string]}>()
const name=(x:Game)=>props.original&&x.original||x.title
const pad=(n:number)=>String(n).padStart(2,'0')
const pinSet=computed(()=>new Set(props.home&&!props.masked?props.display.pins:[]))
const pins=computed(()=>props.items.filter(x=>pinSet.value.has(x.id)))
const rest=computed(()=>props.items.filter(x=>!pinSet.value.has(x.id)))
const active=ref(''),chosen=computed(()=>pins.value.find(x=>x.id===active.value)||pins.value[0])
const at=computed(()=>pins.value.indexOf(chosen.value))
const featured=computed(()=>props.display.spot&&chosen.value)
function turn(step:number){
  active.value=pins.value[(at.value+step+pins.value.length)%pins.value.length].id
}
watch(()=>featured.value&&featured.value.id,async()=>{
  await nextTick()
  const button=root.value?.querySelector<HTMLElement>('.spotThumbs [aria-pressed=true]')
  if(button&&button.parentElement){
    const host=button.parentElement
    host.scrollTo({left:button.offsetLeft-(host.clientWidth-button.clientWidth)/2,behavior:reduced.matches?'instant':'smooth'})
  }
})
function pin(id:string){
  const next=props.display.pins.filter(x=>x!==id)
  if(!pinSet.value.has(id)){next.unshift(id);active.value=id}
  emit('pins',next)
}
let dragging=''
function drop(id:string){
  const next=[...props.display.pins],from=next.indexOf(dragging),to=next.indexOf(id)
  dragging=''
  if(from<0||to<0||from===to)return
  next.splice(to,0,next.splice(from,1)[0])
  emit('pins',next)
}
const width=ref(0),root=ref<HTMLElement>()
const observer=new ResizeObserver(([e])=>{width.value=Math.round(e.contentRect.width)})
onMounted(()=>{if(root.value)observer.observe(root.value)})
onBeforeUnmount(()=>observer.disconnect())
const measured=shallowReactive(new Map<string,number>())
function measure(g:Game,event:Event){
  const image=event.target as HTMLImageElement
  if(!g.ratio&&g.cover&&image.naturalHeight)measured.set(g.cover,image.naturalWidth/image.naturalHeight)
}
function ratio(g:Game){
  if(props.masked)return 1.84
  return Math.min(2.8,Math.max(.58,g.ratio||measured.get(g.cover||'')||1.84))
}
const gap=computed(()=>Math.round(Math.min(props.display.rack?40:22,Math.max(12,width.value*(props.display.rack ? .03 : .016)))*(props.compact ? .76 : 1)))
// Break near the target height. The last row keeps an empty tail instead of stretching a single cover.
function layout(items:Game[],pinned:boolean){
  const w=width.value||innerWidth*.85
  const target=Math.min(w*.57,(props.compact?121:pinned?224:175)*props.display.scale/100)
  let start=0
  const result=[]
  while(start<items.length){
    let sum=0,end=start
    while(end<items.length){
      const r=ratio(items[end]),usable=w-(end-start)*gap.value
      if(end>start&&(usable+gap.value)/sum-target<target-usable/(sum+r))break
      sum+=r;end++
    }
    const available=w-(end-start-1)*gap.value
    const tail=end===items.length&&available/sum>target*1.28?available/target-sum:0
    result.push({cards:items.slice(start,end),start,tail})
    start=end
  }
  return result
}
const sections=computed(()=>[
  {pinned:true,rows:featured.value?[]:layout(pins.value,true)},
  {pinned:false,rows:layout(rest.value,false)}
])
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
let previous:Map<string,DOMRect>|undefined
function cards(){return [...root.value?.querySelectorAll<HTMLElement>('[data-wall]')||[]]}
function capture(){
  if(reduced.matches||props.masked)return
  previous=new Map(cards().map(el=>[el.dataset.wall!,el.getBoundingClientRect()]))
}
onUpdated(()=>{
  if(!previous)return
  const before=previous;previous=undefined
  const elements=cards()
  for(const el of elements)el.getAnimations().forEach(a=>a.cancel())
  const moves=elements.map(el=>({el,r:el.getBoundingClientRect(),old:before.get(el.dataset.wall!)}))
  for(const {el,r,old} of moves){
    if(!r.width||r.bottom<0||r.top>innerHeight)continue
    const from=old&&old.width?'translate('+(old.left-r.left)+'px,'+(old.top-r.top)+'px) scale('+old.width/r.width+')':'translateY(10px)'
    el.animate([{transform:from,opacity:old?1:0},{transform:'none',opacity:1}],{duration:350,easing:'cubic-bezier(.2,.82,.24,1)'})
  }
})
defineExpose({capture,featuredId:()=>featured.value?featured.value.id:undefined})
</script>
<template>
  <div class="wallLayout" ref="root" :style="{'--space':gap+'px'}">
    <section v-if="featured" class="spotlight" @keydown.left.prevent="turn(-1)" @keydown.right.prevent="turn(1)">
      <Transition name="spot">
        <img v-if="featured.art" :key="featured.art" class="scenery" :src="featured.art" alt="">
      </Transition>
      <div class="spotText" :key="featured.id">
        <small><Pin/> 置顶收藏</small>
        <a class="spotTitle" :href="featured.url">{{name(featured)}}</a>
        <p>{{[featured.dev,featured.year].filter(Boolean).join('　·　')}}</p>
        <button @click="emit('browse',featured.id)">全屏欣赏 <Expand/></button>
        <button aria-label="取消置顶" title="取消置顶" @click="pin(featured.id)"><PinOff/></button>
      </div>
      <div class="spotChoice">
        <div v-if="pins.length>1" class="spotArrows">
          <i>{{pad(at+1)}}</i> / {{pad(pins.length)}}
          <button @click="turn(-1)" aria-label="上一部置顶"><ChevronLeft/></button>
          <button @click="turn(1)" aria-label="下一部置顶"><ChevronRight/></button>
        </div>
        <div class="spotThumbs">
          <button v-for="x in pins" :key="x.id" :aria-label="name(x)" :title="name(x)" :aria-pressed="x===featured"
            @click="active=x.id" draggable="true" @dragstart="dragging=x.id" @dragover.prevent @drop.prevent="drop(x.id)" @dragend="dragging=''">
            <img v-if="x.cover" :src="x.cover" alt="" draggable="false"><template v-else>{{name(x)}}</template>
          </button>
        </div>
      </div>
    </section>
    <template v-for="group in sections" :key="String(group.pinned)">
      <div v-if="pins.length&&group.rows.length" class="wallLabel">
        <Pin v-if="group.pinned"/>{{group.pinned?'置顶':'作品'}}<small>{{group.pinned?'PINNED':'COLLECTION'}}</small>
      </div>
      <div class="wallRow" v-for="row in group.rows" :key="row.start">
        <div v-for="(item,i) in row.cards" :key="item.id" class="mount" :data-wall="item.id"
          :style="{flex:ratio(item)+' 1 0%', '--ratio':ratio(item)}" :class="{pinned:group.pinned}"
          @dragover.prevent @drop.prevent="group.pinned&&drop(item.id)">
          <a class="game" :href="item.url" :title="masked?undefined:name(item)" :draggable="group.pinned"
            @dragstart="dragging=group.pinned?item.id:''" @dragend="dragging=''">
            <div class="box">
              <img v-if="item.cover&&!masked" :src="item.cover" alt="" loading="lazy" decoding="async" draggable="false" @load="measure(item,$event)">
              <EyeOff v-else-if="masked" class="veil"/>
              <div v-else class="placeholder">{{name(item)}}</div>
            </div>
            <div class="gameTitle"><small v-if="group.pinned">{{pad(row.start+i+1)}}</small>
              <strong>{{masked?'藏品 '+pad(row.start+i+1):name(item)}}</strong>
            </div>
            <span v-if="display.dev&&!masked">{{item.dev}}</span>
          </a>
          <button v-if="home&&!masked" class="pinAction" :aria-label="group.pinned?'取消置顶':'置顶'" :title="group.pinned?'取消置顶 · 拖动封面排序':'置顶'"
            :aria-pressed="group.pinned" @click="pin(item.id)"><Pin/></button>
        </div>
        <div v-if="row.tail" :style="{flex:row.tail+' 1 0%'}"></div>
      </div>
    </template>
  </div>
</template>
