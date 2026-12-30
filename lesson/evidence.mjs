import {data,isHot,inspect,dataset,distorted,num,pct,ratio,measurements,answer} from './profile.mjs'

// The extra year provides context only. It never enters the two-bar calculation.
export function sourceContext(s,i,t){
 if(!isHot(s,i))return ''
 const years=data[2],y=years.label.at(-1),n=num(years.values.at(-1))
 return t('另查 '+y+' 年，酷熱日數回升至 '+n+' 日，足以反駁「逐年減少」。這兩年不能代表長期氣候趨勢。','In '+y+' the count rose to '+n+' days, ruling out a fall every year. Two years cannot establish a long-term climate trend.')
}
export function comparison(s,i,t){
 if(!isHot(s,i))return ''
 const q=distorted(s,i),{actual,shown}=inspect(q,i),delta=num(Number(Math.abs(shown-actual).toFixed(1)))
 const a=pct(Math.abs(shown)).replace('+',''),b=pct(Math.abs(actual)).replace('+','')
 return t('初稿棒長縮短 '+a+'，日數減少約 '+b+'，兩個減幅相差約 '+delta+' 個百分點。','The draft bars shrink by '+a+'. The day count falls by about '+b+'. The rates differ by about '+delta+' percentage points.')
}
export function scope(s,i,t){
 if(isHot(s,i))return t('只計香港天文台總部日最高氣溫達 33°C 或以上的日子。','Only days reaching at least 33°C at Hong Kong Observatory headquarters count.')
 if(s.custom)return i===2?t('自訂資料未經核實。按輸入次序連線，請核對相鄰時段是否等長。','These entries are unverified. Points follow row order. Check that periods have equal spacing.'):t('這組資料由編輯提供。請向提供者核對統計口徑、時間和單位。','These entries are unverified. Ask the contributor how, when and in what units the figures were measured.')
 return [
  t('兩個年份比較的是每天平均送往堆填區的都市固體廢物重量。全年總量和回收量是另外兩個數字。','Both years measure municipal solid waste sent to landfill per day on average. Annual totals and recycling volumes are different measures.'),
  t('這是相隔兩年的初步數字，已取約數。同一人多次訪港會計算多次。','The provisional figures are rounded and two years apart. Repeat trips by one visitor count as separate arrivals.'),
  t('只計天文台總部最高氣溫達 33°C 或以上的日子。六年資料不足以判斷長期氣候趨勢。','Only days reaching at least 33°C at HKO headquarters count. Six years cannot establish a long-term climate trend.')
 ][i]
}
export function citation(s,i,t){
 const a=dataset(s,i),{pair}=measurements(s,i)
 return pair.map(j=>a.label[j]+' · '+num(a.values[j])).join(' → ')+' '+t(...a.unit)
}
export function question(s,i,t){
 const a=dataset(s,i),{label,values:v}=a
 const chosen=s.choice??-1,ok=answer(s,i)
 if(i===0){
  if(v[0]===v[1])return {
   prompt:t('兩項數值相等。改變起點後，哪根棒較長？','The values are equal. After moving the baseline, which bar is longer?'),
   options:[label[0],t('一樣長','Same length'),label[1]],ok,
   feedback:chosen<0?t('試把起點來回移動。','Move the baseline in both directions.'):ok?t('對。兩項都減去相同數值，仍然相等。','Yes. Subtracting the same amount leaves them equal.'):t('兩根棒從相同位置出發，再比較頂端。','Both start in the same place. Compare the tops again.')
  }
  const gap=num(Math.abs(measurements(s,i).delta)),bar=num(measurements(distorted(s,i),i).display[0])
  return {
   prompt:t('計算原數的變化率時，應用 '+gap+' 除以哪一項？','What should you divide '+gap+' by to find the size of the percentage change?'),
   options:[t('初稿棒長 ','First bar ')+bar,t('起初數值 ','Starting value ')+num(v[0]),t('最後數值 ','Final value ')+num(v[1])],
   ok,feedback:chosen<0?t('比較的是原數，還是畫面上的棒長？','Are you comparing the values or the lengths on paper?'):[
    t('這是初稿露出的棒長。用它作分母，算出的是棒長的變化。','That is the visible part of the first bar. It gives the percentage change in length.'),
    t('對。以 '+label[0]+' 的完整數值為基準。移動起點不會改變分母。','Yes. Start from the full value for '+label[0]+'. Moving the axis leaves that denominator unchanged.'),
    t('這是終點。要計算相對起初數值的變化，應回到第一項原數。','This is the end value. For a change relative to the start, use the first figure.')
   ][chosen]
  }
 }
 if(i===1)return {
  prompt:t('直徑變為 2 倍，圓面積會變為多少倍？','If the diameter doubles, what happens to the area?'),
  options:[t('2 倍','2 times'),t('3 倍','3 times'),t('4 倍','4 times')],
  ok,feedback:chosen<0?t('想想圓的寬度和高度各改變了多少。','Think about both the width and the height.'):ok?t('對。寬和高各變為 2 倍，面積便是 2 × 2 = 4 倍。','Yes. Width and height both double, so the area scales by 2 × 2 = 4.'):t('直徑量度長度。圓的寬和高同時變為 2 倍，請把兩個倍數相乘。','A diameter measures length. Width and height both double. Multiply their scale factors.')
 }
 const options=label.slice(1).map((name,j)=>label[j]+' → '+name).concat(t('沒有反例','No exception'))
 let feedback=t('選一段相鄰時期，核對有沒有上升或持平。','Check adjacent periods for a rise or a tie.')
 if(chosen===v.length-1)feedback=ok?t('每段都下跌。只可描述這些時期，不能推斷下一期。','Every interval falls. This describes the listed periods only.'):t('再查一遍。只要有一次上升或持平，說法就不成立。','Check again. One rise or tie disproves the claim.')
 else if(chosen>=0){
  const from=v[chosen],to=v[chosen+1]
  feedback=num(from)+' → '+num(to)+' '+t(...a.unit)+t('。','. ')+(ok?t('這段沒有減少，足以反駁標題。','This interval does not fall. It disproves the claim.'):t('這段的確下跌。再找一段上升或持平的時期。','This interval falls. Look for a rise or a tie.'))
 }
 return {prompt:t('哪一段能反駁「每期都減少」？','Which interval disproves “a fall every period”?'),options,ok,feedback}
}

