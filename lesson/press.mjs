import {newsroomSound,threshold} from './sound.mjs'
import {chiefWords} from '../lib/i18n.ts'
import {chief} from './chief.mjs'
import {shiftClock,watchShift,expression} from './deadline.mjs'
import {column,storyOf,consequence} from './dispatch.mjs'
import {caseFor,current,mark,advance,checked,done,missed,retry,score} from './check.mjs'
import {initial,repair} from './profile.mjs'
import {plots} from './graphic.mjs'
import {printing,settle} from './impression.mjs'
import {turn,replay,issueOf,stored,tally,stats,history} from './pressbook.mjs'
import {issueLine,directory,topic} from './pressindex.mjs'
import {bulletin} from './pressfigure.mjs'

function figure(kind){
 if(kind==='cut')return [initial(0),0]
 if(kind==='visits'||kind==='diameter')return [{...initial(1),area:kind==='visits'},1]
 const s=repair(initial(2),2)
 if(kind==='early')s.last=2
 if(kind==='recent')s.first=3
 return [s,2]
}
const number=n=>String(n).padStart(2,'0')
function inkIcon(pass){
 return `<svg aria-hidden="true" viewBox="0 0 32 32" width="34" height="34" fill="none" stroke="currentColor" stroke-width="4.4" stroke-linecap="round" stroke-linejoin="round"><path d="${pass?'M4 16l8 8L28 7':'M6 6l20 20M26 6L6 26'}"/></svg>`
}
// An ink-stained newsroom sparrow examines the headline through a loupe.
function mascot(){
 return `<svg aria-hidden="true" class="press-bird" viewBox="0 0 112 62" width="112" height="62" fill="#fff" stroke="#161616" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round">
 <path d="M5 51h15M13 57h75M33 47l-3 10m15-10 2 10m-25 0 4-3m21 3 5-3M22 34 4 31l10 8-6 2 15 3" fill="#171717"/>
 <path d="M18 35Q19 11 45 12Q65 12 65 32Q68 52 46 53Q18 54 18 35Z" fill="#151515"/>
 <path d="M29 42Q31 22 44 22Q69 18 64 37Q62 50 47 52Q35 53 29 42Z"/>
 <path d="M37 33q-16-4-19 13 8 5 20-8M23 45l7-6m-2 6 5-5"/>
 <path d="M61 31l16 1-11 6 6 2-12 2Z"/>
 <path d="M21 15Q26 3 46 4L61 13 74 16Q54 23 22 20Z"/>
 <path d="M22 17l33-4 10 2-36 6ZM45 5l-5 9M28 13l7-6M21 19l-5-2" fill="#161616"/>
 <path d="M51 23q7-2 9 3M45 30q1-3 3-3" fill="none"/>
 <g class="press-loupe"><path d="M85 40l12 12" stroke-width="7"/><path d="M87 40l11 10" stroke="#fff" stroke-width="1.1"/>
 <circle cx="74" cy="28" r="16" stroke-width="3.7"/><circle cx="71" cy="28" r="9"/><circle cx="70" cy="28" r="4" fill="#111"/>
 <circle cx="68" cy="27" r="1.6" stroke="none"/><path d="M80 18l5 4" stroke-width="1.8"/>
 <path d="M93 14l5-6m-2 14 10-3m-9 10 8 3" stroke-width="2.7"/></g>
 <path d="M37 50l2-3m4 4 2-3m4 2 1-2" stroke-width="1.3"/>
 </svg>`
}

