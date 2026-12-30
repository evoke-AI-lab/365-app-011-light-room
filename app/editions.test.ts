import {it,expect,vi} from 'vitest'
const model='../lesson/profile.mjs',page='../lesson/pressbook.mjs'
const questions='../lesson/check.mjs',labels='../lesson/editions.mjs'
const notebook='../lesson/newsbook.mjs',shared='../lesson/work.mjs'
const codes=['Baseline','Area','Window','Check']
async function project(){
 const {initial,valid}=await import(model)
 const {newsbook}=await import(notebook)
 return newsbook({key:'chart-desk',codes,initial,valid})
}

it('retains all 100 previous named bilingual issues with distinct claims, scoped evidence and no missing figures',async()=>{
 const {titles,sections,levelOf}=await import(labels)
 const {earlierIssues:issues,questions:real,caseFor}=await import(questions)
 const all=issues.flat()
 expect(sections).toHaveLength(10)
 expect(titles).toHaveLength(100)
 expect(issues).toHaveLength(100)
 expect(all).toHaveLength(800)
 expect(all.filter((q:any)=>!q.level)).toEqual(expect.arrayContaining(real))
 expect(all.filter((q:any)=>!q.level)).toHaveLength(27)
 expect(all.filter((q:any)=>q.edited)).toHaveLength(287)
 for(const lang of [0,1]){
  expect(new Set(titles.map((v:string[])=>v[lang])).size).toBe(100)
  expect(new Set(all.map((q:any)=>q.claim[lang])).size).toBe(800)
 }
 const plots=new Set<string>(),sources=new Set<string>(),passes=new Set<number>()
 for(let index=0;index<100;index++){
  const issue=issues[index]
  expect(issue).toHaveLength(8)
  passes.add(issue.filter((q:any)=>q.supports).length)
  for(const q of issue){
   expect(caseFor(q.id)).toBe(q)
   for(const line of [...q.claim,...q.reason])expect(line).not.toMatch(/undefined|NaN|Infinity|[?？]/)
   expect(q.reason.every((x:string)=>/\d/.test(x))).toBe(true)
   if(!q.level)continue
   expect(q.level).toBe(levelOf(index+1))
   const points=q.values.flat()
   expect(q.points.length).toBeGreaterThan(0)
   expect(q.points.every((i:number)=>Number.isInteger(i)&&i>=0&&i<points.length)).toBe(true)
   expect(new Set(q.points).size).toBe(q.points.length)
   expect(q.values).toHaveLength(q.labels.length)
   if(q.columns)expect(q.values.every((row:unknown[])=>row.length===q.columns.length)).toBe(true)
   for(const pair of [q.title,...q.labels,...(q.columns||[]),q.claim,q.reason]){
    expect(pair.length===2&&pair.every((text:string)=>text.trim())).toBe(true)
   }
   plots.add(q.plot)
   sources.add(q.title.join()+JSON.stringify(q.values))
  }
 }
 expect([...passes].sort()).toEqual([3,4,5])
 expect(plots.size).toBeGreaterThanOrEqual(8)
 expect(sources.size).toBe(773)
})

it('checks the original lead story in issues 001, 078 and 100 from the actual printed denominators',async()=>{
 const {earlierIssues:issues}=await import(questions)
 const {data}=await import(model)
 const [first,shots,poll]=[issues[0][0],issues[77][0],issues[99][0]]
 const {values:[before,after],base}=data[0]
 expect(first.id).toBe('short-bars')
 expect(first.supports).toBe(false)
 expect((before-after)/(before-base)).toBe(.4)
 expect((before-after)/before*100).toBeCloseTo(3.7,1)
 const groups=shots.values.map((line:string[])=>line.map(x=>x.split('/').map(Number)))
 const rate=([hit,n]:number[])=>hit/n
 const sum=(line:number[][])=>(line[0][0]+line[1][0])/(line[0][1]+line[1][1])
 expect([0,1].every(i=>rate(groups[0][i])>rate(groups[1][i]))).toBe(true)
 expect(sum(groups[0])).toBe(.525)
 expect(sum(groups[1])).toBe(.675)
 expect(shots.supports).toBe(true)
 const [[a,m,x],[b,n,y]]=poll.values
 expect([a+b,m+n,x+y]).toEqual([280,140,70])
 expect((x/m+y/n)/2).toBeCloseTo(.6)
 expect((x+y)/(m+n)).toBe(.5)
 expect(poll.supports).toBe(false)
})

