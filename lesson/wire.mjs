import {newAngle} from './headlines.mjs'
import {compose,levelOf,titles} from './editions.mjs'
import {reading,units,bases,distribution,proportions,samples,chance,weights,inference,final} from './readings.mjs'

const writers=[reading,units,bases,distribution,proportions,samples,chance,weights,inference,final]
// Preserve the real-source items at appropriate points in the sequence.
// No two stories in one issue use the same underlying Hong Kong records.
const dispatches={
 1:'short-bars',2:'read-peak',3:'only-peak',4:'threshold',5:'direction-fall',6:'range',
 7:'read-min',8:'read-year',9:'equal-years',10:'direction-top',11:'arrival-factor',
 12:'missing-year',13:'arrival-threshold',14:'bar-gap',15:'arrival-unit',16:'direction',
 17:'big-disc',18:'last-first',19:'specified-window',21:'base-rate',22:'arrival-rate',
 24:'arrival-delta',28:'bars-only',31:'annual-mean',56:'count-people',89:'every-station',93:'prediction'
}
function permute(list,seed){
 const order=list.slice()
 for(let i=order.length-1;i>0;i--){
  seed=(seed*1664525+1013904223)>>>0
  const j=seed%(i+1)
  ;[order[i],order[j]]=[order[j],order[i]]
 }
 return order
}
// Two neighbouring issues cover 16 different lenses. Keep a named lead
// story in every issue, then move the other lenses across beats each time.
export function daily(archive){
 const catalogue=[]
 for(let number=1;number<=titles.length;number++){
  const level=levelOf(number),lead=(number-1)%10,visit=Math.floor(lead/2)
  const half=lead%2,anchor=lead-half
  const all=Array.from({length:16},(_,i)=>i)
  const pool=permute(all.filter(i=>i!==anchor&&i!==anchor+1),level*7919+visit*607)
  const first=level===1&&visit===0?[0,3,4,7,8,9,13,14]:
   [anchor,...pool.filter(i=>i%2===0).slice(0,3),...pool.filter(i=>i%2===1).slice(0,4)]
  const batch=half?all.filter(i=>!first.includes(i)):first.slice()
  const choices=batch.filter(lens=>lens!==lead)
  const slots=[lead,...permute(choices,number*7919)]
  const real=archive.find(q=>q.id===dispatches[number])
  const votes=slots.map(lens=>(lens+level+visit)%2===0)
  let index=real?number===1?0:1+votes.slice(1).findIndex((v,i)=>v===real.supports&&slots[i+1]>=10):-1
  if(index===0&&number!==1)index=1+votes.slice(1).findIndex(v=>v===real.supports)
  // The last claim cannot be solved by counting earlier PASS marks.
  const target=number===1?4:[3,4,5,4,3,5,5,3,4,4][(number*7+level*3)%10]
  if(target!==4){
   const j=permute(all.slice(0,8),number*65537).find(i=>i!==index&&votes[i]===(target<4))
   votes[j]=!votes[j]
  }
  const cards=slots.map((lens,i)=>i===index?real:compose(level,lens,number,visit,votes[i],writers[level-1]))
  catalogue.push(cards.map(newAngle))
 }
 return catalogue
}
