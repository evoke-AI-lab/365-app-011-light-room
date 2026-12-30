// Every issue has a fixed eight-story identity, independent of its reading order.
// The section names describe the skill, never the verdict for an individual story.
const pair=text=>text.split('|')
export const sections=[
 '讀值與坐標|Reading charts','單位與時段|Units and time','基數與增減|Bases and changes','典型與極端|Typical values',
 '比例與效率|Shares and rates','樣本與缺漏|Who is missing?','條件與機會|Conditional chance',
 '加權與合計|Weighted results','證據與推論|Evidence and inference','總編輯實戰|Editor in chief'
].map(pair)
const names=[
 ['盛夏頭條|Hot off the press','午市行情|Lunch orders','誰登榜首|Top spot','過線一刻|On the line','班次速報|Trip report','差距追蹤|Mind the gap','快慢之間|Fast and slow','數字接力|Number relay','兩站對讀|Two stops','頭版巡查|Front-page check'],
 ['換算現場|Trading units','班表一瞥|Timetable','季度專頁|Quarterly brief','半場戰報|At half time','遠近之間|Long and short','周末特稿|Weekend news','圖中一格|One grid step','累積里程|Running total','跨年比較|Year to year','時間拼圖|A time puzzle'],
 ['起點之謎|Where to start','升幅追蹤|How much more','折扣風波|Sale day','兩個百分比|Two rates','重返原點|Back to base','百分點之爭|Point by point','異途同歸|Tied totals','倍數迷局|Multiples','先升後跌|Up and down','逆向追查|Work backwards'],
 ['中間的一位|In the middle','尾端長影|Long tails','熱門之選|Popular picks','分散的隊伍|Spread out','一人缺席|One missing','前後半場|Two halves','換人之後|One change','中間兩格|Middle pair','極端一日|An outlier','典型之爭|A typical day'],
 ['一百份之中|Out of 100','每小時產量|On the clock','票房份額|Take a share','新舊班次|Two shifts','平均分攤|Per person','小店與大店|Two shops','一公里成本|Unit cost','資源分布|Resources','佔比升跌|Changing shares','效率專輯|Efficiency'],
 ['誰來作答|Who replied','街頭訪問|On the street','問卷回收|Returns','缺席的聲音|Missing voices','網上投票|Online poll','重複人次|Repeat visits','取樣範圍|Coverage','空白一格|A blank cell','自願參加|Volunteers','看不見的人|Out of sight'],
 ['已知條件|Given that','正反兩面|In reverse','罕見訊號|Rare signals','錯報風波|False alarms','四格之謎|Four cells','抽取兩次|Draw twice','互有重疊|Overlap','相反事件|The other side','獨立之辨|Independence','機會專刊|Chance desk'],
 ['兩班合併|Two classes','大組小組|Group sizes','票數與票率|Votes and rates','分店速報|Branch report','平均的平均|Mean of means','比重轉移|A shifting mix','客群變了|New audiences','遠近對決|Near and far','試卷權重|Exam weights','總表之謎|The grand total'],
 ['同步起落|Moving together','另一個原因|Other factors','預測邊界|A forecast','誤差之內|Uncertainty','試驗報告|Fair tests','前後對照|Before and after','同伴比較|A comparison','變動範圍|Possible range','偶合之間|Coincidence','推論邊界|How far to go'],
 ['晨報截稿|Early edition','交通特輯|In transit','社區大事|Local news','校園採訪|Campus news','警報追查|Flagged items','消費專頁|Market watch','體壇快訊|Sport report','科學版面|Science desk','終審前夕|Final proofs','百期特刊|Centenary']
]
export const titles=names.flat().map(pair)
export const levelOf=issue=>Math.ceil(issue/10)
export const folio=issue=>String(issue).padStart(3,'0')

