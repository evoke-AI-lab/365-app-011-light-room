import {initial,dataset,repair,parseSet} from './profile.mjs'
import {plots,report,newsImage} from './graphic.mjs'

export function composer(c){
 const {t,e,b,on,show,close,dialog,get,idx,set,assigned,switchTo}=c
 let mode=0
 const types=()=>[t('棒形圖','Bars'),t('圓面積圖','Circles'),t('折線圖','Line')]
 const sample=i=>{
  const names=[t('第一週','Week 1'),t('第二週','Week 2'),t('第三週','Week 3'),t('第四週','Week 4')]
  const counts=[[22,18],[12,24],[18,22,16,19]][i]
  return {title:t('班級每週回收的紙張','Paper recycled by the class'),unit:t('公斤','kg'),source:t('課堂示例（虛構）','Fictional classroom example'),data:counts.map((n,k)=>names[k]+','+n).join('\n')}
 }
 const el=k=>dialog.querySelector('#news-'+k)
 const read=()=>['title','unit','source','data'].map(k=>el(k).value)
 function rules(i){
  const count=i===2?t('4 至 8','4–8'):'2',min=i===0?2:1
  return t(count+' 行，名稱不重複，最多 9 字。數值 '+min+' 至 999,999，最多兩位小數，最大值不超過最小值的 12 倍。',count+' rows. Unique labels up to 9 characters. Values '+min+'–999,999 with up to two decimals. Maximum ratio 12:1.')
 }
 function message(result){
  if(!result.error)return ''
  const text={
   title:t('請填上題目。','Add a topic.'),unit:t('請填上量度單位。','Add the unit.'),source:t('請說明數字從何而來。','Say where the figures come from.'),
   rows:mode===2?t('請按時間先後輸入 4 至 8 行。','Use 4–8 rows in chronological order.'):t('這幅圖需要兩行數據。','This graphic needs exactly two rows.'),
   columns:t('請輸入「名稱,數值」。數值內不加千位逗號。','Use label,value. Omit thousands separators.'),
   label:t('名稱需有 1 至 9 個字。','Use 1–9 characters for the label.'),
   duplicate:t('名稱重複。請為每一項使用不同名稱。','Duplicate label. Give each point a distinct name.'),
   number:t('數值須介乎 '+(mode===0?2:1)+' 和 999,999，最多兩位小數。','Use a number from '+(mode===0?2:1)+' to 999,999 with up to two decimal places.'),
   ratio:t('為使兩者清晰可見，最大值不可超過最小值的 12 倍。','To keep each mark visible, keep the maximum within 12 times the minimum.')
  }
  return (result.row?t('第 '+result.row+' 行 · ','Row '+result.row+' · '):'')+text[result.error]
 }
 function preview(){
  const result=parseSet(mode,...read()),s=result.state
  el('rules').textContent=rules(mode)
  el('kind').textContent=types()[mode]
  el('preview').innerHTML=s?plots(repair(s,mode),mode,t,'custom')+'<p>'+e(report(s,mode,t).sequence)+'</p>':'<p class="cd-empty">'+t('填妥資料後，這裏會顯示按比例繪製的圖。','Complete the fields to see the corrected chart here.')+'</p>'
  dialog.querySelector('[data-a="graph"]').disabled=!s
  el('summary').textContent=s?s.custom.title+' · '+s.custom.unit:''
  dialog.querySelector('#cd-error').textContent=message(result)
  for(const field of ['title','unit','source','data']){
   const invalid=result.error&&(['title','unit','source'].includes(result.error)?result.error:'data')===field
   el(field).setAttribute('aria-invalid',String(!!invalid))
  }
  for(const btn of dialog.querySelectorAll('[data-a="kind"]'))btn.setAttribute('aria-pressed',String(+btn.dataset.v===mode))
  return result
 }
 function open(){
  const s=get(),i=idx(),a=dataset(s,i)
  mode=i
  const q=s.custom?{...s.custom,data:a.label.map((name,k)=>name+','+a.values[k]).join('\n')}:sample(i)
  const guard=new AbortController()
  show(t('製作自己的圖表','Make your own chart'),`<div class="cd-compose">
   <div class="flow">
    ${assigned?'':'<div class="seg">'+types().map((name,k)=>b('kind',name,'',k,on(i===k))).join('')+'</div>'}
    <p class="tip">${t('只用可公開的總數。請勿填寫姓名、住址或個人資料。','Use shareable totals only. Omit names, addresses and other personal data.')}</p>
    <div class="cd-meta"><label>${t('題目','Topic')}<input id="news-title" maxlength="50" value="${e(q.title)}"></label>
    <label>${t('單位','Unit')}<input id="news-unit" maxlength="16" value="${e(q.unit)}"></label></div>
    <label>${t('資料來源','Source')}<input id="news-source" maxlength="78" value="${e(q.source)}"></label>
    <label>${t('名稱和數值，按順序每行一組','Label and value, one row per period')}<textarea id="news-data" aria-describedby="news-rules cd-error" rows="4" maxlength="500" spellcheck="false">${e(q.data)}</textarea></label>
    <p class="tip" id="news-rules"></p>
    <div class="row">${b('example',t('載入示例','Load example'),'light')}${b('empty',t('清空欄位','Clear fields'),'flat')}<span class="tip">${t('以逗號或定位字元分隔。','Use a comma or a tab.')}</span></div>
   </div>
   <div class="flow">
    <div class="cd-preview"><strong id="news-kind"></strong><h3 id="news-summary"></h3><div id="news-preview"></div></div>
    <strong id="cd-error" role="alert"></strong>
    <p class="tip">${t('上方是完整圖。出題後會製作有待核查的初稿，讓同伴找出差異。','Preview the full chart here. Create a challenge to give a partner an altered draft to investigate.')}</p>
    <div class="row">${b('graph',t('下載完整圖 PNG','Full chart PNG'))}${s.custom?b('original',t('還原本題範例','Restore topic'),'flat'):''}${b('apply',t('以新資料出題','Create challenge'),'primary push')}</div>
   </div></div>`,{wide:true,done:()=>guard.abort()})
  const opening=JSON.stringify(read())
  const edited=()=>dialog.open&&opening!==JSON.stringify(read())
  const leave=ev=>{
   if(!edited())return
   if(ev.type==='click'&&!ev.target.closest('[data-a="$close"]')){
    if(ev.target!==dialog)return
    const r=dialog.getBoundingClientRect()
    if(ev.clientX>=r.left&&ev.clientX<=r.right&&ev.clientY>=r.top&&ev.clientY<=r.bottom)return
   }
   if(!confirm(t('離開會捨棄尚未套用的表格內容。要離開嗎？','Discard the entries you have not applied?'))){
    ev.stopImmediatePropagation();ev.preventDefault()
   }
  }
  for(const type of ['click','cancel'])dialog.addEventListener(type,leave,{capture:true,signal:guard.signal})
  window.addEventListener('beforeunload',ev=>{
   if(edited()){ev.preventDefault();ev.returnValue=''}
  },{signal:guard.signal})
  preview()
 }
 async function action(op,v){
  if(op==='custom')return open()
  if(op==='graph'){
   const q=preview().state
   if(q)c.download('DD365-011-'+(mode+1)+'-chart.png',await newsImage(q,mode,t,'chart'),'image/png')
   return
  }
  if(op==='kind'&&!assigned){
   const pristine=read().every((value,j)=>value===Object.values(sample(mode))[j])
   mode=+v
   if(pristine)for(const [key,value] of Object.entries(sample(mode)))el(key).value=value
   preview();return
  }
  if(op==='example'||op==='empty'){
   if(!read().every(q=>!q)&&!confirm(t('要替換表格中尚未套用的資料嗎？','Replace the entries in this form?')))return
   for(const [k,value] of Object.entries(sample(mode)))el(k).value=op==='empty'?'':value
   preview();el('title').focus();return
  }
  if(op==='apply'||op==='original'){
   const target=op==='apply'?mode:idx(),q=op==='apply'?preview().state:initial(idx())
   if(!q){dialog.querySelector('[aria-invalid=true]')?.focus();return}
   if(target!==idx()||JSON.stringify(get())!==JSON.stringify(initial(idx()))){
    if(!confirm(t('替換「'+types()[target]+'」的資料及改稿？其他圖表會保留，可用「復原」取回。','Replace the '+types()[target]+' dataset and draft? Other charts stay intact. You can undo this.')))return
   }
   close()
   if(target!==idx())switchTo(target)
   set(q)
   c.area.querySelector('.cd-page')?.scrollIntoView({block:'nearest'})
  }
 }
 return {action,input(el){if(el?.id?.startsWith('news-'))preview()}}
}
