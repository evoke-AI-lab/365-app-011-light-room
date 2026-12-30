import {readFileSync} from 'node:fs'
import {expect,test} from 'vitest'

const speech='../lesson/sound.mjs', clips='../lesson/reels.mjs'

test('both stamp sounds and the Cantonese master run from offline PCM',async()=>{
 const {unpack}=await import(speech)
 const {reels}=await import(clips)
 const all=Object.keys(reels)
 expect(all.sort()).toEqual(['finish','hot','hurry','miss','overtime','pass','press','rage','rally','reject','review','streak','win'])
 const masters=new Set<string>()
 for(const key of all){
  const {mouth,pcm,rate}=reels[key],data=unpack(pcm,rate)
  const impact=key==='pass'||key==='reject'
  expect(rate).toBe(impact?16000:24000)
  expect(data.length).toBe(atob(pcm).length/(impact?1:2))
  expect(data).toBeInstanceOf(Float32Array)
  expect(data.length).toBeGreaterThan(rate*.28)
  expect(data.length).toBeLessThan(rate*(impact ? 0.4 : 3.5))
  const peak=data.reduce((max:number,n:number)=>Math.max(max,Math.abs(n)),0)
  expect(peak).toBeGreaterThan(.5)
  expect(peak).toBeLessThan(1)
  if(impact)expect(mouth).toBe('')
  else{
   expect(mouth).toMatch(/^[0-5]+$/)
   expect(mouth.length).toBe(Math.ceil(data.length*16/rate))
   expect(new Set(mouth).size).toBeGreaterThanOrEqual(4)
  }
  masters.add(pcm)
 }
 expect(masters.size).toBe(all.length)
})

test('the voice keeps the sign and precision of its 16-bit master',async()=>{
 const {unpack}=await import(speech)
 expect([...unpack(btoa(String.fromCharCode(0,128,255,255,0,0,1,0,255,127)),24000)])
  .toEqual([-1,-1/32768,0,1/32768,32767/32768])
 expect(()=>unpack(btoa('Z'),24000)).toThrow(RangeError)
 expect(()=>unpack('',8000)).toThrow(RangeError)
})
test('a correct rejection can never be told to run the story',async()=>{
 const {cue}=await import(speech)
 expect(cue('reading',false)).toBeNull()
 expect(cue('reading',true)).toBeNull()
 expect(cue('pass',true)).toBeNull()
 expect(cue('reject',false)).toBeNull()
 expect(cue('win',true)).toBe('press')
 expect(cue('win',false)).toBe('win')
 for(const state of ['streak','hurry','overtime','review','finish','rally','miss','hot','rage']){
  expect(cue(state,true)).toBe(state)
  expect(cue(state,false)).toBe(state)
 }
})
test('a clock speaks only on a fresh threshold crossing',async()=>{
 const {threshold}=await import(speech)
 expect(threshold(9,8)).toBe('hurry')
 expect(threshold(73,6)).toBe('hurry')
 expect(threshold(1,0)).toBe('overtime')
 expect(threshold(12,0)).toBe('overtime')
 for(const n of [null,...Array.from({length:91},(_,i)=>i)]){
  expect(threshold(n,n)).toBeNull()
  expect(threshold(n,null)).toBeNull()
  expect(threshold(null,n)).toBeNull()
  expect(threshold(n,90)).toBeNull()
 }
})

test('the clock keeps its dial colour while the deadline flips',()=>{
 const stylesheet=readFileSync('lesson/activity.css','utf8')
 const frames=stylesheet.match(/@keyframes\s+chief-tick\s*\{(?:[^{}]|\{[^{}]*\})*\}/g)??[]
 expect(frames.length).toBeGreaterThan(0)
 for(const frame of frames){
  expect(frame).toContain('rotateX(')
  expect(frame).not.toMatch(/(?:color|background|opacity|filter)\s*:/i)
 }
})

test('the chief is a head-and-shoulders portrait with unobstructed facial layers',async()=>{
 const illustration='../lesson/chief.mjs'
 const {chief}=await import(illustration)
 const svg=chief()
 expect(svg.match(/class="chief-(?:head|neck|shoulders|collar|tie|hair|mouth|gaze)"/g)).toHaveLength(8)
 expect(svg.match(/class="chief-brow /g)).toHaveLength(2)
 expect(svg.match(/class="chief-pupil"/g)).toHaveLength(2)
 expect(svg.indexOf('class="chief-head"')).toBeGreaterThan(svg.indexOf('class="chief-collar"'))
 const stylesheet=readFileSync('lesson/activity.css','utf8')
 expect(svg+stylesheet).not.toMatch(/chief-(?:pose|elbow|copy|pencil|phone|wrist|sheet)|ed-(?:thumb|fist|pinch|cuff|palm)/)
 for(const shape of ['closed','mid','round','shout','grit','smile']){
  expect(svg).toContain('class="ed-'+shape+'"')
  expect(stylesheet).toContain('.chief-head .chief-mouth .ed-'+shape)
 }
})

test('each reaction selects a distinct, self-contained recording for the current language',async()=>{
 const {recording,unpack}=await import(speech)
 const {reels}=await import(clips)
 const other='../lesson/english-reels.mjs'
 const {englishReels}=await import(other)
 const lines=['finish','hot','hurry','miss','overtime','press','rage','rally','review','streak','win']
 expect(Object.keys(englishReels).sort()).toEqual(lines)
 const masters=new Set<string>()
 for(const key of lines){
  const zh=recording(key,false),en=recording(key,true)
  expect(zh).toBe(reels[key])
  expect(en).toBe(englishReels[key])
  expect(en.mouth).not.toBe(zh.mouth)
  expect(en.rate).toBe(24000)
  expect(en.mouth).toMatch(/^[0-5]+$/)
  const samples=unpack(en.pcm,en.rate)
  expect(samples.length).toBeGreaterThan(12000)
  expect(samples.length).toBeLessThan(120000)
  expect(en.mouth.length).toBe(Math.ceil(samples.length/1500))
  expect(new Set(en.mouth).size).toBeGreaterThanOrEqual(4)
  const peak=samples.reduce((m:number,n:number)=>Math.max(m,Math.abs(n)),0)
  expect(peak).toBeGreaterThan(.5)
  expect(peak).toBeLessThan(1)
  masters.add(zh.pcm)
  masters.add(en.pcm)
 }
 expect(masters.size).toBe(22)
})

test('switching the spoken language keeps the same stamp masters',async()=>{
 const {recording}=await import(speech)
 const {reels}=await import(clips)
 for(const key of ['pass','reject']){
  expect(recording(key,false)).toBe(reels[key])
  expect(recording(key,true)).toBe(reels[key])
  expect(recording(key,true).rate).toBe(16000)
 }
})

test('the active language drives hints, the classroom plan and the tutorial',async()=>{
 const {chiefWords,activity}=await import('../lib/i18n')
 const {default:plan}=await import('../plan.mjs' as string)
 for(const pair of [chiefWords.voiceHint,chiefWords.silentHint,chiefWords.tutorial]){
  expect(pair[0]).toContain('粵語')
  expect(pair[1]).toContain('English')
  expect(pair[1]).not.toContain('Cantonese')
 }
 for(const record of [plan,activity]){
  const text=JSON.stringify(record)
  expect(text).toContain('English voice, stamps only and mute')
  expect(text).not.toContain('Cantonese voice')
 }
})
