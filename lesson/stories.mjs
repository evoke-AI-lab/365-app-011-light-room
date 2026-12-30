// The order of play can vary, but a saved case always opens the same
// observations, claim and proof. Nothing is fetched or generated on load.
import {series,pairs,features} from './facts.mjs'
import {reports} from './newsroom.mjs'
import {levelOf,folio} from './editions.mjs'

const byKey=items=>new Map(items.map(entry=>[entry.key,entry]))
const single=byKey(series),paired=byKey(pairs)
export function newspaper(front){
 return Array.from({length:100},(_,i)=>Array.from({length:8},(_,slot)=>{
  if(!i&&!slot)return front
  const issue=i+1,level=levelOf(issue),id='n'+folio(issue)+'-'+slot
  const special=features[issue+'.'+slot]
  if(special)return {...special,id,level,edited:true}
  const report=reports[id],source=(report.plot==='table'?paired:single).get(report.key)
  const select=items=>report.indices.map(row=>items[row])
  const {actual,stated}=report.audit
  return {...source,...report,id,level,labels:select(source.labels),values:select(source.values),supports:actual===stated}
 }))
}
