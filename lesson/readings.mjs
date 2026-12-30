import {days,months,ab,abc,periods,sum,mean,median,range,percent,round} from './editions.mjs'

// One chart can support several statements. Only the printed statement is judged.
// Each writer builds its statement and proof from the very cells it sends to print.
export function reading({l,s,a,y,n,v,k,set}){
 const b=10+3*k+n,m=b+n+3,t=m+2+n
 switch(l){
 case 0:{
  const x=[m,b,t]
  return s('venue','bar','入場人次|Admissions',days(3),x,[1],`星期二的入場人次為 ${a(b,m)}。|Tuesday recorded ${a(b,m)} admissions.`,`星期二的棒標示 ${b}，星期一才是 ${m}。|Tuesday is labelled ${b}. Monday’s count is ${m}.`)
 }
 case 1:{
  return s('sale','row','午市訂單（張）|Lunch orders',abc,[m,t,b],[1,2],`乙店比丙店多 ${a(t-b,t-m)} 張訂單。|Branch B took ${a(t-b,t-m)} more orders than C.`,`乙店 ${t} 張，丙店 ${b} 張，相差 ${t-b} 張。|B took ${t} orders and C took ${b}, a gap of ${t-b}.`)
 }
 case 2:{
  const h=30+3*n+k
  return s('sport','dot','決賽得分（分）|Final points',abc,[h,h-3,h],[0,2],y(`甲和丙同得 ${h} 分，並列最高。|A and C tied for first on ${h} points.`,`甲以 ${h} 分獨佔第一。|A was the sole winner with ${h} points.`),`甲、丙同得 ${h} 分，乙得 ${h-3} 分。|A and C both scored ${h}, ahead of B on ${h-3}.`)
 }
 case 3:{
  const h=10+2*k
  return s('class','column','報名人數|Sign-ups','春|Spring;夏|Summer;秋|Autumn;冬|Winter',[h+1,h,h-3,h+3],null,`有 ${a(2,3)} 季的報名人數超過 ${h}。|Sign-ups exceeded ${h} in ${a(2,3)} seasons.`,`只有春季 ${h+1} 人和冬季 ${h+3} 人超過 ${h}。恰好 ${h} 人不算超過。|Only spring (${h+1}) and winter (${h+3}) beat ${h}. A tie does not count.`)
 }
 case 4:{
  const r=[b,m,m-2,t]
  return s('trip','line','班次（班）|Departures',months,r,[1,2,3],y(`3 月的班次比 2 月少，4 月回升。|Departures dipped in March and rose in April.`,`從 1 月至 4 月，班次逐月增加。|Departures rose every month from January to April.`),`2 月有 ${m} 班，3 月減至 ${m-2} 班，4 月回升至 ${t} 班。|February to April went from ${m} to ${m-2}, then back up to ${t}.`)
 }
 case 5:{
  return s('field','row','收成（公斤）|Harvest (kg)',abc,[m,b,t],[1,2],`最高與最低收成相差 ${a(t-b,m-b)} 公斤。|The biggest and smallest harvests were ${a(t-b,m-b)} kg apart.`,`最高為 ${t} 公斤，最低為 ${b} 公斤，差額是 ${t-b} 公斤。|The extremes are ${t} and ${b} kg. Subtract to get ${t-b} kg.`)
 }
 case 6:{
  const times=[n+3,k+n+4,k+n+6]
  return s('service','bar','等候時間（分鐘）|Wait (min)',abc,times,[0,1,2],y(`甲櫃位的等候時間最短，為 ${n+3} 分鐘。|Counter A had the shortest wait at ${n+3} minutes.`,`丙櫃位等候 ${k+n+6} 分鐘，是三者中最短的。|At ${k+n+6} minutes, C had the shortest wait.`),`時間越短便越快。甲只需 ${n+3} 分鐘，丙需 ${k+n+6} 分鐘。|Less time means a shorter wait. A took ${n+3} minutes and C took ${k+n+6}.`)
 }
 case 7:{
  return s('print','column','上午產量（件）|Morning output (items)',days(3),[b,t,m],[0,2],`星期一和星期三合共生產 ${a(m+b,t+b)} 件。|Monday and Wednesday produced ${a(m+b,t+b)} items in total.`,`星期一 ${b} 件加星期三 ${m} 件，合共 ${m+b} 件。|Add Monday’s ${b} to Wednesday’s ${m} to get ${m+b}.`)
 }
 case 8:{
  return s('trip',['上午|AM','下午|PM'],'上車人次|Boardings','東站|East;西站|West',[[b,t],[m,m-1]],[1,3],`下午東站比西站多 ${a(t-m+1,t-m)} 人次上車。|In the afternoon, East had ${a(t-m+1,t-m)} more boardings than West.`,`只讀下午一欄。東站 ${t}，西站 ${m-1}，差 ${t-m+1} 人次。|Read the PM column. East had ${t}, West ${m-1}, a difference of ${t-m+1}.`)
 }
 case 9:{
  return s('club','line','出席人數|Attendance',months,[t,m,b,t],[0,3],y(`1 月和 4 月的出席人數同為 ${t} 人。|January and April both drew ${t} members.`,`4 月比 1 月多 ${t-b} 人出席。|April drew ${t-b} more members than January.`),`首尾兩點都是 ${t} 人，${b} 人是 3 月的數字。|Both endpoints show ${t}. The count of ${b} belongs to March.`)
 }
 case 10:{
  return s('sale','row','分店銷量（份）|Sales (units)','北|North;中|Central;南|South',[m,b,t],[0,1,2],y(`北店售出 ${m} 份，銷量居第二。|North came second with ${m} units sold.`,`中店售出 ${b} 份，銷量居第二。|Central came second with ${b} sales.`),`依次為南店 ${t}、北店 ${m}、中店 ${b}。|The order is South ${t}, North ${m}, Central ${b}.`)
 }
 case 11:{
  return s('venue','column','門票（張）|Tickets',days(4),[t,0,b,m],[1],y(`星期二的門票銷量是零。|No tickets were sold on Tuesday.`,`圖表漏報了星期二的門票銷量。|Tuesday’s ticket count is missing.`),'星期二標明 0 張。有零值和沒有紀錄是兩回事。|Tuesday is labelled 0. A recorded zero differs from a missing value.')
 }
 case 12:{
  const x=[m,b,b,t]
  return s('service','line','輪候人數|People in line','09:00;10:00;11:00;12:00',x,[1,2],`10 時和 11 時兩次點算的輪候人數${y('同為 '+b+' 人。','相差 '+(m-b)+' 人。')}|The counts at 10:00 and 11:00 ${y('were both '+b+'.','differed by '+(m-b)+'.')}`,`10 時和 11 時都是 ${b} 人，兩點之間是水平線。|Both readings are ${b}. The line between them is flat.`)
 }
 case 13:{
  return s('sport',['首輪|Round 1','次輪|Round 2'],'得分（分）|Scores',ab,[[b,t],[m,t-1]],[0,1,2,3],y(`甲首輪落後，次輪以 ${t} 分領先。|A trailed at first but led round two on ${t}.`,`乙兩輪的分數都比甲高。|B outscored A in both rounds.`),`首輪 ${b} 比 ${m} 低，次輪 ${t} 比 ${t-1} 高。|A scored ${b} against ${m}, then ${t} against ${t-1}.`)
 }
 case 14:{
  const h=b+4
  return s('club','bar','投票（票）|Votes',abc,[b,h,b-2],[0,1,2],y(`乙獲得最多票，但不足總票數的一半。|B won the most votes but had less than half the total.`,`乙得票最多，因此獲得過半數選票。|B won the most votes and took a majority.`),`乙得 ${h} 票。總數 ${3*b+2} 票的一半是 ${(3*b+2)/2} 票。|B got ${h} votes. Half of ${3*b+2} is ${(3*b+2)/2}.`)
 }
 case 15:{
  return s('field','dot','每日用水（公升）|Water use (L)',days(4),[t,b,m,m+1],[0,1,2,3],`每天用水量都不少於 ${a(b,b+1)} 公升。|Daily water use never fell below ${a(b,b+1)} litres.`,`最低是星期二的 ${b} 公升，判斷下限要看最小值。|Tuesday’s ${b} litres is the minimum. Check the lowest point for a lower bound.`)
 }
 }
}