// Original classroom simulations. The place and unit are printed on the figure,
// never inferred from the verdict or from knowledge of a previous issue.
const beats={
 venue:'海濱劇場|Stage;科學館|Museum;水上樂園|Water park;夜市|Night market;冰場|Ice rink;球場|Arena;花展|Flower show;藝廊|Gallery;書展|Book fair;農墟|Farm fair',
 sale:'餅店|Bakery;果汁店|Juice bar;文具店|Stationer;網上書店|Bookshop;花店|Florist;豆品店|Tofu shop;餃子店|Dumplings;漫畫店|Comics;甜品店|Desserts;茶店|Tea shop',
 trip:'渡輪|Ferries;電車|Trams;山頂巴士|Hill bus;校巴|School bus;街渡|Water taxi;纜車|Cable car;小巴|Minibus;快線|Express;專車|Shuttle;環線|Loop line',
 club:'棋藝社|Chess;機械人社|Robotics;龍舟隊|Dragon boat;攝影會|Photo club;樂團|Orchestra;劇社|Drama;天文會|Astronomy;舞蹈團|Dance;遠足隊|Hikers;單車會|Cycling',
 class:'陶藝班|Pottery;木工班|Woodwork;急救班|First aid;速寫班|Drawing;烹飪班|Cooking;滑板班|Skating;編程班|Coding;縫紉班|Sewing;潛水班|Diving;書法班|Calligraphy',
 service:'圖書館|Library;維修站|Repairs;售票處|Box office;快遞站|Parcel desk;租船處|Boat hire;食堂|Canteen;郵局|Post office;影印店|Copy shop;泳池|Pool;詢問處|Help desk',
 sport:'飛鏢|Darts;投籃|Basketball;射箭|Archery;門球|Gateball;手球|Handball;排球|Volleyball;保齡球|Bowling;曲棍球|Hockey;壘球|Softball;網球|Tennis',
 field:'果園|Orchard;茶園|Tea farm;苗圃|Nursery;農場|Farm;漁場|Fish farm;溫室|Greenhouse;花圃|Garden;稻田|Rice field;香草園|Herbs;菜園|Veg patch',
 print:'印刷廠|Printing;紙盒廠|Cartons;麵包工場|Bakery;貼紙廠|Stickers;相片工場|Photos;玩具廠|Toys;布袋工場|Bags;製衣廠|Clothing;木器廠|Woodwork;製筆廠|Pens',
 survey:'公園|Park;海灘|Beach;行人街|Walkway;閱讀室|Study room;巴士站|Bus stop;大會堂|City hall;遊樂場|Playground;屋邨|Estate;商場|Mall;運動場|Stadium',
 alarm:'瑕疵檢查|Defects;外盒破損|Torn boxes;標籤印錯|Label errors;零件刮痕|Scratches;裝訂錯誤|Binding errors;欠頁|Missing pages;缺件|Missing parts;錯色|Wrong colours;尺寸偏差|Size errors;破洞|Holes'
}
for(const key of Object.keys(beats))beats[key]=beats[key].split(';').map(pair)
const keyOf=(level,lens,edition)=>'e'+folio(edition)+'-'+String(lens).padStart(2,'0')
const labels=x=>Array.isArray(x)?x.map(item=>typeof item==='string'&&item.includes('|')?pair(item):[String(item),String(item)]):x.split(';').map(v=>v.includes('|')?pair(v):[v,v])
export function compose(level,lens,edition,visit,yes,write){
 const id=keyOf(level,lens,edition)
 const n=visit+1,k=(lens*5+level*7+visit*2)%7+1
 const run=(lens*3+visit*7+level)%10
 let check=null
 function choose(fact,trap){
  if(fact===trap)throw Error('Equal alternatives '+id)
  check=[fact,trap]
  return yes?fact:trap
 }
 function story(beat,kind,header,names,values,points,claim,reason,note=''){
  const original=typeof beat==='string'&&beats[beat]?beats[beat][run]:pair(beat)
  const head=pair(header).map((label,i)=>original[i]+(label?' · '+label:''))
  const columns=Array.isArray(kind)?labels(kind):null
  const plot=columns?'table':kind
  const cells=values.flat()
  return {id,plot,level,lens,beat:original,title:head,labels:labels(names),columns,values,
   note:note?pair(note):null,points:points||cells.map((_,i)=>i),
   supports:yes,claim:pair(claim),reason:pair(reason),check}
 }
 const conditional=(right,wrong)=>choose(right,wrong)
 const set=(...options)=>options[visit%options.length]
 return write({s:story,a:choose,y:conditional,v:visit,n,k,set,yes,l:lens,issue:edition})
}

export const week='一|Mon;二|Tue;三|Wed;四|Thu;五|Fri'
export const days=m=>week.split(';').slice(0,m).join(';')
export const months='1 月|Jan;2 月|Feb;3 月|Mar;4 月|Apr'
export const ab='甲|A;乙|B'
export const abc=ab+';丙|C'
export const periods='上期|Before;本期|Now'
export const round=value=>Math.round((value+Number.EPSILON)*10)/10
export const percent=(x,base)=>round(100*x/base)
export const sum=values=>values.reduce((v,x)=>v+x,0)
export const asc=values=>values.slice().sort((a,b)=>a-b)
export const mean=values=>sum(values)/values.length
export const median=values=>{const x=asc(values),i=x.length>>1;return x.length%2?x[i]:(x[i-1]+x[i])/2}
export const range=values=>Math.max(...values)-Math.min(...values)
