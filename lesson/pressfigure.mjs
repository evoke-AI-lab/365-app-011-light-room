// A compact press proof. All data, including unknown cells and source notes,
// are printed before a decision. Only the marked cells change after it.
const read=(v,t)=>t(...v)
const key=(i,on)=>on.includes(i)?' data-evidence="'+i+'"':''
const cleanNumber=value=>{
 if(typeof value==='number')return value
 if(/^\d+\/\d+$/.test(value)){
  const [x,y]=value.split('/').map(Number)
  return 100*x/y
 }
 return null
}
const common=new Set(['1.8','1.13','3.6','4.3','4.6','7.0','7.1','7.2','7.3','7.4','7.8','7.10','7.11','7.13','8.8','8.13','9.5','9.6','9.11','9.12','10.8','10.14'])
function typeset(q,t,e,on){
 const ratios=q.values.flat().every(x=>/^\d+\/\d+$/.test(x))
 const shared=!q.story&&common.has(q.level+'.'+q.lens)
 const scale=ratios?100:shared?Math.max(...q.values.flat()):0
 const max=q.columns.length
 const caption=q.columns.map(c=>'<th scope="col">'+e(read(c,t))+'</th>').join('')
 const rows=q.values.map((row,j)=>{
  const name='<th scope="row">'+e(read(q.labels[j],t))+'</th>'
  return '<tr>'+name+row.map((cell,i)=>{
   const idx=j*max+i,value=cleanNumber(cell)
   const ratio=q.style&&['bands','score','ratio'].includes(q.style)&&i===0&&row[1]
   const percent=ratio?100*cell/row[1]:0
   const strip=scale>0&&value!==null?'<i aria-hidden="true"><s style="width:'+100*value/scale+'%"></s></i>':ratio?'<i aria-hidden="true" class="dispatch-proportion"><s style="width:'+percent+'%"></s></i>':''
   return '<td><b data-cell="'+idx+'"'+key(idx,on)+'>'+e(cell)+'</b>'+strip+'</td>'
  }).join('')+'</tr>'
 }).join('')
 const label=!q.story&&q.level===4&&q.lens===11?t('分鐘','Min'):t('項目','Item')
 return '<table class="wire-grid'+(q.story?' wire-events wire-'+(q.style||q.story.section)+' rows-'+q.values.length:'')+'" aria-label="'+e(read(q.title,t))+'"><thead><tr><th scope="col">'+label+'</th>'+caption+'</tr></thead><tbody>'+rows+'</tbody></table>'
}