export function units({l,s,a,y,n,v,k,set}){
 const b=2*k+n+5,p=b+4,q=b+n+6
 switch(l){
 case 0:{
  return s('print','column','訂單（百件）|Orders (hundreds)',ab,[b,p],[1],`乙批訂單為 ${a(p*100,p*10)} 件。|Batch B contains ${a(p*100,p*10)} items.`,`單位是百件，${p} × 100 ＝ ${p*100} 件。|Each unit means 100 items. Multiply ${p} by 100 to get ${p*100}.`)
 }
 case 1:{
  return s('trip','row','班次（班）|Departures','週一|Mon;週三|Wed;週五|Fri',[b,p,q],[0,1],y(`首兩項紀錄相隔兩天，差 ${p-b} 班。|The first two readings are two days apart and differ by ${p-b} departures.`,`星期二比星期一多 ${p-b} 班車。|Tuesday had ${p-b} more departures than Monday.`),`由星期一 ${b} 班到星期三 ${p} 班，中間未列星期二。|The count goes from ${b} on Monday to ${p} on Wednesday. Tuesday is absent.`)
 }
 case 2:{
  const x=[b,p,q,p+3]
  return s('sale','bar','每季收入（千元）|Revenue (HK$ ’000)','Q1;Q2;Q3;Q4',x,[0,1],`上半年的收入合共 ${a(b+p,b+p+q)} 千元。|First-half revenue was HK$${a(b+p,b+p+q)},000.`,`上半年只包括首兩季。${b} ＋ ${p} ＝ ${b+p} 千元。|The first half covers Q1 and Q2. Add ${b} and ${p} thousand to get ${b+p} thousand.`)
 }
 case 3:{
  return s('sport',['半場|Half-time','完場|Final'],'累計得分|Running score',ab,[[b,q],[b+1,q-1]],[0,1],`甲在下半場取得 ${a(q-b,q)} 分。|A scored ${a(q-b,q)} points in the second half.`,`完場的 ${q} 分已包括半場的 ${b} 分。新增 ${q-b} 分。|The final ${q} includes ${b} at half-time. The second half added ${q-b}.`)
 }
 case 4:{
  const distance=1.5+n*.5
  return s('club','row','路線長度（公里）|Trail length (km)',abc,[distance,2.5+n,1.2+n],[0],`甲線全長 ${a(distance*1000,distance*100)} 米。|Route A is ${a(distance*1000,distance*100)} metres long.`,`1 公里是 1000 米，${distance} 公里即 ${distance*1000} 米。|One kilometre is 1000 metres. Here ${distance} km equals ${distance*1000} m.`)
 }
 case 5:{
  return s('venue','bar','入場人次|Admissions','週五|Fri;週六|Sat;週日|Sun',[b,p,q],[1,2],`星期六、日合計有 ${a(p+q,b+p+q)} 人次入場。|Saturday and Sunday drew ${a(p+q,b+p+q)} admissions together.`,`只合計星期六 ${p} 和星期日 ${q}，得 ${p+q} 人次。|Add Saturday’s ${p} to Sunday’s ${q} for ${p+q} entries. Exclude Friday.`)
 }
 case 6:{
  const m=(n+2)*250
  return s('field','dot','用水（毫升）|Water (mL)',abc,[m,m+250,m*2],[0],`甲盆用了 ${a(m/1000,m/100)} 公升水。|Pot A used ${a(m/1000,m/100)} litres of water.`,`${m} 毫升除以 1000，等於 ${m/1000} 公升。|Divide ${m} mL by 1000 to get ${m/1000} litres.`)
 }
 case 7:{
  return s('service','line','已辦妥的累計宗數|Cases completed to date',days(4),[b,p,q,q+n],[1,2],`單在星期三辦妥了 ${a(q-p,q)} 宗。|The desk completed ${a(q-p,q)} cases on Wednesday alone.`,`累計數由 ${p} 增至 ${q}。星期三新增 ${q-p} 宗。|The cumulative total rose from ${p} to ${q}, adding ${q-p} on Wednesday.`)
 }
 case 8:{
  return s('class','column','年終學員人數|Year-end enrolment',['2021','2023','2025'],[b,p,q],null,y(`三個年終數字都在上升，期間相隔四年。|The three readings rise over a four-year span.`,`2021 至 2025 年，學員人數每年增加。|Enrolment rose every year from 2021 to 2025.`),`2021 至 2025 相隔四年，只列出 ${b}、${p}、${q} 三個數字。缺少 2022 和 2024 年。|The ${b}, ${p} and ${q} span four years. Figures for 2022 and 2024 are missing.`)
 }
 case 9:{
  const m=60+n*8
  return s('service','row','處理時間（分鐘）|Processing time (min)',ab,[m,m+30],[0],`甲宗用了 1 小時 ${a(m-60,m-50)} 分鐘。|Case A took 1 hour and ${a(m-60,m-50)} minutes.`,`${m} 分鐘扣除 ${Math.floor(m/60)*60} 分鐘，餘 ${m%60} 分鐘。|${m} minutes is ${Math.floor(m/60)} h and ${m%60} min.`)
 }
 case 10:{
  return s('trip',['日數|Days','總班次|Total'],'服務日數與班次|Service days and trips',ab,[[2,2*b],[4,4*(b-2)]],null,y(`乙線總班次較多，平均每天卻比甲線少兩班。|B ran more trips in total but averaged two fewer per day.`,`乙線總班次較多，每天平均也較多。|B had more trips in total and per day.`),`甲為 ${2*b} ÷ 2 ＝ ${b} 班，乙為 ${4*(b-2)} ÷ 4 ＝ ${b-2} 班。|A ran ${2*b} ÷ 2 = ${b} per day. B ran ${4*(b-2)} ÷ 4 = ${b-2}.`)
 }
 case 11:{
  return s('club','bar','每場出席人數|Attendance per session',abc,[b,p,q],null,y(`三場合計錄得 ${b+p+q} 出席人次。|The three sessions recorded ${b+p+q} attendances in total.`,`共有 ${b+p+q} 名不同的會員出席了這三場活動。|Exactly ${b+p+q} different members attended across the three sessions.`),`合計 ${b+p+q} 人次。參加多場的會員會重複計算。|The sum is ${b+p+q} attendances. One member may be counted at several sessions.`)
 }
 case 12:{
  const amount=750+n*150
  return s('sale','column','包裝淨重（克）|Net weight (g)',ab,[amount,amount+500],[0,1],`乙裝比甲裝重 ${a(.5,5)} 公斤。|Pack B weighs ${a(.5,5)} kg more than A.`,`${amount+500} − ${amount} ＝ 500 克，即 0.5 公斤。|${amount+500} − ${amount} = 500 g, or 0.5 kg.`)
 }
 case 13:{
  const x=[b,p,b-1,p+1]
  return s('venue','line','在場人數|People present','9:00;10:00;11:00;12:00',x,null,y(`四次點算中，最多有 ${p+1} 人同時在場。|The largest headcount in the four checks was ${p+1}.`,`上午共有 ${sum(x)} 名不同的入場人士。|There were ${sum(x)} distinct visitors that morning.`),`12 時錄得最高的 ${p+1} 人。同一人可在幾次點算中出現。|The highest count is ${p+1} at noon. One person can appear in several counts.`)
 }
 case 14:{
  return s('print','row','出貨（箱）|Shipments (boxes)',ab,[n+2,n+3],[0,1],`兩批出貨合共有 ${a((2*n+5)*12,(2*n+5)*10)} 件。|The two shipments contain ${a((2*n+5)*12,(2*n+5)*10)} items.`,`合計 ${2*n+5} 箱，每箱 12 件，共 ${(2*n+5)*12} 件。|There are ${2*n+5} boxes of 12, giving ${(2*n+5)*12} items.`,'每箱 12 件|12 items per box')
 }
 case 15:{
  return s('field','line','每天收成（公斤）|Daily harvest (kg)',days(4),[b,p,q,b-1],[0,2,3],y(`星期三比星期一多收 ${q-b} 公斤，但星期四比星期一少。|Wednesday beat Monday by ${q-b} kg, but Thursday finished below Monday.`,`從星期一至星期四，收成增加了 ${q-b} 公斤。|The harvest grew by ${q-b} kg from Monday to Thursday.`),`星期三 ${q} 公斤是高峰。星期四只有 ${b-1} 公斤，比星期一 ${b} 公斤少 1 公斤。|Wednesday peaked at ${q} kg. Thursday’s ${b-1} kg is 1 kg below Monday’s ${b}.`)
 }
 }
}

export function bases({l,s,a,y,n,k}){
 const u=4+n,x=u*10,d=u*2,z=x+d,r=20+n*5,h=r+10
 switch(l){
 case 0:
  return s('venue','bar','入場人次|Admissions',periods,[x,z],null,`本期比上期多 ${a(20,d)}%。|Admissions grew by ${a(20,d)}% over the previous period.`,`增加 ${d} 人次，以上期 ${x} 為基數。${d} ÷ ${x} ＝ 20%。|The rise is ${d} arrivals on a base of ${x}. That is 20%.`)
 case 1:
  return s('field','row','產量（公斤）|Yield (kg)',periods,[z,x],null,`由 ${z} 公斤減至 ${x} 公斤，減幅約為 ${a(16.7,20)}%。|A fall from ${z} kg to ${x} kg is a drop of about ${a(16.7,20)}%.`,`基數是原來的 ${z} 公斤。${d} ÷ ${z} 約為 16.7%。|Use the original ${z} kg. Dividing ${d} by ${z} gives about 16.7%.`)
 case 2:
  return s('sale','column','價格（港元）|Price (HK$)','原價|List;優惠價|Sale',[x,x*.8],null,`優惠價是原價的 ${a(80,20)}%。|The sale price is ${a(80,20)}% of the list price.`,`優惠價 ${x*.8} 元佔原價 ${x} 元的 80%，減價幅度才是 20%。|${x*.8} divided by ${x} is 80%. The discount is 20%.`)
 case 3:
  return s('class','dot','出席率（%）|Attendance (%)',periods,[r,h],null,`出席率由 ${r}% 升至 ${h}%，相對增幅約為 ${a(percent(10,r),10)}%。|The relative rise in attendance rate was about ${a(percent(10,r),10)}%.`,`上升 10 個百分點。相對增幅用 10 除以 ${r}，約為 ${percent(10,r)}%。|An increase of 10 points divided by the starting ${r}% gives about ${percent(10,r)}%.`)
 case 4:
  return s('service','line','待處理宗數|Cases waiting',days(3),[x,x*.8,x],[1,2],`由星期二回升至星期三，積壓宗數增加 ${a(25,20)}%。|The backlog grew ${a(25,20)}% from Tuesday to Wednesday.`,`以星期二的 ${x*.8} 宗作分母。${d} ÷ ${x*.8} ＝ 25%。|The base is Tuesday’s ${x*.8} cases. ${d} ÷ ${x*.8} = 25%.`)
 case 5:
  return s('sport','bar','命中率（%）|Hit rate (%)',ab,[x,x-10],null,`甲的命中率比乙高 ${a(10,percent(10,x-10))} 個百分點。|A’s hit rate is ${a(10,percent(10,x-10))} percentage points above B’s.`,`兩個百分率直接相減。${x}% − ${x-10}% ＝ 10 個百分點。|Subtract the rates directly. ${x}% minus ${x-10}% is 10 percentage points.`)
 case 6:
  return s('print',['上期|Before','本期|Now'],'訂單（張）|Orders',ab,[[x,x+10],[x*2,x*2+10]],null,y(`兩廠都多了 10 張訂單，甲的增幅是乙的兩倍。|Both gained 10 orders. A’s growth rate was twice B’s.`,`兩廠同樣增加 10 張訂單，增幅相同。|Both gained 10 orders, so their percentage increases matched.`),`增加量同為 10，甲的基數 ${x} 只有乙的 ${2*x} 的一半。|Both added 10. A started at ${x}, half of B’s ${2*x}.`)
 case 7:
  return s('sale','row','網上銷量（件）|Online sales (items)',periods,[u,3*u],null,`網上銷量較上期增加 ${a(200,300)}%。|Online sales increased by ${a(200,300)}%.`,`由 ${u} 增至 ${3*u}，變為三倍。新增的 ${2*u} 件相當於原數的 200%。|Sales tripled from ${u} to ${3*u}. The extra ${2*u} units equal 200% of the original.`)
 case 8:{
  const b=100*n
  return s('club','line','基金結餘（元）|Fund balance (HK$)',days(3),[b,1.2*b,.96*b],null,y(`先增加 20%，再減少 20%，最後比起初少 4%。|A 20% rise followed by a 20% fall left the fund 4% lower.`,`先增加 20%，再減少 20%，最後回到 ${b} 元。|A 20% rise and a 20% fall brought the balance back to HK$${b}.`),`第二次以 ${1.2*b} 元為基數。最後為 ${.96*b} 元，比 ${b} 元少 4%。|The fall uses ${1.2*b} as its base. The final ${.96*b} is 4% below ${b}.`)
 }
 case 9:
  return s('trip',['本期|Now','增幅|Growth'],'每日班次（班）|Daily trips','路線|Route',[[z,'20%']],null,`上期每天開出 ${a(x,z-20)} 班。|Last period’s service ran ${a(x,z-20)} trips a day.`,`本期 ${z} 班是上期的 120%。${z} ÷ 1.2 ＝ ${x} 班。|${z} is 120% of the old total. Divide by 1.2 to recover ${x} trips.`)
 case 10:
  return s('club','bar','新會員人數|New members',periods,[0,x],null,y(`新會員多了 ${x} 人，無法按上期人數計算增幅。|There were ${x} more new members. A percentage rise cannot be calculated.`,`新會員由零增至 ${x} 人，增幅是 100%。|Going from zero to ${x} new members is a 100% increase.`),`上期是 0 人。可以報告相差 ${x} 人，不能用 0 作分母。|The increase is ${x} members. A percentage increase would require dividing by 0.`)
 case 11:
  return s('service','row','平均等候（分鐘）|Mean wait (min)',ab,[u*2,u*3],null,`甲比乙少等約 ${a(33.3,50)}%。|The wait at A is about ${a(33.3,50)}% shorter than at B.`,`用乙的 ${3*u} 分鐘作分母，少等 ${u} 分鐘，即約三分之一。|The saving is ${u} minutes out of B’s ${3*u}, about one third.`)
 case 12:
  return s('venue',['容量|Seats','入座|Filled'],'座位（個）|Seats',ab,[[x,8*u],[x*2,14*u]],null,y(`乙場入座人數較多，甲場入座率較高。|B filled more seats, but A had the higher occupancy rate.`,`乙場入座人數較多，入座率也較高。|B filled more seats and had the higher occupancy rate.`),`甲 ${8*u}/${x} ＝ 80%。乙 ${14*u}/${2*x} ＝ 70%。|A filled ${8*u}/${x} = 80%. B filled ${14*u}/${2*x} = 70%.`)
 case 13:
  return s('print','column','產量指數（上期＝100）|Output index (base 100)',periods,[100,100+r],null,`本期產量比上期多 ${a(r,100+r)}%。|Output grew by ${a(r,100+r)}% from the base period.`,`上期指數為 100，本期為 ${100+r}，相差 ${r}，即增加 ${r}%。|The index moved from 100 to ${100+r}, a rise of ${r}%.`)
 case 14:
  return s('survey','dot','贊成比例（%）|In favour (%)',periods,[r,2*r],null,y(`贊成比例增加了 ${r} 個百分點，變成原來的兩倍。|Support doubled, a rise of ${r} percentage points.`,`贊成比例變成兩倍，即增加 100 個百分點。|Doubling support added 100 percentage points.`),`由 ${r}% 升至 ${2*r}%，差 ${r} 個百分點。相對增幅為 100%。|From ${r}% to ${2*r}% is ${r} points, or a 100% relative rise.`)
 case 15:
  return s('field',['前|Before','後|After'],'收成（公斤）|Harvest (kg)',ab,[[x,z],[x+5,z+5]],null,`兩地收成都增加 ${d} 公斤，${y('甲地增幅較大。','乙地增幅較大。')}|Both gained ${d} kg. ${y('A','B')} had the higher percentage increase.`,`同樣多了 ${d} 公斤，甲的分母 ${x} 比乙的 ${x+5} 小，增幅較大。|Divide the same ${d} kg by ${x} and ${x+5}. A’s smaller base gives the larger rate.`)
 }
}


