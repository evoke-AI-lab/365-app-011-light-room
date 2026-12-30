import {names} from './facts.mjs'
import {folio,levelOf,sections,titles} from './editions.mjs'
import {stored,stats,tally,issueOf} from './pressbook.mjs'
import {done} from './check.mjs'

export const topic=(id,t,game)=>id?t(...(game&&stored(game,id)?.deck.some(key=>key.startsWith('e0')||key.startsWith('e100'))?titles:names)[id-1]):t('舊版加刊','Earlier edition')
export function issueLine(g,t,e){
 const issue=issueOf(g)
 const code=issue?folio(issue)+' / 100':t('加刊','Extra')
 const label=issue?(t('級別 ','Level ')+levelOf(issue)+' · '):''
 const name=topic(issue,t,g)
 return `<button class="press-folio" data-a="contents" type="button" aria-haspopup="dialog" aria-label="${e(t('選期','Browse editions')+' · '+code+' · '+label+name)}">
  <b>${code}</b><i>${issue?'<span>'+t('第 '+levelOf(issue)+' 級','L'+levelOf(issue))+' · </span>':''}${e(name)}</i>
  <em>${t('選期','Issues')} <svg viewBox="0 0 12 8" width="11" height="8" aria-hidden="true"><path d="m1 1 5 5 5-5" fill="none" stroke="currentColor" stroke-width="2"/></svg></em>
 </button>`
}

export function statusLine(g,t){
 const total=tally(g)
 return t('已讀完 '+total.finished+' / 100 期','Finished '+total.finished+' / 100')+
  ' · '+t('初判答對 ','First try ')+total.right+' / '+total.read+
  ' · '+t('已改正 ','Fixed ')+total.fixed
}
export function directory(c,section){
 const {get,show,t,e,b}=c,g=get(),issue=issueOf(g)
 const level=section||levelOf(issue)||1,offset=(level-1)*10
 const pages=tally(g).pages
 const shortcuts=sections.map((title,i)=>{
  const count=pages.slice(i*10,i*10+10).filter(r=>r.finished).length
  const description=t('第 '+(i+1)+' 級','Level '+(i+1))+' · '+t(...title)+' · '+count+' / 10'
  return b('level','<b>'+t('第 '+(i+1)+' 級','Level '+(i+1))+'</b><small>'+count+' / 10</small>','press-step',i+1,'aria-pressed="'+(i===level-1)+'" aria-label="'+e(description)+'"')
 }).join('')
 const link=number=>{
  const session=stored(g,number),row=stats(session)
  const active=issue===number
  const state=row.finished?(session&&!done(session)?t('繼續練習','Resume'):row.clear?t('已全對','Cleared'):t('待改正','Review')):
   row.read?t('繼續','Resume'):active?t('本期','Here'):t('未讀','New')
  const first=row.read?t('初判 ','First ')+row.right+'/'+row.read+' · '+t('改正 ','Fixed ')+row.fixed:''
  return b('edition',`<b>${number?folio(number):'+'}</b><span>${e(topic(number,t,g))}</span><small>${e(first)}</small><em>${state}</em>`,
   'press-edition'+(active?' here':''),number,active?'aria-current="page"':'')
 }
 const list=Array.from({length:10},(_,i)=>link(offset+i+1)).join('')
 const past=stored(g,0)?link(0):''
 show(t('數讀日報 · 選期','The Data Daily · Issues'),
  `<section class="press-contents"><p class="press-summary">${e(statusLine(g,t))}</p>
   <nav aria-label="${t('選擇級別','Choose level')}">${shortcuts}</nav>
   <h3>${t('第 '+level+' 級','Level '+level)} · ${e(t(...sections[level-1]))}</h3>
   <div class="press-issue-list">${list}${past}</div>
   <p class="press-index-note">${t('各期可自由選讀。儲存進度會保留全冊及編輯稿。','Open any issue. Save progress to keep the entire series and your editor drafts.')}</p>
  </section>`,{wide:true,focus:'.press-step[aria-pressed=true]'})
}
