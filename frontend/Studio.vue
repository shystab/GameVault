<script setup lang="ts">
import {computed,ref} from 'vue'
import {Pencil,ArrowUpRight,X} from 'lucide-vue-next'
type Firm={id:string,revision:string,type?:string,desc?:string,homepage?:string,links?:Record<string,string>,logo?:string,aliases?:string[]}
const props=defineProps<{firm:Firm,title:string,background?:string}>()
const edit=ref<HTMLDialogElement>(),busy=ref(false),error=ref(''),preview=ref('')
const kinds:Record<string,string>={company:'公司',circle:'社团',person:'个人',unknown:'未分类'}
const labels:Record<string,string>={dlsite:'DLsite 全部作品',steam:'Steam 开发者页',itch:'itch.io',official:'官网',twitter:'X / Twitter',website:'官网',youtube:'YouTube',pixiv:'Pixiv',ci_en:'Ci-en'}
const kind=computed(()=>kinds[props.firm.type||'']||'')
const links=computed(()=>Object.entries(props.firm.links||{}).filter(([,url])=>/^https?:\/\//i.test(url)))
const logo=computed(()=>props.firm.logo?'data:image/png;base64,'+props.firm.logo:'')
const aliases=computed(()=>props.firm.aliases?.filter(a=>a!==props.title).join('  ·  '))
function open(){
  const form=edit.value!.querySelector('form')!
  form.reset()
  ;(form.elements.namedItem('desc') as HTMLTextAreaElement).value=props.firm.desc||''
  ;(form.elements.namedItem('homepage') as HTMLInputElement).value=props.firm.homepage||''
  preview.value=logo.value;error.value=''
  edit.value!.showModal()
}
async function choose(e:Event){
  const file=(e.target as HTMLInputElement).files?.[0]
  if(!file)return
  if(file.size>2*1024*1024){error.value='图片不能超过 2 MB';return}
  const reader=new FileReader()
  reader.onload=()=>{preview.value=String(reader.result);error.value=''}
  reader.readAsDataURL(file)
}
async function save(e:Event){
  const form=new FormData(e.target as HTMLFormElement)
  const patch:Record<string,unknown>={desc:form.get('desc'),homepage:form.get('homepage')}
  if(preview.value!==logo.value)patch.logo=preview.value.split(',')[1]||''
  busy.value=true
  try{
    const {id,revision}=props.firm
    const r=await fetch('/api/studio',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({id,expected:revision,patch})})
    if(!r.ok)throw Error((await r.json()).error)
    edit.value?.close()
    busy.value=false
    window.dispatchEvent(new Event('vault-changed'))
  }catch(e){error.value=String(e);busy.value=false}
}
</script>
<template>
  <section class="firm">
    <img v-if="background" class="firmBackdrop" :src="background" alt="">
    <div class="monogram"><img v-if="logo" :src="logo" alt=""><template v-else>{{title.slice(0,1)}}</template></div>
    <div>
      <div class="row"><span><a href="#/studios">← 全部厂商</a><span v-if="kind" class="tag firmKind">{{kind}}</span></span>
        <button v-if="firm.revision" class="editFirm" @click="open"><Pencil :size="14"/> 编辑资料</button>
      </div>
      <small v-if="aliases">{{aliases}}</small>
      <p v-if="firm.desc">{{firm.desc}}</p>
      <div class="tools">
        <a v-if="/^https?:\/\//i.test(firm.homepage||'')" :href="firm.homepage" target="_blank" rel="noreferrer">官网 <ArrowUpRight :size="14"/></a>
        <a v-for="[label,url] in links.filter(([,u])=>u!==firm.homepage)" :key="label" :href="url" target="_blank" rel="noreferrer">{{labels[label]||label}} <ArrowUpRight :size="14"/></a>
      </div>
    </div>
  </section>
  <dialog ref="edit" class="firmEditor">
    <form @submit.prevent="save">
      <div class="row"><h2>{{title}}</h2><button type="button" aria-label="关闭" @click="edit?.close()"><X/></button></div>
      <div class="row"><img v-if="preview" :src="preview" alt="标志预览"><label>厂商标志<input type="file" accept="image/png,image/jpeg,image/webp" @change="choose"></label>
      <button v-if="preview" type="button" @click="preview=''">移除</button></div>
      <label>厂商简介<textarea name="desc" rows="6" maxlength="4000" :value="firm.desc"/></label>
      <label>官网<input type="url" name="homepage" :value="firm.homepage" placeholder="https://"></label>
      <div class="row"><output role="alert">{{error}}</output><button class="accent" :disabled="busy">保存资料</button></div>
    </form>
  </dialog>
</template>
