import {isHot,inspect,dataset,pct,repair,num,measurements,ratio,exerciseCopy} from './profile.mjs'
import {citation,scope} from './evidence.mjs'
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[c]))
const ink='#193649',red='#b33720',teal='#006c66'
function tag(x,y,label,size=20,color=ink,weight=700,anchor='middle',space=0,rotate=0){
 const width=Array.from(String(label)).reduce((n,c)=>n+(/[^\x00-\x7F]/.test(c)?1:/[., ]/.test(c)?.33:.69),0)*size
 const fit=space&&width>space?' textLength="'+space+'" lengthAdjust="spacingAndGlyphs"':''
 const transform=rotate?' transform="rotate('+rotate+' '+x+' '+y+')"':''
 return `<text x="${x}" y="${y}" text-anchor="${anchor}" fill="${color}" font-weight="${weight}" font-size="${size}"${fit}${transform}>${esc(label)}</text>`
}
function tick(span){
 const raw=span/4,granularity=Math.max(.01,10**Math.floor(Math.log10(raw||1))/2)
 return Math.round(Math.ceil(raw/granularity)*granularity*100)/100
}
const lin=(x,y,w,z,stroke='#bcbbb1',dash='',thickness=1.6)=>`<path d="M${x} ${y}L${w} ${z}" fill="none" stroke="${stroke}" stroke-width="${thickness}" stroke-dasharray="${dash}"/>`

