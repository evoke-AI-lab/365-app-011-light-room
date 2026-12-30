import {it,expect} from 'vitest'
const core='../lesson/check.mjs',paper='../lesson/dispatch.mjs',book='../lesson/pressbook.mjs'
const published='../lesson/facts.mjs'
const rounded=(x:number,d=2)=>Number(x.toFixed(8)).toLocaleString('en-US',{minimumFractionDigits:d,maximumFractionDigits:d,useGrouping:false})
const r=(x:number,d=2)=>Number(rounded(x,d))
const share=(a:number,b:number)=>r(100*a/b,1)
const total=(v:number[])=>v.reduce((i,j)=>i+j,0)

// Recalculate the underlying test from the printed cells. Scope judgements
// are reviewed as text, including the limit of the sample and the source.
function audit(q:any){
 const values=q.values
 const op=q.audit.op
 if(op==='scope'){
  expect(q.story.effect.every((s:string)=>s.length>6)).toBe(true)
  return true
 }
 if(q.columns){
  const rows=values as number[][]
  const n=rows.length
  const [a,m]=rows[0],[b,y]=rows[n-1]
  const count=total(rows.map(row=>row[0])),base=total(rows.map(row=>row[1]))
  const pooled=count/base
  const simple=total(rows.map(([part,all])=>part/all))/n
  switch(op){
   case 'joint':return share(a,base)
   case 'union':return share(m+count-a,base)
   case 'given-row':return share(y-b,y)
   case 'given-rest':return share(m-a,base-count)
   case 'one-share':return share(a,m)
   case 'part-share':return share(a,count)
   case 'base-share':return share(m,base)
   case 'remaining-share':return share(m-a,m)
   case 'conditional-column':return share(b,count)
   case 'compare-shares':return a*y>b*m
   case 'complements-gap':return Math.abs((m-a)-(y-b))
   case 'remainder':return m-a
   case 'point-gap':return r(100*Math.abs(a/m-b/y),1)
   case 'combined':return share(count,base)
   case 'two-rows':return share(a+b,m+y)
   case 'equal-rows':return r(100*simple,1)
   case 'drop-row':return share(count-b,base-y)
   case 'row-v-pooled':return a/m>pooled
   case 'rank-reversal':return (a>b)===(a/m>b/y)
   case 'combined-rest':return share(base-count,base)
   case 'weighted-v-unweighted':return pooled>simple
   case 'weight':return share(y,base)
  }
 }else{
  const v=values as number[],n=v.length
  const s=v.slice().sort((a,b)=>a-b)
  const first=v[0],last=v[n-1],hi=s[n-1],low=s[0]
  const changes=v.slice(1).map((x,i)=>r(x-v[i]))
  const mean=total(v)/n,median=(s[Math.floor((n-1)/2)]+s[Math.floor(n/2)])/2
  const years=q.labels.map((l:string[])=>Number(l[1]))
  switch(op){
   case 'peak':case 'low':return q.labels.filter((_:unknown,i:number)=>v[i]===(op==='peak'?hi:low)).map((l:string[])=>l[0]).join('、')
   case 'runner-up':return s.filter(x=>x!==hi).at(-1)
   case 'value':return v[q.points[0]]
   case 'elapsed':return years[n-1]-years[0]
   case 'range':return r(hi-low)
   case 'end-gap':return r(Math.abs(last-first))
   case 'neighbours':return v[1]===Math.max(...q.points.map((i:number)=>v[i]))
   case 'compare':return first>last
   case 'thousands':return v[q.points[0]]*1000
   case 'double':return hi>2*low
   case 'strictly-over':return v.filter(x=>x>s[Math.floor(n/2)-1]).length
   case 'adjacent':return Math.max(...changes.map(Math.abs))
   case 'factor':return r(last/first)
   case 'relative':return share(Math.abs(last-first),first)
   case 'reverse':return share(Math.abs(last-first),last)
   case 'mean':return r(mean)
   case 'median':return r(median)
   case 'mean-v-median':return mean>median
   case 'above-mean':return v.filter(x=>x>mean).length
   case 'remove-max':return r(total(s.slice(0,-1))/(n-1))
   case 'boundaries':return Math.max(first,last)===hi&&Math.min(first,last)===low
   case 'peak-order':return v.indexOf(hi)>v.indexOf(low)
   case 'change-gap':return Math.abs(changes[0])>Math.abs(changes[n-2])
   case 'differences':return new Set(changes).size===1
   case 'trend':return changes.every(v=>v>0)
   case 'recent-v-whole':return (last>first)===(last>v[n-2])
   case 'missing-year':return years[q.points[1]]>years[q.points[0]]+1
  }
 }
 throw Error('Missing audit for '+q.id+' '+op)
}

