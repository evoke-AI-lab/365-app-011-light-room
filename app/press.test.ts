import {it,expect} from 'vitest'
const pool='../lesson/check.mjs', books='../lesson/newsbook.mjs', model='../lesson/profile.mjs'
it('starts on the cut axis, balances each edition and never rewards an all-reject strategy',async()=>{
 const {draw,validRound,questions,advance,mark,missed}=await import(pool)
 expect(questions.length).toBeGreaterThanOrEqual(16)
 expect(new Set(questions.map((x:any)=>x.id)).size).toBe(questions.length)
 for(const q of questions){
  expect(q.claim).toHaveLength(2)
  expect(q.claim.join('')).not.toMatch(/[?？]/)
  for(const line of q.reason)expect(line).toMatch(/[0-9]/)
 }
 const seen=new Set<string>(),patterns=new Set<string>()
 for(let n=0;n<120;n++){
  let g=draw()
  expect(validRound(g)).toBe(true)
  expect(g.deck[0]).toBe('short-bars')
  const previous=g.deck
  for(const x of g.deck)seen.add(x)
  const pattern=g.deck.map((id:string)=>+questions.find((q:any)=>q.id===id).supports).join('')
  expect(pattern).not.toMatch(/0000|1111|^01010101$|^10101010$/)
  patterns.add(pattern)
  for(let j=0;j<8;j++)g=advance(mark(g,0))
  expect(missed(g)).toHaveLength(4)
  const next=draw(previous)
  expect(next.deck[0]).not.toBe(previous[0])
  expect(validRound(next)).toBe(true)
  for(const x of next.deck)seen.add(x)
 }
 expect(patterns.size).toBeGreaterThan(10)
 expect(seen.size).toEqual(questions.length)
})
it('locks each stamp, stays on the explanation until Next, then offers only missed cases',async()=>{
 const {draw,validRound,mark,advance,missed,retry,current}=await import(pool)
 let g=draw()
 expect(advance(g)).toBe(g)
 expect(retry(g)).toBe(g)
 expect(mark(g,2)).toBe(g)
 for(let i=0;i<8;i++){
  const n=[1,4,7].includes(i)
  const pick=+(n?!current(g).supports:current(g).supports)
  const stamped=mark(g,pick)
  expect(mark(stamped,1-pick)).toBe(stamped)
  expect(stamped.at).toBe(g.at)
  expect(validRound(stamped)).toBe(true)
  g=advance(stamped)
 }
 expect(missed(g)).toEqual([1,4,7])
 const marks=g.picks
 g=retry(g)
 expect(g.queue.slice().sort()).toEqual([1,4,7])
 expect(validRound(g)).toBe(true)
 for(let i=0;i<3;i++)g=advance(mark(g,+current(g).supports))
 expect(g.first).toEqual(marks)
 expect(missed(g)).toEqual([])
 expect(retry(g)).toBe(g)
 for(const bad of [{at:12},{picks:[-1]},{queue:[0]},{queue:[7,7]},{score:8},{deck:Array(8).fill('short-bars')},{version:2},{first:null}])expect(validRound({...g,...bad})).toBe(false)
})
it('keeps a separate check desk, imports three-topic legacy work, and rejects damaged work atomically',async()=>{
 const {newsbook}=await import(books)
 const {initial,valid}=await import(model)
 const key='chart-desk',codes=['Baseline','Area','Window','Check']
 const work=newsbook({key,codes,initial,valid})
 const old={format:'DD365-Work',version:1,key,data:Object.fromEntries(codes.slice(0,3).map((name,i)=>[name,initial(i)]))}
 expect(work.open(JSON.stringify(old),work.revision())).toBe(true)
 const {mark}=await import(pool)
 const changed=mark(work.get('Check'),0)
 const earlier=work.request()
 expect(work.set('Check',changed)).toBe(true)
 expect(earlier.confirm()).toBe(false)
 expect(work.canUndo()).toBe(false)
 expect(work.set('Baseline',{...initial(0),lead:'headline'})).toBe(true)
 expect(work.undo()).toBe('Baseline')
 expect(work.get('Check')).toEqual(changed)
 const receipt=work.request()
 expect(receipt.confirm()).toBe(true)
 const bad=JSON.parse(receipt.text)
 bad.data.Check.picks=[7]
 expect(()=>work.open(JSON.stringify(bad),work.revision())).toThrow()
 expect(work.get('Check')).toEqual(changed)
 expect(work.dirty()).toBe(false)
 expect(work.get('Baseline')).toEqual(initial(0))
 const draft=work.exercise(work.packet('Baseline','revise',initial(0)))
 expect(work.applyExercise(draft,work.revision())).toBe(true)
 expect(work.get('Check')).toEqual(changed)
 expect(work.open(receipt.text,work.revision())).toBe(true)
 expect(work.get('Check')).toEqual(changed)
})
it('checks every claim against the labelled records and highlights only visible points',async()=>{
 const {data}=await import(model)
 const {questions}=await import(pool)
 const [cut,visits,weather]=data
 const [a,b]=cut.values as number[],[x,y]=visits.values as number[],w=weather.values as number[]
 expect(cut.label).toEqual(['2023','2024'])
 expect(cut.values).toEqual(w.slice(3,5))
 expect(cut.base).toBe(49)
 expect(visits.unit[1]).toBe('million arrivals')
 const rate=100*(y-x)/x
 const answer:Record<string,boolean>={
  'short-bars':(a-b)/a===.4,'bar-gap':a-b===2,'base-rate':Math.round((a-b)*1000/a)===37,
  'bars-only':a>1.5*b,'read-peak':w[1]===54,'read-year':w[2]===47,'read-min':w[0]===Math.min(...w.slice(0,3)),
  direction:w[5]-w[4]===1,'direction-fall':w[3]>w[4]&&w[4]>w[5],'direction-top':w[5]===Math.max(...w.slice(3)),
  'arrival-unit':y===49.9,'arrival-factor':x===3.4,'arrival-threshold':y<50,'equal-years':w[1]===w[3],
  range:Math.max(...w)-Math.min(...w)===7,'only-peak':w[3]===54&&w.filter(n=>n===54).length===1,'last-first':w[5]-w[0]===7,
  'big-disc':y>2*x,'arrival-rate':Math.round(rate)===47,'arrival-delta':Math.round(rate*10)===159,
  'missing-year':visits.label.includes('2024'),'count-people':visits.unit[1]==='million distinct visitors',
  'specified-window':Number(visits.label[1])-Number(visits.label[0])===2&&!visits.label.includes('2024'),
  'annual-mean':w.reduce((sum,n)=>sum+n,0)===52*w.length,threshold:w.filter(n=>n>50).length===5,
  prediction:weather.label.includes('2026'),'every-station':weather.title[0].includes('全港每個氣象站')
 }
 const visible:Record<string,number[]>={cut:[0,1],visits:[0,1],diameter:[0,1],early:[0,1,2],recent:[3,4,5],whole:[0,1,2,3,4,5]}
 expect(Object.keys(answer)).toHaveLength(questions.length)
 for(const q of questions){
  expect(q.supports,q.id).toBe(answer[q.id])
  expect(q.points.length).toBeGreaterThan(0)
  for(const point of q.points)expect(visible[q.plot],q.id).toContain(point)
 }
})