export function distribution({l,s,a,y,n,k}){
 const m=k+n+7,r=[m-3,m-1,m,m+2,m+12],low=m-3,high=m+12
 switch(l){
 case 0:{
  const x=[high,m-1,low,m+2,m]
  return s('service','dot','等候（分鐘）|Wait (min)','A;B;C;D;E',x,[4],`五人的等候時間中位數為 ${a(m,low)} 分鐘。|The median wait for the five people is ${a(m,low)} minutes.`,`由短至長排列為 ${r.join('、')}。排第三的是 ${m} 分鐘。|Sort the waits as ${r.join(', ')}. The middle wait is ${m} minutes.`)
 }
 case 1:
  return s('venue','column','入場人次|Admissions',days(5),r,null,y(`星期五的高數值令平均數高於中位數。|Friday’s high count puts the mean above the median.`,`平均數等於中位數，兩者均為 ${m} 人次。|The mean and median are both ${m} admissions.`),`五天共 ${sum(r)} 人次，平均 ${mean(r)}，中位數是 ${m}。|The total is ${sum(r)}, so the mean is ${mean(r)}. The median is ${m}.`)
 case 2:{
  const x=[m,m+3,m,m+1,m-1]
  return s('sport','dot','每輪得分（分）|Points per round','1;2;3;4;5',x,[0,2],`五輪得分的眾數是 ${a(m,m+3)} 分。|The modal score across the five rounds is ${a(m,m+3)} points.`,`${m} 分出現兩次，其餘得分各一次。眾數看次數。|${m} occurs twice. Every other score occurs once. The mode is the most frequent score.`)
 }
 case 3:{
  const x=[[m-1,m,m+1],[m-4,m,m+4]]
  return s('field',['一|Day 1','二|Day 2','三|Day 3'],'收成（公斤）|Harvest (kg)',ab,x,null,y('兩地三天平均相同，乙地的全距較大。|The two means match, but B has a wider range.','平均收成一樣，兩地的全距也相同。|The plots have the same mean and the same range.'),`平均都是 ${m} 公斤。甲的全距 2 公斤，乙為 8 公斤。|Both average ${m} kg. A has a range of 2 kg and B has a range of 8 kg.`)
 }
 case 4:{
  const x=[m-3,m+3,m+1]
  return s('class','bar','出席人數|Attendance',days(3),x,null,`四天平均要達到 ${m} 人，第四天需有 ${a(m-1,m+1)} 人出席。|To average ${m} over four days, day four needs ${a(m-1,m+1)} attendees.`,`四天需共 ${4*m} 人次，前三天共 ${sum(x)} 人次，尚差 ${m-1} 人次。|Four days need ${4*m} attendances. The first three total ${sum(x)}, leaving ${m-1}.`)
 }
 case 5:{
  const x=[m-4,m,m+1,m+3]
  return s('trip','line','上車人次|Boardings','8:00;9:00;10:00;11:00',x,[0,1,2,3],`最後兩班平均比首兩班多 ${a(4,8)} 人次上車。|The last two trips averaged ${a(4,8)} more boardings than the first two.`,`首兩班平均 ${m-2} 人次，最後兩班平均 ${m+2} 人次，相差 4 人次。|The means are ${m-2} and ${m+2}. Their difference is 4 boardings.`)
 }
 case 6:
  return s('讀書會|Reading club',['甲|A','乙|B','丙|C'],'閱讀量（頁）|Pages read','原組|Original;換一人|1 swap',[[m-1,m,m+1],[m-1,m,m+10]],[2,5],`更換一人後，三人平均閱讀量增加 ${a(3,9)} 頁。|Replacing one reader raised the group mean by ${a(3,9)} pages.`,`總量增加 9 頁。三人的平均數增加 9 ÷ 3 ＝ 3 頁。|The total rose by 9 pages. Across three readers the mean rose by 9 ÷ 3 = 3.`)
 case 7:{
  const x=[m-4,m+4,m+1,m]
  return s('sale','dot','每張訂單（元）|Order value (HK$)','A;B;C;D',x,[2,3],`四張訂單的金額中位數為 ${a(m+.5,m)} 元。|The median order value is HK$${a(m+.5,m)}.`,`排好後中間兩項是 ${m} 和 ${m+1} 元。兩者平均為 ${m+.5} 元。|The middle values are ${m} and ${m+1}. Their midpoint is HK$${m+.5}.`)
 }
 case 8:{
  const x=[m,m-1,m+1,m+12]
  return s('print','column','每日產量（件）|Daily output (items)',days(4),x,null,`剔除產量最高的一天後，平均產量下降 ${a(3,12)} 件。|Removing the busiest day lowers mean output by ${a(3,12)} items.`,`四天平均為 ${m+3} 件。剔除 ${m+12} 件的一天後，三天平均為 ${m} 件。|All four days average ${m+3}. Without the day at ${m+12}, the average is ${m}.`)
 }
 case 9:{
  const x=[m-2,m-2,m-2,m,m+9]
  return s('service','bar','服務時間（分鐘）|Service time (min)','A;B;C;D;E',x,null,y(`五次服務中，超過一半的時間短於平均值。|More than half the service times were below the mean.`,'至少一半的服務時間達到平均值。|At least half the service times reached the mean.'),`平均是 ${mean(x)} 分鐘。只有 ${m+9} 分鐘那次高於平均值。|The mean is ${mean(x)} minutes. Only the ${m+9}-minute service reached it.`)
 }
 case 10:{
  const x=[m,m+1,m,m+1,m+3]
  return s('sport','dot','五場得分|Points per game','A;B;C;D;E',x,[0,1,2,3],y(`得分有兩個眾數，分別是 ${m} 和 ${m+1}。|The scores have two modes, ${m} and ${m+1}.`,`${m} 分是唯一的眾數。|The only mode is ${m} points.`),`${m} 和 ${m+1} 分各出現兩次，都是最高頻數。|${m} and ${m+1} each occur twice, the highest frequency.`)
 }
 case 11:{
  const b=2+n
  return s('survey',['人數|People'],'等候分鐘數與人數|Wait (min) and count',[String(b),String(b+2),String(b+8)],[[2],[5],[1]],null,`八人的平均等候時間為 ${a(b+2.25,round(b+10/3))} 分鐘。|The mean wait for eight people is ${a(b+2.25,round(b+10/3))} minutes.`,`總分鐘數為 2 × ${b} ＋ 5 × ${b+2} ＋ ${b+8}。除以 8 得 ${b+2.25} 分鐘。|Weight each wait by its count. (2 × ${b} + 5 × ${b+2} + ${b+8}) ÷ 8 = ${b+2.25} min.`,'左欄為等候分鐘數|Left column shows minutes')
 }
 case 12:{
  const x=[0,m,m+4,m+8]
  return s('club','column','四日練習（分鐘）|Practice (min)',days(4),x,null,`計入沒有練習的一天，日均練習 ${a(mean(x),m+4)} 分鐘。|Including the rest day, daily practice averaged ${a(mean(x),m+4)} minutes.`,`共練習 ${sum(x)} 分鐘。即使有一天是 0，也要除以 4 天。|Divide ${sum(x)} minutes by all 4 days, including the day at 0.`)
 }
 case 13:
  return s('sale','bar','五張訂單（件）|Items per order','A;B;C;D;E',r,[2,4],y(`若把最大的訂單再加 10 件，中位數仍為 ${m} 件。|Adding 10 items to the largest order leaves the median at ${m}.`,`若把最大的訂單再加 10 件，中位數會增加兩件。|Adding 10 items to the largest order increases the median by two.`),`改動最大的 ${high} 件不影響中間的 ${m} 件。平均數才會增加 2 件。|Raising the maximum of ${high} leaves the middle at ${m}. The mean rises by 2.`)
 case 14:
  return s('venue',['最低|Min','平均|Mean','最高|Max'],'每日入場人次|Daily admissions','本週|Week',[[m-5,m,m+5]],[1],y(`僅憑平均 ${m} 人次，未能斷定每天的中位數。|A mean of ${m} alone does not fix the median daily count.`,`最低和最高相差 10 人次，所以中位數一定是 ${m}。|The range is 10, so the median must be ${m}.`),`例如七天為 ${[m-5,m-2,m-1,m-1,m+2,m+2,m+5].join("、")}。平均 ${m}，中位數卻是 ${m-1}。|Try ${[m-5,m-2,m-1,m-1,m+2,m+2,m+5].join(", ")}. The mean is ${m} but the median is ${m-1}.`)
 case 15:{
  const x=[m,m+1,m+6,m-1,m+4]
  return s('field','line','每日產量（公斤）|Output (kg)',days(5),x,[1,2,3],`星期二至星期四的三天移動平均是 ${a(m+2,m+3)} 公斤。|The three-day moving average for Tuesday to Thursday is ${a(m+2,m+3)} kg.`,`三天合計 ${3*(m+2)} 公斤，除以 3 得 ${m+2} 公斤。|The three days total ${3*(m+2)} kg. Divide by 3 to get ${m+2}.`)
 }
 }
}

