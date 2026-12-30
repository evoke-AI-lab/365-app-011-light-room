import {it,expect} from 'vitest'
const file='../lesson/profile.mjs'
it('keeps data fixed while the editor changes the representation',async()=>{
 const {initial,inspect,repair,valid}=await import(file)
 for(const i of [0,1,2]){
  const a=initial(i),b=repair(a,i)
  expect(valid(a,i)&&valid(b,i)).toBe(true)
  expect(inspect(a,i).fair).toBe(false)
  expect(inspect(b,i).fair).toBe(true)
  expect(inspect(b,i).values).toEqual(inspect(a,i).values)
  expect(valid({...a,base:-2},i)).toBe(false)
 }
 expect(inspect(initial(0),0).actual).toBeCloseTo(-3.704,2)
 expect(inspect(initial(0),0).shown).toBeCloseTo(-40,8)
 expect(inspect(initial(1),1).shown).toBeGreaterThan(100)
 expect(inspect(initial(2),2).first).not.toBe(0)
})
it('checks labels, positive values and non-zero visual denominator on custom examples',async()=>{
 const {initial,loadSet,inspect,valid}=await import(file)
 const x=loadSet(initial(0),0,'Class','books','School library','2024,100\n2025,90')
 expect(valid(x,0)).toBe(true)
 expect(inspect(x,0).actual).toBeCloseTo(-10)
 for(const v of ['a,0\nb,2','a,100\na,90','a,2','a,-1\nb,3','a,Infinity\nb,3','a,55\nb,4\nc,2'])expect(loadSet(initial(0),0,'Class','books','Here',v)).toBeNull()
 expect(valid({...x,base:90},0)).toBe(false)
})

it('keeps number groups, percentages and punctuation together in exported headlines',async()=>{
 const file='../lesson/graphic.mjs'
 const {textRows}=await import(file)
 const wide=(s:string)=>Array.from(s).length
 const text=textRows('2025 年訪港旅客人次較 2023 年上升約 47%。',wide,15)
 expect(text.join('')).toContain('47%。')
 expect(text.some((r:string)=>r.includes('47%。'))).toBe(true)
 expect(textRows('天文台總部酷熱日數',wide,6)).toEqual(['天文台總部','酷熱日數'])
 const large=textRows('每日約 10,510 公噸。',wide,9)
 expect(large.some((r:string)=>r.includes('10,510'))).toBe(true)
 expect(large.every((v:string)=>!/^[。！？,.%]/.test(v))).toBe(true)
 expect(textRows('a'.repeat(40),wide,12).join('')) .toBe('a'.repeat(40))
})

