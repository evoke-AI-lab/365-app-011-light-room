import { reels } from './reels.mjs'
import { englishReels } from './english-reels.mjs'

// Preserve the original companded impacts and the 24 kHz voice masters.
// Expand each clip once, on demand. No network or installed voice is needed.
const curve=Float32Array.from({length:256},(_,i)=>
 (i<128?1:-1)*(2**((i&127)*8/127)-1)/255)
export function unpack(pcm,rate=16000){
 const bytes=atob(pcm)
 if(rate===16000)return Float32Array.from(bytes,c=>curve[c.charCodeAt(0)])
 if(rate!==24000||bytes.length%2)throw new RangeError('Invalid desk recording')
 const samples=new Float32Array(bytes.length/2)
 for(let i=0,j=0;i<samples.length;i++,j+=2){
  const littleEndian=bytes.charCodeAt(j)|(bytes.charCodeAt(j+1)<<8)
  samples[i]=((littleEndian<<16)>>16)/32768
 }
 return samples
}

const modes=['voice','impact','silent']
const effect=k=>k==='pass'||k==='reject'
// The stamps are shared. A language change must never reuse a voice from another cast.
export function recording(key,english){
 return (english&&!effect(key)?englishReels:reels)[key]
}
export function cue(face,pass){
 if(face==='win'&&pass)return 'press'
 return Object.hasOwn(reels,face)&&!effect(face)&&face!=='press'?face:null
}
export function threshold(before,after){
 if(before==null||after==null)return null
 return before>0&&after===0?'overtime':before>8&&after<=8&&after>0?'hurry':null
}

// One context for this desk, opened only by a gesture. There are no speech
// services, microphones or persisted listening settings. Marking a case
// never waits for playback and works unchanged where audio is unavailable.
export function newsroomSound(inEnglish=()=>false){
 let ctx,mode=0,root,cut,observer,active=new Set()
 const buffers=new Map()
 const covered=()=>!root?.isConnected||document.hidden||
  !!document.querySelector('dialog[open],dd365-desk[open],.coach:not([hidden]),.dispatch-key[open]')
 const stop=(all=true)=>{
  for(const item of active)if(all||!item.effect)item.end(true)
 }
 function unlock(event){
  if(!event.isTrusted||mode===2||covered())return
  try{
   if(!ctx||ctx.state==='closed'){
    const Context=window.AudioContext||window.webkitAudioContext
    if(!Context)return
    ctx=new Context({latencyHint:'interactive'})
    buffers.clear()
   }
   if(ctx.state!=='running')ctx.resume()?.catch(()=>{})
  }catch{/* A silent device still has the same ink, facial expressions and feedback. */}
 }
 function sound(key,delay=0){
  if(!key||!ctx||mode===2||mode===1&&!effect(key)||covered())return
  if(ctx.state==='closed'||ctx.state==='interrupted')return
  // Do not queue a deadline or an obsolete reaction behind device permission.
  if(ctx.state==='suspended'&&!navigator.userActivation?.isActive)return
  try{
   stop(false)
   const clip=recording(key,inEnglish())
   if(!clip)return
   if(!buffers.has(clip)){
    const samples=unpack(clip.pcm,clip.rate)
    const b=ctx.createBuffer(1,samples.length,clip.rate)
    b.getChannelData(0).set(samples)
    buffers.set(clip,b)
   }
   const source=ctx.createBufferSource(),level=ctx.createGain()
   source.buffer=buffers.get(clip)
   level.gain.value=effect(key)?.87:.79
   source.connect(level).connect(ctx.destination)
   const stage=root.querySelector('.chief-stage')
   const start=ctx.currentTime+delay
   let frame=0,alive=true
   function end(interrupt){
    if(!alive)return
    alive=false;active.delete(item);cancelAnimationFrame(frame)
    if(clip.mouth&&stage)delete stage.dataset.viseme
    source.onended=null
    if(interrupt)try{source.stop()}catch{}
    source.disconnect();level.disconnect()
   }
   const item={effect:effect(key),end}
   source.onended=()=>end(false)
   source.start(start)
   active.add(item)
   if(!clip.mouth||!stage||matchMedia('(prefers-reduced-motion: reduce)').matches)return
   const speak=()=>{
    if(!alive)return
    if(!stage.isConnected||document.hidden||clip!==recording(key,inEnglish()))return end(true)
    const i=Math.floor((ctx.currentTime-start)*16),shape=clip.mouth[i]
    if(shape&&shape!==stage.dataset.viseme)stage.dataset.viseme=shape
    if(i<clip.mouth.length)frame=requestAnimationFrame(speak)
   }
   speak()
  }catch{/* Devices without a usable audio output can play visually. */}
 }
 function detach(){
  observer?.disconnect();cut?.abort();stop();root=null
 }
 function attach(game){
  detach()
  root=game;cut=new AbortController()
  const on=(owner,name,fn)=>owner.addEventListener(name,fn,{capture:true,signal:cut.signal})
  const hush=()=>stop()
  for(const name of ['pointerdown','pointerup','click','keydown'])on(game,name,unlock)
  for(const name of ['blur','pagehide','beforeprint'])on(window,name,event=>{if(event.target===window)hush()})
  on(document,'visibilitychange',hush)
  observer=new MutationObserver(()=>{if(covered())hush()})
  observer.observe(document.body,{attributes:true,attributeFilter:['hidden','open'],subtree:true})
 }
 return {
  attach,detach,
  mode:()=>modes[mode],
  cycle(event){
   stop();mode=(mode+1)%modes.length
   unlock(event)
  },
  impact(pass){sound(pass?'pass':'reject')},
  say(face,pass=false,instant=false){sound(cue(face,pass),instant?.225:.025)},
  hush(){stop(false)}
 }
}
