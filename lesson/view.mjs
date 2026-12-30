import {dataset,distorted,repair,inspect,maxBase,num,exerciseCopy,isHot} from './profile.mjs'
import {banner,hypothesis,chart,plots,report,newsImage} from './graphic.mjs'
import {citation,question,scope,readings,review,sourceContext,comparison,blindReview} from './evidence.mjs'
import {composer} from './composer.mjs'
import {pressDesk} from './press.mjs'

export function studio(c){
 const {t,e,b,on,off,get,set,tabs,idx,say,show,close,dialog,area,icon,art}=c
 const maker=composer(c),press=pressDesk(c)
 const names=()=>[t('棒形圖','Bars'),t('旅客','Visitors'),t('天氣','Weather')]
 const steps=()=>[t('看頭條','Read'),t('核實','Check'),t('改稿','Rewrite')]
 const stages=s=>`<div class="cd-stages">${steps().map((x,i)=>b('stage','<i>'+(i+1)+'</i>'+x,'flat',i,on(s.stage===i)+off(i>0&&(s.vote<0||i===2&&!inspect(s,idx()).fair)))).join('')}</div>`
 const accept=s=>!!(s.headline.trim()&&s.why.trim())
 const draftTitle=()=>t('為這幅圖寫一個新標題','Write your headline')
 const firstCopy=s=>s.lead?.trim()?'<p class="cd-first">'+t('我的初擬標題　','My first headline · ')+e(s.lead.trim())+'</p>':''
 const lastCheck=(s,i)=>s.blind>=0?'<p class="cd-receipt">'+t('同伴先核對　','Peer’s first check · ')+e(blindReview(s,i,t).options[s.blind])+'</p>':''
 function previousReview(s,i){
  if(!(s.blind>=0||s.memo))return ''
  return `<details class="cd-previous"><summary>${t('查閱上次互評','Read the last review')}</summary>
    ${lastCheck(s,i)}<p>${e(blindReview(s,i,t).feedback)}</p><p class="break" data-prior-note>${e(s.memo)}</p></details>`
 }
 const editCard=()=>b('exercise',art('file',t('可編輯挑戰檔','Editable challenge')),'','revise')
 function headline(s,i){
  const clean=s.stage===2,a=dataset(s,i),q=s.stage?s:exerciseCopy(s,i)
  return `<article class="cd-page">
    <div class="cd-name">${banner()}<strong>${t('數讀日報','THE DATA DAILY')}</strong><span>DD365<br>0${i+1} / 03</span></div>
    <div class="cd-ribbon">${t('校園編輯部','STUDENT PRESS')}<span>${a.links.length?t('香港數據','HONG KONG'):t('自行提供','CONTRIBUTED')}</span><b>${clean?t('修訂稿 · 待覆核','REVISION · TO CHECK'):s.stage?t('圖表實驗','CHART TEST'):t('待核實 · 課堂模擬','UNVERIFIED · EXERCISE')}</b></div>
    <h1 class="${clean?'revised':''}">${e(clean?(s.headline.trim()||draftTitle()):hypothesis(s,i,t))}</h1>
    <div class="cd-title">${e(t(...a.title))}<span>${e(t(...a.unit))}</span></div>
    <div class="cd-graphic">${plots(q,i,t)}</div>
    ${s.stage===1?`<div class="cd-controls">${controls(s,i)}</div><p class="cd-how">${e(readings(s,i,t).how)}</p>`:''}
    ${clean?`<div class="cd-selected"><b>${t('引用數據','Evidence')}</b><span>${e(citation(s,i,t))}</span></div><p class="cd-note">${e(s.why)}</p>`:''}
    <div class="cd-footer"><div>${t('來源　','SOURCE · ')}${e(t(...a.source))}</div>${b('source',t('原始數字','Source data')+icon('next',15),'flat')}</div>
    ${clean&&i===2?quiz(s,i):''}
   </article>`
 }
 function controls(s,i){
  const a=dataset(s,i)
  if(i===0)return `<label class="cd-knob"><span>${t('縱軸起點','Axis starts at')}</span><output id="cd-base">${num(s.base)}</output>
   <input type="range" min="0" max="${maxBase(a.values)}" step="1" value="${s.base}" data-scale aria-label="${t('縱軸起點','Axis starts at')}"><span>0</span><span>${num(maxBase(a.values))}</span></label>`
  if(i===1)return `<div class="seg">${b('scale',t('按直徑縮放','By diameter'),'flat','0',on(!s.area))}${b('scale',t('按面積縮放','By area'),'flat','1',on(s.area))}</div>`
  const period=(k,first,last,title)=>`<label>${title}<select data-period="${k}">${a.label.map((j,n)=>n<first||n>last?'':`<option value="${n}" ${s[k]===n?'selected':''}>${e(j)}</option>`).join('')}</select></label>`
  return `<div class="cd-years">${period('first',0,s.last-1,t('由','From'))}${period('last',s.first+1,a.label.length-1,t('至','To'))}</div>
   <p class="tip">${t('選一個時期，與下一期比較。','Choose a period to compare with the next.')}</p>
   <div class="cd-strip">${a.label.map((name,k)=>k===a.label.length-1?`<span class="${k===s.last?'inside':''}">${e(name)}</span>`:b('span',e(name),k>=s.first&&k<=s.last?'inside':'',k,on(s.first===k&&s.last===k+1)+' aria-label="'+e(name+' → '+a.label[k+1])+'"')).join('')}</div>`
 }
 function quiz(s,i){
  const q=question(s,i,t)
  return `<section class="cd-quiz">
   <h3>${e(q.prompt)}</h3>
   <div class="cd-answers">${q.options.map((name,k)=>b('choose',e(name),'',k,on(s.choice===k))).join('')}</div>
   <p role="status" class="${q.ok===null?'':q.ok?'right':'retry'}">${q.ok===null?'':q.ok?'✓ ':t('再想想　','Try again. ')}${e(q.feedback)}</p>
  </section>`
 }
 function contrast(s,i){
  const r=readings(s,i,t),fair=inspect(s,i).fair
  return `<div class="cd-reading"><span>${e(r.full)}</span><b>${r.actual}</b><small>${e(r.source)}</small></div>
   <div class="cd-reading ${fair?'same':'shown'}"><span>${e(r.shown)}</span><b>${r.apparent}</b><small>${e(r.view)}</small></div>
   <strong>${fair?t('✓ 已修正比例或顯示範圍','✓ Scale or range restored'):e(report(s,i,t).eq)}</strong>
   ${isHot(s,i)&&s.base===dataset(s,i).base?'<p class="tip">'+e(comparison(s,i,t))+'</p>':''}`
 }
 function guide(s,i){
  const v=inspect(s,i),r=report(s,i,t)
  if(!s.stage)return `<span class="cd-issue">${isHot(s,i)?t('編前會議　/　先擬標題，再投票','DRAFT A HEADLINE, THEN VOTE'):t('編前會議　/　先投票','MORNING MEETING')}</span>
   ${isHot(s,i)?`<label>${t('初擬標題（選填）','First headline (optional)')}<span class="sub" id="cd-lead-count">${s.lead.length} / 70</span>
    <input data-copy="lead" maxlength="70" value="${e(s.lead)}" placeholder="${t('只看這幅圖，你會怎樣報道？','What would you report at first glance?')}"></label>`:''}
   <h2>${t('你會讓這個標題刊登嗎？','Would you run this headline?')}</h2>
   <p>${isHot(s,i)?t('先用自己的話說出兩年的差別，再判斷標題有沒有誇大。','Describe the difference in your own words. Does the headline overstate it?'):[t('先看棒的長短，再找出縱軸最小的數字。','Look at the bars, then find the lowest number on the axis.'),t('比較兩個圓的大小，再看看上方的數字。','Compare the circles, then read the values above them.'),t('圖中顯示哪一段時間？標題又說了多久？','Which dates are shown? How far does the headline reach?')][i]}</p>
   <div class="flow cd-vote">${[t('看來有根據','It looks convincing'),t('圖表可能有誤導','The chart could mislead'),t('我需要更多資料','I need more evidence')].map((a,j)=>b('vote',`<i>${'ABC'[j]}</i>${a}${j===s.vote?icon('check'):''}`,'',j,on(s.vote===j))).join('')}</div>
   ${s.vote>=0?b('stage',t('查核這幅圖','Investigate')+icon('arrow'),'primary large',1):''}
   <p class="tip">${t('投票不計分。選一項後，就可以親自改圖。','This vote is ungraded. Choose an answer to try changing the chart.')}</p>`
  if(s.stage===1)return `<h2>${[t('改變起點，原數會變嗎？','Does the baseline change the data?'),t('應按直徑還是面積縮放？','Diameter or area?'),t('補回省略的時期','Restore the missing periods')][i]}</h2>
    <div class="cd-check" aria-live="polite">${contrast(s,i)}</div>
    <div class="row cd-action">${b('before',t('看初稿','Original'),'flat')}${v.fair?b('stage',t('改寫標題','Rewrite')+icon('arrow'),'primary push',2):b('fix',[t('從零開始','Use zero'),t('改用面積','Use area'),t('顯示全部','Show all')][i],'primary push')}</div>
    ${quiz(s,i)}<p class="tip">${e(readings(s,i,t).reason)}</p>`
  return `<h2>${t('只寫資料支持的事','What can we claim?')}</h2>
   ${firstCopy(s)}
   ${previousReview(s,i)}
   <div class="cd-hint">${e(r.eq)} · ${e(r.raw)}<span>${e(scope(s,i,t))}</span>${isHot(s,i)?'<span>'+e(comparison(s,i,t))+'</span>':''}</div>
   <label>${t('新標題','New headline')} <span class="sub" id="cd-count">${s.headline.length} / 70</span>
   <input data-copy="headline" maxlength="70" value="${e(s.headline)}" placeholder="${t('時間、對象和變化','When, what and how much')}"></label>
   <label>${t('哪裏可能誤導讀者？','What could mislead a reader?')} <span class="sub" id="cd-why-count">${s.why.length} / 260</span>
    <textarea rows="3" data-copy="why" maxlength="260" placeholder="${t('引用兩個數字，交代你改了甚麼。','Use two values. Explain your change.')}">${e(s.why)}</textarea></label>
   ${b('cite',art('plus',t('加入所選數據','Insert evidence')),'light')}
   <div class="cd-review" role="status">${tips(s,i)}</div>
   <div class="row">${b('both',t('對照及互評','Peer review'),'')}${b('card',art('save',t('下載新聞卡','News card')),'primary push','proof',off(!accept(s)))}</div>`
 }
 function tips(s,i){
  if(!accept(s))return t('填妥標題和解釋後，就可以下載修訂卡。','Complete the title and explanation to download your revision.')
  const {unresolved}=review(s,i,t)
  return (unresolved.length?'<strong>'+e(unresolved[0])+'</strong>':'')+'<span>'+t('只核對字面數字。請同伴核實內容。','Only literal figures are matched. Ask a peer to check the claim.')+'</span>'
 }
 function evidence(){
  const s=get(),i=idx(),a=dataset(s,i),r=readings(s,i,t)
  show(t('原始數字和來源','Values and sources'),`<div class="flow cd-source">
   <table><caption>${e(t(...a.title))}</caption><thead><tr><th>${s.custom?t('項目','Label'):t('年份','Year')}</th><th>${e(t(...a.unit))}</th><th>${t('與前項相差','Change')}</th></tr></thead>
    <tbody>${a.label.map((q,j)=>`<tr><th scope="row">${e(q)}</th><td>${num(a.values[j])}</td><td>${j?(a.values[j]>a.values[j-1]?'+':'')+num(a.values[j]-a.values[j-1]):'—'}</td></tr>`).join('')}</tbody></table>
   <p><b>${e(t(...a.source))}</b></p>
   <p>${e(scope(s,i,t))}</p>
   ${isHot(s,i)?'<p class="cd-hint">'+e(sourceContext(s,i,t))+'</p>':''}
   ${a.links.length?`<div><p class="tip">${t('查閱機構原文須連線，會在新分頁開啟。模擬標題由課堂自擬。','Original reports need internet and open in new tabs. Headlines were written for this exercise.')}</p><div class="row tight">${a.links.map(([y,url])=>`<a class="btn" target="_blank" rel="noopener noreferrer" href="${url}">${y} ↗</a>`).join('')}</div></div>`:''}
   ${s.stage?'<div class="cd-hint">'+t('全組首尾變化率','Full endpoint change')+'<br>'+e(r.source)+' ≈ '+r.actual+'</div>':''}
   <p class="tip">${t('百分比按所列數值計算，一般四捨五入至小數點後一位。極小的變化會多顯示幾位。','Percentages use the listed values and one decimal place, with more digits for very small changes.')}</p>
   ${editCard()}<p class="tip">${t('挑戰檔只包含本題數據及初稿。同伴可在「檔案」開啟，獨立改圖。','Only this dataset and its original challenge are included. A partner can open it under Files and edit independently.')}</p></div>`)
 }
 function blind(){
  // This handoff intentionally renders from the scrubbed exchange data. A
  // previous review in an opened notebook does not preselect an answer.
  const i=idx(),q=exerciseCopy(get(),i),a=dataset(q,i),{options}=blindReview(q,i,t)
  show(t('同伴盲測 · 待核稿','Peer check · Draft only'),`<div class="cd-blind">
   <div class="cd-thumb"><strong>${t('課堂模擬 · 待核實','Classroom claim to check')}</strong>
    <h3>${e(hypothesis(q,i,t))}</h3>
    <p>${e(t(...a.title))} · ${e(t(...a.unit))}</p>
    ${plots(q,i,t,'blind')}
    <p class="tip">${t('來源　','Source · ')}${e(t(...a.source))}</p>
   </div>
   <fieldset><legend>${t('你會先核對哪一點？','What would you check first?')}</legend>
    <p class="tip">${t('請同伴獨立選一項。選定後才會顯示修訂圖及理由。','Let a peer choose independently. The revision and explanation appear after the choice.')}</p>
    ${options.map((option,k)=>b('blind',`<i>${'ABC'[k]}</i>${e(option)}`,'',k)).join('')}
   </fieldset>
  </div>`,{wide:true})
 }
 function compare(){
  const s=get(),i=idx(),a=dataset(s,i),r=readings(distorted(s,i),i,t)
  show(t('同一組數字，兩種解讀','Same figures, two readings'),`<div class="flow cd-peer"><div class="cd-verdict" role="status" tabindex="-1">${lastCheck(s,i)}${e(blindReview(s,i,t).feedback)}</div>
   <h3>${e(t(...a.title))} · ${e(t(...a.unit))}</h3>
   <div class="cd-duo">${[exerciseCopy(s,i),repair(s,i)].map((q,j)=>`<div class="cd-thumb"><strong>${j?t('修訂圖','Revision'):t('初稿','Original')}</strong><p>${e(j?s.headline||draftTitle():hypothesis(s,i,t))}</p>${plots(q,i,t,'two'+j)}<p><b>${e(report(q,i,t).visual)}</b></p></div>`).join('')}</div>
   ${firstCopy(s)}
   <p class="cd-hint">${e(citation(s,i,t))}<span>${e(isHot(s,i)?comparison(s,i,t):r.reason)}</span>${isHot(s,i)?'<span>'+e(sourceContext(s,i,t))+'</span>':''}</p>
   <p class="break">${e(s.why)}</p><p class="tip">${t('來源　','Source · ')}${e(t(...a.source))}</p>
   <label>${t('請同伴核對單位、基數、時段及來源。是否刊登？請說明理由。','Check the unit, base value, dates and source. Would you publish this? Explain why.')}<textarea data-copy="memo" maxlength="170" placeholder="${t('同伴意見，最多 170 字','Peer notes, up to 170 characters')}">${e(s.memo)}</textarea></label>
   <p class="tip">${t('評語只保留在工作紙及作品檔，新聞卡不會顯示。','Peer notes stay in the worksheet and work file. They are omitted from images.')}</p>
   <div class="row">${b('paper',art('print',t('工作紙','Worksheet')))}${editCard()}${b('card',t('下載挑戰卡','Challenge card'),'flat','challenge')}${b('card',art('save',t('修訂卡','Revision')),'primary push','proof',off(!accept(s)||!inspect(s,i).fair))}</div></div>`,{wide:true,focus:'.cd-verdict'})
 }
 function paper(){
  close()
  const s=get(),i=idx(),a=dataset(s,i),r=report(s,i,t)
  const reference=citation(s,i,t),caption=s.why.includes(reference)?'':'<p>'+e(reference)+'</p>'
  const long=[s.lead,s.why,s.memo,s.headline,r.sequence,t(...a.title),t(...a.source)].join('').length>380
  c.print(`<div class="print-label">DD365　011　/　${t('數據新聞編輯室','The Chart Desk')}</div>
  <h1>${e(t(...a.title))}　·　${e(t(...a.unit))}</h1>
  <h2>${t('查核挑戰　','Check the claim · ')}${e(hypothesis(s,i,t))}</h2>
  ${firstCopy(s)}
  <div class="cd-print">${chart(exerciseCopy(s,i),i,t,'print1')}</div><p>${e(r.sequence)}</p><p>${t('來源　','Source · ')}${e(t(...a.source))}</p>
  <p>${e(question(s,i,t).prompt)} ${t('請在圖上圈出證據。','Circle your evidence.')}</p><div class="line"></div>
  <div class="keep"><h2>${t('修訂圖　','Revision · ')}${e(s.headline)}</h2>
  ${s.stage===2?'<div class="cd-print">'+chart(repair(s,i),i,t,'print2')+'</div>'+caption:'<div style="border:1px solid #bbb;height:46mm"></div>'}
  <p class="cd-print-note">${t('改動與理由　','Change and reason · ')}${e(s.why)}</p></div>${s.why?'':'<div class="line"></div>'}${lastCheck(s,i)}<p>${t('同伴意見　','Peer review · ')}${e(s.memo)}</p>${s.memo?'':'<div class="line"></div>'}`,
    '#paper .cd-print-note{white-space:pre-line}#paper .cd-print svg{width:100%;max-height:55mm} #paper h2{margin-top:7px}#paper p{font-size:10pt;line-height:1.35;margin-bottom:5px}#paper .line{height:8mm}'+
    (long?'#paper .cd-print svg{max-height:46mm} #paper h1{font-size:16pt}#paper h2{font-size:12pt}':'')+
    (s.lead?.trim()&&long?'#paper .cd-print svg{max-height:39mm}#paper p{line-height:1.25;margin-bottom:3px}':''))
 }
 function focus(selector){
  area.querySelector(selector)?.focus({preventScroll:true})
 }
 function write(el){
  const s=get(),i=idx(),q={...s,[el.dataset.copy]:el.value}
  if(!set(q,false))return
  if(el.dataset.copy==='memo'){
   const prior=area.querySelector('[data-prior-note]')
   if(prior)prior.textContent=q.memo
   return
  }
  if(el.dataset.copy==='lead'){area.querySelector('#cd-lead-count').textContent=q.lead.length+' / 70';return}
  area.querySelector('h1').textContent=q.headline.trim()||draftTitle()
  area.querySelector('.cd-note').textContent=q.why
  area.querySelector('#cd-count').textContent=q.headline.length+' / 70'
  area.querySelector('#cd-why-count').textContent=q.why.length+' / 260'
  area.querySelector('.cd-review').innerHTML=tips(q,i)
  area.querySelector('[data-v=proof]').disabled=!accept(q)
 }
 return {
  render(s,i){
   if(i===3)return press.render(s)
   const labels=names()
   if(s.custom)labels[i]=t('自訂','Custom')
   return `<div class="wrap chartdesk cd-stage-${s.stage}">
    <div class="block-cap">${tabs(labels)}<div class="row tight">${c.assigned?'':b('resume',t('蓋章審稿','Stamp desk'),'flat')}${b('custom',art('table',t('自訂資料','My data')),'flat')}${b('card',art('save',t('挑戰卡','Challenge')),'flat','challenge')}${b('paper',art('print',t('工作紙','Worksheet')),'flat')}</div></div>
    <div class="rows">${headline(s,i)}
      <aside class="panel flow cd-aside">${stages(s)}${guide(s,i)}</aside>
    </div></div>`
  },
  before:press.before,enter:press.enter,
  mount(s,i){if(i===3)press.mount(s)},
  keydown(el,ev){if(idx()===3&&ev.repeat&&(ev.key==='Enter'||ev.key===' '))ev.preventDefault()},
  reading(s,i){
   if(i===3)return press.reading(s)
   if(!s.stage)return ''
   const parts=[citation(s,i,t),report(s,i,t).raw,s.headline,s.why].filter(Boolean)
   while(parts.join(' · ').length>240)parts.pop()
   return parts.join(' · ')
  },
  receive(){area.querySelector('.cd-page')?.scrollIntoView({block:'start'})},
  steps(){
   if(idx()===3)return press.steps(get())
   if(isHot(get(),idx()))return [
    ['.cd-page',t('校報即將截稿','Press deadline'),t('只看兩根棒，你會怎樣報道這兩年的酷熱日數？','What headline would you write from the two bars alone?')],
    [get().stage?'.cd-aside':'[data-copy=lead]',t('留下第一個判斷','Start with a hunch'),t('先擬標題，再投票判斷報上的說法。「原始數字」可查年份、單位和來源。','Draft your headline and vote on the printed claim. Open Source data to check years, units and source.')],
    [get().stage===1?'[data-scale]':'.cd-graphic',t('比較兩個起點','Compare two baselines'),t('查核圖表時，把起點由 49 移至零。比較棒長與日數的減幅，再改寫標題。','In Check, move the axis from 49 to zero. Compare the two rates of change, then rewrite the headline.')],
    get().stage===2?['[data-a=both]',t('同伴先判斷','Ask a peer'),t('開啟「對照及互評」才交給同伴。對方先選一處查核，再看修訂圖，寫下刊登建議。','Open Peer review before handing over. Your partner chooses a check, compares the two charts and writes a verdict.')]:
     ['[data-a=card][data-v=challenge]',t('同伴先判斷','Ask a peer'),t('「挑戰卡」只顯示初稿。改稿後也可開啟「對照及互評」，讓同伴先判斷，再看修訂圖。','The Challenge card shows only the draft. After rewriting, open Peer review for a first judgment before revealing the revision.')]
   ]
   return [['.cd-page',t('讀一個頭條','Read the claim'),t('報章上的標題是課堂問題。先不要相信它。','Treat the headline as a classroom question.')],['.cd-graphic',t('看數字和圖','Check the chart'),t('留意縱軸、圖形大小或年份。按「原始數字」可核對。','Check the axis, size or years. Open the source data.')],['.cd-aside',t('做一次編輯','Edit once'),t('投票、試改圖，再寫一個有根據的標題。','Vote, adjust the chart and write a supported headline.')],['[data-a=card]',t('讓同學挑戰','Swap cards'),t('把初稿挑戰卡交同伴。「原始數字」中也有可編輯的挑戰檔。','Swap challenge images or open Source data to download an editable challenge.')]]
  },
  async action(op,v,el,ev){
   const s=get(),i=idx()
   if(i===3)return press.action(op,v,ev)
   if(op==='resume'){c.switchTo(3);window.scrollTo(0,0);return}
   if(op==='stage'){
    if(+v===1&&s.vote<0||+v===2&&!inspect(s,i).fair)return
    set({...s,stage:+v})
    const narrow=matchMedia('(max-width:870px)').matches
    if(narrow)area.querySelector(+v===2?'.cd-aside':+v===1?'.cd-graphic':'.cd-page').scrollIntoView({block:'start'})
    focus(+v===1?'.cd-controls :is(button,input,select)':+v===2?'[data-copy=headline]':'[data-a=vote]')
   }
   if(op==='vote')set({...s,vote:+v})
   if(op==='scale')set({...s,area:v==='1'})
   if(op==='span')set({...s,first:+v,last:+v+1})
   if(op==='fix'){set(repair(s,i));focus('.cd-action [data-a=stage]')}
   if(op==='before')set(distorted(s,i))
   if(op==='choose'){
    const q={...s,choice:+v}
    set(i===2&&s.stage===1?repair(q,i):q)
   }
   if(op==='source')evidence()
   if(op==='both')blind()
   if(op==='blind'&&dialog.open&&dialog.querySelector('.cd-blind')&&set({...s,blind:+v}))compare()
   if(op==='paper')paper()
   if(op==='exercise'){
    close();c.exercise('revise',exerciseCopy(s,i))
   }
   if(op==='cite'){
    const text=citation(s,i,t),el=area.querySelector('[data-copy=why]')
    if(s.why.includes(text))return say(t('這組數據已在解釋內。','This evidence is already in your explanation.'))
    const next=[s.why,text].filter(Boolean).join('\n')
    if(next.length>260)return say(t('請先縮短解釋，原有內容已保留。','Shorten the explanation to make room. Your text is unchanged.'))
    el.value=next;write(el);el.focus()
   }
   if(op==='card'){
    if(v==='proof'&&(!accept(s)||!inspect(s,i).fair))return
    const file=await newsImage(s,i,t,v==='proof')
    c.download('DD365-011-'+(i+1)+'-'+v+'.png',file,'image/png')
   }
   return maker.action(op,v)
  },
  change(el){
   if(el.dataset.period){set({...get(),[el.dataset.period]:+el.value});focus('[data-period="'+el.dataset.period+'"]')}
   if(el.matches('[data-scale]')){set({...get(),base:+el.value});focus('[data-scale]')}
  },
  input(el){
   const s=get(),i=idx()
   if(el.matches('[data-scale]')){
    const z={...s,base:+el.value}
    area.querySelector('#cd-base').textContent=num(z.base)
    area.querySelector('.cd-graphic').innerHTML=plots(z,i,t)
    area.querySelector('.cd-how').textContent=readings(z,i,t).how
    area.querySelector('.cd-check').innerHTML=contrast(z,i)
   }
   if(el.dataset.copy)write(el)
   maker.input(el)
  }
 }
}