export function proportions({l,s,a,y,n,k}){
 const m=n+3,b=10*m,x=2*m,z=3*m,h=5*m
 switch(l){
 case 0:
  return s('sale','share','訂單（張）|Orders','店內|Shop;外送|Delivery;自取|Pickup',[h,z,x],null,`每 100 張訂單中，按比例有 ${a(30,z)} 張屬外送。|At this rate, ${a(30,z)} of every 100 orders are for delivery.`,`共 ${b} 張訂單，其中 ${z} 張外送。${z} ÷ ${b} ＝ 30%。|Of ${b} orders, ${z} are delivered. The proportion is 30%.`)
 case 1:
  return s('print',['小時|Hours','件數|Items'],'工作時數與產量|Hours and output',ab,[[2,4*m],[3,5*m]],null,y('甲線總產量較少，每小時產量卻較高。|A made fewer items but produced more per hour.','乙線總產量較多，每小時產量亦較高。|B produced more items in total and per hour.'),`甲每小時 ${4*m} ÷ 2 ＝ ${2*m} 件。乙每小時約 ${round(5*m/3)} 件。|A made ${4*m} ÷ 2 = ${2*m} per hour. B averaged about ${round(5*m/3)}.`)
 case 2:
  return s('venue','share','票房（千元）|Box office (HK$ ’000)','早場|Early;午場|Midday;夜場|Late',[m,3*m,4*m],null,`夜場佔全日票房的 ${a(50,40)}%。|Late shows brought in ${a(50,40)}% of the day’s ticket revenue.`,`夜場 ${4*m} 千元，總票房 ${8*m} 千元，剛好一半。|Late shows earned ${4*m} thousand out of ${8*m} thousand, exactly half.`)
 case 3:
  return s('trip',['乘客|Riders','班次|Trips'],'人次與班次|Riders and trips',periods,[[6*m,2],[9*m,3]],null,y(`本期增開一班，平均每班仍有 ${3*m} 人次。|With one extra trip, boardings per trip stayed at ${3*m}.`,`總人次增加五成，平均每班人次亦增加五成。|Total boardings rose 50%, so boardings per trip also rose 50%.`),`${6*m} ÷ 2 和 ${9*m} ÷ 3 都是每班 ${3*m} 人次。|Both ${6*m} ÷ 2 and ${9*m} ÷ 3 give ${3*m} riders per trip.`)
 case 4:
  return s('club',['人數|People','費用|Cost'],'活動費（港元）|Cost (HK$)',ab,[[4,4*b],[6,6*(b-5)]],null,`平均每人參加乙項比甲項少付 ${a(5,10)} 元。|Activity B costs HK$${a(5,10)} less per person than A.`,`甲每人 ${4*b} ÷ 4 ＝ ${b} 元，乙每人 ${6*(b-5)} ÷ 6 ＝ ${b-5} 元。|A costs ${4*b} ÷ 4 = ${b} each. B costs ${6*(b-5)} ÷ 6 = ${b-5}.`)
 case 5:
  return s('service',['總數|Total','遲交|Late'],'交件數（件）|Jobs submitted',ab,[[b,m],[3*b,2*m]],null,y('乙站遲交件數較多，遲交率較低。|B had more late jobs but a lower late rate.','乙站遲交件數是甲站兩倍，遲交率也是兩倍。|B had twice as many late jobs and twice the late rate.'),`甲 ${m}/${b} ＝ 10%。乙 ${2*m}/${3*b} 約為 6.7%。|A had ${m}/${b} = 10% late. B had ${2*m}/${3*b}, about 6.7%.`)
 case 6:
  return s('trip',['公里|km','港元|HK$'],'里程及票價|Distance and fare',ab,[[4,4*m],[10,10*(m-1)]],null,`乙線每公里票價為 ${a(m-1,m)} 元。|B costs HK$${a(m-1,m)} per kilometre.`,`乙線票價 ${10*(m-1)} 元，除以 10 公里，每公里 ${m-1} 元。|B costs HK$${10*(m-1)} for 10 km. Divide the fare by 10.`)
 case 7:
  return s('class','share','材料費（元）|Supplies (HK$)','工具|Tools;耗材|Stock;包裝|Packing',[2*m,4*m,2*m],null,y('工具和包裝的合計開支與耗材相同。|Tools and packing together cost the same as stock.','工具和包裝合計佔總開支的四分之一。|Tools and packing together cost a quarter of the budget.'),`工具和包裝合計 ${4*m} 元，等於耗材費，也是 ${8*m} 元的一半。|Tools and packing cost ${4*m} together, matching stock and half of ${8*m}.`)
 case 8:
  return s('sale',['網購|Online','全部|Total'],'訂單（張）|Orders',periods,[[4*m,b],[6*m,2*b]],null,y('網購訂單增加，佔全部訂單的比例卻下降。|Online orders rose while their share of orders fell.','網購訂單增加，佔全部訂單的比例也上升。|Both the count and share of online orders rose.'),`網購由 ${4*m} 張增至 ${6*m} 張，但佔比由 40% 降至 30%。|Online orders rose from ${4*m} to ${6*m}, but their share fell from 40% to 30%.`)
 case 9:
  return s('field',['面積 m²|Area m²','收成 kg|Yield kg'],'種植成績|Crop yield',ab,[[2,2*m],[5,5*(m+1)]],null,`乙地每平方米比甲地多收 ${a(1,3)} 公斤。|B yielded ${a(1,3)} kg more per square metre than A.`,`每平方米的收成，甲是 ${m} 公斤，乙是 ${m+1} 公斤。|Divide by area. A produced ${m} kg/m² and B produced ${m+1} kg/m².`)
 case 10:
  return s('survey',['居民|People','設施|Sites'],'人口與設施|People and sites',ab,[[2000,2*m],[3000,3*m]],null,`兩區每千人均有 ${a(m,m*2)} 個設施。|Both districts have ${a(m,m*2)} sites per 1000 people.`,`甲有 ${2*m} 個供 2 千人使用，乙有 ${3*m} 個供 3 千人使用，都是每千人 ${m} 個。|Divide ${2*m} by 2 and ${3*m} by 3. Both give ${m} per thousand.`)
 case 11:
  return s('print',['原料 kg|Input kg','成品 kg|Output kg'],'原料及成品|Input and output',ab,[[b,8*m],[2*b,14*m]],null,`按重量計，甲批的損耗率是 ${a(20,80)}%。|By weight, batch A lost ${a(20,80)}% of its input.`,`原料 ${b} 公斤減去成品 ${8*m} 公斤。損耗 ${x} 公斤，佔 20%。|Subtract ${8*m} kg of output from ${b} kg of input. The loss is ${x} kg or 20%.`)
 case 12:
  return s('survey','share','首選票（票）|First choices',abc,[4*m,3*m,3*m],null,y('乙和丙合計獲得六成首選票。|B and C together took 60% of first choices.','甲獲得逾半首選票。|A received more than half the first choices.'),`共 ${b} 票，甲有 ${4*m} 票，乙和丙共有 ${6*m} 票。|Out of ${b} votes, A has ${4*m} while B and C have ${6*m} together.`)
 case 13:
  return s('venue',['人次|Visits','時數|Hours'],'入場與開放時間|Visits and hours',ab,[[3*b,6],[2*b,2]],null,`以每小時入場人次計，乙場是甲場的 ${a(2,1.5)} 倍。|Per hour, B drew ${a(2,1.5)} times as many visits as A.`,`甲場每小時 ${3*b} ÷ 6 ＝ ${5*m} 人次，乙場每小時 ${b} 人次。|A drew ${3*b} ÷ 6 = ${5*m} per hour. B drew ${b} per hour.`)
 case 14:
  return s('club',['全員|Members','新會員|New'],'出席活動的會員（人）|Members attending',periods,[[b,x],[2*b,4*m]],null,y('出席的新會員人數增加一倍，新會員佔比不變。|Twice as many new members attended, but their share stayed the same.','出席的新會員人數增加一倍，新會員佔比也增加一倍。|Both the number and share of new members attending doubled.'),`${x} ÷ ${b} 和 ${4*m} ÷ ${2*b} 同樣是 20%。|Both ${x} ÷ ${b} and ${4*m} ÷ ${2*b} give 20%.`)
 case 15:
  return s('sport',['嘗試|Attempts','命中|Hits'],'命中紀錄（次）|Attempts and hits',ab,[[h,z],[b,5*m]],null,y('甲的命中率較高，但命中次數較少。|A had a higher hit rate despite fewer hits.','乙命中次數較多，所以命中率較高。|B landed more hits and had a higher hit rate.'),`甲命中率 ${z}/${h} ＝ 60%，乙為 ${5*m}/${b} ＝ 50%。|A hit ${z}/${h} = 60%. B hit ${5*m}/${b} = 50%.`)
 }
}

