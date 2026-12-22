<script setup lang="ts">
import {ref,computed,watch} from 'vue'
import {X,Pencil,Check,Plus,Minus,Trash2,RotateCcw,Move,LibraryBig} from 'lucide-vue-next'

type Item={id:string,title:string,url:string,cover?:string,original?:string,dev?:string}
type Pose={x:number,y:number,scale:number,z:number}
const props=defineProps<{items:Item[],original:boolean}>()
const dialog=ref<HTMLDialogElement>(),stage=ref<HTMLElement>()
const editing=ref(false),selected=ref(''),poses=ref<Record<string,Pose>>({})
const STORAGE='gamevault-room-v1'
const label=(item:Item)=>props.original&&item.original||item.title
const clamp=(n:number,min:number,max:number)=>Math.min(max,Math.max(min,n))
const spots:Pose[]=[
  {x:.5,y:.34,scale:1.18,z:5},{x:.23,y:.31,scale:.86,z:3},{x:.77,y:.31,scale:.86,z:3},
  {x:.35,y:.59,scale:.68,z:2},{x:.65,y:.59,scale:.68,z:2},{x:.1,y:.56,scale:.58,z:1},{x:.9,y:.56,scale:.58,z:1}
]
let loaded=false
function save(){
  localStorage.setItem(STORAGE,JSON.stringify(poses.value))
}
function place(ids:string[]){
  const next={...poses.value}
  ids.forEach(id=>{
    const n=Object.keys(next).length,base=spots[n%spots.length],ring=Math.floor(n/spots.length)
    next[id]={x:clamp(base.x+ring*.025,.08,.92),y:clamp(base.y+ring*.025,.16,.68),scale:base.scale,z:base.z+n}
  })
  poses.value=next
}
function load(){
  if(loaded||!props.items.length)return
  loaded=true
  try{
    const saved=JSON.parse(localStorage.getItem(STORAGE)||'{}')
    const valid=new Set(props.items.map(item=>item.id))
    const restored=Object.fromEntries(Object.entries(saved).filter(([id,p])=>{
      const pose=p as Pose
      return valid.has(id)&&pose&&Number.isFinite(pose.x)&&Number.isFinite(pose.y)&&Number.isFinite(pose.scale)
    })) as Record<string,Pose>
    poses.value=restored
  }catch{poses.value={}}
  if(!Object.keys(poses.value).length)place(props.items.slice(0,5).map(item=>item.id))
}
watch(()=>props.items,load,{immediate:true})
const placed=computed(()=>Object.entries(poses.value).map(([id,pose])=>({item:props.items.find(item=>item.id===id),id,pose}))
  .filter((row):row is {item:Item,id:string,pose:Pose}=>!!row.item).sort((a,b)=>a.pose.z-b.pose.z))
const available=computed(()=>props.items.filter(item=>!poses.value[item.id]))
const chosen=computed(()=>placed.value.find(row=>row.id===selected.value))

function open(){
  load();editing.value=false;selected.value=''
  dialog.value?.showModal()
}
function visit(item:Item){
  if(editing.value){selected.value=item.id;return}
  location.hash=item.url
}
function add(item:Item){
  place([item.id]);selected.value=item.id;save()
}
function remove(){
  if(!selected.value)return
  const next={...poses.value};delete next[selected.value]
  poses.value=next;selected.value='';save()
}
function resize(amount:number){
  const row=chosen.value;if(!row)return
  poses.value={...poses.value,[row.id]:{...row.pose,scale:clamp(row.pose.scale+amount,.42,1.65)}}
  save()
}
function reset(){
  if(!confirm('恢复初始陈列？你手动摆放的位置会被重置。'))return
  poses.value={};place(props.items.slice(0,5).map(item=>item.id));selected.value='';save()
}
let drag:{id:string,pointer:number,x:number,y:number,startX:number,startY:number,moved:boolean}|null=null
let suppress=false
function down(e:PointerEvent,item:Item){
  if(!editing.value)return
  e.preventDefault();selected.value=item.id
  const pose=poses.value[item.id]
  drag={id:item.id,pointer:e.pointerId,x:pose.x,y:pose.y,startX:e.clientX,startY:e.clientY,moved:false}
  ;(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId)
}
function move(e:PointerEvent){
  if(!drag||drag.pointer!==e.pointerId||!stage.value)return
  const rect=stage.value.getBoundingClientRect()
  drag.moved=drag.moved||Math.abs(e.clientX-drag.startX)+Math.abs(e.clientY-drag.startY)>3
  const pose=poses.value[drag.id]
  poses.value={...poses.value,[drag.id]:{...pose,
    x:clamp(drag.x+(e.clientX-drag.startX)/rect.width,.06,.94),
    y:clamp(drag.y+(e.clientY-drag.startY)/rect.height,.14,.7)}}
}
function up(){
  if(!drag)return
  suppress=drag.moved;drag=null;save()
}
function click(item:Item){
  if(suppress){suppress=false;return}
  visit(item)
}
function nudge(e:KeyboardEvent,id:string){
  if(!editing.value||!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key))return
  e.preventDefault()
  const pose=poses.value[id],dx=e.key==='ArrowLeft'?-.01:e.key==='ArrowRight'?.01:0,dy=e.key==='ArrowUp'?-.01:e.key==='ArrowDown'?.01:0
  poses.value={...poses.value,[id]:{...pose,x:clamp(pose.x+dx,.06,.94),y:clamp(pose.y+dy,.14,.7)}}
  save()
}
defineExpose({open})
</script>