// Use a second, genuinely reflowed figure in a narrow paper column. The PNG,
// worksheet and accessible descriptions always come from the same geometry.
function needsKey(s,i){
 if(i!==2||!s.custom)return false
 const count=s.last-s.first+1
 return count>3&&s.custom.label.some((label,k)=>label.length>5||num(s.custom.values[k]).length>5||/[^\x00-\x7F]/.test(label)&&label.length>3)
}
export function plots(s,i,t,key='proof',evidence=[]){
 const legend=needsKey(s,i)?'<ol class="cd-key">'+s.custom.label.slice(s.first,s.last+1).map((name,k)=>'<li><b>'+(k+1)+'</b><span>'+esc(name)+'</span><strong>'+num(s.custom.values[k+s.first])+'</strong></li>').join('')+'</ol>':''
 return chart(s,i,t,key,false,evidence)+chart(s,i,t,key+'Mini',true,evidence)+legend
}
export function chart(s,i,t,key='proof',slim=false,evidence=[]){
 const a=dataset(s,i),{label,values:v}=a,{fair}=inspect(s,i),m=measurements(s,i)
 // Use the full width of the front page on narrow screens. The editor and exported art keep their original scale.
 const headline=key==='wireMini'&&slim&&i===0,front=key==='wire'&&!slim&&i===0
 const size=slim?384:740,height=headline?174:slim?268:front?404:350,dx=headline?22:slim?16:front?29:22,large=headline?25:slim?19:front?33:25
 const widthLimit=slim?90:144
 // A highlighter stripe is drawn behind the evidence only after a stamp.
 function mark(x,y,j,size){
  if(!evidence.includes(j))return ''
  const w=(num(v[j]).length*.64+.65)*size
  return `<rect data-evidence="${j}" x="${x-w/2}" y="${y-size*.86}" width="${w}" height="${size*1.04}" rx="3" fill="#ffd963" transform="rotate(-3 ${x} ${y})"/>`
 }
 let low=height-(slim?38:52),high=headline?27:slim?38:front?76:54,content='',caption=''
 let left=slim?66:108,right=size-(slim?12:34)
 const grid=(origin,step)=>{
  for(let k=0;k<=4;k++){
   const y=low-(low-high)*k/4,cut=!k&&i===0&&s.base>0
   content+=lin(left,y,right,y,k?'#b8b8ae':cut?red:ink,k?'5 5':'',k?1.3:2.5)
   content+=tag(left-8,y+dx*.32,num(origin+step*k),dx-1,cut?red:ink,cut?790:510,'end',left-11)
  }
 }
 if(i===0){
  const step=tick(Math.max(...v)-s.base)
  if(num(s.base+step*4).length>6)left=widthLimit
  const project=n=>low-(n-s.base)/(step*4)*(low-high)
  grid(s.base,step)
  const half=(right-left)*.132
  for(const [j,p] of [.25,.75].entries()){
    const x=left+(right-left)*p,h=low-project(v[j]),y=low-h
    content+=`<g><rect x="${x-half}" y="${y}" width="${2*half}" height="${h}" fill="${j?red:ink}"/><rect x="${x-half}" y="${y}" width="${2*half}" height="${h}" fill="url(#${key}stripes)"/></g>`
    content+=mark(x,y-10,j,large)+tag(x,y-10,num(v[j]),large,ink,770,'middle',(right-left)*.46)+tag(x,low+dx+8,label[j],dx,ink,690,'middle',(right-left)*.46)
    if(s.stage===1&&h>=dx+15){
     const x0=x-half+7
     content+=lin(x0,y+4,x0,low-4,'white','',1.8)+lin(x0-3,y+4,x0+3,y+4,'white')+lin(x0-3,low-4,x0+3,low-4,'white')
     content+=tag(x+4,low-h/2+dx*.32,num(m.display[j]),dx,'white',740,'middle',2*half-18)
    }
  }
  if(s.base){
   const x=left+(right-left)/2
   content+=`<path d="M${x-12} ${low-1}h24" stroke="#fff9eb" stroke-width="6"/><path d="M${x-9} ${low+5}l7 -10m-1 10l7 -10" stroke="${red}" stroke-width="3"/>`
  }
  caption=t('縱軸起點為 ','Axis starts at ')+num(s.base)
 }else if(i===1){
  const max=Math.max(...v),R=slim?78:116
  const middle=slim?low-14:low-9
  for(const [j,p] of [.255,.745].entries()){
   const x=size*p,r=R*(v[j]/max)**(s.area?.5:1),y=middle-r
   content+=`<circle cx="${x}" cy="${y}" r="${r}" fill="${j?red:ink}"/><circle cx="${x}" cy="${y}" r="${r}" fill="url(#${key}dots)"/>`
   if(r>=32&&!s.custom)content+=`<path d="M-45 -2l33-8 22-38h10l-7 37 29 3 9-13h7l-3 20 3 20h-7l-9-12-29 1 7 39h-10l-22-39-33-9z" fill="#fff7de" transform="translate(${x} ${y-(s.stage===1?r*.35:0)}) scale(${r/(s.stage===1?178:118)}) rotate(165)"/>`
   if(s.stage===1){
    content+=lin(x-r,y,x+r,y,'#fffbee','5 3',2.5)
    if(r>42)content+=tag(x,y+dx+2,'×'+(j?ratio(m.diameter):'1'),dx-1,'white',740,'middle',r*1.5)
   }
   content+=mark(x,middle-r*2-10,j,large)+tag(x,middle-r*2-10,num(v[j]),large,ink,770,'middle',size*.45)+tag(x,low+dx+6,label[j],dx,ink,690,'middle',size*.45)
  }
  content+=lin(14,low,size-14,low,ink)
  caption=s.area?t('圓面積與數值成正比','Area proportional to value'):t('直徑與數值成正比','Diameter proportional to value')
 }else{
  const min=Math.min(...v),max=Math.max(...v)
  const margin=Math.max(max===min?min*.05:(max-min)/6,.01)
  const origin=Math.max(0,Math.floor((min-margin)*(margin>=1?1:100))/(margin>=1?1:100))
  const step=s.custom?tick(max-origin):Math.ceil((max-origin)/4)
  const numbered=slim&&needsKey(s,i)
  const shown=Array.from({length:s.last-s.first+1},(_,k)=>s.first+k)
  const wide=shown.some(j=>label[j].length>5||/[^\x00-\x7F]/.test(label[j])&&label[j].length>3)
  const dense=shown.length>5&&(wide||slim||shown.some(j=>num(v[j]).length>6))
  const slant=!numbered&&wide&&shown.length>3
  if(slant)low-=slim?64:88
  if(dense)high+=dx
  if(num(origin+step*4).length>6)left=widthLimit
  const endPad=slim?25:48
  const start=left+(num(v[s.first]).length>3&&!numbered?endPad:slant?endPad*.7:14),end=size-endPad
  const space=(end-start)/(s.last-s.first)
  const xx=j=>start+(j-s.first)*space,yy=j=>low-(v[j]-origin)/(step*4)*(low-high)
  grid(origin,step)
  const picked=s.choice>=0&&s.choice<v.length-1&&s.stage!==0
  content+=`<polyline points="${shown.map(j=>[xx(j),yy(j)].join(',')).join(' ')}" fill="none" stroke="${fair?teal:red}" stroke-width="${slim?4:6}" stroke-linejoin="round"/>`
  if(picked&&s.choice>=s.first&&s.choice+1<=s.last){
   content+=lin(xx(s.choice),yy(s.choice),xx(s.choice+1),yy(s.choice+1),'#ffcf53','',slim?9:12)
   content+=lin(xx(s.choice),yy(s.choice),xx(s.choice+1),yy(s.choice+1),ink,'',slim?3:4)
  }
  for(const j of shown){
   const x=xx(j),y=yy(j),hit=picked&&m.pair.includes(j)
   if(hit)content+=`<circle cx="${x}" cy="${y}" r="${slim?9:13}" fill="#ffd266" stroke="${ink}" stroke-width="2"/>`
   content+=`<circle cx="${x}" cy="${y}" r="${slim?5:8}" fill="${ink}" stroke="#fffcf0" stroke-width="2"/>`
   const fit=Math.min(space*.94,endPad*1.9)
   const valSize=dense?dx-2:dx+1
   const ly=y-(slim?11:17)
   if(!numbered)content+=mark(x,ly,j,valSize)+`<g stroke="${evidence.includes(j)?'#ffd963':'#fff9ea'}" stroke-width="4" paint-order="stroke">${tag(x,ly,num(v[j]),valSize,ink,740,'middle',fit)}</g>`
   content+=tag(x,low+dx+5,numbered?j-s.first+1:label[j],slim?16:19,ink,hit?860:600,slant?'end':'middle',slant?(slim?89:107):fit,slant?-57:0)
  }
  caption=t('圖中顯示 ','Showing ')+shown.length+' / '+v.length+t(' 期',' periods')
 }
 const alt=[t(...a.title),t(...a.unit),caption,label.map((x,j)=>x+' '+num(v[j])).slice(s.first,s.last+1).join(', ')].join(' · ')
 return `<svg class="cd-chart ${slim?'cd-slim':'cd-wide'}" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${height}" role="img" aria-label="${esc(alt)}" font-family="-apple-system,system-ui,PingFang HK,sans-serif"><defs><pattern id="${key}dots" width="8" height="8" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.5" fill="#fff" fill-opacity=".24"/></pattern><pattern id="${key}stripes" width="12" height="12" patternUnits="userSpaceOnUse"><path d="M0 0 12 12M-1 11l2 2m10-14 2 2" fill="none" stroke="white" stroke-opacity=".13" stroke-width="3"/></pattern></defs>${content}</svg>`
}
export function banner(){
 return '<svg width="115" height="40" viewBox="0 0 115 40" aria-hidden="true"><g fill="#173b4b"><path d="M0 38V21h15v8h5V18h7V9h4V4h2v6h3v25h9V23h4V16h9V4h4v12h4v15h8v-7h5v8h6V20h9V9h7v22h6v-5h6v12Z"/><path d="M31 2h1v8h-1Z"/></g><path d="M6 25v9m6-9v9m47-10v10m-5-10v10m-24-9v9" stroke="#ffe6b8" stroke-dasharray="2 2" stroke-width="3"/><circle cx="82" cy="10" r="9" fill="#c3391c"/></svg>'
}
export function hypothesis(s,i,t){
 if(isHot(s,i))return t('酷熱日真的少了四成？','Did very hot days fall by 40%?')
 if(s.custom)return t('這幅圖能交代完整的變化嗎？','Does this chart tell the whole story?')
 return [t('堆填量大減四成？','Landfill waste down 40%?'),t('訪港人次翻了一倍？','Twice as many arrivals?'),t('酷熱日數逐年減少？','Fewer hot days every year?')][i]
}
export function report(s,i,t){
 const r=inspect(s,i),a=dataset(s,i)
 const values=a.values,first=values[0],last=values.at(-1)
 const raw=t('原數變化','Actual change')+' '+pct(r.actual)
 const visual=[t('棒長變化','Bar length'),t('面積變化','Disc area'),r.fair?t('全期變化','Full span'):t('所選時段','Selected span')][i]+' '+pct(r.shown)
 const eq=t('首尾相差 ','Difference ')+num(Math.abs(last-first))+' '+t(...a.unit)
 const sequence=a.label.map((v,k)=>v+' · '+num(values[k])).join('　')
 return {raw,visual,eq,sequence,values,first,last}
}
export function textRows(str,width,cap){
 const tokens=String(str).trim().replace(/\s+/gu,' ').match(/酷熱日數?|天文台總部|百分點|[+-]?\d+(?:[,.]\d+)*(?:[%％]| ?(?:公噸|公斤|人次|年|月|日|次|個|倍))?|[a-z]+(?:[’'\-][a-z]+)*|./giu)||[]
 const words=[]
 for(const v of tokens){
  if(words.length&&(/^[，。、：；！？…」》）·,.!?:;%％]/u.test(v)||/[「（《]$/u.test(words.at(-1))))words[words.length-1]+=v
  else words.push(v)
 }
 const rows=[]
 let line=''
 for(const token of words){
  const parts=width(token)>cap?token.split(/( )/).flatMap(x=>width(x)>cap?Array.from(x):[x]):[token]
  for(const v of parts){
   if(line&&width(line+v)>cap){rows.push(line.trimEnd());line=''}
   if(line||v.trim())line+=v
  }
 }
 if(line)rows.push(line.trimEnd())
 return rows
}
export async function newsImage(s,i,t,answer){
 const made=answer==='chart',a=dataset(s,i),q=answer?{...repair(s,i),stage:2}:exerciseCopy(s,i),r=report(q,i,t)
 const canvas=document.createElement('canvas')
 canvas.width=1080;canvas.height=1350
 const g=canvas.getContext('2d')
 const drawing=chart(q,i,t,'canvas')
 const image=new Image()
 image.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(drawing)
 await image.decode()
 g.fillStyle='#fcf7e9';g.fillRect(0,0,1080,1350)
 const stripe=(y,h=3)=>{g.fillStyle=ink;g.fillRect(53,y,974,h)}
 const line=(str,y,size,color=ink,max=990,x=57,w=710)=>{
  g.fillStyle=color;g.font=w+' '+size+'px -apple-system,system-ui,"PingFang HK",sans-serif'
  g.fillText(str,x,y,max)
 }
 const para=(str,y,size,n,width=954,color=ink,center=false)=>{
  let rows=[]
  const maxHeight=n*size*1.32,measure=z=>g.measureText(z).width
  for(let pt=size;pt>=15;pt--){
   g.font='650 '+pt+'px -apple-system,system-ui,"PingFang HK",sans-serif'
   const full=textRows(str,measure,width)
   const budget=Math.floor(maxHeight/(pt*1.32))
   if(full.length>budget&&pt>15)continue
   let best=full
   if(full.length>1){
    for(let test=width-23;test>width*.52;test-=23){
     const trial=textRows(str,measure,test)
     if(trial.length>full.length)break
     if(Math.min(...trial.map(measure))>Math.min(...best.map(measure)))best=trial
    }
   }
   rows=best
   const offset=center?(maxHeight-rows.length*pt*1.32)/2:0
   rows.forEach((v,i)=>line(v,y+offset+i*pt*1.32,pt,color,width,58,650))
   break
  }
 }
 stripe(52,7);line(t('數據新聞編輯室','THE CHART DESK'),119,48)
 line(made?t('自訂資料 · 待核實','CONTRIBUTED DATA'):answer?t('學生修訂稿 · 待覆核','STUDENT REVISION'):t('查核挑戰 · 請勿當作事實','CLAIM TO CHECK'),115,29,red,420,608)
 stripe(144)
 para(made?t(...a.title):answer?q.headline:hypothesis(q,i,t),200,52,3,954,ink,true)
 para((made?[t('棒形圖','Bars'),t('按面積繪製','Scaled by area'),t('按輸入次序連線','Connected in row order')][i]:t(...a.title))+' · '+t(...a.unit),379,28,2,960,teal,true)
 g.drawImage(image,45,448,990,468)
 stripe(925)
 if(answer){
  line((i===2?t('全期 · ','Full span · '):'')+r.eq+'   /   '+r.raw,969,30,teal,960)
  const note=made?scope(s,i,t):q.why,shown=citation(q,i,t),cited=note.includes(shown)
  if(!cited)line(t('數據　','Evidence · ')+shown,1011,27,ink,960)
  para(note,cited?1024:1061,29,cited?5:4)
 }else{
  line(t('哪裏有疑點？','What would you check?'),990,39,red)
  para(isHot(q,i)?t('你會讓這個標題刊登嗎？從圖中找出一項證據，說明理由。','Would you publish this headline? Use one piece of evidence from the chart to explain why.'):[t('找出縱軸的第一個數。棒的長度和原數的變化率是否相同？','Read the lowest number on the axis. Are the bar and value changes equal?'),t('比較圓的直徑和面積。哪一個應該跟數據成比例？','Compare diameters and areas. Which one should represent the numbers?'),t('哪些時期沒有顯示？要補回甚麼資料？','Which periods are missing? What else do you need?')][i],1065,35,3)
 }
 stripe(1222)
 para((s.custom?t('自訂來源　','Contributed source · '):t('來源　','Source · '))+t(...a.source),1256,23,2)
 line('DD365   011     /     '+t('學習用 · 請查閱原始資料','Student work · verify original source'),1320,22,red)
 return new Promise((resolve,reject)=>canvas.toBlob(v=>v?resolve(v):reject(Error()),'image/png'))
}
