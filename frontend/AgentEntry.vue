<script setup lang="ts">
import {ref,onUnmounted} from 'vue'
import {Terminal,X} from 'lucide-vue-next'
import {chatClient} from './chat.js'
const panel=ref<HTMLDialogElement>(),draft=ref(''),notice=ref(''),session=ref(''),rows=ref<any[]>([])
const channel=chatClient((p:any)=>{
  if(p.type==='session'){session.value=p.session_id;rows.value=p.jobs}
  else rows.value=[...rows.value.filter(r=>r.id!==p.job.id),p.job].slice(-12)
},()=>{session.value=''})
async function open(){
  panel.value?.showModal()
  notice.value=''
  // A compatible same-origin host may supply chat. Lite ships no model service.
  const host=await fetch('/api/assistant/status').then(r=>r.json()).catch(()=>null)
  if(host?.runtime?.available && panel.value?.open)channel.connect()
}
async function send(){
  if(!draft.value.trim())return
  try{
    if(session.value&&channel.online()){
      await channel.send('run',{message:draft.value,session_id:session.value})
      draft.value=''
    }else{
      await navigator.clipboard.writeText(draft.value)
      notice.value='已复制，请粘贴到已接入 GameVault 的外部助手。'
    }
  }catch(e){notice.value=String(e)}
}
onUnmounted(()=>channel.close())
</script>
<template>
  <button id="assistant" title="助手" aria-label="助手" @click="open"><Terminal/><span>助手</span></button>
  <Teleport to="body"><dialog class="prefs liteChat" ref="panel" @close="channel.close();session=''">
    <div class="row prefsHead"><h2>收藏助手</h2><button aria-label="关闭助手" @click="panel?.close()"><X/></button></div>
    <p v-if="!session">轻量版使用外部助手。在设置里复制 MCP 配置接入，或使用 AI 版直接对话。</p>
    <div v-for="row in rows" :key="row.id"><p v-for="m in row.messages.filter((x:any)=>x.role!=='tool')">{{m.content}}</p><small>{{row.error||row.status}}</small></div>
    <textarea v-model="draft" rows="5" placeholder="想查找或整理什么？" @keydown.ctrl.enter.prevent="send"></textarea>
    <div class="row"><button class="accent" :disabled="!draft.trim()" @click="send">{{session?'发送':'复制问题'}}</button><small>{{notice}}</small></div>
  </dialog></Teleport>
</template>