export function readings(s,i,t){
 const a=dataset(s,i),v=inspect(s,i),m=measurements(s,i)
 const [start,end]=m.source,[x,y]=m.display
 const calc=(a,b)=>'('+num(b)+' − '+num(a)+') ÷ '+num(a)+' × 100%'
 const span=(first,last)=>a.label[first]+' → '+a.label[last]
 const full=i===2?span(0,a.label.length-1):t('原數變化','Data change')
 // When all dates are visible, keep a specific comparison beside the full span.
 const pointed=i===2&&s.choice>=0&&s.choice<a.values.length-1
 const ref=i===2&&v.fair?(pointed?{first:m.pair[0],last:m.pair[1]}:distorted(s,i)):s
 const before=a.values[ref.first],after=a.values[ref.last]
 const shown=[t('棒長變化','Bar length'),t('面積變化','Circle area'),(v.fair&&!pointed?t('初稿 ','Draft '):'')+span(ref.first,ref.last)][i]
 const view=i===1?(s.area?num(end)+' ÷ '+num(start):'('+num(end)+' ÷ '+num(start)+')²')+' ≈ '+ratio(m.area)+' ×':i===2?calc(before,after):calc(x,y)
 const how=[
  t('白線量度棒長','White lines measure lengths')+' · '+num(start)+' − '+num(s.base)+' = '+num(x)+'　/　'+num(end)+' − '+num(s.base)+' = '+num(y),
  t('虛線標出直徑','Dashed diameters')+' · '+t('直徑比約 ','Diameter ratio ≈ ')+ratio(m.diameter)+t(' 倍，面積比約 ',' × · area ratio ≈ ')+ratio(m.area)+t(' 倍',' ×'),
  t('顯示 ','Showing ')+(s.last-s.first+1)+' / '+a.values.length+t(' 期，首尾相差 ',' periods · endpoint gap ')+num(Math.abs(y-x))+' '+t(...a.unit)
 ][i]
 return {
  full,shown,actual:pct(v.actual),apparent:pct(i===2?(after/before-1)*100:v.shown),view,source:calc(start,end),how,
  reason:[
   m.delta===0?t('這兩項數值相同。無論怎樣移動起點，棒長都相等。','The two values match. Moving the baseline leaves their lengths equal.'):t('差距一直是 '+num(Math.abs(m.delta))+' '+t(...a.unit)+'。抬高起點會截去兩棒的下半部，使同一差距佔棒長更大比例。','The gap stays at '+num(Math.abs(m.delta))+' '+t(...a.unit)+'. Cutting off both bars makes the same gap a larger share of their length.'),
   t('直徑比的平方就是面積比。以面積表示數量，直徑比便要取數值比的平方根。','Area scales with the square of the diameter. To show values by area, use the square root of the value ratio for diameters.'),
   t('兩個端點只說明首尾相差多少。要說「每期都減少」，便要逐段核對。','Two endpoints tell you the net change. A claim about every period needs every interval.')
  ][i]
 }
}
export function review(s,i,t){
 const a=dataset(s,i),text=(s.headline+' '+s.why).normalize('NFKC').replace(/(\d),(?=\d{3}(?:\D|$))/g,'$1')
 const tokens=text.match(/\d+(?:\.\d+)?/g)?.map(Number)??[]
 const dates=a.label.filter(label=>text.includes(label)).length
 const v=inspect(s,i),m=measurements(s,i)
 const figures=[...a.values,Math.abs(m.delta),Math.abs(Number(v.actual.toFixed(1))),Math.round(Math.abs(v.actual))]
 const numeric=figures.some(n=>tokens.includes(n))
 const unresolved=[]
 if(!numeric)unresolved.push(t('可引用原數、相差量或變化率。','Cite a figure, difference or rate.'))
 if(dates<2)unresolved.push(t('說明比較哪兩項。','Name both points of comparison.'))
 if(!s.custom&&i===0&&/四成|(?:^|[^\d.])4[02](?:\.\d+)?\s*[%％]/.test(s.headline))unresolved.unshift(t('四成是初稿棒長的減幅。標題有說明量度的是甚麼嗎？','The roughly 40% fall is in the original bar lengths. Does the headline say what fell?'))
 if(isHot(s,i)&&/逐年|每年|every year|year after year/i.test(s.headline))unresolved.unshift(sourceContext(s,i,t))
 if(isHot(s,i)&&/3[.]7\s*(?:個?百分點|percentage points?)/i.test(s.headline))unresolved.unshift(t('日數的減幅用百分比表示。兩個百分比的差才用百分點。','Use a percentage for the change in days. Percentage points compare two percentages.'))
 if(!s.custom&&i===1&&/翻倍|翻了?一倍|兩倍|double|twice/i.test(s.headline))unresolved.unshift(t('倍增的是初稿圖形面積。再核對原來的人次。','The original graphic more than doubled in area. Check arrivals again.'))
 if(i===2&&/每年|逐年|每期|every (?:year|period)|year after year/i.test(s.headline)&&a.values.some((n,k)=>k&&n>=a.values[k-1]))unresolved.unshift(t('至少有一段沒有下跌。「每期」的說法需要逐段核查。','At least one interval does not fall. Check any claim about every period.'))
 return {numeric,dates,unresolved}
}