// Black and ivory Bakelite handles, nickel collars and a bevelled rubber sole.
// Each stamp is a single native button; its label remains ordinary HTML text.
function hardware(pass,flying=false){
 const key=(pass?'carbon':'bone')+(flying?'Air':'')
 const [dark,mid,light,bright]=pass?['#080808','#232323','#6c6c6c','#fcfcfc']:['#777','#ccc','#eee','#fff']
 return `<svg class="press-tool" aria-hidden="true" viewBox="0 0 190 196" xmlns="http://www.w3.org/2000/svg">
 <defs>
  <linearGradient id="${key}grip"><stop stop-color="${dark}"/><stop offset=".13" stop-color="${mid}"/><stop offset=".32" stop-color="${light}"/><stop offset=".43" stop-color="${mid}"/><stop offset=".84" stop-color="${dark}"/><stop offset="1" stop-color="${mid}"/></linearGradient>
  <radialGradient id="${key}knob" cx="32%" cy="19%" r="85%"><stop stop-color="${bright}"/><stop offset=".18" stop-color="${light}"/><stop offset=".53" stop-color="${mid}"/><stop offset=".86" stop-color="${dark}"/><stop offset="1" stop-color="${mid}"/></radialGradient>
  <linearGradient id="${key}lip" x2="0" y2="100%"><stop stop-color="${light}"/><stop offset=".35" stop-color="${mid}"/><stop offset="1" stop-color="${dark}"/></linearGradient>
  <linearGradient id="${key}brass"><stop stop-color="#0a0a0a"/><stop offset=".2" stop-color="#aaa"/><stop offset=".33" stop-color="#fff"/><stop offset=".6" stop-color="#999"/><stop offset=".9" stop-color="#080808"/><stop offset="1" stop-color="#eee"/></linearGradient>
 </defs>
 <path d="M5 157 13 180H177L185 157" fill="#fff" stroke="#111" stroke-width="3"/>
 <ellipse cx="95" cy="184" rx="92" ry="10" fill="#000" opacity=".24"/>
 <rect x="13" y="153" width="164" height="34" rx="6" fill="#191919"/><path d="M20 183h150" stroke="#888" stroke-width="1.2"/>
 <rect x="5" y="119" width="180" height="62" rx="9" fill="${dark}"/>
 <path d="M6 121 21 98Q23 94 30 94H160Q167 94 169 98L184 121Z" fill="url(#${key}lip)" stroke="${dark}" stroke-width="1.4"/>
 <path d="M14 116l9-15q2-4 10-4h124" stroke="${bright}" stroke-width="2" opacity=".55" fill="none"/>
 <ellipse cx="95" cy="105" rx="46" ry="7" fill="#000" opacity=".35"/>
 <rect x="53" y="91" width="84" height="16" rx="7" fill="url(#${key}grip)" stroke="${dark}"/>
 <path d="M70 58Q87 78 62 91Q60 94 66 96H124Q131 94 128 91Q104 78 120 58Z" fill="url(#${key}grip)" stroke="${dark}"/>
 <rect x="62" y="86" width="66" height="8" rx="3" fill="url(#${key}brass)" stroke="#222" stroke-width="1"/>
 <path d="M95 5C49 5 40 27 53 47Q61 58 76 64Q95 72 114 64Q129 58 137 47C150 27 141 5 95 5Z" fill="url(#${key}knob)" stroke="#151515" stroke-width="2.5"/>
 <path d="M61 24q10-13 37-12" stroke="#fff" opacity=".58" stroke-width="4" stroke-linecap="round" fill="none"/>
 <path d="M65 44q28 20 60-2M67 49q31 17 54-1M73 56q21 8 41-1" stroke="${pass?'#222':'#fff'}" stroke-width=".9" opacity=".45" fill="none"/>
 <path d="M15 181h160" stroke="#eee" stroke-width="1.3" stroke-dasharray="2 2"/>
 <rect x="68" y="62" width="54" height="6" rx="3" fill="url(#${key}grip)" stroke="${dark}"/>
 <rect x="4" y="116" width="182" height="59" rx="8" fill="url(#${key}lip)" stroke="#111" stroke-width="2.5"/>
 <rect x="10" y="121" width="170" height="48" rx="5" fill="${pass?'#0b0b0b':'#fff'}" stroke="${pass?'#fff':'#111'}" stroke-width="2"/>
 <path d="M13 117H177M15 173H175" stroke="#111" stroke-width="1.75" stroke-dasharray="1.4 2.7"/>
 <path d="M57 42Q94 83 132 42M61 49Q95 79 128 49" fill="none" stroke="#111" stroke-width="1.3" stroke-dasharray="1 3"/>
 <circle cx="18" cy="145" r="2.5" fill="#888"/><circle cx="172" cy="145" r="2.5" fill="#888"/>
 </svg>`
}

