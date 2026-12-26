const $=id=>document.getElementById(id)
const fields={
  title_cn:'收藏标题',title_jp:'原文名',developers:'开发商',publishers:'发行商',release:'发售日期',desc:'作品简介',
  aliases:'别名',genres:'类型',langs:'官方语言',platforms:'平台',series_id:'系列',notes:'个人备注',sources:'资料来源',lookup_id:'已确认的 GameLookup 条目'
}
const basicFields=new Set(['title_cn','title_jp','developers','publishers','release','desc'])
const basic=[...basicFields],advanced=Object.keys(fields).filter(k=>!basicFields.has(k))
const stores={steam:'Steam',dlsite:'DLsite',itch:'itch.io',official:'官方网站'}
const lists=new Set(['aliases','developers','publishers','genres','langs','platforms','sources'])
const lines=value=>[...new Set(value.split(/\r?\n/).map(s=>s.trim()).filter(Boolean))]
const attachment=file=>new Promise((resolve,reject)=>{
  if(file.size>8*1024*1024)return reject(Error('封面请小于 8 MB'))
  const reader=new FileReader()
  reader.onerror=()=>reject(Error('读取封面失败'))
  reader.onload=()=>resolve(reader.result.split(',')[1])
  reader.readAsDataURL(file)
})