export function samples({l,s,a,y,n,k}){
 const m=n+3,b=10*m,r=6*m,j=4*m,d=2*m
 switch(l){
 case 0:
  return s('club',['發出|Sent','交回|Back','贊成|Yes'],'問卷（份）|Ballots','會員|Members',[[b,r,j]],[1,2],`在交回的問卷中，贊成的約佔 ${a(66.7,40)}%。|Of the returned ballots, about ${a(66.7,40)}% were in favour.`,`分母是交回的 ${r} 份。${j} ÷ ${r} 約為 66.7%。|Use the ${r} returned ballots. ${j} ÷ ${r} is about 66.7%.`,'每人只獲發一份|One ballot per member')
 case 1:
  return s('survey','bar','受訪者（人）|Interviewees','贊成|For;反對|Against',[r,j],null,y(`受訪者中，六成贊成延長開放時間。|Of those interviewed, 60% wanted longer hours.`,`全區居民中，六成贊成延長開放時間。|Of all district residents, 60% wanted longer hours.`),`只訪問現場 ${b} 人，當中 ${r} 人贊成。沒有涵蓋未到場的居民。|Only ${b} people on site were asked. The ${r} in favour do not represent absent residents.`,'延長開放時間，僅訪問在場者|Longer hours, on-site poll only')
 case 2:
  return s('service',['發出|Sent','收回|Back'],'意見表（份）|Feedback forms',ab,[[b,r],[2*b,b]],null,y('乙收回的表格較多，回收率卻較低。|B received more forms but had a lower response rate.','乙收回的表格較多，回收率也較高。|B received more forms and had a higher response rate.'),`甲為 ${r}/${b} ＝ 60%。乙為 ${b}/${2*b} ＝ 50%。|A returned ${r}/${b} = 60%. B returned ${b}/${2*b} = 50%.`)
 case 3:
  return s('class','share','全班問卷（人）|Whole-class poll','贊成|For;反對|Against;未回|No reply',[j,d,j],[0,2],`若所有未回覆者都贊成，全班最多有 ${a(8*m,r)} 人贊成。|If all nonrespondents agree, the largest possible number in favour is ${a(8*m,r)}.`,`確定贊成 ${j} 人，尚有 ${j} 人未答。最多 ${j+j} 人贊成。|There are ${j} confirmed yes votes and ${j} unknowns, at most ${2*j} yes votes.`)
 case 4:
  return s('survey',['投票|Votes','帳戶|Accounts'],'網上投票|Online poll','總計|Total',[[b,r]],null,y(`總票數比投票帳戶數多 ${j}，至少一個帳戶投了多票。|With ${j} more votes than accounts, at least one account voted twice or more.`,`共有 ${b} 名不同的人投票。|Exactly ${b} different people voted.`),`${b} 票來自 ${r} 個帳戶。票數不等於人數，帳戶也不等於人。|${b} votes came from ${r} accounts. Neither total identifies distinct people.`,'每票由一個帳戶投出|One account per vote')
 case 5:
  return s('venue',['一次|Once','兩次|Twice'],'按到訪次數分組（人）|Visitors by frequency','人數|People',[[r,d]],null,`這批訪客合共有 ${a(b,8*m)} 到訪人次。|These visitors made ${a(b,8*m)} visits in total.`,`${r} 人到訪一次，${d} 人各到訪兩次。共 ${r} ＋ 2 × ${d} ＝ ${b} 人次。|${r} came once and ${d} came twice, giving ${r} + 2 × ${d} = ${b} visits.`)
 case 6:
  return s('trip','column','乘客評價（人）|Passengers surveyed','滿意|Happy;其他|Other',[7*m,3*m],null,y(`本次首班乘客調查的滿意比例為 70%。|Satisfaction was 70% among first-trip respondents.`,'全日各班乘客的滿意比例為 70%。|Satisfaction among all passengers all day was 70%.'),`首班有 ${7*m} 人滿意，共訪問 ${b} 人。沒有其他班次的調查結果。|${7*m} of ${b} first-trip riders were satisfied. No later trips were surveyed.`,'僅調查首班乘客|First departure only')
 case 7:
  return s('field',['甲區|Plot A','乙區|Plot B','丙區|Plot C'],'收成（公斤）|Harvest (kg)','本月|Month',[[b,'—',r]],[0,1,2],y(`有紀錄的兩區合計收成 ${b+r} 公斤。|The two recorded plots yielded ${b+r} kg in total.`,`三區收成的合計必定為 ${b+r} 公斤。|The three plots together yielded exactly ${b+r} kg.`),`只知道甲 ${b} 公斤及丙 ${r} 公斤。乙的破折號代表缺報，不能當作 0。|A and C yielded ${b} and ${r} kg. B’s dash marks a missing value, not zero.`,'— 代表缺報|— means missing')
 case 8:
  return s('club',['全體|All','回覆|Replies','續會|Renew'],'續會意向（人）|Renewal poll','人數|Count',[[b,j,3*m]],null,y('回覆者有四分之三打算續會。|Three in four respondents plan to renew.','全體會員有四分之三打算續會。|Three in four members plan to renew.'),`${3*m} 人佔自願回覆的 ${j} 人的 75%。另有 ${r} 人沒有回覆。|${3*m} of ${j} volunteers plan to renew. The other ${r} members did not reply.`,'自願回覆，每人一次|Voluntary, one reply each')
 case 9:
  return s('class',['全體|All','受訪|Sample'],'兩班調查（人）|Class survey',ab,[[r,3*m],[j,m]],null,`甲班佔全體六成，佔樣本的 ${a(75,60)}%。|Class A makes up 60% of everyone and ${a(75,60)}% of the sample.`,`甲班有 ${3*m} 人受訪，共訪問 ${j} 人，佔 75%，高於全體中的 60%。|A supplied ${3*m} of ${j} interviews, 75%, above its 60% population share.`)
 case 10:
  return s('survey',['正面|Good','其他|Other'],'已刊登評語（則）|Published reviews','刊出|Printed',[[b,0]],null,y(`刊登的 ${b} 則評語全屬正面。|All ${b} published reviews were positive.`,'收到的評語全部正面。|All reviews received were positive.'),`刊出的 ${b} 則全屬正面。編輯作過篩選，未刊出的評語沒有列明。|All ${b} published comments were positive. The editor selected them. Unpublished comments are unknown.`,'只列編輯選刊的評語|Editor’s selection only')
 case 11:
  return s('sale',['全部|All','回覆|Replies','滿意|Happy'],'顧客意見（人）|Customer poll','人數|Count',[[b,r,5*m]],null,`以全部顧客為分母，已確認滿意的至少佔 ${a(50,83.3)}%。|At least ${a(50,83.3)}% of all customers are known to be satisfied.`,`已確認滿意 ${5*m} 人，全體 ${b} 人。若其餘都不滿意，剛好佔一半。|There are ${5*m} known satisfied customers out of ${b}. If no one else is satisfied, that is 50%.`)
 case 12:
  return s('service',['人次|Visits','會員|Members'],'每人最少到訪一次|Each member visited','總計|All',[[b,b-1]],null,y('剛好有一名會員到訪了兩次。|Exactly one member visited twice.','有兩名會員各到訪了兩次。|Two members each visited twice.'),`${b-1} 人各來一次後，${b} 人次只剩 1 次額外到訪。|One visit for each of ${b-1} members leaves just one extra visit out of ${b}.`,'只計會員到訪|Members only')
 case 13:
  return s('club',['甲項|A','乙項|B'],'可複選的調查（人）|Select all that apply','人數|People',[[7*m,6*m]],null,`至少有 ${a(3*m,6*m)} 人同時選了兩項。|At least ${a(3*m,6*m)} people chose both options.`,`共 ${13*m} 次選擇，只有 ${b} 人。重疊人數最少為 ${13*m-b}。|There are ${13*m} selections by ${b} people. At least ${3*m} people must overlap.`,`共有 ${b} 位受訪者|${b} respondents`)
 case 14:
  return s('venue',['全週|Week','週末|Weekend'],'入場人次|Admissions','總計|All',[[b,r]],null,`只在週末訪問，便沒有涵蓋全週 ${a(40,60)}% 的入場人次。|A weekend-only survey misses ${a(40,60)}% of weekly admissions.`,`全週 ${b} 人次減去週末 ${r} 人次。平日的 ${j} 人次佔全週 40%。|Weekday admissions are ${b} − ${r} = ${j}, or 40% of the week.`)
 case 15:
  return s('print',['總件數|All','抽查|Checked','不合格|Faulty'],'抽查紀錄（件）|Inspection (items)','首批|Batch',[[b,d,1]],null,y(`抽查的 ${d} 件中有 1 件不合格。|One of the ${d} inspected items was faulty.`,`整批貨只有 1 件不合格。|The entire batch contained just one faulty item.`),`只查了 ${d} 件，還有 ${b-d} 件未查，不能把樣本結果當成全數。|Only ${d} were inspected. The remaining ${b-d} items are unchecked.`,'不合格數只計抽查件|Faults among checked items only')
 }
}


export function chance({l,s,a,y,n,k}){
 const m=n+2,f=4*m,w=6*m,total=10*m
 const chanceLabel='從所述組別中等機會抽一人|One random pick from the stated group'
 const warn='已知實況與檢查結果（件）|Actual status and flags'
 const flags=['報警|Flag','未報|No flag'],condition='有問題|Faulty;正常|Sound'
 const entries=[[3*m,m],[2*m,4*m]]
 const urn=['白球|White','黑球|Black']
 const tickets='抽獎活動|Prize draw'
 const draw='混合後，每個球被抽中的機會相等|Each ball is equally likely'
 switch(l){
 case 0:
  return s('class',['及格|Pass','未及格|Fail'],'考核結果（人）|Results',ab,entries,[0,1],`從甲班隨機抽一人，及格的機會為 ${a(75,60)}%。|A random member of class A has a ${a(75,60)}% chance of passing.`,`只看甲班。${3*m} 人及格，共 ${f} 人，機會是 75%。|Restrict the pool to A. ${3*m} out of ${f} passed, or 75%.`)
 case 1:
  return s('class',['及格|Pass','未及格|Fail'],'考核結果（人）|Results',ab,[[4*m,4*m],[m,2*m]],[0,2],`在及格者中，甲班學生佔 ${a(80,50)}%。|Class A accounts for ${a(80,50)}% of those who passed.`,`只看及格一欄。共 ${5*m} 人，甲班佔 ${4*m} 人，比例為 80%。|The pass column contains ${5*m} students. ${4*m} from A represent 80%.`)
 case 2:
  return s('alarm',flags,warn,condition,[[m,0],[4*m,95*m]],[0,2],y('報警的物件中，只有兩成確實有問題。|Just 20% of flagged items were faulty.','檢查找出了所有問題件，所以每次報警都屬實。|Every fault was detected, so every flag was a real fault.'),`${5*m} 件報警，只有 ${m} 件真有問題。${m} ÷ ${5*m} ＝ 20%。|There were ${5*m} flags but only ${m} genuine faults. That is 20%.`)
 case 3:
  return s('alarm',flags,warn,condition,[[m,2],[2*m,8*m]],[2,3],`在正常物件中，誤報佔 ${a(20,round(200/3))}%。|Among sound items, ${a(20,round(200/3))}% were incorrectly flagged.`,`只看正常一行。${2*m} 件誤報，正常共 ${total} 件，誤報率是 20%。|Read the sound row. ${2*m} of ${total} were flagged in error, a rate of 20%.`)
 case 4:
  return s('club',['參賽|Enter','未參賽|Sit out'],'新舊會員（人）|Contest entry','新|New;舊|Returning',entries,[0],`全體會員中，既是新會員又參賽的佔 ${a(30,75)}%。|${a(30,75)}% of all members are new members who entered.`,`新會員中有 ${3*m} 人參賽。用全體 ${total} 人作分母，得 30%。|${3*m} new members entered. Divide by the full membership of ${total} to get 30%.`)
 case 5:
  return s(tickets,urn,'袋內球數|Balls in the bag','球數|Balls',[[n+1,2]],null,`抽到白球後不放回，第二次抽到白球的機會是 ${a(n,n+1)}/${n+2}。|After a white ball is kept out, the next draw is white with probability ${a(n,n+1)}/${n+2}.`,`白球剩 ${n} 個，黑球仍有 2 個。分母和白球數各減 1。|After the draw, ${n} white and 2 black balls remain. Both the white count and total fall by one.`,draw)
 case 6:
  return s('club',['泳隊|Swim','跑隊|Run','兩隊|Both'],'隊員（人）|Team members','人數|People',[[f,3*m,m]],null,`最少參加其中一隊的有 ${a(6*m,7*m)} 人。|${a(6*m,7*m)} members joined at least one of the two teams.`,`${f} ＋ ${3*m} − ${m} ＝ ${6*m} 人，同時參加者只計一次。|${f} + ${3*m} − ${m} = ${6*m}. Count members of both teams only once.`)
 case 7:
  return s(tickets,'share','等機會抽一張（張）|Equally likely tickets','大獎|Top;小獎|Small;未中|None',[m,2*m,7*m],null,`抽一張沒有中獎的機會為 ${a(70,90)}%。|The chance of no prize on one draw is ${a(70,90)}%.`,`共 ${total} 張，大小獎合共 ${3*m} 張。餘下 ${7*m} 張無獎。|Of ${total} tickets, ${3*m} win either prize. The other ${7*m} win nothing.`)
 case 8:
  return s('class',['參賽|Enter','未參賽|Sit out'],'比賽報名（人）|Contest entries',ab,[[m,2*m],[2*m,4*m]],null,y('就這兩班的紀錄而言，知道班別不會改變參賽比例。|In these records, knowing the class leaves the entry proportion unchanged.','乙班參賽者有甲班的兩倍，所以參賽比例為兩倍。|B has twice as many entrants, so its entry rate is twice as high.'),`甲 ${m}/${3*m}，乙 ${2*m}/${6*m}。兩班都有三分之一參賽。|A entered ${m}/${3*m}, B ${2*m}/${6*m}. Both rates are one third.`)
 case 9:
  return s(tickets,urn,'袋內球數|Balls in the bag','球數|Balls',[[m,m]],null,y('每次抽後放回再混合，連抽兩個白球的機會是 25%。|With replacement and mixing, two white draws have probability 25%.','每次抽後放回再混合，連抽兩個白球的機會是 50%。|With replacement and mixing, two white draws have probability 50%.'),`每次有 ${m}/${2*m} 機會抽到白球。兩次都是白球的機會是 ½ × ½ ＝ ¼。|Each draw has ${m}/${2*m} chance of white. For both draws, multiply ½ by ½ to get ¼.`,draw)
 case 10:
  return s('alarm',flags,warn,condition,[[3*m,m],[m,15*m]],[1,3],`在未報警的物件中，仍有 ${a(6.25,25)}% 真有問題。|Of unflagged items, ${a(6.25,25)}% were faulty.`,`未報警共 ${16*m} 件，其中 ${m} 件有問題，比例為 1/16。|${m} of ${16*m} unflagged items were faulty, a proportion of 1/16.`)
 case 11:
  return s('survey',['帶傘|Umbrella','沒有|None'],'兩個時段（人）|Umbrellas','早|AM;晚|PM',[[m,3*m],[3*m,m]],[0,2],`從帶傘者中隨機抽一人，來自早上的機會是 ${a(25,50)}%。|A randomly chosen umbrella carrier has a ${a(25,50)}% chance of being from the morning group.`,`帶傘者共有 ${f} 人，早上佔 ${m} 人，即四分之一。|Among ${f} carriers, ${m} are from the morning group. That is one quarter.`,chanceLabel)
 case 12:
  return s(tickets,urn,'袋內球數|Balls in the bag','球數|Balls',[[m,1]],null,y('連抽兩次不放回，至少有一次是白球。|Two draws without replacement must include at least one white ball.','連抽兩次不放回，有機會兩次都是黑球。|Two draws without replacement could both be black.'),`袋內只有 1 個黑球及 ${m} 個白球。黑球抽出後沒有第二個。|There is only 1 black ball among ${m} white ones. It cannot be drawn again when kept out.`,draw)
 case 13:
  return s('sport',['勝|Win','負|Loss'],'比賽結果（場）|Results','主場|Home;作客|Away',[[m,m],[3*m,m]],[0,1,2,3],`隨機抽一場比賽，勝出的機會約為 ${a(66.7,62.5)}%。|A randomly selected match was a win with probability about ${a(66.7,62.5)}%.`,`共勝 ${4*m} 場，總場數 ${6*m}。不能把兩組勝率直接平均。|There were ${4*m} wins in ${6*m} matches. Home and away do not have equal totals.`)
 case 14:
  return s('club',['會員|Members','參賽者|Entered'],'參賽人數|Contest entries',ab,[[m*4,m],[m*8,m*2]],null,y(`從參賽者抽一人，來自乙組的機會為三分之二。|A random entrant has a two-thirds chance of belonging to B.`,'乙組有四分之一參賽，所以參賽者中有四分之一來自乙組。|A quarter of B entered, so a quarter of entrants come from B.'),`乙組佔參賽者 ${2*m}/${3*m}。反過來，參賽者佔乙組 ${2*m}/${8*m}。|B supplies ${2*m}/${3*m} of the entrants. The fraction of B entering is ${2*m}/${8*m}.`,'參賽者都是會員|All entrants are members')
 case 15:
  return s('class',['通過|Pass','未通過|Fail'],'第二關結果（人）|Round 2 results','晉級者|Advanced',[[3*m,m]],null,`以最初 ${total} 名參加者計，通過兩關的比例為 ${a(30,75)}%。|Of the original ${total} participants, ${a(30,75)}% passed both rounds.`,`共 ${f} 人晉級，${3*m} 人再通過。除以原來 ${total} 人，得 30%。|${f} advanced and ${3*m} passed round two. Divide by the original ${total} to get 30%.`,`首關 ${total} 人，僅通過者可進入第二關|${total} started. Only round 1 passes advanced.`)
 }
}

