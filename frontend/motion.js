const reduced=matchMedia('(prefers-reduced-motion: reduce)')
const allowed=()=>!reduced.matches&&!document.documentElement.classList.contains('masked')
const colors=new WeakMap()
function tint(img){
  if(!img?.naturalWidth)return '167 150 240'
  if(colors.has(img))return colors.get(img)
  const canvas=document.createElement('canvas')
  canvas.width=canvas.height=12
  const ctx=canvas.getContext('2d')
  ctx.drawImage(img,0,0,12,12)
  const data=ctx.getImageData(0,0,12,12).data
  const sum=[0,0,0]
  let weight=0
  for(let i=0;i<data.length;i+=4){
    const rgb=data.subarray(i,i+3)
    const high=Math.max(...rgb)
    const w=(high-Math.min(...rgb))*data[i+3]
    if(high<45||!w)continue
    weight+=w
    rgb.forEach((v,k)=>sum[k]+=w*v)
  }
  const color=weight?sum.map(v=>Math.round(32+v*209/Math.max(...sum))).join(' '):'167 150 240'
  colors.set(img,color)
  return color
}

export function lightWall(grid){
  const glow=document.createElement('div')
  glow.className='wallGlow'
  document.querySelector('main').prepend(glow)
  let active,frame
  function clear(){
    cancelAnimationFrame(frame)
    active?.classList.remove('lit')
    active=null
    glow.classList.remove('lit')
  }
  grid.addEventListener('pointermove',e=>{
    if(!allowed()||e.pointerType==='touch')return clear()
    const card=e.target.closest('.game')
    const box=card?.querySelector('.box')
    if(!box)return clear()
    if(active!==box){
      clear()
      active=box
      const color=tint(box.querySelector(':scope > img'))
      box.style.setProperty('--light',color)
      glow.style.backgroundColor='rgb('+color+')'
      box.classList.add('lit')
      glow.classList.add('lit')
    }
    cancelAnimationFrame(frame)
    frame=requestAnimationFrame(()=>{
      const r=card.getBoundingClientRect()
      const unit=v=>Math.min(1,Math.max(0,v))
      const x=unit((e.clientX-r.left)/r.width),y=unit((e.clientY-r.top)/box.offsetHeight)
      box.style.setProperty('--tiltX',(0.5-y)*5+'deg')
      box.style.setProperty('--tiltY',(x-0.5)*6+'deg')
      box.style.setProperty('--spot',x*100+'% '+y*100+'%')
      glow.style.transform='translate3d('+(r.left+r.width/2)+'px,'+(r.top+box.offsetHeight/2)+'px,0)'
    })
  })
  grid.addEventListener('pointerleave',clear)
  grid.addEventListener('click',clear)
  window.addEventListener('scroll',clear,{passive:true})
  window.addEventListener('blur',clear)
  reduced.addEventListener('change',clear)
}

// Move a single cover between its two contain-fitted rectangles.
let finishFlight
export function travel(link,detail,back=false){
  const interrupted=!!finishFlight
  finishFlight?.()
  if(interrupted)return
  if(!allowed()||!link?.isConnected||link.hash!==location.hash)return
  const thumb=link.querySelector('.box > img'),art=detail.querySelector('.art img')
  if(!thumb?.naturalWidth||!art)return
  const large=art.getBoundingClientRect()
  if(large.bottom<0||large.top>=innerHeight||!large.height)return
  const box=thumb.parentElement
  // Measure the resting card, independent of hover, focus and pointer tilt.
  box.classList.add('landing')
  const small=thumb.getBoundingClientRect()
  box.classList.remove('landing')
  if(small.bottom<0||small.top>innerHeight||!small.width||!large.width)return
  const ratio=thumb.naturalWidth/thumb.naturalHeight
  const width=r=>Math.min(r.width,r.height*ratio)
  const scale=width(small)/width(large)
  if(!Number.isFinite(scale)||!scale)return
  const dx=small.left+small.width/2-large.left-large.width/2
  const dy=small.top+small.height/2-large.top-large.height/2
  if(!back&&!art.naturalWidth){
    art.loading='eager'
    const preview=thumb.cloneNode()
    preview.alt=''
    preview.loading='eager'
    art.after(preview)
    art.decode().then(()=>preview.remove(),()=>preview.remove())
  }
  const copy=(art.naturalWidth?art:thumb).cloneNode()
  copy.decoding='sync'
  copy.className='flyingCover'
  copy.alt=''
  copy.loading='eager'
  Object.assign(copy.style,{position:'fixed',left:large.left+'px',top:large.top+'px',width:large.width+'px',height:large.height+'px',pointerEvents:'none',zIndex:20,objectFit:'contain'})
  ;(back?document.body:detail).append(copy)
  const frames=[{transform:'translate('+dx+'px,'+dy+'px) scale('+scale+')'},{transform:'none'}]
  const timing={fill:'both',duration:back?230:310,easing:'cubic-bezier(.2,.75,.25,1)'}
  const anim=copy.animate(back?frames.reverse():frames,timing)
  // Keep the destination hidden until the moving image has stopped.
  box.classList.add('landing')
  const surface=back?thumb:art.parentElement
  surface.style.visibility='hidden'
  function finish(){
    if(finishFlight!==finish)return
    finishFlight=null
    surface.style.removeProperty('visibility')
    copy.remove()
    box.classList.remove('landing')
    window.removeEventListener('resize',finish)
    detail.removeEventListener('scroll',finish)
    detail.removeEventListener('close',finish)
  }
  finishFlight=finish
  window.addEventListener('resize',finish)
  if(!back){
    detail.addEventListener('scroll',finish)
    detail.addEventListener('close',finish)
  }
  anim.finished.then(finish,finish)
}
