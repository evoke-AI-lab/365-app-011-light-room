// Reading time, never a score. The bilingual allowance uses the published
// headline and the size of the table, not the verdict or the explanation.
import {caseFor,current,done,checked,missed} from './check.mjs'

export function allowance(q){
 const level=q.level||1
 const cells=q.values?.flat().length||2
 const words=q.claim[1].split(/\s+/).length
 const load=(level-1)*4+(cells>=6?10:cells>=4?5:0)+(words>18||q.claim[0].length>34?5:0)
 return Math.min(90,40+5*Math.ceil(load/5))
}

// Recompute the run from saved decisions. The editor cannot see the next key.
export function expression(g,left){
 const results=g.picks.map((pick,i)=>+caseFor(g.deck[g.queue[i]]).supports===pick)
 const right=results.at(-1)
 let run=0
 while(run<results.length&&results[results.length-run-1]===right)run++
 const streak=right?run:-run||0
 if(done(g))return {face:missed(g).length?'review':'finish',run:streak}
 if(!checked(g))return {face:left===0?'overtime':left!==null&&left<=8?'hurry':'reading',run:streak}
 if(!right)return {face:run>=3?'rage':run===2?'hot':'miss',run:streak}
 const back=run===1&&(results.length>1||g.first.length>0)
 return {face:back?'rally':run>=3?'streak':'win',run:streak}
}

// One current deadline per open issue. No speed profile, absolute clock or
// private data is recorded. Moving to a different file starts a fresh shift.
export function shiftClock(unlimited){
 const slots=new Map()
 let active=null,from=null
 function read(now){
  if(unlimited||!active)return null
  return Math.ceil(Math.max(0,active.left-(from===null?0:Math.max(0,now-from)))/1000)
 }
 function run(play,now){
  if(from!==null){
   active.left=Math.max(0,active.left-Math.max(0,now-from))
   from=null
  }
  if(play&&!unlimited&&active?.left)from=now
 }
 function show(g,now){
  run(false,now)
  const page=g.issue||0
  active=null
  if(checked(g)||done(g)){slots.delete(page);return}
  const key=[g.at,g.deck,g.queue,g.first,g.picks].join('/')
  if(slots.get(page)?.key!==key)slots.set(page,{key,left:1000*allowance(current(g))})
  active=slots.get(page)
 }
 return {read,run,show,
  toggle(now){run(false,now);unlimited=!unlimited},
  reset(page){from=active=null;if(page==null)slots.clear();else slots.delete(page)}
 }
}

// Pausing at the boundary of each interruption avoids losing a second every
// time a pupil opens a glossary, switches issue or checks the walkthrough.
export function watchShift(game,clock,ready,paint){
 const cut=new AbortController()
 const listen=(owner,kind,fn)=>owner.addEventListener(kind,fn,{signal:cut.signal})
 let blurred=false,gone=false,printing=false,schedule
 const blocked=()=>blurred||gone||printing||document.hidden||!game.isConnected||
  !!document.querySelector('dialog[open],dd365-desk[open],.coach:not([hidden]),.dispatch-key[open]')||
  !!game.dataset.printing&&game.dataset.printing!=='drag'
 const tick=()=>{
  const now=performance.now()
  const active=now>=ready&&!blocked()
  clock.run(active,now)
  const seconds=clock.read(now)
  paint(seconds,!active)
  clearTimeout(schedule)
  if(active&&seconds>0)schedule=setTimeout(tick,125)
  else if(now<ready)schedule=setTimeout(tick,Math.ceil(ready-now)+1)
 }
 for(const [name,set] of Object.entries({
  blur:()=>blurred=true,focus:()=>blurred=false,pagehide:()=>gone=true,pageshow:()=>gone=false,
  beforeprint:()=>printing=true,afterprint:()=>printing=false
 }))listen(window,name,()=>{set();tick()})
 listen(document,'visibilitychange',tick)
 const observer=new MutationObserver(tick)
 observer.observe(document.body,{attributes:true,attributeFilter:['open','hidden','data-printing'],subtree:true})
 tick()
 return {sync:tick,stop(){
  observer.disconnect();cut.abort();clearTimeout(schedule)
  clock.run(false,performance.now())
 }}
}