export function weights({l,s,a,y,n,k}){
 const b=n+4,m=n+2,r=40+5*n,p=r+20,h=4*b
 const runs=['人數|People','平均分|Mean']
 const ratioNote='每格為成功次數／嘗試次數|Cells show successes / attempts'
 const hit=(success,attempt)=>success*m+'/'+attempt*m
 switch(l){
 case 0:
  return s('class',runs,'測驗成績（分）|Test scores',ab,[[b,r],[3*b,p]],null,`兩班合併後平均得 ${a(r+15,r+10)} 分。|The combined mean score is ${a(r+15,r+10)} points.`,`乙班人數是甲班的 3 倍。合併平均為 (${r} ＋ 3 × ${p}) ÷ 4 ＝ ${r+15} 分。|B is three times as large. The combined mean is (${r} + 3 × ${p}) ÷ 4 = ${r+15}.`)
 case 1:
  return s('service',['宗數|Jobs','平均分鐘|Mean min'],'平均耗時（分鐘）|Time per job',ab,[[4*b,8+n],[b,18+n]],null,`兩組合計，每宗平均需 ${a(10+n,13+n)} 分鐘。|Across both groups, each job took ${a(10+n,13+n)} minutes on average.`,`每 5 宗有 4 宗在甲組。平均為 (4 × ${8+n} ＋ ${18+n}) ÷ 5 ＝ ${10+n} 分鐘。|Four jobs in five are in A. The mean is (4 × ${8+n} + ${18+n}) ÷ 5 = ${10+n} min.`)
 case 2:
  return s('survey',['總票|All','贊成|For'],'兩站投票（票）|Votes',ab,[[10*m,8*m],[30*m,12*m]],null,`兩站合計贊成票佔 ${a(50,60)}%。|Together the two stations recorded ${a(50,60)}% in favour.`,`贊成票合計 ${20*m}，總票數 ${40*m}。直接平均 80% 與 40% 會忽略票數。|Pool ${20*m} yes votes out of ${40*m}. Averaging 80% and 40% ignores the different totals.`)
 case 3:{
  const q=5+n
  return s('sale',['件數|Units','單價|Price'],'售價（元）|Selling price (HK$)',ab,[[3*b,q],[2*b,q+10]],null,`兩店合計，每件平均售價為 ${a(q+4,q+5)} 元。|Across both shops, the average price per item was HK$${a(q+4,q+5)}.`,`售出件數比為 3 比 2。每件平均為 (3 × ${q} ＋ 2 × ${q+10}) ÷ 5 ＝ ${q+4} 元。|The sales mix is 3 to 2. Use (3 × ${q} + 2 × ${q+10}) ÷ 5 = ${q+4}.`)
 }
 case 4:
  return s('club',runs,'小組成績（分）|Group scores',abc,[[m,r],[m,r+3],[m,r+12]],null,y(`三組人數相同，直接平均三個平均分可得全體平均 ${r+5} 分。|Equal group sizes let us average the three means to get ${r+5}.`,`合併後平均等於排中間的 ${r+3} 分。|The pooled mean equals the middle score of ${r+3}.`),`每組 ${m} 人，比重相同。(${r} ＋ ${r+3} ＋ ${r+12}) ÷ 3 ＝ ${r+5}。|Each group has ${m} people. (${r} + ${r+3} + ${r+12}) ÷ 3 = ${r+5}.`)
 case 5:
  return s('print',['甲線|Line A','乙線|Line B'],'合格件數／總件數|Passes / items',periods,[[hit(9,10),hit(18,30)],[hit(27,30),hit(6,10)]],null,y('兩線合格率各自不變，合計合格率上升。|Both lines held their own pass rates, while the combined rate rose.','兩線合格率各自不變，合計合格率也不變。|Both pass rates held steady, so the combined rate stayed the same.'),`甲、乙各維持 90% 和 60%。甲線比重增加，合計由 67.5% 升至 82.5%。|A stayed at 90% and B at 60%. More work went to A, lifting the total from 67.5% to 82.5%.`)
 case 6:
  return s('venue',['全票|Full','半票|Half'],'售票張數|Tickets sold',periods,[[3*b,b],[b,3*b]],null,`票數不變，但本期總收入比上期少 ${a(40*b,20*b)} 元。|The same number of tickets brought in HK$${a(40*b,20*b)} less this period.`,`有 ${2*b} 張全票換成半票，每張相差 20 元，收入減少 ${40*b} 元。|${2*b} full tickets became half-price tickets. At HK$20 less each, receipts fell by HK$${40*b}.`,'全票 40 元，半票 20 元|Full HK$40, half HK$20')
 case 7:
  return s('sport',['近距|Near','遠距|Far'],'兩組命中紀錄|Two groups of shots',ab,[[hit(9,10),hit(12,30)],[hit(24,30),hit(3,10)]],null,y('兩種距離的命中率都是甲較高，合計卻是乙較高。|A led at each distance, yet B had a higher overall hit rate.','兩種距離的命中率都是甲較高，合計也是甲較高。|A led at each distance and also led overall.'),`分項為 90% 對 80%、40% 對 30%。甲多投遠球，合計 ${21*m}/${40*m}，低於乙的 ${27*m}/${40*m}。|A led 90% to 80% and 40% to 30%, but tried more far shots. Overall, ${21*m}/${40*m} is below ${27*m}/${40*m}.`,ratioNote)
 case 8:
  return s('class',['筆試|Written','實作|Practical'],'兩科成績（分）|Assessment scores',ab,[[p,r],[r,p]],null,`若筆試佔四分之一、實作佔四分之三，乙比甲高 ${a(10,20)} 分。|With 25% written and 75% practical, B leads A by ${a(10,20)} points.`,`甲加權後為 ${r+5} 分，乙為 ${r+15} 分。實作的比重是筆試的 3 倍。|A scores ${r+5} and B scores ${r+15}. Practical work carries triple the weight.`)
 case 9:
  return s('trip',['繁忙|Peak','其他|Other'],'準時班次／總班次|On time / trips',ab,[[hit(30,50),hit(9,10)],[hit(5,10),hit(40,50)]],null,y('甲在兩個時段都較準時，但乙的全日準時率較高。|A led in each period, but B had a better all-day rate.','甲在兩個時段都較準時，全日準時率亦較高。|A led in each period and across the whole day.'),`甲在繁忙時段佔比較高，全日為 ${39*m}/${60*m} ＝ 65%。乙為 ${45*m}/${60*m} ＝ 75%。|More of A’s trips were at peak time. A ran ${39*m}/${60*m} on time (65%), B ${45*m}/${60*m} (75%).`)
 case 10:
  return s('survey',['人數|People','平均分|Mean'],'評分（分）|Ratings','甲組|A;全體|All',[[m,r],[4*m,r+9]],null,`全體只分甲乙兩組，乙組的平均分為 ${a(r+12,r+18)}。|With just A and B in the survey, group B averaged ${a(r+12,r+18)} points.`,`全體總分減甲組總分，再除以乙組 ${3*m} 人，得 ${r+12} 分。|Subtract A’s total from the combined total. Divide by B’s ${3*m} members to get ${r+12}.`)
 case 11:
  return s('field',['面積 m²|Area m²','公斤/m²|kg/m²'],'每平方米產量|Yield per square metre',ab,[[m,2+n],[3*m,6+n]],null,`合計每平方米產量為 ${a(5+n,4+n)} 公斤。|The combined yield is ${a(5+n,4+n)} kg per square metre.`,`乙地佔四分之三面積。用 (${2+n} ＋ 3 × ${6+n}) ÷ 4 得 ${5+n} 公斤。|B covers 75% of the area. Use (${2+n} + 3 × ${6+n}) ÷ 4 to get ${5+n} kg/m².`)
 case 12:
  return s('class',['甲班|Class A','乙班|Class B'],'及格人數／應考人數|Passes / candidates',periods,[[hit(36,40),hit(4,10)],[hit(19,20),hit(15,30)]],null,y('兩班及格率均上升，全年級及格率卻下降。|Both class rates rose while the year’s combined rate fell.','兩班及格率均上升，全年級及格率亦上升。|Both class pass rates rose, as did the combined rate.'),`甲由 90% 升至 95%，乙由 40% 升至 50%。乙的比重上升，整體由 80% 降至 68%。|A rose from 90% to 95%, B from 40% to 50%. More candidates were in B, so the total fell from 80% to 68%.`,'全年級只有兩班|Two classes in the year')
 case 13:
  return s('service',['上期|Before','本期|Now'],'各站滿意率（%）|Satisfaction (%)',ab,[[r,r+2],[r+20,r+22]],null,y('兩站都上升 2 個百分點，未能判斷合計升跌。|Both sites gained 2 percentage points. The overall direction is unknown.','兩站都上升 2 個百分點，合計必升 2 個百分點。|Both sites gained 2 percentage points. The combined rate rose by the same amount.'),`沒有各站兩期人數。若更多人轉到甲站，合計可能下降，即使兩站各升 2 個百分點。|Counts are missing. A shift to A could lower the total despite a 2-point gain at each site.`)
 case 14:
  return s('公路運輸|Road freight',['距離 km|km','時速|km/h'],'等距往返|Equal distances','去程|Out;回程|Back',[[60*m,30],[60*m,60]],null,`全程平均時速為 ${a(40,45)} 公里。|The average speed for the round trip was ${a(40,45)} km/h.`,`去程 ${2*m} 小時，回程 ${m} 小時。總距離 ${120*m} 公里除以 ${3*m} 小時，得 40 公里／小時。|The legs took ${2*m} and ${m} hours. Divide ${120*m} km by ${3*m} hours to get 40 km/h.`,'不計停留時間|No stops')
 case 15:
  return s('print',['售出|Sold','退回|Returned'],'件數|Units',ab,[[10*m,m],[30*m,6*m]],null,`兩組合計的退回率為 ${a(17.5,15)}%。|The combined return rate is ${a(17.5,15)}%.`,`合計退回 ${7*m} 件，售出 ${40*m} 件。以總件數計，退回率為 17.5%。|Pool ${7*m} returns across ${40*m} sold. The overall rate is 17.5%.`)
 }
}