it('keeps earlier notebooks readable and validates evidence and repaired drafts',async()=>{
 const {initial,valid,repair,distorted,exerciseCopy}=await import(file)
 for(const i of [0,1,2]){
  const s=initial(i), legacy={...s}
  delete legacy.choice
  expect(valid(legacy,i)).toBe(true)
  expect(valid({...s,choice:99},i)).toBe(false)
  expect(valid({...s,choice:.5},i)).toBe(false)
  const completed={...repair(s,i),vote:0,stage:2,choice:1,headline:'Private',why:'Note',memo:'Peer'}
  expect(valid(completed,i)).toBe(true)
  expect(valid(distorted(completed,i),i)).toBe(false)
  expect(exerciseCopy(completed,i)).toEqual(initial(i))
 }
})
it('relates plotted length, area and chosen time intervals to their real denominators',async()=>{
 const {initial,repair,measurements,answer,pct}=await import(file)
 const bar=measurements(initial(0),0)
 expect(bar.display).toEqual([5,3])
 expect(bar.source).toEqual([54,52])
 expect(bar.delta).toBe(-2)
 const circles=measurements(initial(1),1)
 expect(circles.area).toBeCloseTo((49.9/34)**2,8)
 expect(measurements(repair(initial(1),1),1).diameter).toBeCloseTo(Math.sqrt(49.9/34),8)
 const years=initial(2)
 expect(measurements(years,2).display).toEqual([54,52])
 expect(measurements({...years,choice:4},2).pair).toEqual([4,5])
 expect([0,1,2,3,4,5].map(choice=>answer({...years,choice},2))).toEqual([true,false,true,false,true,false])
 expect(answer(years,2)).toBeNull()
 expect(pct(-.00001)).toBe('−0.00001%')
 expect(pct(.00001)).toBe('+0.00001%')
})
it('identifies the exact pasted row in error and respects increasing, flat or descending custom data',async()=>{
 const {initial,loadSet,parseSet,valid,exerciseCopy,answer}=await import(file)
 const read=(raw:string)=>parseSet(2,'Class','books','Library',raw)
 expect(read('A,12\nB,9\nB,8\nD,6')).toMatchObject({error:'duplicate',row:3})
 expect(read('A,12\nB,9\nC,8\nD,6.271')).toMatchObject({error:'number',row:4})
 expect(read('A,12\nB,9\nC,8\nD,0')).toMatchObject({error:'number',row:4})
 expect(read('A,13\nB,9\nC,8\nD,1').error).toBe('ratio')
 expect(read('A,12\nB,9').error).toBe('rows')
 const s=loadSet(initial(2),2,'Class','books','Library','A，12\nB\t9\nC,8\nD,6')
 expect(answer({...s,choice:3},2)).toBe(true)
 const x=read('A,12\nB,9\nC,9\nD,6').state
 expect(answer({...x,choice:1},2)).toBe(true)
 expect(answer({...x,choice:3},2)).toBe(false)
 const handoff=exerciseCopy({...x,headline:'Private',memo:'Note'},2)
 expect(valid(handoff,2)).toBe(true)
 expect(handoff).toEqual(x)
})

it('explains specific pitfalls and keeps the selected evidence in the report',async()=>{
 const {initial,repair,loadSet}=await import(file)
 const evidence='../lesson/evidence.mjs'
 const {question,citation,review,scope}=await import(evidence)
 const en=(_:string,x:string)=>x,zh=(x:string)=>x
 expect(question({...initial(0),choice:0},0,en).feedback).toMatch(/visible part/)
 expect(question({...initial(1),choice:2},1,zh).feedback).toMatch(/2 × 2 = 4/)
 const s={...repair(initial(2),2),choice:4,headline:'Fewer days every year',why:'Counterexample'}
 expect(citation(s,2,en)).toBe('2024 · 52 → 2025 · 53 days')
 expect(review(s,2,en).unresolved[0]).toMatch(/at least one interval/i)
 expect(scope(initial(1),1,en)).toContain('two years')
 const x=loadSet(initial(0),0,'Test','books','Library','A,10\nB,10')
 expect(question({...x,choice:1},0,en).ok).toBe(true)
 expect(scope(x,0,en)).toMatch(/unverified/)
})
it('keeps a year and its unit on the same line and describes the actual scale',async()=>{
 const gfx='../lesson/graphic.mjs'
 const {initial}=await import(file)
 const {textRows,chart}=await import(gfx)
 const en=(_:string,x:string)=>x
 expect(textRows('六年中，2021 和 2023 年均有 54 個酷熱日。',(x:string)=>x.length,15).some((q:string)=>q.includes('2023 年'))).toBe(true)
 expect(chart(initial(0),0,en)).toContain('Axis starts at 49')
 expect(chart(initial(1),1,en)).toContain('Diameter proportional')
 expect(chart(initial(2),2,en)).toContain('Showing 2 / 6 periods')
})
it('contrasts the full series with the chosen interval after restoring dates',async()=>{
 const {initial,repair}=await import(file)
 const evidence='../lesson/evidence.mjs'
 const {readings}=await import(evidence)
 const full=repair(initial(2),2),en=(_:string,x:string)=>x
 expect(readings(full,2,en)).toMatchObject({actual:'+12.8%',apparent:'-3.7%',shown:'Draft 2023 → 2024'})
 expect(readings({...full,choice:4},2,en)).toMatchObject({actual:'+12.8%',apparent:'+1.9%',shown:'2024 → 2025'})
})

