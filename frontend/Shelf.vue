<script setup lang="ts">
import {ref,computed,watch} from 'vue'
import {ChevronLeft,ChevronRight,X} from 'lucide-vue-next'
type Item={title:string,url:string,cover?:string,original?:string,dev?:string}
const props=defineProps<{items:Item[],original:boolean}>()
const dialog=ref<HTMLDialogElement>(),index=ref(0)
const current=computed(()=>props.items[index.value])
const label=(item:Item)=>props.original&&item.original||item.title
const spread=computed(()=>props.items.map((item,i)=>({item,i,d:i-index.value})).filter(slot=>Math.abs(slot.d)<=2))
function move(n:number){
  index.value=Math.min(props.items.length-1,Math.max(0,index.value+n))
}
let last=0
function wheel(e:WheelEvent){
  const delta=Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.deltaY
  if(Math.abs(delta)<3||performance.now()-last<240)return
  last=performance.now();move(Math.sign(delta))
}
function visit(){
  dialog.value?.close()
  location.hash=current.value.url
}
watch(()=>props.items,()=>{index.value=0;dialog.value?.close()})
defineExpose({open:()=>dialog.value?.showModal()})
</script>
<template>
  <dialog class="shelf" ref="dialog" aria-label="陈列模式" @wheel.prevent="wheel"
    @keydown.left.prevent="move(-1)" @keydown.right.prevent="move(1)">
    <template v-if="current">
      <img class="shelfGlow" v-if="current.cover" :src="current.cover" alt="">
      <div class="row"><span>陈列　 /　 {{index+1}}　·　{{items.length}}</span><button aria-label="退出陈列" @click="dialog?.close()"><X/></button></div>
      <div class="deck">
        <button v-for="{item,i,d} in spread" :key="item.url" :class="{center:!d}" :aria-label="label(item)"
          :style="{'--x':Math.sign(d)*(70+20*Math.abs(d))+'%','--angle':-Math.sign(d)*38+'deg','--depth':-Math.abs(d)*16+'vw',zIndex:3-Math.abs(d)}"
          @click="d?move(d):visit()">
          <img v-if="item.cover" :src="item.cover" alt=""><span v-else>{{label(item)}}</span>
        </button>
      </div>
      <div class="caption" aria-live="polite"><h2>{{label(current)}}</h2><p>{{current.dev}}</p></div>
      <div class="stepper">
        <button aria-label="上一部" :disabled="!index" @click="move(-1)"><ChevronLeft/></button>
        <button class="accent" @click="visit">查看作品</button>
        <button aria-label="下一部" :disabled="index===items.length-1" @click="move(1)"><ChevronRight/></button>
      </div>
    </template>
  </dialog>
</template>