export function inference({l,s,a,y,n,v,k}){
 const m=5+n,r=30+n*3,b=10*m,x=2*m
 const segments=['之前|Before','之後|After']
 const studied='觀察紀錄，未隨機分組|Observed groups, no random assignment'
 const bounds='端點也可能出現|Endpoints included'
 switch(l){
 case 0:{
  const records=[r,r+4,r+3,r+7]
  return s('club','scatter','橫軸練習分鐘，縱軸得分|Practice in min (x), score (y)',['10','20','30','40'],records,[1,2],y(`練習較久的人未必得分較高，30 分鐘組比 20 分鐘組低 1 分。|Longer practice did not always mean higher scores. The 30-minute group scored one less than the 20-minute group.`,'練習時間愈長，每組得分都比前一組高。|Every increase in practice time came with a higher score.'),`20 分鐘為 ${r+4} 分，30 分鐘卻是 ${r+3} 分。要核對中間各點。|At 20 minutes the score is ${r+4}. At 30 it is ${r+3}. Check the middle points.`,studied)
 }
 case 1:
  return s('海濱|Seafront','scatter','橫軸氣溫 °C，縱軸雪糕銷量|°C (x), ice creams sold (y)',['24','26','28','30'],[r,r+4,r+8,r+12],null,y('四天的紀錄中，氣溫較高的日子雪糕銷量較高。|Across these four days, hotter days had higher ice cream sales.','這四天的紀錄證明，每升溫 2°C 就會令雪糕多售 4 杯。|These four days prove that each 2°C rise causes four extra sales.'),`從 24°C 至 30°C，銷量由 ${r} 增至 ${r+12}。客流也可能改變，不能單憑觀察判定成因。|Sales rose from ${r} to ${r+12} between 24°C and 30°C. Foot traffic may also have changed.`,'四天觀察紀錄|Four days of observations')
 case 2:
  return s('sale','line','銷量（件）|Units sold',months,[b,b+5,b+10,b+15],null,y(`假設每月仍多售 5 件，推算 5 月售出 ${b+20} 件。|Assuming the gain stays at five a month, the May projection is ${b+20} units.`,`4 月以前的趨勢足以確定 5 月售出 ${b+20} 件。|The figures through April establish sales of ${b+20} units in May.`),`4 月為 ${b+15} 件，再加 5 是 ${b+20}。5 月沒有實績，這只是依假設推算。|April shows ${b+15}. Adding 5 gives ${b+20}. May is a projection, not a recorded result.`)
 case 3:
  return s('survey','span','支持率可能範圍（%）|Possible support (%)',ab,[[r-3,r+4],[r+1,r+7]],null,y(`兩個支持率範圍都包含 ${r+2}%。|Both support ranges include ${r+2}%.`,'乙區支持率必定高於甲區。|B is certain to have higher support than A.'),`兩個範圍在 ${r+1}% 至 ${r+4}% 重疊，未能確定誰較高。|Both ranges include ${r+1}% to ${r+4}%. The ranking is uncertain.`,bounds)
 case 4:
  return s('class',['人數|People','平均分|Mean'],'新舊教法測驗（分）|Test scores','新|New;舊|Old',[[m,r+6],[m,r]],null,y('這次隨機分組試驗中，新教法組平均高 6 分。|In this randomised trial the new-method group averaged six points higher.','新教法組每名學生都比舊教法組每名學生高 6 分。|Every new-method pupil beat every other pupil by six points.'),`平均分相差 ${r+6} − ${r} ＝ 6 分。表中沒有個別分數。|The means differ by ${r+6} − ${r} = 6. No individual scores are given.`,'隨機分組，同一試卷|Random allocation, same test')
 case 5:
  return s('venue',segments,'入場人次|Admissions','展覽|Show',[[b,b+x]],null,y(`改票價及延長開放時間後，入場人次增加兩成。|Admissions rose 20% after a price change and longer hours.`,'只改票價一項就令入場人次增加兩成。|The ticket price change alone caused the 20% rise.'),`多了 ${x} 人次，佔原來 ${b} 的 20%。兩項同時改動，不能分開效果。|The gain of ${x} on ${b} is 20%. Two changes at once prevent separating their effects.`,'改票價，同時延長開放時間|Price changed and hours extended')
 case 6:
  return s('sport',segments,'兩組平均得分（分）|Mean scores','試驗|Trial;對照|Control',[[r,r+9],[r-3,r+3]],null,`試驗組的進步幅度比對照組多 ${a(3,6)} 分。|The trial group improved by ${a(3,6)} points more than the controls.`,`試驗組進步 9 分，對照組進步 6 分。兩個增量相差 3 分。|The trial group gained 9 points and controls gained 6. The gains differ by 3 points.`)
 case 7:
  return s('field','span','重量可能範圍（公斤）|Possible weights (kg)',ab,[[r-2,r+1],[r+4,r+7]],null,`即使取最接近的數值，乙也比甲重 ${a(3,6)} 公斤。|Even at the closest possible values, B is ${a(3,6)} kg heavier than A.`,`乙的下限 ${r+4} 減甲的上限 ${r+1}，最小差距是 3 公斤。|B’s lower limit ${r+4} minus A’s upper limit ${r+1} gives a minimum gap of 3 kg.`,bounds)
 case 8:
  return s('service',['人手|Staff','等候分|Wait min'],'不同日子的紀錄|Daily records','一|Mon;二|Tue;三|Wed',[[2,m],[3,m+3],[4,m+6]],null,y('這三天中，人手較多的日子，等候時間也較長。|On these three days, higher staffing went with longer waits.','表中數據顯示增派人手是等候時間延長的原因。|These data show that adding staff caused longer waits.'),`人手由 2 增至 4，等候由 ${m} 至 ${m+6} 分鐘。繁忙日可能同時增加人手和等候時間。|Staffing rose from 2 to 4 and waits from ${m} to ${m+6} min. Busy days could increase both.`,studied)
 case 9:
  return s('print','span','長度可能範圍（厘米）|Possible lengths (cm)',ab,[[b-1,b+1],[b+1,b+3]],null,y(`兩件物品可能同長，都是 ${b+1} 厘米。|Both items could measure ${b+1} cm.`,'乙件的長度必定嚴格大於甲件。|B must be strictly longer than A.'),`甲的上限和乙的下限都是 ${b+1} 厘米。端點可以取到。|A’s upper limit and B’s lower limit both equal ${b+1} cm. The endpoints are possible.`,bounds)
 case 10:{
  const amounts=[k+6,k+3,k+2,k+5,k+8]
  return s('trip','scatter','橫軸站序，縱軸等候分鐘|Stop (x), wait in minutes (y)',['1','2','3','4','5'],amounts,[0,2,4],y('沿線的等候時間先下降，然後上升。|Waits first fell and then rose along the route.','末站比首站多等兩分鐘，沿線每一站都比前站等得久。|The last wait was two minutes longer, and every stop had a longer wait than the previous one.'),`第 1 站 ${k+6} 分鐘，第 3 站降至 ${k+2} 分鐘，第 5 站升至 ${k+8} 分鐘。|Waits fell from ${k+6} at stop 1 to ${k+2} at stop 3, then rose to ${k+8} at stop 5.`)
 }
 case 11:
  return s('club',segments,'訓練前後平均分|Mean scores','參加|Joined;未參加|Others',[[r+8,r+12],[r,r+5]],null,y('參加組最後的平均分較高，但平均進步較少。|Those who joined finished ahead but made a smaller gain.','參加組最後的平均分較高，訓練令他們多進步 7 分。|The final lead shows that training caused seven extra points of improvement.'),`參加組起初已高 8 分，後來只進步 4 分。未參加組進步 5 分。|Participants started 8 ahead and gained 4. Nonparticipants gained 5.`,'學生自行決定參加|Pupils chose whether to join')
 case 12:
  return s('sale',['預測|Forecast','實際|Actual'],'訂單（張）|Order count',ab,[[b,b-3],[b+8,b+6]],null,y('乙的預測較接近實際數量，絕對誤差少一張。|B’s forecast was closer, with an absolute error one order smaller.','甲的預測數字較小，所以絕對誤差較小。|A had the lower forecast and the smaller absolute error.'),`甲相差 ${b} − ${b-3} ＝ 3，乙相差 ${b+8} − ${b+6} ＝ 2。|A missed by ${b} − ${b-3} = 3. B missed by ${b+8} − ${b+6} = 2.`)
 case 13:
  return s('field',['原區|Old','新區|New'],'平均株高（厘米）|Mean height (cm)','幼苗|Plants',[[m,m+4]],null,y('新區的平均株高多 4 厘米，但未能分辨肥料和光照的作用。|The new plot averaged 4 cm taller. Fertiliser and light effects cannot be separated.','新區的肥料單獨使平均株高增加 4 厘米。|The new fertiliser alone increased mean height by 4 cm.'),`平均由 ${m} 至 ${m+4} 厘米。肥料和日照都不同，沒有只改一項的比較。|The means are ${m} and ${m+4} cm. There is no comparison that changes just one factor.`,'兩區肥料和日照均不同|Different fertiliser and sunlight')
 case 14:
  return s('survey',['顯示值|Shown'],'四捨五入至整數的百分比|Percentages rounded to integers',ab,[[r],[r]],null,y(`兩地都顯示 ${r}%，原來的比例仍可能不同。|Both show ${r}%, yet the original percentages could differ.`,`兩地同為 ${r}%，四捨五入前的比例完全相同。|Both show ${r}%, so the unrounded rates were identical.`),`例如 ${r-.2}% 和 ${r+.2}% 都會顯示為 ${r}%。|For example, ${r-.2}% and ${r+.2}% both round to ${r}%.`)
 case 15:
  return s('venue',['樣本|Sample','贊成|For'],'兩次隨機訪問（人）|Two random polls',ab,[[10*m,6*m],[100*m,60*m]],null,y('兩次調查的樣本贊成率相同，未能斷言全體恰好也是六成。|Both samples show 60%. This does not establish an exact 60% for everyone.','兩次抽樣比例相同，足以斷定全體贊成率恰好是六成。|Two matching samples establish exactly 60% support in the population.'),`${6*m}/${10*m} 和 ${60*m}/${100*m} 都是 60%。兩組都是樣本，仍有抽樣誤差。|${6*m}/${10*m} and ${60*m}/${100*m} are both 60%. Both estimates have sampling uncertainty.`)
 }
}

