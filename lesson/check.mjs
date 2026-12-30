import {exact,integer} from './work.mjs'
import {newspaper} from './stories.mjs'
import {daily} from './wire.mjs'

// A saved desk stores stable case IDs and pupils' marks only. Its answer key,
// explanations, score and evidence are always derived from this local bank.
const card=(id,plot,supports,points,zh,en,why,because)=>({id,plot,supports,points,claim:[zh,en],reason:[why,because]})
const groups=[
 [
  card('short-bars','cut',false,[0,1],
   '2024 年天文台總部的酷熱日數比 2023 年少了四成。','Very hot days at the Observatory fell by 40% from 2023 to 2024.',
   '54 日減至 52 日，減幅約 3.7%。縮短四成的是從 49 起算的棒長。','54 to 52 days is a 3.7% drop. Only the bars starting at 49 shrink by 40%.'),
  card('bar-gap','cut',true,[0,1],
   '2024 年的酷熱日數比 2023 年少兩日。','There were two fewer very hot days in 2024 than in 2023.',
   '54 − 52 ＝ 2 日，兩根棒的起點都是 49。','54 − 52 = 2 days. Both bars start at 49.'),
  card('base-rate','cut',true,[0,1],
   '以 2023 年為基數，2024 年酷熱日數減少約 3.7%。','The number of very hot days fell by about 3.7% from 2023 to 2024.',
   '減少的 2 日佔原來 54 日約 3.7%。','The drop of 2 days is about 3.7% of the original 54.'),
  card('bars-only','cut',false,[0,1],
   '2023 年的酷熱日數超過 2024 年的一倍半。','There were over 1.5 times as many very hot days in 2023 as in 2024.',
   '54 ÷ 52 約為 1.04，從 49 起算的棒長誇大了差距。','54 ÷ 52 is about 1.04. Starting at 49 exaggerates the gap.')
 ],
 [
  card('read-peak','early',true,[1],
   '2021 年有 54 個酷熱日。','There were 54 very hot days in 2021.',
   '2021 年的數據點標示 54 日。','The point for 2021 is labelled 54 days.'),
  card('read-year','early',false,[0,2],
   '2022 年錄得 47 個酷熱日。','There were 47 very hot days in 2022.',
   '47 日是 2020 年的紀錄，2022 年有 52 日。','47 is the count for 2020. The 2022 count was 52.'),
  card('read-min','early',true,[0],
   '在圖示三年中，2020 年的酷熱日數最少。','Of these three years, 2020 had the fewest very hot days.',
   '2020 年有 47 日，少於其後兩年的 54 日和 52 日。','The 47 days in 2020 are fewer than 54 and 52 in the next two years.')
 ],
 [
  card('direction','recent',true,[4,5],
   '2025 年的酷熱日數比 2024 年多一天。','There was one more very hot day in 2025 than in 2024.',
   '2024 年有 52 日，2025 年回升至 53 日。','The count rose from 52 days in 2024 to 53 in 2025.'),
  card('direction-fall','recent',false,[4,5],
   '2023 至 2025 年，酷熱日數連續兩年下降。','Very hot days fell in both years after 2023.',
   '2024 年的 52 日回升至 2025 年的 53 日，第二年沒有下降。','The count rose from 52 to 53 in the second year.'),
  card('direction-top','recent',false,[3,5],
   '圖示三年中，2025 年的酷熱日數最多。','Of the three years shown, 2025 had the most very hot days.',
   '2025 年有 53 日，仍比 2023 年的 54 日少一天。','The 53 days in 2025 fall one short of the 54 in 2023.')
 ],
 [
  card('arrival-unit','visits',true,[1],
   '2025 年全年約有 4,990 萬人次訪港。','Hong Kong recorded about 49,900,000 arrivals in 2025.',
   '圖中單位是百萬人次，49.9 百萬即 4,990 萬人次。','The unit is millions. 49.9 million means 49,900,000 arrivals.'),
  card('arrival-factor','visits',false,[0],
   '2023 年全年約有 340 萬人次訪港。','Hong Kong recorded about 3.4 million arrivals in 2023.',
   '圖中 34 百萬等於 3,400 萬人次。','The 2023 label reads 34 million, ten times 3.4 million.'),
  card('arrival-threshold','visits',true,[1],
   '按圖中初步數字，2025 年訪港人次不足五千萬。','The preliminary 2025 figure was under 50 million arrivals.',
   '49.9 百萬比 50 百萬少 0.1 百萬人次。','49.9 million is 0.1 million short of 50 million.')
 ],
 [
  card('equal-years','whole',true,[1,3],
   '2021 年和 2023 年的酷熱日數相同。','2021 and 2023 had the same number of very hot days.',
   '兩個年份的數據點都標示 54 日。','Both points are labelled 54 days.'),
  card('range','whole',true,[0,1,3],
   '圖中最高與最低的全年酷熱日數相差七日。','The highest and lowest annual counts differ by seven days.',
   '最高 54 日，最低 47 日，相差 7 日。','The highest count is 54 and the lowest is 47, a gap of 7 days.'),
  card('only-peak','whole',false,[1,3],
   '這六年當中，只有 2023 年的酷熱日數達 54 日。','Only 2023 reached 54 very hot days in these six years.',
   '2021 年和 2023 年同樣有 54 日。','Both 2021 and 2023 reached 54 days.'),
  card('last-first','whole',false,[0,5],
   '2025 年的酷熱日數比 2020 年多七日。','There were seven more very hot days in 2025 than in 2020.',
   '首尾兩年的差是 53 − 47 ＝ 6 日。','The endpoint difference is 53 − 47 = 6 days.')
 ],
 [
  card('big-disc','diameter',false,[0,1],
   '2025 年訪港人次超過 2023 年的兩倍。','Visitor arrivals in 2025 more than doubled the 2023 figure.',
   '34 百萬的兩倍是 68 百萬，2025 年只有 49.9 百萬人次。','Twice 34 million is 68 million. The larger disc represents only 49.9 million.'),
  card('arrival-rate','diameter',true,[0,1],
   '按圖中數字推算，2025 年訪港人次較 2023 年增加約 47%。','The figures imply about 47% more arrivals in 2025 than in 2023.',
   '增加 15.9 百萬人次，以 34 百萬為基數，增幅約 46.8%。','The gain is 15.9 million. Dividing by 34 million gives about 46.8%.'),
  card('arrival-delta','diameter',false,[0,1],
   '2025 年訪港人次較 2023 年增加 15.9%。','Arrivals rose by 15.9% from 2023 to 2025.',
   '49.9 − 34 ＝ 15.9 百萬人次，除以 34 後增幅約 46.8%。','49.9 − 34 = 15.9 million arrivals. Dividing by 34 gives a rise of about 46.8%.')
 ],
 [
  card('missing-year','visits',false,[0,1],
   '2024 年的訪港人次多於 2023 年。','Visitor arrivals were higher in 2024 than in 2023.',
   '圖中只有 2023 和 2025 年的數字，無法比較 2024 年。','Only 2023 and 2025 are shown. The 2024 figure is missing.'),
  card('count-people','visits',false,[1],
   '2025 年共有 4,990 萬名不同的旅客訪港。','About 49.9 million different people visited Hong Kong in 2025.',
   '49.9 百萬是訪港人次，同一人可以多次訪港。','49.9 million counts arrivals. A person can arrive more than once.'),
  card('specified-window','visits',true,[0,1],
   '圖中兩個年份相隔兩年，單憑此圖無法讀出 2024 年的訪港人次。','The chart skips 2024, so it cannot tell us that year’s arrivals.',
   '圖中只有 2023 和 2025 年，沒有列出中間一年。','The only years shown are 2023 and 2025. The year between is absent.')
 ],
 [
  card('annual-mean','whole',true,[0,1,2,3,4,5],
   '按圖中數字推算，這六年平均每年有 52 個酷熱日。','The six annual counts average 52 very hot days.',
   '六年合計 312 日，312 ÷ 6 ＝ 52 日。','The six counts add up to 312. Divide by 6 to get 52 days.'),
  card('threshold','whole',true,[1,2,3,4,5],
   '圖中六年有五年的酷熱日數超過 50 日。','Five of the six years had more than 50 very hot days.',
   '只有 2020 年的 47 日未超過 50 日。','Only 2020, with 47 days, did not exceed 50.'),
  card('prediction','whole',false,[5],
   '這幅圖足以證明 2026 年的酷熱日數必定超過 53 日。','The chart proves 2026 must have more than 53 very hot days.',
   '紀錄止於 2025 年，最後一年的 53 日不能確定下一年的日數。','The series ends at 53 days in 2025. It cannot establish the next year’s count.'),
  card('every-station','whole',false,[5],
   '2025 年全港每個氣象站都有 53 個酷熱日。','Every weather station in Hong Kong had 53 very hot days in 2025.',
   '53 日是天文台總部的紀錄，圖中沒有其他氣象站的數字。','The 53 days were recorded at headquarters. No other stations are shown.')
 ]
]
export const questions=groups.flat()
export const earlierIssues=daily(questions)
export const issues=newspaper(questions[0])
const lookup=new Map([...earlierIssues.flat(),...issues.flat()].map(q=>[q.id,q]))
export const caseFor=id=>lookup.get(id)
const indices=groups.map((_,i)=>i),size=groups.length
const pick=items=>items[Math.floor(Math.random()*items.length)]
export const shuffled=items=>{
 const out=items.slice()
 for(let i=out.length-1;i>0;i--){
  const j=Math.floor(Math.random()*(i+1))
  ;[out[i],out[j]]=[out[j],out[i]]
 }
 return out
}
const patterns=Array.from({length:2**size},(_,n)=>n.toString(2).padStart(size,'0'))
 .filter(p=>p.split('1').length===size/2+1&&!/0000|1111|^01010101$|^10101010$/.test(p))