function vector(q,t,e,on){
 const {plot,values:v,labels}=q
 const count=v.length
 const all=read(q.title,t)+' · '+labels.map((name,i)=>read(name,t)+' '+(Array.isArray(v[i])?v[i].join('–'):v[i])).join(', ')
 const caption=(x,y,value,size=16,anch='middle',room=0,i=-1)=>{
  const active=i!==-1&&on.includes(i)
  const width=Array.from(String(value)).reduce((n,c)=>n+(/[^\x00-\x7F]/.test(c)?1:/[., ]/.test(c)?.34:.61),0)*size
  const w=room&&width>room?room:width
  const fit=w===width?'':' textLength="'+w+'" lengthAdjust="spacingAndGlyphs"'
  const fill=active?'#fff':'#211c16'
  const left=x-(anch==='middle'?w/2:anch==='end'?w:0)
  const mark=active?'<rect'+key(i,on)+' x="'+(left-4)+'" y="'+(y-size*.88)+'" width="'+(w+8)+'" height="'+(size*1.16)+'" fill="#161513" rx="2"/>':''
  return mark+'<text x="'+x+'" y="'+y+'" text-anchor="'+anch+'" font-size="'+size+'" fill="'+fill+'" font-weight="'+(i===-1?580:810)+'"'+fit+(i===-1?'':' data-cell="'+i+'"')+'>'+e(value)+'</text>'
 }
 const line=(x,y,X,Y,faint=false)=>'<path d="M'+x+' '+y+'L'+X+' '+Y+'" stroke="'+(faint?'#958f82':'#241e19')+'" stroke-width="'+(faint?'1.05':'1.8')+'"'+(faint?' stroke-dasharray="4 4"':'')+'/>'
 const bar=(x,y,w,h,fill)=>'<rect x="'+x+'" y="'+y+'" width="'+Math.max(0,w)+'" height="'+h+'" fill="'+fill+'"/>'
 const named=i=>read(labels[i],t)
 let shape='',height=210
 const dark='#2a251f',pale='#bdb4a2'
 const max=Math.max(...v.flat())
 if(plot==='row'){
  const step=168/count
  for(let i=0;i<count;i++){
   const y=15+step*(i+.5),w=235*v[i]/max
   shape+=caption(78,y+6,named(i),17,'end',73)+bar(90,y-13,w,25,i%2?'#746e63':dark)+caption(101+w,y+7,v[i],19,'start',44,i)
  }
  shape+=line(90,17,90,181)+caption(90,201,0,14)
 }else if(plot==='share'){
  const total=v.reduce((a,b)=>a+b,0)
  const paint=[dark,'url(#gazette-lines)',pale]
  let left=13
  shape+='<defs><pattern id="gazette-lines" width="6" height="6" patternUnits="userSpaceOnUse"><path d="M-1 1l2 -2M0 6l6 -6M5 7l2 -2" stroke="#454035" stroke-width="2"/></pattern></defs>'
  for(let i=0;i<count;i++){
   const w=358*v[i]/total,mid=left+w/2
   shape+=bar(left,48,w,64,paint[i])+line(left,48,left,112)+line(mid,115,mid,130)
   shape+=caption(mid,153,named(i),16,'middle',w-3)+caption(mid,179,v[i],20,'middle',w-5,i)
   left+=w
  }
  shape+=line(371,48,371,112)+line(13,48,371,48)+line(13,112,371,112)
  shape+=caption(13,33,'0%',14,'start')+caption(371,33,'100%',14,'end')
 }else if(plot==='span'){
  const min=Math.min(...v.flat()),spread=max-min
  const x=value=>108+234*(value-min)/spread
  for(let i=0;i<count;i++){
   const y=62+88*i,a=x(v[i][0]),b=x(v[i][1])
   shape+=caption(86,y+6,named(i),17,'end',80)+line(98,y,357,y,true)
   shape+=bar(a,y-5,b-a,10,i?dark:'#756e5f')+bar(a-2,y-12,4,24,dark)+bar(b-2,y-12,4,24,dark)
   shape+=caption(a,y-17,v[i][0],19,'middle',42,2*i)+caption(b,y-17,v[i][1],19,'middle',42,2*i+1)
  }
 }else{
  const left=42,right=378,high=33,low=171
  const scale=Math.ceil(max/2)*2||2
  const y=value=>low-value/scale*(low-high)
  const step=(right-left)/count
  const x=i=>left+(i+.5)*step
  for(const tick of [0,scale/2,scale]){
   shape+=line(left,y(tick),right,y(tick),!!tick)+caption(left-7,y(tick)+5,tick,15,'end',34)
  }
  if(plot==='line')shape+='<polyline points="'+v.map((n,i)=>x(i)+','+y(n)).join(' ')+'" fill="none" stroke="'+dark+'" stroke-width="3"/>'
  for(let i=0;i<count;i++){
   const y0=y(v[i]),cx=x(i)
   if(['line','dot','scatter'].includes(plot)){
    if(plot==='dot')shape+=line(cx,y0,cx,low,true)
    shape+='<circle cx="'+cx+'" cy="'+y0+'" r="5.5" fill="'+dark+'"/>'
   }else{
    const w=Math.min(66,step*.54)
    shape+=bar(cx-w/2,y0,w,low-y0,plot==='column'&&i%2?'#6b6458':dark)
   }
   shape+=caption(cx,y0-11,v[i],19,'middle',step-8,i)+caption(cx,197,named(i),16,'middle',step-3)
  }
 }
 return '<svg aria-label="'+e(all)+'" role="img" class="cd-chart wire-chart" viewBox="0 0 384 '+height+'" xmlns="http://www.w3.org/2000/svg">'+shape+'</svg>'
}
export function bulletin(q,t,e,decided){
 const on=decided?q.points:[]
 const figure=q.plot==='table'?typeset(q,t,e,on):vector(q,t,e,on)
 return '<figcaption>'+e(read(q.title,t))+'</figcaption>'+figure+(q.note?'<p class="wire-note">'+e(read(q.note,t))+'</p>':'')
}