export function setupEditor({api,esc,series,meta,studios,href}){
  const editor=$('editor')
  function open(c=null){
    const values={...c,aliases:c?.own_aliases||[],developers:c?.developers||[c?.dev||''],publishers:c?.publishers||[c?.publisher||'']}
    const options=(rows,value)=>'<option value="">未指定</option>'+rows.map(([id,label])=>
      '<option value="'+esc(id)+'" '+(id===value?'selected':'')+'>'+esc(label)+'</option>').join('')
    const input=(k,v)=>{
      if(k==='series_id')return '<select name="series_id">'+options(series.map(s=>[s.id,s.name||s.id]),v)+'</select>'
      if(k==='lookup_id')return '<select name="lookup_id">'+options(meta.lookup_ids.map(id=>[id,id]),v)+'</select>'
      if(lists.has(k)||['desc','notes'].includes(k))return '<textarea rows="'+(k==='desc'?4:2)+'" name="'+k+'">'+esc(Array.isArray(v)?v.join('\n'):v)+'</textarea>'
      return '<input name="'+k+'" value="'+esc(v)+'" '+(k==='title_cn'?'required':'')+'>'
    }
    const cell=k=>'<div><label for="edit-'+k+'">'+fields[k]+'</label>'+
      input(k,values[k]).replace(' name=', ' id="edit-'+k+'" name=')+'</div>'
    const original=c?.assets?.cover?'/img?id='+encodeURIComponent(c.id)+'&f='+encodeURIComponent(c.assets.cover):''
    editor.innerHTML='<form><div class="row"><h2>'+(c?'编辑资料':'添加作品')+'</h2><button type="button" data-close aria-label="关闭">✕</button></div>'+
      '<p>只填标题即可收藏，其余资料按需补充；多项请每行填一项。</p>'+
      '<div class="editLayout"><div class="editCover"><div class="preview"></div>'+
      '<label>选择封面<input type="file" name="cover" accept="image/png,image/jpeg,image/webp"></label>'+
      '<button type="button" hidden class="revert">取消更换</button><small>PNG · JPEG · WebP　≤ 8 MB</small></div>'+
      '<div class="formGrid">'+basic.map(cell).join('')+'</div></div>'+
      (c?'<div class="galleryEdit"><div class="row"><h3>游戏画廊</h3><label class="galleryAdd">添加截图<input type="file" id="galleryAdd" multiple accept="image/png,image/jpeg,image/webp"></label></div>'+
      '<div class="galleryGrid">'+(c.assets?.shots||[]).map(f=>'<figure><img loading="lazy" alt="截图" src="/thumb?id='+encodeURIComponent(c.id)+'&f='+encodeURIComponent(f.replace(/\.[^.]+$/,'')+'.webp')+'"><figcaption><button type="button" data-gallery-cover="'+esc(f)+'">设为封面</button><button type="button" data-gallery-remove="'+esc(f)+'">删除</button></figcaption></figure>').join('')+'</div>'+
      '<small>可添加多张 PNG / JPEG / WebP（每张 ≤ 8 MB），最多保留 40 张；操作立即保存，可撤销。</small></div>':'')+
      '<details class="extra"><summary>更多字段</summary>'+
      '<div class="formGrid">'+advanced.map(cell).join('')+'</div>'+
      '<h3>商店与官网</h3><div class="formGrid">'+
      Object.entries(stores).map(([k,label])=>'<label>'+label+'<input type="url" name="url-'+k+'" value="'+esc(c?.links?.[k])+'"></label>').join('')+
      '</div></details>'+
      '<footer class="row"><output role="alert"></output><button class="accent">保存到收藏</button></footer></form>'
    const form=editor.querySelector('form')
    const cover=form.elements.cover,preview=form.querySelector('.preview'),revert=form.querySelector('.revert')
    function showPreview(url){
      preview.textContent='暂无封面'
      if(!url)return
      const img=new Image()
      img.alt='封面预览'
      img.src=url
      preview.replaceChildren(img)
    }
    showPreview(original)
    revert.onclick=()=>{
      cover.value=''
      revert.hidden=true
      form.querySelector('output').textContent=''
      showPreview(original)
    }
    cover.onchange=async()=>{
      const file=cover.files[0]
      if(!file)return revert.click()
      try{
        const data=await attachment(file)
        if(cover.files[0]!==file)return
        showPreview('data:'+file.type+';base64,'+data)
        revert.hidden=false
        form.querySelector('output').textContent=''
      }catch(error){
        revert.click()
        form.querySelector('output').textContent=error.message
      }
    }
    if(c&&form.querySelector('.galleryEdit')){
      const out=form.querySelector('output')
      const galleryAction=async body=>{
        try{await api('gallery',{id:c.id,expected:c.revision,...body});location.reload()}
        catch(error){out.textContent=error.message}
      }
      form.querySelector('#galleryAdd').onchange=async e=>{
        const files=[...e.target.files||[]].slice(0,16)
        if(!files.length)return
        try{
          const add=[];for(const file of files)add.push(await attachment(file))
          out.textContent='正在保存图片…'
          await galleryAction({add})
        }catch(error){out.textContent=error.message;e.target.value=''}
      }
      form.querySelectorAll('[data-gallery-cover]').forEach(b=>b.onclick=()=>galleryAction({cover:b.dataset.galleryCover}))
      form.querySelectorAll('[data-gallery-remove]').forEach(b=>b.onclick=()=>{
        if(confirm('删除这张截图？'))
          galleryAction({remove:[b.dataset.galleryRemove]})
      })
    }
    const initial=new FormData(form)
    form.onsubmit=async event=>{
      event.preventDefault()
      const save=form.querySelector('.accent')
      save.disabled=true
      const data=new FormData(form)
      const patch={}
      try{
        for(const k of [...basic,...advanced]){
          const value=data.get(k).trim()
          if(value===initial.get(k).trim())continue
          patch[k]=lists.has(k)?lines(value):value
        }
        if('developers'in patch){
          patch.dev=patch.developers.join(', ')
          patch.studio_id=null
          const first=patch.developers[0]
          const matches=studios.filter(s=>!s.id.startsWith('name-')&&first&&[s.id,s.name_cn,s.name_jp,...s.aliases||[]].includes(first))
          if(matches.length===1)patch.studio_id=matches[0].id
        }
        if('publishers'in patch)patch.publisher=patch.publishers.join(', ')
        for(const k of Object.keys(stores)){
          const name='url-'+k
          if(initial.get(name)!==data.get(name))(patch.links??={})[k]=data.get(name).trim()
        }
        const file=data.get('cover')
        const result=await api('card',{action:c?'edit':'create',id:c?.id,expected:c?.revision,patch,
          cover:file.size?await attachment(file):null})
        const next=new URL(location.href)
        next.hash=href('game',result.id)
        if(next.href===location.href)location.reload()
        else{history.replaceState(null,'',next);location.reload()}
      }catch(error){
        form.querySelector('output').textContent=error.message
        save.disabled=false
      }
    }
    editor.showModal()
    editor.scrollTop=0
  }
  $('addCard').onclick=()=>open()
  return open
}