export function draw(previous=[]){
 const start=previous.length?pick(groups[0].filter(q=>q.id!==previous[0])):groups[0][0]
 const sequence=[0,...shuffled([1,2,3]),...shuffled([4,5]),...shuffled([6,7])]
 const pattern=pick(patterns.filter(p=>+p[0]===+start.supports))
 const deck=sequence.map((group,i)=>{
  if(!i)return start.id
  const options=groups[group].filter(q=>+q.supports===+pattern[i])
  const unused=options.filter(q=>!previous.includes(q.id))
  return pick(unused.length?unused:options).id
 })
 return {version:1,deck,queue:indices.slice(),first:[],picks:[],at:0}
}
export function validRound(g){
 if(!exact(g,['version','deck','queue','first','picks','at'])||g.version!==1)return false
 const {deck,queue,first,picks,at}=g
 if(![deck,queue,first,picks].every(Array.isArray)||deck.length!==size||!integer(queue.length,1,size))return false
 if(!groups.every(group=>group.some(q=>deck.includes(q.id)))||deck.filter(id=>caseFor(id).supports).length!==size/2)return false
 if(!integer(at,0,queue.length)||!integer(picks.length,at,Math.min(queue.length,at+1)))return false
 if(![0,size].includes(first.length)||![...first,...picks].every(v=>v===0||v===1))return false
 if(new Set(queue).size!==queue.length||!queue.every(i=>integer(i,0,size-1)))return false
 return first.length?queue.every(i=>first[i]!==+caseFor(deck[i]).supports):queue.length===size&&queue.every((n,i)=>i===n)
}
export const done=g=>g.at===g.queue.length
export const checked=g=>g.picks.length>g.at
export const current=g=>caseFor(g.deck[g.queue[g.at]])
export const missed=g=>g.queue.slice(0,g.picks.length).filter((n,i)=>+caseFor(g.deck[n]).supports!==g.picks[i])
export const score=g=>g.picks.length-missed(g).length
export function mark(g,pick){
 if(done(g)||checked(g)||!(pick===0||pick===1))return g
 return {...g,picks:g.picks.concat(pick)}
}
export function advance(g){
 return checked(g)?{...g,at:g.at+1}:g
}
export function retry(g){
 if(!done(g))return g
 const errors=missed(g)
 if(!errors.length)return g
 return {...g,first:g.first.length?g.first:g.picks,queue:shuffled(errors),picks:[],at:0}
}