export function pressDesk(c){
 const {t,e,b,get,set,area}=c
 const label=pass=>pass?t('通過','PASS'):t('退回','REJECT')
 const tone=pass=>pass?'press-pass':'press-reject'
 let ready=0,timer,printer,clearPlacement,watch
 const clock=shiftClock(typeof location!=='undefined'&&new URLSearchParams(location.search).get('timer')==='off')
 const word=k=>t(...chiefWords[k])
 const audio=newsroomSound(c.en)
 const soundIcon=mode=>{
  const line=mode==='voice'?'M16 7Q21 12 16 17M19 4Q27 12 19 20':mode==='impact'?'M15 15H23V19H15ZM17 9H21L20 13H18Z':'M16 9L22 15M16 15L22 9'
  return `<svg aria-hidden="true" viewBox="0 0 25 24" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-width="2"><path d="M2 9H6L12 4V20L6 15H2Z" fill="currentColor"/><path d="${line}"/></svg><span>${word(mode)}</span>`
 }
 function volume(){
  const mode=audio.mode(),hint=e(word(mode+'Hint'))
  return `<button type="button" data-a="sound" data-mode="${mode}" class="press-sound" title="${hint}" aria-label="${hint}">${soundIcon(mode)}</button>`
 }
 const seconds=v=>v===null?'∞':number(Math.floor(v/60))+':'+number(v%60)
 const quote=(face,run)=>face==='streak'?t('連中 '+run+' 宗！',run+' in a row!'):word(face)
 function booth(g){
  const pending=!checked(g)&&!done(g)
  const value=clock.read(performance.now()),free=value===null
  const {face,run}=expression(g,value)
  const text=face==='reading'?word('ask'):quote(face,run)
  const toggle=word(free?'disabled':'enabled')
  const dial=pending?`<button type="button" class="chief-clock" data-a="pace" aria-describedby="press-left" aria-pressed="${!free}" aria-label="${e(toggle)}" title="${e(toggle)}">
   <span class="chief-digits" id="press-left" role="timer" aria-live="off">${seconds(value)}</span>
   <span class="chief-switch">${word(free?'off':'on')}</span></button>`:''
  const note=pending?`<div class="chief-talk"><h2 id="stamp-question" aria-live="polite">${e(text)}</h2>
    <p class="press-instruction" id="stamp-help">${word('drag')}</p></div>`:
    `<div class="chief-talk"><b>${e(text)}</b></div>`
  return `<div class="chief-stage" data-face="${face}" data-run="${run}" data-timed="${!free&&pending}">
   <div class="chief-frame">${chief()}<span class="chief-sign">${word('name')}</span></div>
   ${note}${dial}</div>`
 }
 function watchCase(game,g){
  const stage=game.querySelector('.chief-stage'),dial=stage.querySelector('.chief-clock')
  if(!dial)return
  const read=dial.querySelector('.chief-digits'),caption=dial.querySelector('.chief-switch'),talk=stage.querySelector('h2')
  let last=null,previous=null
  const show=(value,idle)=>{
   const key=value+'/'+idle
   if(key===last)return
   last=key
   const free=value===null
   const {face}=expression(g,value)
   const change=(el,str)=>{if(el.textContent!==str)el.textContent=str}
   const tip=word(free?'disabled':'enabled')
   if(dial.title!==tip){
    dial.title=tip;dial.setAttribute('aria-label',tip);dial.setAttribute('aria-pressed',String(!free))
    stage.dataset.timed=String(!free)
   }
   const crossed=threshold(previous,value)
   previous=value
   if(!idle&&crossed)audio.say(crossed)
   if(free)audio.hush()
   stage.dataset.face=face
   stage.dataset.paused=String(!free&&idle)
   change(read,seconds(value))
   change(caption,word(free?'off':idle?'paused':'on'))
   change(talk,word(face==='reading'?'ask':face))
  }
  watch=watchShift(game,clock,ready,show)
 }
 const tool=(pass,air=false)=>`${hardware(pass,air)}<span class="press-tool-face">${inkIcon(pass)}<strong>${label(pass)}</strong></span>`
 const stamp=pass=>`<button type="button" data-a="stamp" data-v="${+pass}" class="press-stamp ${tone(pass)}" aria-label="${label(pass)}${pass?t('，圖中有數據支持',', the chart supports the claim'):t('，說法不符或證據不足',', the claim is false or unsupported')}">
   ${tool(pass)}
   <span class="press-pad-letter">${pass?t('PASS · 有數據支持','Supported'):t('REJECT · 不符或證據不足','False or unproven')}</span>
 </button>`
 const imprint=(pass,name="press-ink")=>`<span class="${name} ${tone(pass)}" aria-label="${t('你的印章','Your stamp')} · ${label(pass)}">${inkIcon(pass)}${label(pass)}</span>`
 const masthead=()=>'<strong class="press-logotype"><i>The</i> Data Daily</strong>'
 const folio=g=>issueLine(g,t,e)
 const editor=()=>c.assigned?'':b('editor',c.icon('table',17)+t('深度編輯','Editor')+c.icon('next',15),'flat press-editor')
 const gameBusy=()=>!!area.querySelector('.press-game[data-printing]')
 const correct=(g,i)=>+caseFor(g.deck[g.queue[i]]).supports===g.picks[i]
 function progress(g){
  const n=g.queue.length
  return `<div class="press-count">
   <strong>${g.first.length?t('重試','Retry'):t('審稿','Case')} <em>${number(Math.min(g.at+1,n))}</em> / ${number(n)}</strong>
   <div class="press-track" aria-hidden="true">${g.queue.map((_,i)=>'<span class="'+(g.picks.length>i?correct(g,i)?'hit':'miss':i===g.at?'now':'')+'">'+(i>=g.picks.length?'':correct(g,i)?'✓':'×')+'</span>').join('')}</div>
   <span class="press-score">${t('答對','Correct')} <b>${score(g)}</b></span>${volume()}</div>`
 }
 function paper(g){
  const item=current(g),[draft,i]=item.level?[]:figure(item.plot),travel=i===1
  const decided=checked(g)
  const copy=e(t(...item.claim))
  const claim=item.id==='short-bars'&&!c.en()?copy.replace('比 2023','<br>比 2023'):copy.replace(/酷熱日數|天文台總部|領先|兩年|連升|連跌|食用量|擊率|兩季|合計|百分點|新會員|會員|支持率|上升|下降|平均數|中位數|人次|[0-9][0-9,.]* 年/g,x=>'<span class="press-term">'+x+'</span>')
  const title=travel?t('訪港旅客人次（百萬人次）','Visitor arrivals (millions)'):t('天文台總部酷熱日數（日）','Very hot days at Observatory HQ (days)')
  const source=item.level?t('模擬數據 · 教學用','Simulated data · Classroom use'):travel?t('香港旅遊發展局 · 初步數字','Hong Kong Tourism Board · provisional'):t('香港天文台 · 日最高氣溫達 33°C 或以上','Hong Kong Observatory · daily high ≥ 33°C')
  const story=storyOf(item)
  const chart=item.level?bulletin(item,t,e,decided):'<figcaption>'+title+'</figcaption>'+plots(draft,i,t,'wire',decided?item.points:[])
  return `<article class="cd-page press-paper${story?' dispatch dispatch-'+story.section+' art-'+story.art+(item.style?' page-'+item.style:''):''}">
   <div class="press-spine" aria-hidden="true"></div><div class="cd-name press-mast">
    <div class="press-city">${mascot()}<b>A${g.queue[g.at]+1}</b></div>
    <div class="press-brand">${masthead()}<div class="press-edition-date"><b>數讀日報</b><i>${word('issue')} · ${word('paper')}</i> <time datetime="2027-01-11">${word('date')}</time></div></div>
    <div class="press-impression">${decided?imprint(g.picks[g.at]):'<span class="press-waiting">'+t('待核稿','TO CHECK')+'</span>'}</div>
   </div>
   ${folio(g)}
   ${story?column(item,claim,chart,t,e):`<h1 class="press-claim" tabindex="-1">${claim}</h1>
    <figure class="press-figure">${chart}</figure>
    <div class="press-source">${t('來源　','Source · ')}${e(source)}</div>`}
  </article>`
 }
 function controls(g){
  if(!checked(g))return `<section class="press-action">
   ${booth(g)}
   <div class="press-pads" role="group" aria-labelledby="stamp-question" aria-describedby="stamp-help">${stamp(true)}${stamp(false)}</div>
   </section>`
  const q=current(g),ok=correct(g,g.at),end=g.at===g.queue.length-1
  const picked=label(g.picks[g.at])
  return `<section class="press-result ${ok?'is-right':'is-miss'}">
   ${booth(g)}
   <div role="status" tabindex="-1">
   <h2>${ok?t('判斷正確','Correct'):t('判斷有誤','Not quite')}</h2>
   <p class="press-judgment">${t('你蓋了','You stamped ')}<b>${picked}</b> · ${t('應','Verdict ')}<b>${label(q.supports)}</b></p>
   <p class="press-proof">${e(t(...q.reason))}</p>${consequence(q,t,e)}</div>
   ${b('next-case',(end?t('查看結果','See results'):t('下一宗','Next case'))+c.icon('arrow'),'primary press-next')}
  </section>`
 }
 function report(g){
  const errors=missed(g),complete=!errors.length
  const issue=issueOf(g),summary=tally(g),all=summary.finished===100
  const next=issue<100?issue+1:summary.pages.findIndex(p=>!p.finished)+1
  const onward=next?b('next-edition',t((issue===100?'續讀第 ':'下一期 · ')+next+(issue===100?' 期':''),(issue===100?'Resume #':'Next issue · ')+next),'primary press-next',next):''
  const past=history(g),overall=stats(g)
  const headline=all?t('百期已讀完','All 100 issues read'):issue===100?t('百期特刊完稿','Final issue filed'):t('完成第 '+issue+' 期','Issue '+issue+' finished')
  const editionLabel=issue?headline:t('舊版加刊完稿','Earlier edition filed')
  const totalLine=t('全冊已讀完 ','Finished ')+summary.finished+' / 100 · '+t('初判答對 ','First try ')+summary.right+' / '+summary.read+' · '+t('改正 ','Fixed ')+summary.fixed
  const archive=g.first.length?g.first:g.picks
  const right=archive.filter((answer,i)=>answer===+caseFor(g.deck[i]).supports).length
  const rows=g.deck.map((id,i)=>{
   const q=caseFor(id),original=archive[i],ok=+q.supports===original
   const again=errors.includes(i),pass=label(q.supports)
   return `<li class="${again?'review-miss':ok?'review-right':'review-fixed'}">
    <span>${number(i+1)}</span>
    <div><strong>${e(t(...q.claim))}</strong>
    <p>${t('首輪','First mark')} ${label(original)} · ${t('應','Verdict ')}${pass}${g.first.length&&!ok&&!again?t(' · 已改正',' · Corrected'):''}</p>
    <p>${e(t(...q.reason))}</p>${consequence(q,t,e)}</div></li>`
  })
  const initial=g.first.length?t('首輪答對 ','First round ')+right+' / '+g.deck.length+' · ':''
  const count=(g.first.length?t('重試答對 ','Retry '):t('答對 ','Correct '))+score(g)+' / '+g.queue.length
  const ordered=g.deck.map((_,i)=>i).filter(i=>!errors.includes(i))
  return `<article class="cd-page press-report">
    <div class="cd-name press-mast">${volume()}${masthead()}<span>${t('審稿紀錄','REPORT')}</span></div>
    ${folio(g)}<div class="press-final">${booth(g)}
     <h1 tabindex="-1">${complete?t('全數核對正確','All cases cleared'):t('還有 '+errors.length+' 宗要再核對',errors.length+(errors.length===1?' case to review':' cases to review'))}</h1>
     <p>${initial+count}</p>
     <div class="press-series-note"><b>${editionLabel}</b><span class="press-total">${totalLine.split(' · ').map(part=>'<i>'+e(part)+'</i>').join(' · ')}</span></div>
     <div class="row">${complete?'':b('retry-misses',t('只重試錯題','Retry missed cases'),'primary press-next')}${onward}${b('new-round',t('重玩本期','Replay issue'),'press-new')}</div>
    </div>
    ${g.previous?`<details class="press-archive first-ever"><summary>${t('本期最初紀錄 · ','Original marks · ')}${overall.right} / 8 · ${t('改正 ','Fixed ')}${overall.fixed}</summary><ol class="press-lines">${g.deck.map((id,i)=>{
      const q=caseFor(id),pick=past.first[i],fixed=pick!==+q.supports&&past.cleared[i]
      return '<li><div><strong>'+e(t(...q.claim))+'</strong><p>'+t('最初 ','Original ')+label(pick)+' · '+t('應','Verdict ')+label(q.supports)+(fixed?t(' · 已改正',' · Corrected'):'')+'</p></div></li>'
     }).join('')}</ol></details>`:''}
    ${complete?'':'<ol class="press-lines">'+errors.map(i=>rows[i]).join('')+'</ol>'}
    ${ordered.length?`<details class="press-archive"><summary>${t('已判斷正確的稿件','Correctly judged cases')} · ${ordered.length}</summary><ol class="press-lines">${ordered.map(i=>rows[i]).join('')}</ol></details>`:''}
   </article>`
 }
 function update(next,placement){
  ready=performance.now()+370
  if(!set(next))return
  if(placement)clearPlacement=settle(area.querySelector('.press-paper'),placement)
  const focus=area.querySelector(checked(next)?'.press-result [role=status]':'.press-game h1')
  focus?.focus({preventScroll:true})
  if(!checked(next))window.scrollTo(0,0)
  else if(focus?.getBoundingClientRect().bottom>innerHeight)focus.scrollIntoView({block:'nearest'})
  return true
 }
 return {
  enter(i,how){if(how==='open')clock.reset();else if(i===3&&how==='reset')clock.reset(issueOf(get()))},
  render(g){
   clock.show(g,performance.now())
   return `<div class="press-game${done(g)?' press-finished':''}"${c.en()?' lang="en"':''}>${done(g)?report(g):
    '<div class="press-grid">'+progress(g)+paper(g)+controls(g)+'</div>'}<div class="press-foot">${editor()}</div></div>`
  },
  before(){
   audio.detach()
   watch?.stop();watch=null
   clearTimeout(timer)
   printer?.destroy();printer=null
   clearPlacement?.();clearPlacement=null
  },
  mount(){
   const game=area.querySelector('.press-game'),revision=c.rev()
   const canStart=()=>c.still(revision,3)&&performance.now()>=ready
   audio.attach(game)
   const accept=(choice,placement,instant)=>{
    if(!canStart())return
    const g=get(),next=mark(g,choice)
    if(next===g||!update(next,placement))return
    if(instant)audio.impact(choice)
    audio.say(expression(next,null).face,choice,instant)
   }
   watchCase(game,get())
   printer=printing({game,tool,imprint,t,canStart,accept,impact:audio.impact})
   const buttons=[...game.querySelectorAll('button:not(.press-editor,.press-sound)')]
   const delay=ready-performance.now()
   if(delay<=0)return
   for(const btn of buttons)btn.disabled=true
   timer=setTimeout(()=>{for(const btn of buttons)btn.disabled=false},Math.ceil(delay))
  },
  action(op,v,event){
   if(op==='sound'){
    const el=event.target.closest('.press-sound')
    if(!el||gameBusy())return
    audio.cycle(event)
    const mode=audio.mode()
    el.dataset.mode=mode;el.title=word(mode+'Hint')
    el.setAttribute('aria-label',el.title)
    el.innerHTML=soundIcon(mode)
    return
   }
   if(op==='editor'){c.switchTo(0);window.scrollTo(0,0);return}
   if(event.detail>1||performance.now()<ready)return
   if(op==='pace'&&!gameBusy()&&watch){clock.toggle(performance.now());watch.sync();return}
   if(op==='stamp'){printer?.click(event.target.closest('.press-stamp'),event);return}
   const g=get()
   if(op==='contents'||op==='level'){
    if(!gameBusy())directory(c,op==='level'?+v:0)
    return
   }
   if(op==='edition'||op==='next-edition'){
    const page=turn(g,+v)
    c.close()
    if(page!==g)update(page)
    return
   }
   const next=op==='next-case'?advance(g):op==='retry-misses'?retry(g):op==='new-round'?replay(g):g
   if(next!==g&&update(next)&&op==='next-case'&&done(next))audio.say(expression(next,null).face)
  },
  reading(g){
   if(done(g))return t('本輪答對 ','Score ')+score(g)+' / '+g.queue.length
   const q=current(g)
   return [topic(issueOf(g),t,g),t(...q.claim),...(checked(g)?[label(g.picks[g.at]),t(...q.reason)]:[])].join(' · ')
  },
  steps(g){
   if(done(g))return [['.press-final',t('回看審稿紀錄','Review your shift'),t('核對初判和證據。可只重試錯題、翻到下一期，或重玩本期。','Review the evidence, retry missed cases, go to the next issue or replay.')]]
   const list=[
    ['.press-claim',t('讀一句新聞','Read the claim'),t('先看地點和日期，再讀導語。按報頭的「選期」可翻閱一百期。','Read the place, dates and lead. Use Issues below the masthead to browse all 100 editions.')],
    ['.press-figure',t('從圖中找證據','Find the evidence'),t('核對單位、年份和來源。根據這頁的資料判斷，毋須連線查表。','Check units, years and source. Decide from this page without going online.')]
   ]
   if(!checked(g))list.push(['.chief-clock',t('截稿時間','The deadline'),word('tutorial')])
   list.push(checked(g)?['.press-result',t('核對判斷','Check your decision'),t('反白處是關鍵數字。讀完查核結果和解讀，再按下方按鈕繼續。','Check the highlighted figures. Read the finding and its context, then continue.')]:
    ['.press-pads',t('蓋一個章','Stamp once'),t('有據選「通過」，不符或證據不足選「退回」。拖章到報紙上放手，或直接按章。','PASS if supported. REJECT for a false claim or insufficient evidence. Drag a stamp onto the paper or tap it.')])
   return list
  }
 }
}