it('keeps a fixed lead and varies later cases even if the random stream stalls',async()=>{
 const {startBook,validBook,replay}=await import(page)
 const {caseFor,issues,mark,advance}=await import(questions)
 const random=vi.spyOn(Math,'random').mockReturnValue(.999999)
 try{
  for(let n=1;n<=100;n++){
   let g=startBook(n)
   const first=g.deck[0]
   expect(first).toBe(issues[n-1][0].id)
   const votes=(game:any)=>game.deck.map((id:string)=>+caseFor(id).supports).join('')
   expect(votes(g)).not.toMatch(/0000|1111|^01010101$|^10101010$/)
   for(let j=0;j<8;j++)g=advance(mark(g,1))
   g=replay(g)
   expect(validBook(g)).toBe(true)
   expect(g.deck[0]).not.toBe(first)
   expect(votes(g)).not.toMatch(/0000|1111|^01010101$|^10101010$/)
  }
 }finally{random.mockRestore()}
})

it('keeps first marks across retries, switches, replays and a reset limited to one issue',async()=>{
 const {startBook,turn,stats,replay,resetIssue,validBook,stored}=await import(page)
 const {current,mark,advance,retry}=await import(questions)
 let g=startBook()
 for(let j=0;j<8;j++)g=advance(mark(g,Number(j<2?!current(g).supports:current(g).supports)))
 g=retry(g)
 expect(g.queue).toHaveLength(2)
 g=mark(g,+current(g).supports)
 const last=structuredClone(g)
 g=turn(g,78)
 expect(g.deck[0]).toBe('n078-0')
 g=turn(g,1)
 expect(g.picks).toEqual(last.picks)
 expect(g.queue).toEqual(last.queue)
 expect(current(g)).toBe(current(last))
 expect(mark(g,1-g.picks[0])).toBe(g)
 g=advance(g)
 g=advance(mark(g,+current(g).supports))
 expect(stats(g)).toMatchObject({right:6,fixed:2,clear:true})
 g=replay(g)
 for(let j=0;j<8;j++)g=advance(mark(g,+current(g).supports))
 expect(stats(g)).toMatchObject({right:6,fixed:2,clear:true})
 g=turn(g,78)
 g=resetIssue(mark(g,1))
 expect(stats(g).read).toBe(0)
 expect(stats(stored(g,1)).fixed).toBe(2)
 expect(validBook(g)).toBe(true)
})

it('round-trips the whole series and an independent editor draft under the shared file limit',async()=>{
 const {startBook,turn,tally,validBook}=await import(page)
 const {current,mark,advance}=await import(questions)
 const {limit}=await import(shared)
 const work=await project()
 let game=startBook()
 for(let n=1;n<=100;n++){
  game=turn(game,n)
  for(let k=0;k<8;k++)game=advance(mark(game,+current(game).supports))
  expect(validBook(game)).toBe(true)
 }
 expect(tally(game)).toMatchObject({read:800,right:800,finished:100,clear:100})
 expect(work.set('Check',game)).toBe(true)
 expect(work.set('Baseline',{...work.get('Baseline'),lead:'A cut scale'})).toBe(true)
 const receipt=work.request()
 expect(new TextEncoder().encode(receipt.text).length).toBeLessThan(limit)
 expect(receipt.confirm()).toBe(true)
 const restored=await project()
 expect(restored.open(receipt.text,restored.revision())).toBe(true)
 expect(restored.get('Check')).toEqual(game)
 expect(restored.get('Baseline').lead).toBe('A cut scale')
 expect(restored.dirty()).toBe(false)
})

it('retains an earlier one-round file as a separate extra and rejects malformed shelf entries atomically',async()=>{
 const {draw,mark}=await import(questions)
 const {turn,validBook,tally,stored}=await import(page)
 const work=await project()
 const old=mark(draw(),0)
 expect(work.set('Check',old)).toBe(true)
 const base=turn(old,100)
 expect(tally(base).read).toBe(0)
 expect(stored(base,0).deck).toEqual(old.deck)
 expect(turn(base,0).picks).toEqual([0])
 expect(work.set('Check',base)).toBe(true)
 const file=work.request()
 for(const bad of [
  {version:3},{issue:0},{issue:101},{shelf:{100:base.shelf[0]}},{shelf:{'00':base.shelf[0]}},
  {shelf:{0:{...base.shelf[0],picks:[3]}}},{shelf:{1:base.shelf[0]}},{shelf:[base.shelf[0]]},
  {deck:old.deck},{score:800},{previous:{first:Array(8).fill(1),cleared:Array(8).fill(0)}}
 ]){
  const game={...base,...bad}
  expect(validBook(game)).toBeFalsy()
  const data=JSON.parse(file.text)
  data.data.Check=game
  expect(()=>work.open(JSON.stringify(data),work.revision())).toThrow()
  expect(work.get('Check')).toEqual(base)
 }
 expect(file.confirm()).toBe(true)
})