export function final({l,s,a,y,n,k}){
 const m=2+n,x=10*m,u=30+n*5

 switch(l){
 case 0:
  return s('報館|Newspaper',['印量|Printed','退回|Returns'],'報紙（份）|Newspapers',periods,[[10*x,2*x],[12*x,3*x]],null,`扣除退回的報紙後，淨銷量增加 ${a(12.5,20)}%。|After returns, net copies sold rose by ${a(12.5,20)}%.`,`先扣退回量。淨銷量從 ${8*x} 至 ${9*x}，增加 ${x} ÷ ${8*x} ＝ 12.5%。|Net sales went from ${8*x} to ${9*x}. The rise was ${x} ÷ ${8*x} = 12.5%.`,'其餘全部售出|All other copies sold')
 case 1:
  return s('trip',['班次|Trips','平均人次|Riders/trip'],'平均每班上車人次|Mean boardings per trip','早|AM;晚|PM',[[3*m,40],[m,80]],null,`合併早晚兩段，平均每班有 ${a(50,60)} 人次上車。|Pooling both periods gives ${a(50,60)} boardings per trip.`,`總人次為 ${3*m} × 40 ＋ ${m} × 80 ＝ ${200*m}，除以 ${4*m} 班得 50。|Total boardings are ${3*m} × 40 + ${m} × 80 = ${200*m}. Divide by ${4*m} trips to get 50.`)
 case 2:
  return s('survey',['贊成|Yes','反對|No','未回|Silent'],'全區逐戶調查（戶）|District census', '戶數|Homes',[[6*m,m,3*m]],null,y('即使未回覆住戶全部反對，贊成仍超過一半。|Even if every silent household disagrees, a majority still supports the plan.','只要未回覆住戶全部反對，贊成就不會過半。|If every silent household disagrees, support drops to half or less.'),`總戶數 ${10*m}，已確定贊成 ${6*m} 戶，最低支持率仍有 60%。|Among ${10*m} households, ${6*m} confirmed support. Even the lower bound is 60%.`)
 case 3:
  return s('class',['人數|Class','缺席|Absent','及格|Pass'],'考試（人）|Exam',ab,[[8*m,2*m,5*m],[10*m,0,8*m]],null,y('按實際應考人數計，甲班及格率較高，及格人數卻較少。|Among those tested, A had the higher pass rate but fewer passes.','乙班及格人數較多，按應考人數計的及格率也較高。|B had more passes and a higher rate among those tested.'),`先扣缺席。甲為 ${5*m}/${6*m}，約 83.3%。乙為 ${8*m}/${10*m}，即 80%。|Exclude absences. A passed ${5*m}/${6*m}, about 83.3%. B passed ${8*m}/${10*m}, or 80%.`)
 case 4:
  return s('alarm',['報警|Flag','未報|No flag'],'實況與檢查結果（件）|Inspection results','有問題|Faulty;正常|Sound',[[8*m,2*m],[9*m,81*m]],null,y('檢查找出八成問題件，但報警的物件中不足一半有問題。|The check caught 80% of faults, yet fewer than half the flags were real faults.','檢查找出八成問題件，報警的物件中亦有八成有問題。|The check caught 80% of faults, so 80% of flags were genuine.'),`找出 ${8*m}/${10*m} ＝ 80%。報警中真有問題的是 ${8*m}/${17*m}，約 47.1%。|It caught ${8*m}/${10*m} = 80%. Among flags, ${8*m}/${17*m} were real, about 47.1%.`)
 case 5:
  return s('sale',['標價|List','實付|Paid'],'每件價格（元）|Price per item (HK$)',ab,[[x*2,x*1.5],[x,x*.8]],null,`兩款各買一件，合計節省約 ${a(23.3,22.5)}%。|Buying one of each saves about ${a(23.3,22.5)}% on the combined list price.`,`合計原價 ${3*x}，實付 ${23*m}。節省 ${7*m} ÷ ${3*x}，約 23.3%。|Together they list at ${3*x} and cost ${23*m}. The saving is ${7*m} ÷ ${3*x}, about 23.3%.`)
 case 6:
  return s('sport',['上季|Before','今季|Now'],'命中次數／嘗試次數|Hits / attempts',ab,[[8*m+'/'+x,9*m+'/'+x],[3*m+'/'+x,8*m+'/'+(2*x)]],null,y('兩隊命中率同升 10 個百分點，但相對增幅乙隊較大。|Both gained 10 percentage points, but B’s relative rise was larger.','兩隊命中率同升 10 個百分點，相對增幅一樣。|Both gained 10 points, so their relative increases matched.'),'甲由 80% 至 90%，相對增加 12.5%。乙由 30% 至 40%，相對增加約 33.3%。|A rose from 80% to 90%, a 12.5% gain. B rose from 30% to 40%, a gain of about 33.3%.')
 case 7:
  return s('field','span','新舊收成可能範圍（公斤）|Possible yields (kg)',periods,[[x,x+2],[x+5,x+12]],null,`按最保守的比較，收成至少增加 ${a(3,5)} 公斤。|The smallest possible gain in yield is ${a(3,5)} kg.`,`用本期最低 ${x+5} 減上期最高 ${x+2}，最小增量是 3 公斤。|Subtract the earlier high of ${x+2} from the current low of ${x+5}. The smallest gain is 3 kg.`,'可取端點，兩期可獨立取值|Any pair of values in these ranges is possible')
 case 8:
  return s('service',['上期|Before','本期|Now'],'平均等候（分鐘）|Mean wait (min)','新制站|Trial;原制站|Other',[[u,u-6],[u-8,u-12]],null,y('新制站的平均等候減少 6 分鐘，較原制站多減 2 分鐘。|The trial site cut its wait by 6 minutes, 2 more than the other site.','新安排本身令每名顧客都少等 6 分鐘。|The new system alone saved every customer 6 minutes.'),'兩站的平均數分別下降 6 和 4 分鐘。未列個人等候時間，兩站也非隨機選定。|The means fell 6 and 4 minutes. There are no individual times and the sites were not randomised.','由站長自行選擇是否採用新安排|Managers chose whether to adopt')
 case 9:
  return s('百期專刊|Special edition',['讀者|Readers','回覆|Replies','贊成|Yes'],'兩版調查（人）|Reader poll',ab,[[x,5*m,4*m],[3*x,15*m,6*m]],null,y('合併兩版，回覆者剛好有一半贊成。全體讀者的意向仍未知。|Exactly half the respondents agreed. Support among all readers remains unknown.','兩版回覆者分別有八成和四成贊成，合計回覆者有六成贊成。|Support was 80% and 40% among the two groups of respondents, so it was 60% overall.'),`贊成 ${10*m} 人，回覆 ${20*m} 人，比例 50%。另有 ${20*m} 位讀者未回覆。|${10*m} of ${20*m} respondents agreed (50%). Another ${20*m} readers did not respond.`,'兩版讀者不重複，每人限答一次|Separate readerships, at most one reply each')
 case 10:
  return s('sale',['營業時數|Hours','每小時|Per hour'],'每小時訂單（張）|Orders per hour',periods,[[8,x],[6,x*1.5]],null,`本期每小時訂單多五成，整期總訂單則增加 ${a(12.5,50)}%。|Hourly orders rose 50%, while total orders rose ${a(12.5,50)}%.`,`上期 ${x} × 8 ＝ ${8*x} 張。本期 ${x*1.5} × 6 ＝ ${9*x} 張。總量增幅為 12.5%。|The totals are ${x} × 8 = ${8*x} and ${x*1.5} × 6 = ${9*x}. That is a 12.5% rise.`)
 case 11:
  return s('venue',['票數|Tickets','單價|Price'],'入場券（港元）|Admission (HK$)','正價|Full;優惠|Reduced',[[m,u*2],[3*m,u]],null,y('正價票佔張數四分之一，卻佔收入四成。|Full-price tickets made up 25% of sales by count but 40% by revenue.','正價票佔張數四分之一，也佔收入四分之一。|Full-price tickets made up a quarter of both units and revenue.'),`共售 ${4*m} 張。正價票收入 ${m*u*2} 元，佔總收入 ${5*m*u} 元的 40%。|Of ${4*m} tickets, full-price tickets earned ${m*u*2} out of ${5*m*u}, or 40%.`)
 case 12:
  return s('club','dot','五人完成時間（分鐘）|Finish time (min)','A;B;C;D;E',[u-3,u+1,u,u+3,u+14],null,y(`最快者比中位數少用 4 分鐘，最慢者比中位數多用 13 分鐘。|The fastest time is 4 minutes below the median and the slowest is 13 above it.`,`平均數和中位數相同，都是 ${u+1} 分鐘。|The mean and median both equal ${u+1} minutes.`),`中位數 ${u+1} 分鐘。最短 ${u-3}，最長 ${u+14}，平均 ${u+3} 分鐘。|The median is ${u+1}. The endpoints are ${u-3} and ${u+14}. The mean is ${u+3} minutes.`)
 case 13:
  return s('survey',['居民|People','受訪|Asked','贊成|For'],'兩區調查（人）|District survey',ab,[[2*x,x,9*m],[8*x,x,4*m]],null,`若按兩區人口比重推算，整體贊成率為 ${a(50,65)}%。|Weighting by district populations gives an estimated ${a(50,65)}% support.`,`甲區佔兩成人口，乙區佔八成。0.2 × 90% ＋ 0.8 × 40% ＝ 50%。|A has 20% of residents. B has 80%. The estimate is 0.2 × 90% + 0.8 × 40% = 50%.`,'假設各區樣本代表該區|Assume each sample represents its district')
 case 14:
  return s('trip',['年初|Start','年末|End'],'日均乘客（千人次）|Daily boardings (thousands)',ab,[[x,12*m],[2*x,18*m]],null,y('兩線日均人次合計不變，但甲線所佔比例上升。|Combined daily boardings held steady while A’s share rose.','甲線增長 20%，乙線下跌 10%，合計增長 10%。|A rose 20% and B fell 10%, so the combined total rose 10%.'),`兩期合計都是 ${3*x} 千人次。甲線由 ${x} 增至 ${12*m}，佔比由約 33.3% 升至 40%。|Both totals equal ${3*x} thousand. A rose from ${x} to ${12*m}, lifting its share from about 33.3% to 40%.`)
 case 15:
  return s('編輯部|Newsroom',['發出|Sent','退件|Bounced','回覆|Replies'],'讀者電郵（封）|Reader mail',ab,[[10*m,2*m,4*m],[15*m,5*m,5*m]],null,y('剔除退件後，兩版的回覆率均為五成。|After excluding bounced mail, both editions had a 50% response rate.','剔除退件後，乙版的回覆率高於甲版。|After excluding bounces, edition B had a higher response rate.'),`先扣退件。甲為 ${4*m}/${8*m}，乙為 ${5*m}/${10*m}，兩者均為 50%。|Subtract bounced mail. A returned ${4*m}/${8*m}, B ${5*m}/${10*m}. Both equal 50%.`,'每封送達的電郵只計首次回覆|One reply counted per delivered email')
 }
}
