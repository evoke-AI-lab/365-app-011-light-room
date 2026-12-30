import {expect,test} from 'vitest'

const speech='../lesson/sound.mjs', clips='../lesson/reels.mjs'

test('both stamp sounds and the Cantonese master run from offline PCM',async()=>{
 const {unpack}=await import(speech)
 const {reels}=await import(clips)
 const all=Object.keys(reels)
 expect(all.sort()).toEqual(['finish','hot','hurry','miss','overtime','pass','press','rage','rally','reject','review','streak','win'])
 const masters=new Set<string>()
 for(const key of all){
  const {mouth,pcm}=reels[key],data=unpack(pcm)
  expect(data).toBeInstanceOf(Float32Array)
  expect(data.length).toBeGreaterThan(16000*.28)
  expect(data.length).toBeLessThan(16000*3)
  const peak=data.reduce((max:number,n:number)=>Math.max(max,Math.abs(n)),0)
  expect(peak).toBeGreaterThan(.5)
  expect(peak).toBeLessThan(1)
  if(key==='pass'||key==='reject')expect(mouth).toBe('')
  else{
   expect(mouth).toMatch(/^[0-5]+$/)
   expect(mouth.length).toBe(Math.ceil(data.length/1000))
   expect(new Set(mouth).size).toBeGreaterThan(2)
  }
  masters.add(pcm)
 }
 expect(masters.size).toBe(all.length)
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