it('pins the hot-day draft to its original source with no student content in the handoff',async()=>{
 const {initial,dataset,inspect,repair,exerciseCopy,valid,measurements}=await import(file)
 const evidence='../lesson/evidence.mjs'
 const {readings,question,review,sourceContext,comparison}=await import(evidence)
 const zh=(x:string)=>x,en=(_:string,x:string)=>x
 const fresh=initial(0),d=dataset(fresh,0)
 expect(d.values).toEqual([54,52])
 expect(d.label).toEqual(['2023','2024'])
 expect(fresh.base).toBe(49)
 expect(d.links.map(([name]:string[])=>name)).toEqual(['2023','2024','2025'])
 expect(d.links.every(([,link]:string[])=>link.startsWith('https://www.hko.gov.hk/'))).toBe(true)
 expect(inspect(fresh,0).shown).toBeCloseTo(-40,8)
 expect(readings(fresh,0,zh)).toMatchObject({actual:'-3.7%',apparent:'-40%'})
 expect(question(fresh,0,zh).options).toEqual(['初稿棒長 5','起初數值 54','最後數值 52'])
 expect(sourceContext(fresh,0,en)).toMatch(/2025.*53/)
 expect(comparison(fresh,0,zh)).toMatch(/36.3 個百分點/)
 const edited={...repair(fresh,0),lead:'Early thought',vote:1,stage:2,choice:1,headline:'2023 to 2024 down 40%',why:'Two days',memo:'Check again'}
 expect(valid(edited,0)).toBe(true)
 expect(review(edited,0,en).unresolved[0]).toMatch(/40%/)
 expect(exerciseCopy(edited,0)).toEqual(fresh)
 expect(measurements(exerciseCopy(edited,0),0).display).toEqual([5,3])
 expect(valid({...fresh,lead:'x'.repeat(71)},0)).toBe(false)
 expect(valid({...fresh,story:'other'},0)).toBe(false)
 expect(valid({...fresh,base:52},0)).toBe(false)
})
it('opens old Baseline notebooks without reinterpreting zero, title, memo or source',async()=>{
 const {initial,dataset,inspect,exerciseCopy,valid,parseSet}=await import(file)
 const legacy={custom:null,base:0,area:false,first:0,last:1,vote:2,stage:2,headline:'Old work',why:'374',memo:'Checked'}
 expect(valid(legacy,0)).toBe(true)
 expect(dataset(legacy,0).values).toEqual([10884,10510])
 expect(inspect(legacy,0).actual).toBeCloseTo(-3.435,2)
 expect(exerciseCopy(legacy,0).base).toBe(10000)
 expect(dataset(exerciseCopy(legacy,0),0).unit[0]).toBe('公噸／日')
 const own=parseSet(0,'Same numbers','books','School','2023,54\n2024,52').state
 expect(valid(own,0)).toBe(true)
 expect(own.base).toBe(46)
 expect(dataset(own,0).links).toEqual([])
 expect(exerciseCopy(own,0)).toEqual(own)
 expect(valid({...initial(0),custom:own.custom},0)).toBe(false)
})

it('keeps blind judgements with the author and excludes all guesses and comments from an exchange',async()=>{
 const {initial,valid,repair,exerciseCopy}=await import(file)
 const evidence='../lesson/evidence.mjs'
 const {blindReview}=await import(evidence)
 const en=(_:string,x:string)=>x
 for(const i of [0,1,2]){
  const s=initial(i)
  const read=blindReview(s,i,en)
  expect(read.options).toHaveLength(3)
  expect(read.feedback).toBe('')
  expect(read.options.join(' ')).not.toMatch(/40%|3\.7|36\.3|52|54/)
  const review={...repair(s,i),stage:2,vote:2,choice:0,headline:'My headline',memo:'Peer note',why:'Explanation',blind:1}
  expect(valid(review,i)).toBe(true)
  expect(blindReview(review,i,en).feedback.length).toBeGreaterThan(12)
  expect(exerciseCopy(review,i)).toEqual(s)
  expect(valid({...review,blind:3},i)).toBe(false)
  expect(valid({...review,blind:1.5},i)).toBe(false)
  const earlier={...review}
  delete earlier.blind
  expect(valid(earlier,i)).toBe(true)
 }
})