it('treats a slight hand movement as a tap and keeps an edge drop on the sheet',async()=>{
 const file='../lesson/impression.mjs'
 const {inside,point,gesture}=await import(file)
 expect(gesture('touch',4,5)).toBe(false)
 expect(gesture('touch',6,8)).toBe(true)
 expect(gesture('pen',0,6)).toBe(true)
 expect(gesture('mouse',-3,4)).toBe(true)
 const r={left:20,right:370,top:100,bottom:530,width:350}
 expect(inside(r,19,330)).toBe(false)
 expect(inside(r,370,530)).toBe(true)
 expect(point(r,370,530)).toEqual({x:342,y:514})
 expect(point(r,144,260)).toEqual({x:144,y:260})
})
it('keeps contact and rebound visible after a long gap between animation frames',async()=>{
 const file='../lesson/impression.mjs'
 const {frameStep}=await import(file)
 expect(frameStep(16)).toBe(16)
 expect(frameStep(-1)).toBe(0)
 for(const fly of [96,365]){
  const phases=new Set<string>()
  let ms=0
  for(const gap of Array(26).fill(155)){
   ms+=frameStep(gap)
   const t=ms-fly
   phases.add(t<0?'lift':t<123?'strike':t<187?'contact':t<421?'rebound':t<531?'ink':'settle')
  }
  expect([...phases]).toEqual(['lift','strike','contact','rebound','ink','settle'])
 }
})