<template>
  <dialog class="room" ref="dialog" aria-label="我的展厅" @close="save">
    <header class="roomTop">
      <div class="roomIdentity"><b>GV</b><span><strong>我的展厅</strong></span></div>
      <div class="roomCounter"><strong>{{String(placed.length).padStart(2,'0')}}</strong><span>件展品</span></div>
      <div class="roomActions">
        <button v-if="placed.length" class="editRoom" @click="editing=!editing;selected=''">
          <Check v-if="editing"/><Pencil v-else/><span>{{editing?'完成布置':'布置展厅'}}</span>
        </button>
        <button class="round" aria-label="关闭展厅" title="关闭 · Esc" @click="dialog?.close()"><X/></button>
      </div>
    </header>

    <div ref="stage" class="roomStage" :class="{editing}">
      <div class="roomArchitecture" aria-hidden="true">
        <i class="wallLeft"></i><i class="wallRight"></i><i class="floor"></i><i class="horizon"></i>
        <i class="lightCone coneLeft"></i><i class="lightCone coneCenter"></i><i class="lightCone coneRight"></i>
        <i class="track"></i>
      </div>
      <button v-for="{item,id,pose} in placed" :key="id" class="exhibit" :class="{selected:selected===id}"
        :style="{left:pose.x*100+'%',top:pose.y*100+'%',zIndex:pose.z,'--w':pose.scale*20+'vw','--wm':pose.scale*24+'vw'}"
        :aria-label="label(item)" @pointerdown="down($event,item)" @pointermove="move" @pointerup="up" @pointercancel="up"
        @click="click(item)" @keydown="nudge($event,id)">
        <span class="exhibitFrame"><img v-if="item.cover" :src="item.cover" alt="" draggable="false"><span v-else>{{label(item)}}</span></span>
        <span class="exhibitLabel"><strong>{{label(item)}}</strong><small>{{item.dev}}</small></span>
        <span v-if="editing" class="moveHint"><Move/></span>
      </button>
      <div v-if="!placed.length" class="emptyRoom"><LibraryBig/><h2>从一件作品开始布展</h2><p>点击“布置展厅”，从下方藏品架添加作品。</p></div>
    </div>

    <footer class="roomFooter">
      <template v-if="editing">
        <div class="editBar">
          <span class="editTip">拖动摆放，方向键微调</span>
          <div v-if="chosen" class="selectionTools">
            <strong>{{label(chosen.item)}}</strong>
            <button aria-label="缩小展品" title="缩小" @click="resize(-.08)"><Minus/></button>
            <button aria-label="放大展品" title="放大" @click="resize(.08)"><Plus/></button>
            <button class="danger" aria-label="移出展厅" title="移出展厅" @click="remove"><Trash2/></button>
          </div>
          <span v-else>选择一件展品进行调整</span>
          <button class="resetRoom" @click="reset"><RotateCcw/>恢复初始陈列</button>
        </div>
        <div class="collectionTray">
          <button v-for="item in available" :key="item.id" @click="add(item)" :title="'添加 '+label(item)">
            <img v-if="item.cover" :src="item.cover" alt="" loading="lazy"><Plus/><span>{{label(item)}}</span>
          </button>
          <p v-if="!available.length">所有收藏都已放入展厅。</p>
        </div>
      </template>
      <div v-else class="roomViewFooter"><span>已摆放 {{placed.length}} 件作品</span><span>点击作品查看详情 · Esc 返回</span></div>
    </footer>
  </dialog>
</template>
