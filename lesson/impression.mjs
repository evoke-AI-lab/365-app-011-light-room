// The lifted tool is a view only. A gesture can make one decision, after
// its paper contact, or leave the work completely unchanged on cancellation.
const clamp=(x,lo=0,hi=1)=>Math.min(Math.max(x,lo),hi)
const mix=(a,b,k)=>a+(b-a)*k
// Hold the 64 ms compression for at least one rendered frame even if
// another tab temporarily stalls the browser.
export const frameStep=span=>clamp(span,0,48)
export const inside=(r,x,y)=>x>=r.left&&x<=r.right&&y>=r.top&&y<=r.bottom
export function gesture(kind,dx,dy){
 const tolerance=kind==='touch'?10:kind==='pen'?6:5
 return dx*dx+dy*dy>=tolerance*tolerance
}
export function point(r,x,y){
 const inset=Math.min(32,r.width*.08)
 return {x:clamp(x,r.left+inset,r.right-inset),y:clamp(y,r.top+16,r.bottom-16)}
}
const bounds=el=>el.getBoundingClientRect()
const centre=r=>({x:(r.left+r.right)/2,y:(r.top+r.bottom)/2})
function plate(paper,landing,width,proof){
 const page=bounds(paper)
 const left=landing.x<centre(page).x
 // The vertical newspaper title uses the right-hand rail. Mirror the
 // dry impression within the mast, not across the full sheet of paper.
 const mast=bounds(paper.querySelector('.press-mast'))
 const holder=paper.querySelector('.press-impression')
 holder.insertAdjacentHTML('beforeend',proof)
 const dry=holder.lastElementChild
 dry.style.visibility='hidden'
 const anchor=centre(bounds(dry))
 dry.remove()
 if(left)anchor.x=mast.left+mast.right-anchor.x
 // A small clear area can keep the impression under the pointer. Keep the
 // labels, plotted shapes, source and headline clear, even on narrow screens.
 const pad=width*.6
 const free=!paper.querySelector('.wire-grid,.wire-note')&&inside({left:page.left+pad+9,right:page.right-pad-9,top:bounds(paper.querySelector('figcaption')).bottom+38,bottom:bounds(paper.querySelector('.press-source')).top-36},landing.x,landing.y)
 const hits=free&&[...paper.querySelectorAll('.dispatch-lede,.dispatch-sketch,.dispatch-banner,.dispatch-strip,.cd-chart :is(text,circle,rect,polyline)')].some(el=>{
  if(el.closest('defs'))return false
  const r=bounds(el)
  return r.width>0&&r.left<landing.x+pad&&r.right>landing.x-pad&&r.top<landing.y+34&&r.bottom>landing.y-34
 })
 return free&&!hits?{...landing,spot:true,left:false}:{...anchor,spot:false,left}
}

// Called after rendering the stamped page. Its position is visual only:
// a reopened file uses the reserved slot and never stores pointer coordinates.
export function settle(paper,placement){
 if(!paper||!placement)return
 if(placement.left)paper.classList.add('seal-left')
 if(placement.spot){
  const ink=paper.querySelector('.press-ink'),slot=ink.parentElement
  const rect=bounds(ink),pg=bounds(paper)
  if(rect.width>placement.width*1.12||rect.height>65)return
  const x=placement.x-pg.left,y=placement.y-pg.top
  ink.classList.add('on-page')
  ink.style.left=x+'px';ink.style.top=y+'px'
  paper.append(ink)
  // Resizing and reflow never leave a mark across a label.
  const restore=()=>{
   if(!ink.isConnected)return
   ink.classList.remove('on-page');ink.style.left=ink.style.top=''
   slot.append(ink)
  }
  window.addEventListener('resize',restore,{once:true})
  return ()=>window.removeEventListener('resize',restore)
 }
}

