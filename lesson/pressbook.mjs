import {issues,earlierIssues,shuffled,caseFor,validRound,done} from './check.mjs'
import {exact,integer} from './work.mjs'

// A v1 round keeps its original order, questions and decisions in issue zero.
// Everything that follows is plain typed data. No trust is placed in a saved
// score or saved headlines. The full series fits inside the shared work limit.
const count=8
const order=()=>Array.from({length:count},(_,i)=>i)
const answer=id=>+caseFor(id).supports
export const issueOf=g=>g.version===1?0:g.issue
const core=({deck,queue,first,picks,at})=>({deck,queue,first,picks,at})
const record=g=>({...core(g),previous:g.previous??null})
const rotate=(ids,keepLead)=>{
 for(let i=0;i<80;i++){
  const deck=keepLead?[ids[0],...shuffled(ids.slice(1))]:shuffled(ids)
  if(!/0000|1111|^01010101$|^10101010$/.test(deck.map(answer).join(''))&&
      (keepLead||deck[0]!==ids[0]))return deck
 }
 // Deterministic fall-back for repeated random values.
 const first=keepLead?ids[0]:ids[1]
 const sides=[0,1].map(v=>ids.filter(id=>id!==first&&answer(id)===v))
 // Match the actual number of each decision. A forced alternation
 // would give away the next answer if randomness is unavailable.
 for(let mask=0;mask<128;mask++){
  const tail=mask.toString(2).padStart(7,'0')
  if(tail.split('1').length-1!==sides[1].length)continue
  if(/0000|1111|^01010101$|^10101010$/.test(answer(first)+tail))continue
  return [first,...[...tail].map(side=>sides[side].shift())]
 }
 throw Error('Unbalanced edition')
}
const blank=deck=>({deck,queue:order(),first:[],picks:[],at:0,previous:null})
export const startBook=(issue=1)=>({version:2,issue,shelf:{},...blank(rotate(issues[issue-1].map(q=>q.id),true))})
export function stored(g,number){
 if(number===issueOf(g))return g
 return g.shelf?.[number]??null
}
export function turn(g,issue){
 if(!integer(issue,0,issues.length)||issue===issueOf(g)||issue===0&&!stored(g,0))return g
 const shelf={...g.shelf,[issueOf(g)]:record(g)}
 const page=shelf[issue]||record(startBook(issue))
 delete shelf[issue]
 return {version:2,issue,shelf,...page}
}
export function resetIssue(g){
 const next=blank(g.deck.slice())
 if(g.version===1)return {version:1,...core(next)}
 return {...g,...next}
}
const marks=x=>Array.isArray(x)&&x.every(v=>v===0||v===1)
function goodRecord(page,issue){
 if(!exact(page,['deck','queue','first','picks','at','previous']))return false
 const {deck,first,picks,queue,at,previous}=page
 if(!Array.isArray(deck)||deck.length!==count||new Set(deck).size!==count)return false
 if(issue===0){
  if(!validRound({version:1,...core(page)}))return false
 }else if(![issues,earlierIssues].some(book=>book[issue-1].every(q=>deck.includes(q.id))))return false
 if(!marks(first)||![0,count].includes(first.length)||!marks(picks))return false
 if(!Array.isArray(queue)||!integer(queue.length,1,count)||!integer(at,0,queue.length))return false
 if(!integer(picks.length,at,Math.min(at+1,queue.length)))return false
 if(new Set(queue).size!==queue.length||!queue.every(i=>integer(i,0,count-1)))return false
 if(first.length?!queue.every(i=>first[i]!==answer(deck[i])):queue.length!==count||queue.some((x,i)=>x!==i))return false
 if(previous===null)return true
 if(!exact(previous,['first','cleared'])||![previous.first,previous.cleared].every(v=>marks(v)&&v.length===count))return false
 return previous.first.every((pick,i)=>pick!==answer(deck[i])||previous.cleared[i]===1)
}
export function validBook(g){
 if(g?.version===1)return validRound(g)
 if(!exact(g,['version','issue','shelf','deck','queue','first','picks','at','previous'])||g.version!==2||!integer(g.issue,0,issues.length))return false
 if(!g.shelf||typeof g.shelf!=='object'||Array.isArray(g.shelf)||Object.keys(g.shelf).length>issues.length)return false
 return goodRecord(record(g),g.issue)&&Object.entries(g.shelf).every(([key,page])=>{
  const n=Number(key)
  return String(n)===key&&integer(n,0,issues.length)&&n!==g.issue&&goodRecord(page,n)
 })
}
// Preserve first-ever decisions when practising a completed issue again.
// Corrected items remain credited even if a later practice mark is wrong.
export function history(g){
 const current=g.first.length?g.first:g.picks
 const first=g.previous?.first??current
 const cleared=order().map(i=>{
  const q=g.queue.indexOf(i)
  return +(!!g.previous?.cleared[i]||current[i]===answer(g.deck[i])||
   (g.first.length>0&&(q<0||g.picks[q]===answer(g.deck[i]))))
 })
 return {first,cleared}
}
export function replay(g){
 if(!done(g))return g
 const deck=rotate(g.deck,false),{first,cleared}=history(g)
 const adapt=marks=>deck.map(id=>marks[g.deck.indexOf(id)])
 return {version:2,issue:issueOf(g),shelf:g.shelf||{},...blank(deck),previous:{first:adapt(first),cleared:adapt(cleared)}}
}
export function stats(g){
 if(!g)return {read:0,right:0,fixed:0,finished:false,clear:false}
 const {first,cleared}=history(g)
 const right=first.filter((pick,i)=>pick===answer(g.deck[i])).length
 const fixed=cleared.reduce((a,b)=>a+b,0)-right
 const finished=Boolean(g.previous||g.first.length||done(g))
 return {read:first.length,right,fixed,finished,clear:finished&&right+fixed===count}
}
export function tally(g){
 const pages=issues.map((_,i)=>stats(stored(g,i+1)))
 const sum=key=>pages.reduce((all,row)=>all+Number(row[key]),0)
 return {pages,read:sum('read'),right:sum('right'),fixed:sum('fixed'),finished:sum('finished'),clear:sum('clear')}
}