// A peer commits to one check before seeing the author's work. The comparison
// uses the original draft, even when the author has already restored the scale.
export function blindReview(s,i,t) {
 const options=[
  [t('兩項的排列次序','Order of the two labels'),t('縱軸的起點','Starting value of the axis'),t('兩根棒的計量單位','Units used for the two bars')],
  [t('直徑和面積的比例','Diameter and area ratios'),t('兩項的排列次序','Order of the two labels'),t('兩個圓的計量單位','Units used for the circles')],
  [t('每個點的計量單位','Units used for the points'),t('折線的顏色','Colour of the line'),t('圖中涵蓋的時段','Time span shown')]
 ][i]
 const pick=s.blind??-1
 if(pick<0)return {options,feedback:''}
 const draft=distorted(s,i),m=measurements(draft,i),a=dataset(draft,i)
 const clue=[
   t('把縱軸起點 '+num(draft.base)+' 歸零，才可按棒長比較原數。','Reset the axis from '+num(draft.base)+' to zero to compare the full values by length.'),
   t('初稿的直徑比約為 '+ratio(m.diameter)+' 倍，面積比約為 '+ratio(m.area)+' 倍。','In the draft, the diameter ratio is about '+ratio(m.diameter)+' and the area ratio is about '+ratio(m.area)+'.'),
   t('初稿只顯示 '+(draft.last-draft.first+1)+' 期。請核對全部 '+a.values.length+' 期。','The draft shows only '+(draft.last-draft.first+1)+' periods. Check all '+a.values.length+'.')
 ][i]
 const response=pick===[1,0,2][i]?t('找到了關鍵。','You identified the key difference. '):t('再看看兩圖的差別。','Compare the two drawings again. ')
 return {options,feedback:response+clue}
}