it('binds each new headline to a local source, two proofs and stable cell addresses',async()=>{
 const {issues,caseFor}=await import(core)
 const {names,series,pairs}=await import(published)
 const {storyOf}=await import(paper)
 const cards=issues.flat()
 expect(cards).toHaveLength(800)
 for(const group of [series,pairs])expect(new Set(group.map((x:any)=>x.key)).size).toBe(group.length)
 for(const i of [0,1]){
  expect(new Set(names.map((t:string[])=>t[i])).size).toBe(100)
  expect(new Set(cards.map((q:any)=>q.claim[i])).size).toBe(800)
 }
 const visited=new Set(),plates=new Set(),sections=new Set()
 for(const edition of issues){
  expect(edition).toHaveLength(8)
  expect([3,4,5]).toContain(edition.filter((q:any)=>q.supports).length)
  expect(new Set(edition.map((q:any)=>q.audit?.op??'feature')).size).toBeGreaterThanOrEqual(4)
  for(const q of edition){
   const s=storyOf(q)
   expect(caseFor(q.id)).toBe(q)
   expect(s.refs.length).toBeGreaterThan(0)
   expect(s.refs.every(([,href]:[unknown,string])=>new URL(href).protocol==='https:')).toBe(true)
   for(const pair of [s.lede,s.effect,s.source,s.caption,s.place,q.claim,q.reason]){
    expect(pair).toHaveLength(2)
    expect(pair.every((v:string)=>v.trim()&&!/undefined|Infinity|NaN/.test(v))).toBe(true)
   }
   plates.add(s.art);sections.add(s.section)
   if(q.id==='short-bars')continue
   expect(q.labels).toHaveLength(q.values.length)
   expect(q.points.length).toBeGreaterThan(0)
   expect(q.points.every((i:number)=>Number.isInteger(i)&&i>=0&&i<q.values.flat().length)).toBe(true)
   expect(q.values.flat().every((v:unknown)=>v!=null)).toBe(true)
   if(q.audit){
    expect(audit(q),q.id+' '+q.audit.op).toEqual(q.audit.actual)
    expect(q.supports).toBe(q.audit.stated===q.audit.actual)
    visited.add(q.audit.op)
   }
  }
 }
 expect(visited.size).toBe(51)
 expect(plates.size).toBe(36)
 expect(sections.size).toBe(10)
 expect(cards.filter((q:any)=>q.audit)).toHaveLength(762)
})

it('uses the recorded baseball at-bats, the combined questionnaire count and the 49 baseline',async()=>{
 const {issues}=await import(core)
 const [first,sport,school]=[issues[0][0],issues[77][0],issues[99][0]]
 expect(first).toMatchObject({id:'short-bars',supports:false})
 expect(sport.values).toEqual([['104/411','45/140'],['12/48','183/582']])
 expect(104/411).toBeGreaterThan(12/48)
 expect(45/140).toBeGreaterThan(183/582)
 expect(149/551).toBeLessThan(195/630)
 expect(sport.supports).toBe(true)
 const sent=total(school.values.map(([v]:number[])=>v))
 const back=total(school.values.map((v:number[])=>v[1]))
 expect([sent,back,r(100*back/sent)]).toEqual([3548,2478,69.84])
 expect(school.supports).toBe(false)
})

it('can keep pre-illustrated editions and new issues together without accepting mixed decks',async()=>{
 const {earlierIssues,issues,mark}=await import(core)
 const {validBook,turn,startBook}=await import(book)
 for(let n=1;n<=100;n++){
  const old={...startBook(n),deck:earlierIssues[n-1].map((q:any)=>q.id)}
  expect(validBook(old)).toBe(true)
  const one=mark(old,1),two=turn(one,n===100?1:n+1)
  expect(validBook(two)).toBe(true)
  expect(two.deck[0]).toBe(issues[two.issue-1][0].id)
  expect(turn(two,n).picks).toEqual([1])
  const bad={...old,deck:old.deck.slice()}
  bad.deck[2]=issues[n-1][2].id
  expect(validBook(bad)).toBe(false)
 }
})
