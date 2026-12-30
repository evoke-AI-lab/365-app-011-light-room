import {exact,integer} from './work.mjs'
import {startBook,validBook} from './pressbook.mjs'
// Baseline files from the earlier edition have no story identifier. A zero
// baseline cannot distinguish them from a repaired story about the weather.
const legacyBaseline={title:['香港每日平均堆填的都市固體廢物','Daily municipal solid waste to landfills'],unit:['公噸／日','tonnes/day'],label:['2023','2024'],values:[10884,10510],base:10000,source:['環境保護署 · 2024 固體廢物統計','EPD · Waste statistics 2024'],links:[['2024','https://www.info.gov.hk/gia/general/202512/22/P2025122200312.htm']]}
const weather={title:['天文台總部每年的酷熱日數','Very hot days at HKO each year'],unit:['日','days'],label:['2020','2021','2022','2023','2024','2025'],values:[47,54,52,54,52,53],source:['香港天文台 · 每日最高氣溫達 33°C 或以上','HKO · daily maximum at least 33°C'],links:[['2020–22','https://www.hko.gov.hk/tc/dhkovoice/files/speech20230323c.pdf#page=12'],['2023','https://www.hko.gov.hk/en/wxinfo/pastwx/2023/ywx2023.htm'],['2024','https://www.hko.gov.hk/en/education/friends_hko/e-newsletter/vol96/2024_wx_review.html'],['2025','https://www.hko.gov.hk/en/abouthko/files/hko2025e_Final.pdf']]}
const hotDays={...weather,label:weather.label.slice(3,5),values:weather.values.slice(3,5),links:weather.links.slice(1),base:49}
export const data=[
 hotDays,
 {title:['全年訪港旅客人次 · 初步數字','Visitor arrivals · provisional'],unit:['百萬人次','million arrivals'],label:['2023','2025'],values:[34,49.9],source:['香港旅遊發展局 · 2023、2025 全年初步數字','HKTB · 2023 and 2025 provisional results'],links:[['2023','https://www.discoverhongkong.com/content/dam/dhk/intl/corporate/newsroom/press-release/hktb/2024/01-2023-Full-Year-Arrivals-E.pdf'],['2025','https://www.discoverhongkong.com/content/dam/dhk/intl/corporate/newsroom/press-release/hktb/2026/01-2025-Full-Year-Visitor-Arrivals-E.pdf']]},
 weather
]
export const isHot=(s,i)=>i===0&&s?.story==='hko-2023-24'
const fresh=(i,hot)=>({custom:null,base:i===0?(hot?hotDays:legacyBaseline).base:0,area:false,first:i===2?3:0,last:i===2?4:1,vote:-1,choice:-1,blind:-1,stage:0,headline:'',why:'',memo:'',...(hot?{story:'hko-2023-24',lead:''}:{})})
export const initial=i=>i===3?startBook():fresh(i,i===0)
export function dataset(s,i){
 const a=s.custom
 return !a?(i===0&&!isHot(s,i)?legacyBaseline:data[i]):{...a,unit:[a.unit,a.unit],title:[a.title,a.title],source:[a.source,a.source],links:[]}
}
export function repair(s,i){
 return {...s,area:i===1,first:0,last:dataset(s,i).values.length-1,base:0}
}
export function pct(n){
 if(n!==0&&Math.abs(n)<.05)return (n<0?'−':'+')+Math.abs(n).toFixed(1-Math.floor(Math.log10(Math.abs(n)))).replace(/0+$/,'')+'%'
 return (n>0?'+':'')+Number(n.toFixed(1))+'%'
}
export const num=n=>n.toLocaleString('en-US',{maximumFractionDigits:2})
export const ratio=n=>Number(n.toFixed(n<.1?4:3)).toString()
export function inspect(s,i){
 const {values}=dataset(s,i),a=values[0],z=values.at(-1)
 const actual=(z/a-1)*100
 const shown=i===0?((z-s.base)/(a-s.base)-1)*100:i===1?((z/a)**(s.area?1:2)-1)*100:(values[s.last]/values[s.first]-1)*100
 const fair=i===0?s.base===0:i===1?s.area:s.first===0&&s.last===values.length-1
 return {actual,shown,values,fair,first:s.first,last:s.last}
}
export const maxBase=values=>Math.max(0,Math.ceil(Math.min(...values))-1)
export function distorted(s,i){
 const a=dataset(s,i),size=a.label.length
 const start=i===2?size-3:0
 return {...s,area:false,base:i===0?(s.custom?Math.floor(Math.min(...a.values)*.9):a.base):0,first:start,last:i===2?size-2:1}
}
function cleanText(x,max,optional=false){return typeof x==='string'&&x.length<=max&&(optional||x.trim().length>0)&&!/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/.test(x)}
function customOK(x,i){
 if(x===null)return true
 return exact(x,['title','unit','source','label','values'])&&cleanText(x.title,50)&&cleanText(x.unit,16)&&cleanText(x.source,78)&&Array.isArray(x.label)&&
 (i===2?integer(x.label.length,4,8):x.label.length===2)&&x.label.every(k=>cleanText(k,9))&&new Set(x.label.map(q=>q.trim())).size===x.label.length&&Array.isArray(x.values)&&x.label.length===x.values.length&&x.values.every(n=>Number.isFinite(n)&&n>=1&&n<=999999&&Math.round(n*100)/100===n)&&
 Math.max(...x.values)<=Math.min(...x.values)*12&&(i!==0||Math.min(...x.values)>=2)
}
// Earlier notebooks may predate the evidence choice and the blind review.
export function valid(s,i=0){
 if(i===3)return validBook(s)
 const hot=isHot(s,i)
 if(hot&&(s.custom!==null||!cleanText(s.lead,70,true)))return false
 const keys=Object.keys(fresh(i,hot)).filter(k=>!['choice','blind'].includes(k)||s&&Object.hasOwn(s,k))
 if(!exact(s,keys)||!customOK(s.custom,i))return false
 const v=dataset(s,i).values
 return !!(integer(s.base,0,i===0?maxBase(v):0)&&typeof s.area==='boolean'&&(!s.area||i===1)&&integer(s.first,0,v.length-2)&&integer(s.last,s.first+1,v.length-1)
 &&(!Object.hasOwn(s,'blind')||integer(s.blind,-1,2))
 &&integer(s.vote,-1,2)&&(!Object.hasOwn(s,'choice')||integer(s.choice,-1,i===2?v.length-1:2))&&integer(s.stage,0,2)&&(s.stage===0||s.vote>=0)&&(s.stage!==2||inspect(s,i).fair)
 &&cleanText(s.headline,70,true)&&cleanText(s.why,260,true)&&cleanText(s.memo,170,true))
}
export function exerciseCopy(s,i){
 // Only the question and the chosen dataset belong in a challenge.
 return distorted({...fresh(i,isHot(s,i)),custom:s.custom},i)
}
export function parseSet(i,title,unit,source,raw){
 for(const [field,value,max] of [['title',title,50],['unit',unit,16],['source',source,78]]){
  if(!cleanText(value.trim(),max))return {error:field}
 }
 const rows=raw.trim().split(/\r?\n/).map(x=>x.split(/[,，\t]/).map(p=>p.trim()))
 if(i===2?!integer(rows.length,4,8):rows.length!==2)return {error:'rows'}
 const label=[],values=[]
 for(const [k,cells] of rows.entries()){
  const row=k+1,[key,value]=cells
  if(cells.length!==2)return {error:'columns',row}
  if(!cleanText(key,9))return {error:'label',row}
  if(label.includes(key))return {error:'duplicate',row}
  if(!/^\d+(\.\d{1,2})?$/.test(value)||+value<(i===0?2:1)||+value>999999)return {error:'number',row}
  label.push(key);values.push(+value)
 }
 if(Math.max(...values)>Math.min(...values)*12)return {error:'ratio'}
 const custom={title:title.trim(),unit:unit.trim(),source:source.trim(),label,values}
 const state=distorted({...fresh(i,false),custom},i)
 return valid(state,i)?{state}:{error:'columns'}
}
export function loadSet(s,i,title,unit,source,raw){
 return parseSet(i,title,unit,source,raw).state??null
}
export function measurements(s,i){
 const {values:v}=dataset(s,i),first=v[0],last=v.at(-1)
 const diameter=(last/first)**(s.area?.5:1),area=diameter**2
 const display=i===0?v.map(n=>Math.round((n-s.base)*100)/100):i===1?[1,area]:[v[s.first],v[s.last]]
 const pair=i===2&&s.choice>=0&&s.choice<v.length-1?[s.choice,s.choice+1]:[0,v.length-1]
 return {source:[first,last],display,delta:Math.round((last-first)*100)/100,diameter,area,pair}
}
// A flat interval, as well as a rise, disproves a claim of strictly falling counts.
export function answer(s,i){
 if(!(s.choice>=0))return null
 if(i!==2)return s.choice===(i===0?1:2)
 const {values:v}=dataset(s,i)
 return s.choice===v.length-1?v.every((n,k)=>!k||n<v[k-1]):v[s.choice+1]>=v[s.choice]
}