export function printing({game,tool,imprint,t,canStart,accept,impact}){
 const paper=game.querySelector('.press-paper')
 if(!paper||!game.querySelector('.press-pads'))return
 const abort=new AbortController()
 const on=(target,event,fn)=>target.addEventListener(event,fn,{capture:true,signal:abort.signal})
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 let hand=null,play=null,frame=0,ignore=false
 const down=new Set()
 const layer=document.createElement('div')
 layer.className='press-flight';layer.setAttribute('aria-hidden','true');layer.inert=true
 const slot=paper.querySelector('.press-waiting'),word=slot.textContent
 function tidy(){
  cancelAnimationFrame(frame)
  frame=0
  game.removeAttribute('data-printing')
  paper.classList.remove('receiving','over-paper','touched')
  slot.textContent=word
  game.querySelector('.holding')?.classList.remove('holding')
  layer.remove();layer.replaceChildren()
 }
 function release(h){
  if(h?.button.hasPointerCapture(h.id))h.button.releasePointerCapture(h.id)
 }
 function cancel(){
  if(!hand&&!play)return
  const h=hand
  hand=play=null;ignore=true
  release(h);tidy()
 }
 function lift(button){
  const rect=bounds(button),pass=button.dataset.v==='1',width=button.offsetWidth
  const start={x:rect.left+rect.width/2,y:rect.bottom-rect.height*.05}
  layer.innerHTML=`<div class="press-aim"></div>
    <div class="press-air-tool ${pass?'press-pass':'press-reject'}">${tool(pass,true)}</div>`
  game.append(layer)
  const flier=layer.querySelector('.press-air-tool')
  flier.style.width=width+'px'
  button.classList.add('holding')
  paper.classList.add('receiving')
  return {button,width,pass,start,flier,aim:layer.firstElementChild}
 }
 function pose(a,x,y,k,angle=0,squash=1){
  const anchor=a.width*.977
  a.flier.style.transform=`translate3d(${x-a.width/2}px,${y-anchor}px,0) rotate(${angle}deg) scale(${k},${k*squash})`
  a.pose={x,y,k,angle}
 }
 function follow(h,x,y){
  const a=h.art,r=bounds(paper),over=inside(r,x,y)
  const target=point(r,x,y)
  const travel=clamp(Math.hypot(x-h.x,y-h.y)/Math.max(65,a.width*.85))
  const k=mix(1,.86,travel)*clamp((y-14)/a.width,.55,1)
  pose(a,x+(a.start.x-h.x)*(1-travel),y+(a.start.y-h.y)*(1-travel)-24*travel,k,reduced.matches?0:(a.pass?-6:6)*travel)
  paper.classList.toggle('over-paper',over)
  slot.textContent=over?t('放手蓋章','RELEASE'):word
  a.aim.hidden=!over
  a.aim.style.left=target.x+'px';a.aim.style.top=target.y+'px'
 }
 function finish(a,result){
  if(!game.isConnected||!canStart())return cancel()
  play=null;tidy();accept(+a.pass,result,!a.struck)
 }
 function print(button,moved){
  if(play||hand||button.disabled||!canStart())return
  const rect=bounds(paper),automatic=!moved
  const pass=button.dataset.v==='1'
  const spot=moved?point(rect,moved.x,moved.y):{x:rect.left+rect.width*(pass?.31:.70),y:rect.top+rect.height*.60}
  const width=clamp(rect.width*.21,76,133)
  const dock={...plate(paper,spot,width,imprint(pass)),width}
  // Tap, click and keyboard use the same commit and mark as a drag.
  if(reduced.matches){tidy();accept(+pass,dock,true);return}
  const a=moved?moved.art:lift(button)
  play=a
  const origin=a.pose||{...a.start,k:1,angle:0}
  a.aim.hidden=true
  paper.classList.remove('over-paper')
  slot.textContent=word
  const angle=pass?-9:8
  const scale=clamp(width*1.07/a.width,.63,.94)
  const fly=automatic?365:96,hit=fly+123,rise=hit+64,stop=rise+234,move=stop+110,end=move+(dock.spot?20:208)
  const begin=performance.now()
  let elapsed=0,last=begin
  const stamp=document.createElement('div')
  stamp.className='press-contact'
  stamp.innerHTML=imprint(pass,'press-wet')
  stamp.style.setProperty('--ink-width',width+'px')
  stamp.style.setProperty('--tilt',angle+'deg')
  const pop=document.createElement('span')
  pop.className='press-pop'
  pop.textContent=t('啪！','THUNK!')
  pop.style.left=clamp(spot.x+(spot.x>centre(rect).x?-1:1)*width*.86,rect.left+45,rect.right-46)+'px'
  pop.style.top=clamp(spot.y-42,rect.top+23,rect.bottom-23)+'px'
  function tick(now){
   if(play!==a)return
   if(!game.isConnected||document.hidden||!canStart())return cancel()
   elapsed+=frameStep(now-last);last=Math.max(now,last)
   const dt=elapsed
   if(dt<fly){
    game.dataset.printing='lift'
    const u=dt/fly,v=u*u*(3-2*u)
    pose(a,mix(origin.x,spot.x,v),mix(origin.y,spot.y-38,v)-Math.sin(Math.PI*u)*(automatic?58:8),mix(origin.k,scale,v),mix(origin.angle,angle*.65,v)+(pass?-1:1)*Math.sin(Math.PI*u)*7)
   }else if(dt<hit){
    game.dataset.printing='strike'
    const u=((dt-fly)/(hit-fly))**2
    pose(a,spot.x,spot.y-38*(1-u)+3*u,scale,angle*.65*(1-u))
   }else{
    if(!stamp.isConnected){
     layer.prepend(stamp);layer.append(pop)
     paper.classList.add('touched')
     // Exactly one mechanical stroke, keyed only to the tool. A drag or
     // flight cancelled before this frame makes no sound and no decision.
     a.struck=true
     impact?.(pass)
    }
    // The sole compresses at contact; the ink stays on the paper as the tool
    // rebounds. It then slides off any figures into the nearest margin.
    const park=clamp((dt-move)/Math.max(1,end-move)),q=park*park*(3-2*park)
    stamp.style.transform=`translate3d(${mix(spot.x,dock.x,q)}px,${mix(spot.y,dock.y,q)}px,0) scale(${1-.16*q})`
    if(dt<rise){
     game.dataset.printing='contact'
     const u=Math.sin(Math.PI*(dt-hit)/(rise-hit))
     pose(a,spot.x,spot.y+3+u*3,scale*(1+.04*u),0,1-.17*u)
    }else{
     game.dataset.printing=dt<stop?'rebound':dt<move?'ink':'settle'
     const u=clamp((dt-rise)/(stop-rise))
     pose(a,spot.x+(pass?-18:18)*u,spot.y+3-94*(1-(1-u)**2),scale*(1+.08*u),angle*u)
     a.flier.style.opacity=String(clamp(1.55-1.7*u))
    }
   }
   if(dt>=end||reduced.matches)return finish(a,dock)
   frame=requestAnimationFrame(tick)
  }
  tick(begin)
 }
 function pointerDown(ev){
  down.add(ev.pointerId)
  if(hand||down.size>1||!ev.isPrimary){cancel();ignore=true;return}
  const button=ev.target.closest?.('.press-stamp')
  if(!button||!game.contains(button)){
   if(play)cancel()
   return
  }
  if(play||!canStart()||button.disabled||ev.button!==0||ev.ctrlKey){ignore=true;return}
  ignore=false
  hand={button,id:ev.pointerId,x:ev.clientX,y:ev.clientY,kind:ev.pointerType,art:null}
  try{button.setPointerCapture(ev.pointerId)}catch{/* The window listeners also handle uncaptured pointers. */}
 }
 function move(ev){
  if(!hand||hand.id!==ev.pointerId)return
  const h=hand,x=ev.clientX,y=ev.clientY
  if(!ev.buttons&&h.kind!=='touch')return cancel()
  if(!h.art&&!gesture(h.kind,x-h.x,y-h.y))return
  if(!h.art){h.art=lift(h.button);game.dataset.printing='drag'}
  follow(h,x,y)
 }
 function up(ev){
  down.delete(ev.pointerId)
  if(!hand||hand.id!==ev.pointerId)return
  const h=hand,x=ev.clientX,y=ev.clientY
  hand=null;release(h)
  const onButton=inside(bounds(h.button),x,y)||inside(bounds(h.button.querySelector('.press-pad-letter')),x,y)
  if(!h.art&&!gesture(h.kind,x-h.x,y-h.y)&&onButton)return
  ignore=true
  if(!h.art||!inside(bounds(paper),x,y)||!canStart()){tidy();return}
  print(h.button,{x,y,art:h.art})
 }
 const stop=()=>{cancel();down.clear()}
 on(window,'pointerdown',pointerDown)
 on(window,'pointermove',move)
 on(window,'pointerup',up)
 on(window,'pointercancel',stop)
 on(window,'lostpointercapture',e=>{if(hand?.id===e.pointerId)cancel()})
 for(const event of ['blur','pagehide','resize'])on(window,event,e=>{if(e.target===window)stop()})
 on(document,'visibilitychange',stop)
 on(window,'scroll',cancel)
 on(window,'wheel',cancel)
 on(window,'contextmenu',e=>{if(hand){e.preventDefault();cancel()}})
 on(window,'keydown',e=>{if(e.key==='Escape'||e.key==='Tab'&&hand)cancel()})
 return {
  click(button,event){
   if(play||hand||event.repeat||event.detail>1||((event.detail||event.pointerType)&&ignore))return
   print(button)
  },
  destroy(){abort.abort();cancel()}
 }
}
