<script setup lang="ts">
import {computed,watch,nextTick,ref} from 'vue'
import {ChevronLeft,ChevronRight,Expand,ArrowUpRight} from 'lucide-vue-next'

type Game={id:string,title:string,dev?:string,year?:string,ratio?:number,art?:string,cover?:string}
const props=defineProps<{items:Game[],index:number,flow:boolean,art:string,label:(x:Game)=>string}>()
const emit=defineEmits<{step:[delta:number],expand:[],visit:[]}>()
const current=computed(()=>props.items[props.index])
const pad=(n:number)=>String(n).padStart(2,'0')
const info=computed(()=>[current.value.dev,current.value.year].filter(Boolean).join('　·　'))
const strip=ref<HTMLElement>(),list=ref<HTMLElement>()
const nearby=computed(()=>props.items.slice(Math.max(0,props.index-3),props.index+4).map((item,i)=>({
  item,dist:i-Math.min(3,props.index)
})))
const actual=ref(0)
const ratio=computed(()=>Math.min(2.6,Math.max(.56,actual.value||current.value.ratio||1.84)))
function measure(e:Event){
  const img=e.target as HTMLImageElement
  if(img.naturalHeight)actual.value=img.naturalWidth/img.naturalHeight
}
watch(()=>props.art,()=>actual.value=0,{flush:'sync'})
watch(()=>[props.index,props.flow],async()=>{
  await nextTick()
  const host=props.flow?strip.value:list.value
  const target=host?.querySelector<HTMLElement>('[aria-current=true]')
  if(!host||!target)return
  const r=target.getBoundingClientRect(),b=host.getBoundingClientRect()
  if(r.top<b.top||r.bottom>b.bottom||r.left<b.left||r.right>b.right)
    target.scrollIntoView({block:'nearest',inline:'center',behavior:'instant'})
},{immediate:true})
function scrollRail(event:WheelEvent){
  if(strip.value)strip.value.scrollLeft+=event.deltaX||event.deltaY
}
function select(i:number){if(i===props.index)emit('expand');else emit('step',i-props.index)}
</script>
<template>
  <div v-if="flow" class="coverFlow">
    <Transition name="spot"><img v-if="art" class="aura" :key="art" :src="art" alt=""></Transition>
    <div class="plateNumber">{{pad(index+1)}} <i :style="{'--progress':(index+1)*100/items.length+'%'}"></i> {{pad(items.length)}}</div>
    <div class="parade" :style="{'--current':ratio}">
      <button v-for="{item,dist} in nearby" :key="item.id" class="sleeve" :class="{center:!dist}"
        :aria-label="dist?label(item):'沉浸欣赏'" @click="select(index+dist)"
        :style="{'--distance':Math.abs(dist),'--side':Math.sign(dist),'--ratio':!dist?ratio:item.ratio||1.84,zIndex:4-Math.abs(dist)}">
        <template v-if="dist?item.cover:art">
          <img class="frontArt" :src="dist?item.cover:art" @load="!dist&&measure($event)" draggable="false" alt="">
          <img class="reflection" :src="dist?item.cover:art" draggable="false" alt="">
        </template>
        <span v-else>{{label(item)}}</span>
      </button>
    </div>
    <div class="flowCaption">
      <button aria-label="上一部" :disabled="!index" @click="emit('step',-1)"><ChevronLeft/></button>
      <button class="flowTitle" :key="current.id" @click="emit('visit')" title="查看详情">
        <strong>{{label(current)}}</strong><small>{{info||'查看详情'}}</small>
      </button>
      <button aria-label="下一部" :disabled="index===items.length-1" @click="emit('step',1)"><ChevronRight/></button>
    </div>
    <div class="filmRail" ref="strip" @wheel.stop.prevent="scrollRail" @pointerdown.stop>
      <button v-for="(item,i) in items" :key="item.id" :aria-current="i===index" @click="select(i)" :title="label(item)">
        <img v-if="item.cover" :src="item.cover" :alt="label(item)" draggable="false" loading="lazy"><span v-else>{{pad(i+1)}}</span>
      </button>
    </div>
  </div>
  <div v-else class="folio">
    <section class="sheet">
      <div class="imprint">GAMEVAULT　/　COLLECTION <i>Plate {{pad(index+1)}} of {{pad(items.length)}}</i></div>
      <button class="printArt" aria-label="沉浸欣赏" @click="emit('expand')">
        <Transition name="spot">
          <img v-if="art" class="frontArt" :key="art" :src="art" :alt="label(current)" draggable="false">
          <span v-else>{{label(current)}}</span>
        </Transition>
      </button>
      <div class="colophon" :key="current.id"><i>{{pad(index+1)}}</i>
        <div><h2>{{label(current)}}</h2><p>{{info}}</p></div>
      </div>
      <div class="pageControls">
        <button @click="emit('expand')"><Expand/>沉浸欣赏</button>
        <button @click="emit('visit')">查看详情<ArrowUpRight/></button>
        <button aria-label="上一部" :disabled="!index" @click="emit('step',-1)"><ChevronLeft/></button>
        <button aria-label="下一部" :disabled="index===items.length-1" @click="emit('step',1)"><ChevronRight/></button>
      </div>
    </section>
    <section class="volume">
      <div>作品索引 <small>INDEX　/　{{pad(items.length)}}</small></div>
      <div ref="list" class="indices" @wheel.stop @pointerdown.stop>
        <button v-for="(item,i) in items" :key="item.id" :aria-current="i===index" @click="select(i)">
          <i>{{pad(i+1)}}</i><img v-if="item.cover" :src="item.cover" alt="" loading="lazy">
          <span><strong>{{label(item)}}</strong><small>{{item.dev}}</small></span>
        </button>
      </div>
    </section>
  </div>
</template>
