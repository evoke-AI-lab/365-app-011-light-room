// Further editorial assignments on the printed records. Each entry changes
// what must be inferred, not just the names. The prefix identifies the
// edition and lens. The cell list counts from zero in printed reading order.
// '+' is supported. '-' includes statements for which the figure is silent.
const copy=`
005-04- *|班次增加最多的是 1 月至 2 月。|Departures made their biggest gain from January to February.|首段多 6 班，最後一段由 29 增至 36，多 7 班。|The first gain was 6 trips. The final jump from 29 to 36 was 7.
008-04+ 03|4 月比 1 月多開 13 班。|April ran 13 more trips than January.|只比首尾，45 減 32 得 13 班。|Compare the endpoints. Subtract 32 from 45 to get 13 trips.
010-04- 12|2 月比 3 月少開 2 班。|February ran two fewer trips than March.|2 月 26 班，3 月 24 班。2 月反而多兩班。|February ran 26 trips against 24 in March. That is two more.
008-05- 01|甲區的收成比乙區多 13 公斤。|Plot A produced 13 kg more than B.|甲為 33 公斤，乙為 26 公斤。相差 7 公斤。|A yielded 33 kg and B yielded 26. The difference was 7 kg.
009-08- 01|東站上午的上車人次較下午多 15。|At East, the morning count exceeded the afternoon count by 15.|東站上午 36 人次，下午 51 人次，較多的是下午。|East counted 36 in the morning and 51 in the afternoon. Afternoon was busier.
005-11+ 12|星期二和星期三合計售出 25 張門票。|The two days from Tuesday to Wednesday sold 25 tickets in total.|星期二有紀錄，為 0 張。0 加 25 仍是 25。|Tuesday recorded 0 tickets. Adding Wednesday’s 25 gives 25.
007-11- 02|星期三的門票銷量已回到星期一的水平。|Wednesday’s sales had recovered to Monday’s level.|星期一售出 45 張，星期三只有 32 張，仍少 13 張。|Wednesday sold 32 tickets, still 13 short of Monday’s 45.
006-14- 01|乙比第二名多得 6 票。|B finished six votes ahead of the runner-up.|第二名是甲，有 28 票。乙有 32 票，只多 4 票。|A came second on 28. B’s 32 votes put it four ahead.
007-14+ 02|甲、丙合計取得 68 票。|A and C received 68 votes between them.|甲有 35 票，丙有 33 票，合計 68 票。|Add 35 votes for A to 33 for C to get 68.
009-14- 02|丙再得兩票便能超越甲。|Two more votes for C would put it ahead of A.|19 加 2 得 21，只能與甲平手。|Adding 2 to 19 gives 21, a tie with A.
016-01- *|星期一至星期五合共開出 55 班。|Exactly 55 departures ran from Monday to Friday.|14、18、23 合計 55，只包括三天，欠星期二和星期四。|14 + 18 + 23 covers three days. Tuesday and Thursday are not reported.
017-01+ 02|圖中相隔四天的兩次點算相差 10 班。|The observations four days apart differ by 10 trips.|星期一到星期五相隔四天，29 − 19 ＝ 10。|Monday to Friday is four days. Subtract 19 from 29.
019-01- 12|星期三至五連續兩天增班。|Departures increased on both days after Wednesday.|星期三有 28 班，星期五有 35 班，星期四沒有數字。|Wednesday shows 28 and Friday 35. Thursday’s number is missing.
015-08+ 02|2025 年底比 2021 年底多 9 名學員。|Year-end enrolment rose by nine from 2021 to 2025.|首尾相減為 23 − 14 ＝ 9。這裏不需推測中間年份。|The endpoint difference is 23 − 14 = 9. The missing years do not affect it.
019-08+ 12|2025 年終人數比 2023 年的 28 人多四分之一。|The 2025 count was one quarter above the 2023 total.|由 28 增至 35 人。增加的 7 人是原來 28 人的四分之一。|The count rose from 28 to 35. Seven is one quarter of 28.
020-10+ *|乙線的服務日數是甲線的兩倍，班次卻不足兩倍。|Route B operated twice as many days as A but ran fewer than twice the trips.|4 天是 2 天的兩倍，56 班少於 32 班的兩倍 64 班。|Four days is twice two. B ran 56 trips, short of twice A’s 32.
017-12- 01|兩款各買一包，總淨重是 3.02 公斤。|One of each pack weighs 3.02 kg in total.|1350 ＋ 1850 ＝ 3200 克，換算為 3.2 公斤。|1350 + 1850 = 3200 g, or 3.2 kg.
027-00+ 01|上期比本期少約六分之一入場人次。|Last period’s admissions were about one sixth below this period’s.|比較方向倒轉，要以 96 為分母。16 ÷ 96 ＝ 1/6。|Use 96 as the comparison base. The gap of 16 is one sixth of 96.
025-02- 01|由優惠價回復原價，只需加價兩成。|A 20% increase on the sale price would restore the list price.|56 元回到 70 元要增加 14 元。14 ÷ 56 ＝ 25%。|Getting from 56 to 70 costs an extra 14. That is 25% of 56.
027-02+ 01|優惠期間買五件的費用等於按原價買四件。|Five at the sale price cost as much as four at the list price.|5 × 64 和 4 × 80 都是 320 元。|Both 5 × 64 and 4 × 80 cost HK$320.
030-02- 01|每件減價 18 元，減幅就是 18%。|Saving HK$18 per item means an 18% discount.|減價 18 元佔原價 90 元的 20%。金額和百分率單位不同。|The HK$18 saving is 20% of the HK$90 list price.
027-03- 01|出席比例由四成變成一半，出席人數也增加四分之一。|Attendance went from 40% to half, so the number present grew by a quarter.|只知道 40% 和 50%。兩期的總人數未列，無法計算人數增幅。|The rates are 40% and 50%. Neither group size is shown, so the change in headcount is unknown.
025-04- *|星期一至三，待處理宗數的淨減幅是兩成。|The backlog fell by a net 20% from Monday to Wednesday.|星期一及星期三都是 70 宗，淨變動為零。|Both endpoints are 70 cases. The net change is zero.
028-04+ 01|星期一至二減少的宗數等於星期二積壓的四分之一。|The fall from Monday to Tuesday equals one quarter of Tuesday’s backlog.|少了 80 − 64 ＝ 16 宗，正是 64 宗的四分之一。|The fall is 80 − 64 = 16 cases, a quarter of 64.
030-04- *|減少和回升的宗數相同，所以兩次百分比變動的幅度相同。|The two equal changes in case count are equal percentage changes.|同樣相差 18 宗，先除以 90 得 20%，回升時除以 72 得 25%。|The gap is 18 each way. The bases of 90 and 72 give 20% and 25%.
026-05+ 01|以乙的命中率為基準，甲高約六分之一。|Relative to B’s hit rate, A’s is about one sixth higher.|相差 10 個百分點，以乙的 60% 為基數，10 ÷ 60 ＝ 1/6。|The gap is 10 points. Relative to B’s 60%, that is 10 ÷ 60.
029-05+ 01|甲的失手率是乙的一半。|A’s miss rate is half of B’s.|命中率是 90% 和 80%，失手率便是 10% 和 20%。|Hit rates of 90% and 80% leave miss rates of 10% and 20%.
026-06- *|兩廠合計的訂單增幅超過 10%。|The two factories together gained more than 10% in orders.|總數由 210 增至 230。20 ÷ 210 約為 9.5%。|Totals rose from 210 to 230. The gain of 20 is about 9.5% of 210.
027-06+ 01|甲廠本期的訂單為上期的 112.5%。|A’s orders this period were 112.5% of the previous total.|90 ÷ 80 ＝ 1.125，增加了 12.5%。|90 ÷ 80 = 1.125, an increase of 12.5%.
030-06- 23|乙廠由 180 張訂單增至 190 張，增幅超過 6%。|B’s rise from 180 to 190 orders exceeded 6%.|新增 10 張。10 ÷ 180 約為 5.6%，未達 6%。|The extra 10 orders are about 5.6% of 180, below 6%.
025-07- 01|本期網上銷量比上期多 21 件。|Online sales rose by 21 items this period.|21 是本期總量，扣去上期 7 件才是新增的 14 件。|21 is the new total. Subtract the original 7 to get a gain of 14.
028-07+ 01|上期和本期合計的網上銷量，有四分之三來自本期。|This period accounts for three quarters of sales across both periods.|兩期合共 32 件，其中 24 件來自本期。24 ÷ 32 ＝ 75%。|The two periods total 32 items. This period supplied 24, or 75%.
030-07+ 01|假如本期銷量減少三分之二，便與上期相同。|A two-thirds cut to this period’s sales would match last period.|27 件只剩三分之一，恰好是 9 件。|One third of 27 is 9, matching the earlier total.
027-08+ *|基金先增值 80 元，隨後的跌幅以金額計比增值多 16 元。|The fund gained HK$80, then lost HK$16 more than it gained.|由 400 升至 480，再降至 384。跌了 96 元，比升幅多 16 元。|400 rose to 480 and then fell to 384. The loss of 96 exceeded the gain by 16.
029-11+ 01|乙的平均等候時間比甲長五成。|B’s mean wait is 50% longer than A’s.|多等 27 − 18 ＝ 9 分鐘。9 是甲的 18 分鐘的一半。|The additional 9 minutes are half of A’s 18 minutes.
025-12- *|甲、乙兩場合計的入座率是 75%。|The combined occupancy of A and B was 75%.|共 154 人入座，座位有 210 個。合計約 73.3%，不能直接平均兩率。|154 seats out of 210 were filled, about 73.3%. The venues have different capacities.
028-12+ *|乙場的空位數是甲場的三倍。|B had three times as many empty seats as A.|甲有 80 − 64 ＝ 16 個空位，乙有 160 − 112 ＝ 48 個。|A had 80 − 64 = 16 empty seats. B had 160 − 112 = 48.
029-12- *|若乙場要追上甲場的入座率，只需再坐滿 10 個座位。|Filling ten more seats would bring B up to A’s occupancy rate.|甲入座率為 80%。乙需有 144 人入座，比現有 126 人多 18 人。|A filled 80%. B needs 144 occupied seats, 18 more than its current 126.
024-14- 01|贊成比例由 30% 上升至 60%，相對增幅是 30%。|A rise from 30% to 60% is a 30% relative increase.|上升 30 個百分點，除以原來的 30%，相對增幅是 100%。|The gain is 30 percentage points on a base of 30%, a 100% relative increase.
026-14- 01|本期贊成的人數是上期的兩倍。|Twice as many people agreed this period.|35% 和 70% 是比例。沒有兩期的調查人數，不能斷定人數倍增。|35% and 70% are proportions. The two survey sizes are unknown.
034-00- *|若 A 的等候時間縮短一半，中位數便會低於 10 分鐘。|Halving A’s wait would bring the median below ten minutes.|把 24 改為 12，排列為 9、11、12、12、14。中位數仍是 12。|Replace 24 with 12. The ordered waits are 9, 11, 12, 12, 14. The median stays at 12.
038-00- *|等候時間最長的一人，比五人的平均多等 12 分鐘。|The longest wait exceeded the five-person mean by 12 minutes.|合計 100 分鐘，平均 20 分鐘。最長為 30 分鐘，多了 10 分鐘。|The total is 100 minutes. The maximum of 30 exceeds the mean of 20 by 10.
037-01+ *|若只報首四天，平均每天的入場人次會低於 16。|The first four days alone averaged fewer than 16 admissions.|首四天合共 62 人次，62 ÷ 4 ＝ 15.5。|The first four days total 62 admissions. Divide by 4 to get 15.5.
040-02+ *|五輪得分的中位數和眾數相同。|The median and mode coincide across the five rounds.|由小至大為 16、17、17、18、20。中間及最常出現的都是 17。|Sort the scores to get 16, 17, 17, 18, 20. Both the middle and most frequent score are 17.
035-03- *|甲地三天總收成高於乙地。|Plot A produced more over all three days than B.|15 ＋ 16 ＋ 17 和 12 ＋ 16 ＋ 20 同樣是 48 公斤。|Both rows sum to 48 kg, even though their daily yields differ.
037-03+ 0235|乙地由首日至第三日增加的公斤數是甲地的四倍。|B’s gain from day one to day three was four times A’s in kilograms.|甲增加 2 公斤，乙增加 8 公斤。8 ÷ 2 ＝ 4。|A gained 2 kg and B gained 8 kg. The ratio is 8 ÷ 2 = 4.
039-03+ *|兩地的收成中位數均為 15 公斤。|Both harvests have a median of 15 kg.|兩行已按大小排列，第二個數都是 15。|Both rows are in ascending order. The middle entry in each is 15.
034-05+ *|四班車的上車人次平均為 16，中位數則是 16.5。|The four trips averaged 16 boardings, with a median of 16.5.|64 ÷ 4 ＝ 16。中間兩項是 16 和 17，平均為 16.5。|Divide 64 by 4 for the mean. The central pair, 16 and 17, gives a median of 16.5.
038-05+ *|剔除首班和尾班後，平均上車人次增加半個人次。|Omitting the first and last trips raises the mean by 0.5 boardings.|四班平均 15 人次，中間兩班平均為 (15 ＋ 16) ÷ 2 ＝ 15.5。|All four average 15. The middle two average (15 + 16) ÷ 2 = 15.5.
039-05- 03|首尾兩班的平均上車人次為 18。|The first and last trips averaged 18 boardings.|首尾是 14 和 21 人次。35 ÷ 2 ＝ 17.5。|The two counts are 14 and 21. Their sum of 35 gives a mean of 17.5.
036-06+ *|換人前後，小組閱讀量的中位數都比 18 頁少。|The median number of pages read stayed below 18 after the swap.|兩組排序後的中間值均是 17 頁。|The middle value in both ordered groups is 17 pages.
037-06- *|換一人後，三人閱讀量的全距上升至 9 頁。|After the swap, the range rose to nine pages.|新組最高為 23 頁，最低為 12 頁。全距為 11 頁。|The new high is 23 pages and the low is 12. The range is 11 pages.
040-06+ *|換人後，平均閱讀量比中位數多 3 頁。|After the swap, the mean exceeds the median by three pages.|新組共讀 57 頁，平均 19 頁，中位數 16 頁。|The new group read 57 pages. Its mean is 19 and its median is 16.
036-08+ *|四天中有三天的產量低於四天平均。|Output was below the four-day mean on three days.|合計 64 件，平均 16 件。13、12、14 都低於 16。|The 64 items give a mean of 16. The counts of 13, 12 and 14 are all lower.
037-08- *|即使星期四多生產 8 件，中位數仍為 16 件。|Eight more items on Thursday would leave the median at 16.|中間兩個數是 16 和 17。即使最大值不影響排序，中位數仍是 16.5。|The middle two are 16 and 17. Changing the maximum leaves the median at 16.5.
039-08+ *|產量最高的一天，生產了四天總量的三成以上。|The busiest day contributed over 30% of the four-day output.|31 件佔 88 件約 35.2%。|The busiest day supplied 31 of 88 items, about 35.2%.
036-09- *|刪去最長的一次服務後，餘下四次的平均值等於 9 分鐘。|Removing the longest service time leaves a mean of nine minutes.|餘下時間為 9、9、9、11 分鐘，平均 9.5 分鐘。|The remaining times are 9, 9, 9 and 11. Their mean is 9.5.
037-09+ *|最長一次服務接近中位數的兩倍，但還差一分鐘。|The longest service was one minute short of twice the median.|中位數是 12 分鐘，兩倍為 24 分鐘。最長一次是 23 分鐘。|The median is 12. Twice that is 24 minutes, one more than the maximum of 23.
040-09+ *|這五次服務中，眾數和中位數都是 15 分鐘。|Both the mode and the median service time are 15 minutes.|15 分鐘共出現三次，排序後也位於正中。|The time of 15 minutes appears three times and occupies the middle position.
034-13- *|五張訂單中，至少有三張超過 14 件。|At least three of the five orders exceed 14 items.|只有 16 和 26 超過 14。剛好 14 件不計在內。|Only 16 and 26 exceed 14. An order of exactly 14 does not count.
035-13- *|剔除最大和最小兩張訂單後，餘下平均為 17 件。|Dropping the largest and smallest orders leaves a mean of 17 items.|餘下 16、17、19 共 52 件，平均約 17.3 件。|The remaining 16, 17 and 19 total 52, an average of about 17.3.
039-13- *|若最大一張減至 18 件，新的中位數便是 18 件。|Reducing the largest order to 18 would make the median 18.|新次序為 13、15、16、18、18。中間仍是 16 件。|The new order is 13, 15, 16, 18, 18. The middle remains 16.
047-00+ 12|外送和自取訂單中，外送佔六成。|Among delivery and pickup orders, 60% are deliveries.|外送和自取共 35 張。21 ÷ 35 ＝ 60%。|Restrict the pool to delivery and pickup. Delivery accounts for 21 of 35.
045-01+ *|兩線總產量除以合計工時，平均每工時生產 10.8 件。|Combined output per line-hour is 10.8 items.|兩線共生產 54 件，合計 5 工時。54 ÷ 5 ＝ 10.8。|Combine 54 items and 5 line-hours. Dividing gives 10.8.
048-01- *|若甲、乙各工作三小時並維持原速，兩線產量便相同。|At their recorded rates, three hours on each line would produce equal totals.|甲每小時 14 件，三小時 42 件。乙三小時只有 35 件。|A produces 14 per hour, or 42 in three hours. B produces 35 in three hours.
049-01+ *|甲線用了四成的合計工時，生產的件數卻超過總量四成。|A supplied 40% of the line-hours and over 40% of output.|甲佔 2/5 工時，生產 32/72 件，約佔 44.4%。|A supplied 2 of 5 hours and 32 of 72 items, about 44.4% of output.
046-02- 01|在早場和午場的合計票房中，早場佔三分之一。|Early shows earned a third of combined early and midday revenue.|早場 6 千元，兩場合計 24 千元。6 ÷ 24 ＝ 25%。|Early shows earned 6 thousand of the 24 thousand total, or 25%.
048-02+ 01|午場票房是早場的三倍，兩者相差 14,000 元。|Midday revenue tripled the early figure, a gap of HK$14,000.|21 ÷ 7 ＝ 3。相差 14 千元，即 14,000 元。|21 divided by 7 is 3. The gap is 14 thousand dollars.
049-02- 12|夜場票房比午場高兩成半。|Late shows earned 25% more than midday shows.|相差 8 千元，應以午場 24 千元為基數。8 ÷ 24 約為 33.3%。|Divide the extra 8 thousand by the midday base of 24 thousand. The increase is about 33.3%.
048-03- *|兩期共有 105 人次上車，平均每班為 52.5 人次。|The 105 boardings across both periods average 52.5 per trip.|要除以 2 ＋ 3 ＝ 5 班，不能只除以兩期。105 ÷ 5 ＝ 21。|There were 2 + 3 = 5 trips. Divide 105 by 5, not by the two periods.
043-04+ *|按兩項活動的人次合計，平均每人次花費 47 元。|Across both activities, the cost per participation was HK$47.|合共 200 ＋ 270 ＝ 470 元，除以 10 人次得 47 元。|The combined cost of HK$470 covers 10 participations, at HK$47 each.
048-04+ *|乙項總費用多 110 元，但每位參加者的平均費用低於 70 元。|B cost HK$110 more in total, yet its cost per participant was below HK$70.|390 − 280 ＝ 110。乙項每人 390 ÷ 6 ＝ 65 元。|The gap is 390 − 280 = 110. B cost HK$390 ÷ 6 = HK$65 per person.
050-04+ *|若乙按甲的平均每人費用收費，六人的總費用會多 30 元。|At A’s per-person cost, B’s group of six would pay HK$30 more.|甲每人 320 ÷ 4 ＝ 80 元。六人需 480 元，比 450 元多 30 元。|A cost HK$80 each. Six at that price cost HK$480, HK$30 above HK$450.
046-05+ 13|所有遲交件中，乙站佔三分之二。|B accounts for two thirds of all late submissions.|兩站共遲交 18 件。乙的 12 件佔 12/18。|There were 18 late jobs. B accounts for 12 of them.
047-05- *|兩站合計遲交率達 10%。|The combined late rate reached 10%.|合共遲交 21 件，總數有 280 件。21 ÷ 280 ＝ 7.5%。|The two sites had 21 late submissions out of 280, or 7.5%.
050-05+ 23|乙站每 15 件中，平均有 14 件準時交回。|On average, B received 14 of every 15 jobs on time.|乙站有 240 − 16 ＝ 224 件沒有遲交。224/240 ＝ 14/15。|Of 240 submissions, 224 were on time. The fraction simplifies to 14/15.
044-06+ *|乙線的車費是甲的兩倍，里程卻超過兩倍。|B costs twice as much as A and covers more than twice the distance.|40 ÷ 20 ＝ 2，10 ÷ 4 ＝ 2.5。|The fare ratio is 40 ÷ 20 = 2. The distance ratio is 10 ÷ 4 = 2.5.
045-07- 01|不計包裝，工具開支佔餘下費用的一半。|Excluding packing, tools account for half of the remaining cost.|工具和耗材共 36 元，工具佔 12/36，即三分之一。|Tools cost 12 of the remaining 36 dollars, a third.
048-07- *|耗材開支比包裝開支多 50%。|Stock cost 50% more than packing.|多付 14 元，剛好等於包裝費 14 元，多了 100%。|The extra HK$14 equals the entire packing bill, an increase of 100%.
049-07+ *|若工具費減半，總開支便減少八分之一。|Halving the tool bill cuts the total bill by one eighth.|工具費節省 8 元。原支出為 64 元，8/64 ＝ 1/8。|The saving is HK$8 on an original cost of HK$64, or 1/8.
046-08- 23|本期每十張訂單中有四張是網購。|Four in ten orders this period came online.|36 張網購佔總數 120 張的三成，即每十張有三張。|36 of 120 orders came online. That is three in ten.
047-08+ *|兩期合計，三分之一訂單來自網購。|Across both periods, one order in three was online.|網購共 28 ＋ 42 ＝ 70 張，全部 70 ＋ 140 ＝ 210 張。|There were 70 online orders out of 210 in all, exactly one third.
049-08- *|本期比上期多 80 張訂單，其中一半的增量來自網購。|Of the 80 extra orders, half came from online growth.|網購只增加 48 − 32 ＝ 16 張，佔全部增量的 20%。|Online orders grew by 48 − 32 = 16, or 20% of the increase.
046-09+ *|兩地的總收成超過 45 公斤，但合計每平方米不足 7 公斤。|The plots yielded over 45 kg together but less than 7 kg per square metre.|合共 47 公斤，總面積 7 平方米。47 ÷ 7 約為 6.7。|The 47 kg came from 7 m². That is about 6.7 kg/m².
047-09- *|若甲地按原有單位產量擴至五平方米，便可收成 40 公斤。|At its current yield, A would produce 40 kg on 5 m².|甲每平方米 14 ÷ 2 ＝ 7 公斤，五平方米為 35 公斤。|A yields 7 kg/m². Five square metres would produce 35 kg.
050-09+ *|乙地佔總面積不足四分之三，每平方米的收成卻較高。|B uses under three quarters of the land and has the higher yield per square metre.|乙佔 5/7 面積，每平方米收 9 公斤，高於甲的 8 公斤。|B covers 5 of 7 m², under three quarters. It yields 9 kg/m² against A’s 8.
046-11- 23|乙批每用 10 公斤原料便可製成 8 公斤成品。|Batch B produced 8 kg per 10 kg of input.|84 ÷ 120 ＝ 70%，每 10 公斤只能製成 7 公斤。|84 ÷ 120 = 70%, so 10 kg of input yields 7 kg.
047-11- *|乙批投入原料是甲批兩倍，成品重量也是甲批兩倍。|B used twice A’s input and produced twice its output.|投入的確是兩倍。成品若為兩倍要有 112 公斤，實際只有 98 公斤。|Twice 56 kg would be 112 kg. B supplied only 98 kg of output.
049-11+ *|兩批原料的損耗共 64 公斤。|The two batches lost 64 kg in total.|甲損耗 16 公斤，乙損耗 48 公斤，合計 64 公斤。|A lost 16 kg and B lost 48 kg. The total is 64 kg.
045-12- *|乙、丙同票，因此各佔全部首選票的一半。|B and C tied, so each received half of all first choices.|合計 60 票。乙、丙各有 18 票，都是總數的 30%。|Each has 18 of all 60 votes, or 30%.
047-12+ 01|甲比乙多得三分之一的票。|A received one third more votes than B.|甲多 7 票，以乙的 21 票為基數，7 ÷ 21 ＝ 1/3。|The gap is 7 votes on B’s base of 21. That is one third.
049-12- *|甲與乙的得票率相差 8 個百分點。|A and B were eight percentage points apart.|相差 8 票，總票數是 80。得票率相差 8 ÷ 80 ＝ 10 個百分點。|Eight votes out of 80 give a gap of 10 percentage points.
043-13+ *|甲場佔兩場開放總時數的四分之三，入場人次只佔六成。|A had 75% of the combined opening hours but only 60% of the visits.|開放時數佔 6/8。入場人次佔 150/250。|A supplied 6 of 8 hours and 150 of 250 visits.
046-13+ 23|若乙場維持原來的每小時入場人次，三小時便有 180 人次。|At B’s recorded rate, three hours would bring 180 visits.|乙場每小時 120 ÷ 2 ＝ 60 人次。三小時推算為 180 人次。|B drew 60 visits per hour. Three hours at that rate give 180.
050-13+ *|以兩場的總開放時數計，每開放一小時平均有 50 人次。|Together the venues averaged 50 visits per opening hour.|400 人次分攤在合共 8 個開放小時，平均每小時 50 人次。|Divide 400 visits by 8 combined opening hours to get 50 per hour.
045-14- 13|本期出席的新會員有 24 人，比上期多兩倍。|The 24 new members attending were a 200% increase.|由 12 增至 24 人，增加 12 人。12 ÷ 12 ＝ 100%。|The increase from 12 to 24 is 12, or 100% of the original.
048-14+ 23|本期出席活動的舊會員有 112 人。|The current event had 112 returning members.|總數 140 人減去新會員 28 人，餘下 112 人。|Subtract the 28 new members from 140 to get 112.
049-14- *|本期比上期多 80 人出席，全由新會員帶來。|All 80 extra attendees were new members.|本期新會員只有 32 人。單靠這個分類無法解釋全部 80 人差額。|Only 32 members are labelled new this period, fewer than the gap of 80.
045-15+ *|兩組合計，命中次數超過總嘗試次數的一半。|Together the groups hit more than half their attempts.|共命中 48 次，總嘗試 90 次。48 大於 45。|They hit 48 of 90 attempts. Half of 90 is 45.
047-15- 01|甲組的失手率為六成。|Group A missed six in ten attempts.|甲失手 35 − 21 ＝ 14 次。14 ÷ 35 ＝ 40%。|A missed 14 of 35 attempts, a 40% miss rate.
050-15+ *|如果甲按原命中率再試 40 次，按比例可再命中 24 次。|At A’s recorded rate, a further 40 attempts project to 24 hits.|甲命中 24/40，比例為六成。40 × 60% ＝ 24，這是推算。|A hit 24 of 40. Applying that 60% rate to another 40 projects 24 hits.
055-00+ *|未交回問卷的人數與已投贊成票的人數一樣。|The number who did not respond equals the number who voted yes.|發出 60 份，收回 36 份。餘下 24 份，恰好等於贊成票數。|60 ballots went out and 36 came back. The 24 missing match the 24 yes votes.
058-00- 02|已有過半數獲發問卷的會員投贊成票。|More than half of all members sent a ballot have voted yes.|只確認 28 票贊成，佔獲發問卷 70 人的 40%。|Only 28 of the 70 invited members have voted yes. That is 40%.
060-00+ *|要使全部獲發問卷者的贊成率過半，還要至少 9 票贊成。|A majority of all invitees requires at least nine more yes votes.|80 人過半要 41 票。已有 32 票，尚欠 9 票。|A majority of 80 needs 41 votes. The 32 yes votes leave nine to find.
053-01+ 01|現場受訪者中，贊成人數比反對人數多五成。|On site, supporters outnumbered opponents by 50%.|30 比 20 多 10。增量相對於 20 是一半。|There were 30 for and 20 against. The difference is half of 20.
058-01+ 01|受訪者中，贊成和反對的比例相差 20 個百分點。|The two sides were 20 percentage points apart among those interviewed.|42/70 ＝ 60%，28/70 ＝ 40%。相差 20 個百分點。|42 of 70 gives 60%, while 28 of 70 gives 40%. The gap is 20 points.
059-01- 01|未到場的居民中，反對者也佔四成。|Four in ten residents who stayed away also opposed the proposal.|32/80 是現場受訪者的反對比例。未到場者沒有受訪。|32 of the 80 people on site opposed it. Absentees were not interviewed.
055-02+ *|合併甲乙兩組，回收率超過一半。|Over half of all forms sent to A and B were returned.|共發出 180 份，收回 96 份，多於一半的 90 份。|96 of the 180 forms came back. Half would be 90.
058-02- *|兩組未交回的表格相差 28 份。|The groups differ by 28 unreturned forms.|甲未交回 28 份，乙未交回 70 份，兩組相差 42 份。|A lacks 28 replies and B lacks 70, a gap of 42.
059-02+ *|若只看已收回的表格，乙組佔八分之五。|B supplied five eighths of the returned forms.|回收共 48 ＋ 80 ＝ 128 份。乙組佔 80/128，約分為 5/8。|The 48 and 80 replies total 128. B supplied 80/128, or 5/8.
055-06+ 01|在首班的受訪乘客中，滿意者比其餘乘客多 24 人。|On the first departure, satisfied respondents outnumbered the rest by 24.|只限受訪者，42 − 18 ＝ 24 人。|Within the sample, subtract 18 from 42 to get 24.
057-06- 01|有 21 名受訪者明確表示不滿意。|Exactly 21 respondents said they were dissatisfied.|21 人只列作「其他」，當中可能包括持中立意見的人。|The 21 are labelled “Other”. That group could include neutral responses.
060-06+ 01|只憑這次調查，無法比較不同班次的滿意率。|This survey alone cannot compare satisfaction between departures.|只列出首班共 80 名受訪者，其他班次沒有資料。|All 80 respondents came from the first departure. There is no second sample.
054-08+ *|若未回覆者全不續會，打算續會的人數佔全體三成。|If none of the nonrespondents plan to renew, support for renewal is 30% overall.|回覆者中 15 人打算續會。按假設，全體的比例為 15 ÷ 50 ＝ 30%。|Under that assumption, only the 15 confirmed renewals count. Divide by 50.
057-08- *|未回覆者即使全打算續會，全體續會意向也不會超過八成。|Even if every nonrespondent plans to renew, overall intent cannot exceed 80%.|未回覆 42 人，加上 21 人，最多可有 63/70，即 90%。|42 people did not respond. Adding all of them to 21 gives 63 of 70, or 90%.
059-08+ 01|未回覆的會員比回覆的多一半。|There were 50% more nonrespondents than respondents.|80 人中有 32 人回覆，未回覆 48 人。多出的 16 人是 32 人的一半。|There were 32 replies and 48 nonresponses. The extra 16 are half of 32.
055-09- *|兩班受訪人數都是各班人數的一半。|Both classes contributed half their pupils to the survey.|甲為 18/36，乙為 6/24。乙只有四分之一受訪。|A supplied 18 of 36, but B supplied 6 of 24, only a quarter.
057-09+ *|若保留原有受訪者，要讓乙班的取樣比例追上甲班，還要訪問 7 人。|Keeping the current sample, B needs seven more interviews to match A’s sampling rate.|甲取樣一半。乙班 28 人，一半是 14 人，減去已訪的 7 人。|A sampled half its class. Half of B’s 28 is 14, seven more than the current 7.
060-09- *|把兩班合計，全體有一半受訪。|Half of all pupils across both classes were interviewed.|受訪者為 24 ＋ 8 ＝ 32 人，全體 80 人。取樣率是 40%。|24 + 8 gives 32 interviews among 80 pupils, a 40% sample.
058-10- 01|這些刊出的評語是從全部來稿中隨機抽出。|The published reviews were drawn at random from all submissions.|只知 70 則評語經編輯選刊，沒有列出隨機抽樣方法。|The 70 comments were selected by editors. No random procedure is described.
056-11- *|未回覆的顧客都不滿意。|Every customer who did not reply was dissatisfied.|60 人中有 24 人沒有回覆。他們的意見未知。|24 of the 60 customers did not reply. Their opinions remain unknown.
057-11+ *|即使未回覆者全部滿意，滿意的顧客最多也只有 63 人。|Even if every nonrespondent is satisfied, the maximum is 63 happy customers.|未回覆 70 − 42 ＝ 28 人，加上已確認的 35 人，最多 63 人。|At most 28 missing replies could join the 35 known satisfied customers.
060-11- 12|在交回問卷的顧客中，滿意的只佔一半。|Exactly half the respondents were satisfied.|回覆者有 48 人，滿意者有 40 人。40/48 約為 83.3%。|40 of 48 respondents were satisfied, about 83.3%.
056-12+ 01|只到訪一次的會員共有 58 名。|Exactly 58 members visited only once.|59 人共 60 人次，只有一次額外到訪。所以 58 人來過一次。|60 visits among 59 members leave a single extra visit. That leaves 58 one-time visitors.
057-12- 01|一名會員到訪三次也符合這份紀錄。|The record allows one member to have visited three times.|三次代表額外兩人次。69 人各到訪一次後只剩 1 人次。|A third visit needs two extras. After 69 first visits only one extra is left.
059-12+ 01|平均每人到訪超過一次，但到訪次數的中位數是一次。|Mean visits per member exceed one, yet the median is one.|80/79 大於 1。只有一人到訪兩次，其餘 78 人均只到訪一次。|80/79 exceeds one. A single member visited twice, and the other 78 visited once.
056-14+ 01|週末的入場人次是平日合計的一倍半。|Weekend admissions were 1.5 times all weekday admissions.|平日共 60 − 36 ＝ 24 人次。36 ÷ 24 ＝ 1.5。|Weekdays account for 60 − 36 = 24 visits. Divide 36 by 24.
057-14- 01|本週有四成不同的訪客只在平日到訪。|Four in ten distinct visitors came only on weekdays.|28/70 是平日入場人次的比例。同一人可能在平日和週末都出現。|28/70 is the weekday share of visits. A person may appear on both weekdays and weekends.
060-14+ 01|就算訪問所有週末入場人士，仍沒有直接觀察平日的 32 人次。|Interviewing every weekend arrival still leaves 32 weekday visits unobserved.|全週 80 人次，扣去週末 48 人次，平日有 32 人次。|Subtract the 48 weekend admissions from the weekly total of 80.
056-15- *|若未抽查的全都不合格，整批的不合格件最多有 48 件。|If every unchecked item fails, at most 48 items in the batch could fail.|未查有 48 件，另有 1 件已確定不合格。最多 49 件。|There are 48 unchecked items plus one known fault. The maximum is 49.
058-15- 01|已抽查的貨物佔整批的五成。|Half the batch has been inspected.|14 件佔 70 件的五分之一，即 20%。|14 out of 70 is one fifth of the batch, or 20%.
059-15- 12|抽查的貨物中，合格率不足九成。|Fewer than 90% of the checked items passed.|抽查 16 件，只有 1 件不合格。合格率為 15/16，即 93.75%。|One of 16 checked items failed. The pass rate is 15/16, or 93.75%.
066-00- 02|從所有及格者抽一人，抽中甲班學生的機會是 75%。|Among those who passed, 75% came from A.|及格者共有 25 人。15 人來自甲班，機會是 15/25，即 60%。|Among 25 who passed, 15 are from A. The chance is 60%.
067-00- 13|未及格的學生中，有三分之一來自甲班。|A third of those who failed came from A.|未及格共 30 人，其中甲班 6 人，只佔五分之一。|A accounts for 6 of the 30 who failed, or one fifth.
069-00- *|兩班合計的及格率超過五成。|More than half the pupils in the two classes passed.|及格 21 ＋ 14 ＝ 35 人，總數 70 人，剛好五成。|There were 35 passes among 70 pupils, exactly half.
065-01+ 01|已知學生來自甲班，及格與不及格的機會相同。|For a random member of A, passing and failing are equally likely.|只看甲班，及格和未及格各 20 人。|Restrict the choice to A. There are 20 passes and 20 failures.
068-01- 23|乙班學生的及格率只有兩成。|Only 20% of B passed.|乙班有 6 人及格、12 人未及格。6/18 是三分之一。|B has 6 passes and 12 failures. The rate is 6/18, or one third.
069-01+ *|所有未及格的學生中，甲班所佔比例低於甲班在及格者中的比例。|A’s share of those who failed was lower than its share of those who passed.|甲在未及格者中佔 28/42，約 66.7%。在及格者中佔 28/35，即 80%。|A supplies 28 of 42 failures, about 66.7%, and 28 of 35 passes, or 80%.
065-02- 13|未報警的物件中，仍有 5 件有問題。|Five faulty items escaped detection.|只看未報警一欄，475 件正常，有問題的是 0 件。|The unflagged column contains 475 sound items and zero faults.
068-02+ *|所有物件中，有問題的只佔 1%，報警的卻佔 5%。|Faults make up 1% of all items, while flags make up 5%.|600 件中有 6 件真有問題，報警共有 6 ＋ 24 ＝ 30 件。|Of 600 items, 6 were faulty and 6 + 24 = 30 were flagged.
070-02- 23|正常物件的誤報率為八成。|Four fifths of all sound items triggered false alarms.|正常共 693 件，誤報 28 件，約佔 4%。八成是報警中誤報所佔的比例。|28 of 693 sound items were flagged, about 4%. The 80% figure uses all flags as its base.
065-03+ 01|已知物件有問題，仍有超過四分之一機會未能報警。|Among faulty items, more than a quarter went unflagged.|有問題的共 7 件，漏報 2 件。2/7 約為 28.6%。|Of seven actual faults, two were missed. That is about 28.6%.
068-03- 02|報警紀錄中，真有問題的物件佔一半。|Half the flagged items were genuinely faulty.|共有 6 ＋ 12 ＝ 18 件報警。當中只有 6 件有問題，即三分之一。|There were 6 real faults among 18 flags, a third.
070-03+ 12|誤報件數是漏報件數的七倍。|There were seven false alarms for each missed fault.|正常但報警的有 14 件，有問題但未報警的有 2 件。14 ÷ 2 ＝ 7。|There were 14 sound items flagged and 2 faults missed. Divide 14 by 2.
065-04- 02|已知會員有參賽，他是新會員的機會為 75%。|A randomly selected entrant has a 75% chance of being a new member.|參賽共 25 人，當中 15 人是新會員，佔 60%。75% 的分母是新會員。|New members account for 15 of 25 entrants, or 60%. The 75% figure starts with all new members.
068-04+ 13|沒有參賽的會員中，舊會員佔八成。|Returning members make up 80% of nonparticipants.|只看未參賽一欄。24 ÷ (6 ＋ 24) ＝ 80%。|In the nonparticipant column, 24 of 30 are returning members.
070-04- *|隨機抽一名會員，抽到沒有參賽的舊會員的機會為 80%。|A random member has an 80% chance of being a returning member who did not enter.|所有會員共 70 人，符合兩個條件的有 28 人。28 ÷ 70 ＝ 40%。|28 of all 70 members meet both conditions. That gives 40%.
066-07+ 01|已知這張票有獎，中大獎的機會是三分之一。|Given a winning ticket, the chance of the top prize is one third.|只有 5 張大獎和 10 張小獎符合條件。5 ÷ 15 ＝ 1/3。|Only 5 top and 10 small prizes count. The top prize accounts for 5 of 15.
068-07- *|抽到小獎的機會是三成。|A random draw has a 30% chance of a small prize.|小獎有 12 張，合共 60 張。12 ÷ 60 ＝ 20%。|There are 12 small prizes among 60 tickets. That gives 20%.
070-07+ *|抽不中大獎的機會是九成。|The chance of missing the top prize is 90%.|14 張小獎和 49 張無獎都不屬大獎，合共 63/70。|The 14 small prizes and 49 nonwinning tickets make 63 out of 70.
066-08- 02|已知有人報名參賽，他來自甲班和乙班的機會相同。|A random entrant is equally likely to be from A or B.|甲班有 5 人參賽，乙班有 10 人。抽到乙班的機會是甲班的兩倍。|A has 5 entrants and B has 10. B is twice as likely.
068-08+ *|隨機抽一名學生，來自乙班且沒有參賽的機會是 4/9。|A random pupil has a 4/9 chance of being in B and sitting out.|學生共 54 人，乙班未參賽 24 人。24/54 ＝ 4/9。|24 of all 54 pupils are in B and did not enter. Reduce 24/54 to 4/9.
069-08- 01|甲班隨機抽兩人，不放回，兩人都參賽的機會是 1/9。|Two draws without replacement from A give a 1/9 chance of two entrants.|甲有 21 人，7 人參賽。抽中一名參賽者後剩 6/20，乘積為 1/10。|Start with 7/21. After one entrant is selected, 6 of 20 remain. The product is 1/10.
066-09+ 01|兩次都放回再混合，恰好抽到一黑一白的機會為一半。|With replacement and mixing, the chance of one of each colour is one half.|兩色各 5 個。黑白和白黑各佔 1/4，合共 1/2。|The five balls of each colour give two orders, each with probability 1/4. Add them to get 1/2.
067-09- 01|抽出一個黑球後不放回，下一個仍是黑球的機會為一半。|After keeping out one black ball, the next ball is black with probability one half.|黑球剩 5 個，總數剩 11 個。機會是 5/11，少於一半。|There are 5 black balls left among 11. That is less than half.
070-09+ 01|抽出白球後放回再混合，下一球是白球的機會不變。|Replacing and mixing after a white draw leaves the chance of white unchanged.|放回後仍有 7 個白球，總數 14 個，機會仍為 1/2。|Replacement restores 7 white balls out of 14, still one half.
064-10+ *|檢查結果正確的物件共佔九成。|The inspection classified 90% of all items correctly.|真有問題且報警 12 件，正常且未報警 60 件。72/80 ＝ 90%。|The 12 genuine flags and 60 correct clearances make 72 of 80.
067-10+ *|檢查漏報與誤報件數相同，卻不表示兩種錯誤率相同。|Equal counts of misses and false alarms do not mean equal error rates.|漏報佔問題件 6/24，誤報佔正常件 6/96。分母不同。|Misses account for 6 of 24 faulty items. False alarms account for 6 of 96 sound items.
070-10- 01|有問題的物件之中，檢查找出了九成。|The inspection detected 90% of the genuine faults.|已知有問題的共 28 件，檢查找出 21 件。21 ÷ 28 ＝ 75%。|There were 28 actual faults. The 21 detected represent 75%.
065-11+ 01|早上受訪者中，沒有帶傘的人數是帶傘者的三倍。|In the morning, noncarriers outnumbered umbrella carriers three to one.|只看早上，15 人沒有帶傘，5 人帶傘。15 ÷ 5 ＝ 3。|In the morning row there are 15 without umbrellas and 5 with them.
067-11- *|兩個時段合計，帶傘者超過一半。|More than half of those surveyed across both periods carried umbrellas.|帶傘者共 6 ＋ 18 ＝ 24 人。48 人中剛好一半有帶傘。|There are 6 + 18 = 24 umbrella carriers among 48 people, exactly half.
070-11+ 13|已知受訪者沒有帶傘，他來自早上的機會為 75%。|Given no umbrella, a respondent has a 75% chance of being in the morning group.|沒有帶傘的有 28 人，其中 21 人早上受訪。21/28 ＝ 75%。|Of 28 without umbrellas, 21 were surveyed in the morning.
066-12- 01|抽出一白球後不放回，第二次抽中黑球的機會仍為 1/6。|After a white ball is kept out, the next draw still has a 1/6 chance of black.|剩 4 個白球和 1 個黑球。黑球機會變成 1/5。|Four white balls and one black remain. The chance of black becomes 1/5.
068-12- 01|連抽兩次不放回，恰好一個黑球的機會是 1/7。|Two draws without replacement give a 1/7 chance of exactly one black ball.|唯一黑球可在第一次或第二次出現，兩個位置各佔 1/7，合共 2/7。|The single black ball can appear in either position. Each has chance 1/7, giving 2/7.
070-12- 01|連抽兩次不放回，兩次都是白球的機會超過八成。|Without replacement, the chance of two white draws exceeds 80%.|7/8 × 6/7 ＝ 6/8，即 75%，未達八成。|Multiply 7/8 by 6/7 to get 6/8, or 75%.
063-13+ 02|已知球隊勝出，該場比賽在作客時進行的機會為 75%。|Of all wins, 75% came away from home.|共勝出 16 場，作客勝出 12 場。12/16 ＝ 75%。|Of the 16 wins, 12 were away. That is 75%.
066-13+ 13|球隊輸掉的比賽中，主場與作客各佔一半。|Home and away each account for half the losses.|主場和作客各輸 5 場，合共 10 場。|There are 5 losses at home and 5 away, for 10 in all.
069-13- *|主場比賽佔全部賽事的一半。|Half the fixtures were at home.|主場 14 場，作客 28 場。14/42 是三分之一。|There are 14 home fixtures and 28 away. The home share is 14/42, or one third.
066-14- *|兩組合計，沒有參賽的會員佔三分之一。|One third of the combined membership did not enter.|60 人中有 15 人參賽。餘下 45 人，佔 75%。|15 of 60 entered. The remaining 45 represent 75%.
067-14+ 02|未看參賽紀錄前，從全體會員抽中甲組的機會是三分之一。|A random member, regardless of entry, has a one-third chance of coming from A.|甲有 24 人，乙有 48 人。24 ÷ 72 ＝ 1/3。|A contributes 24 of the 72 members, or one third.
069-14- 01|已知會員來自甲組，他參賽的機會是 1/3。|Given membership of A, the chance of entering is 1/3.|分母只限甲組 28 人，其中 7 人參賽，比例是 1/4。|Use only the 28 members of A. Seven entered, or 1/4.
078-00- *|乙班佔全體人數的四分之三，也佔兩班總分的四分之三。|B accounts for three quarters of both the pupils and the total points.|乙班得 24 × 80 ＝ 1,920 分。兩班共得 2,400 分，乙班佔 80%。|B earned 24 × 80 = 1,920 points out of 2,400. That is 80%.
077-01+ *|甲組每宗耗時較短，處理全部工作所需的總工時卻較多。|A took less time per job but spent more time on its jobs in total.|甲共用 32 × 12 ＝ 384 分鐘，多於乙的 8 × 22 ＝ 176 分鐘。|A spent 32 × 12 = 384 minutes. B spent 8 × 22 = 176 minutes.
076-02+ *|甲站贊成率較高，兩站的贊成票卻有六成來自乙站。|A had a higher approval rate, yet B supplied 60% of the yes votes.|甲站 40/50，乙站 60/150。合共 100 張贊成票，乙佔 60 張。|The rates are 40/50 and 60/150. B accounts for 60 of the 100 yes votes.
077-02- *|把兩站的贊成票合起來，仍比其餘選票多 24 張。|Across the two stations, yes votes outnumber all other votes by 24.|贊成票共 48 ＋ 72 ＝ 120 張。兩站合計 240 張，其他選票也是 120 張。|There are 48 + 72 = 120 yes votes out of 240. The other votes also total 120.
079-02+ *|若兩站票數相同而各自贊成率不變，合計贊成率會升至六成。|With equal turnout and unchanged local rates, overall support would rise to 60%.|目前是 140/280。兩站等票數時，80% 與 40% 各佔一半，合計為 60%。|It is now 140/280. With equal turnout, 80% and 40% have equal weight and give 60%.
074-03+ *|乙店銷量較低，銷售額卻比甲店多 78 元。|B sold fewer items but took HK$78 more than A.|甲店售出 18 件，收 126 元。乙店售出 12 件，收 204 元。相差 78 元。|A earned 18 × 7 = HK$126. B earned 12 × 17 = HK$204, a gap of HK$78.
078-03+ *|若改為兩店各售 20 件，單價不變，總銷售額便會增加 40 元。|At the same prices, selling 20 items per shop would raise total sales by HK$40.|總件數仍是 40 件。從甲店轉到乙店的 4 件，每件多收 10 元。|The total stays at 40 items. Shifting 4 sales from A to B adds HK$10 per item.
076-05+ *|兩期總產量相同，本期不合格的產品卻少了 30 件。|Both periods had equal output, with 30 fewer faulty items this time.|兩期各生產 200 件。上期 135 件合格，本期 165 件合格，不合格數由 65 降至 35。|Of 200 items each time, 135 then 165 passed. Failures fell from 65 to 35.
077-05+ *|甲線佔總產量的比例增加了 50 個百分點，整體合格率增加了 15 個百分點。|A’s share of production rose 50 percentage points. The overall pass rate rose 15 percentage points.|甲線佔比由 60/240 升至 180/240。合格比例由 162/240 升至 198/240。|A’s share went from 60/240 to 180/240. The pass rate rose from 162/240 to 198/240.
079-05- *|本期整體合格率上升，主要是乙線生產的合格品增加。|The overall pass rate rose mainly because B produced more good items.|乙線的合格品由 126 減至 42 件。甲線則由 63 增至 189 件。|B’s number of good items dropped from 126 to 42. A’s rose from 63 to 189.
073-07+ *|若兩組各投同樣多的遠球和近球，分項命中率不變，甲的總命中率會較高。|With equal numbers of near and far shots per group and the same local rates, A would lead.|甲兩項各佔一半，平均為 (90% ＋ 40%) ÷ 2 ＝ 65%。乙同樣計算得 55%。|Giving each distance half the weight gives A (90% + 40%) ÷ 2 = 65%. B gets 55%.
075-07- *|甲比乙多投了 100 次遠球，因此甲的總出手次數也多 100 次。|A took 100 more far shots than B, putting A’s total attempts 100 ahead.|甲的近球次數也少 100 次。兩組分別投了 50 ＋ 150 和 150 ＋ 50 次。|A took 100 fewer near shots. The attempt totals are 50 + 150 and 150 + 50.
079-07- *|兩組遠球命中數相差 63 次，足以抵銷乙在近球的領先。|A’s 63 extra far hits outweighed B’s lead in near hits.|遠球多命中 84 − 21 ＝ 63 次，近球少命中 168 − 63 ＝ 105 次。甲共少 42 次。|A gained 84 − 21 = 63 far hits but lost 168 − 63 = 105 near hits, a net deficit of 42.
076-08+ *|兩科各佔一半時兩人同分。筆試改佔六成、實作四成時，甲會領先 4 分。|A tie at equal weights becomes a 4-point lead for A with 60% written and 40% practical.|各佔一半均得 65 分。改成六比四後，甲得 67 分，乙得 63 分。|With equal weights both score 65. The 60/40 split gives A 67 points and B 63.
078-08- *|只要實作比重高於一半，乙的總分就會超過 75 分。|B would score over 75 whenever practical work counts for more than half.|若實作佔六成，乙得 60 × 0.4 ＋ 80 × 0.6 ＝ 72 分，未超過 75 分。|At a 60% practical weight B gets 60 × 0.4 + 80 × 0.6 = 72, below 75.
079-08- *|只計這兩科，甲乙同分時，每人可得 80 分。|A and B would each score 80 points if the two subjects were weighted to produce a tie.|兩人的分數剛好對調，兩科各佔一半才會同分，均得 (85 ＋ 65) ÷ 2 ＝ 75 分。|The marks are reversed. A tie requires equal weights and gives (85 + 65) ÷ 2 = 75.
075-09- *|甲乙全日各有 300 班，兩者的準時班次相差 10 班。|A and B ran 300 trips each. Their on-time totals differed by 10 trips.|甲準時 195 班，乙準時 225 班，相差 30 班。相差 10 的是百分點。|A had 195 on time and B had 225. The gap is 30 trips, or 10 percentage points.
077-09+ *|全日合計，乙未能準時的班次比甲少 36 班。|Across the day B had 36 fewer trips off schedule than A.|甲有 360 − 234 ＝ 126 班未準時，乙有 360 − 270 ＝ 90 班。|A had 360 − 234 = 126 trips off schedule. B had 360 − 270 = 90.
080-09- *|只比較繁忙時段，甲的準時班次是乙的 6 倍，準時率也是 6 倍。|At peak times A had six times as many on-time trips and six times B’s on-time rate.|班次看 210 對 35，但準時率是 210/350 對 35/70，即 60% 對 50%。|Counts are 210 and 35, but rates are 210/350 and 35/70, or 60% and 50%.
075-11- *|乙地面積是甲地的 3 倍，收成的總重量也是甲地的 3 倍。|B covers three times A’s area and produces three times its harvest by weight.|甲地收成 5 × 5 ＝ 25 公斤。乙地收成 15 × 9 ＝ 135 公斤，是甲地的 5.4 倍。|A yields 5 × 5 = 25 kg. B yields 15 × 9 = 135 kg, or 5.4 times A’s harvest.
079-11- *|兩地若改為面積各半，每平方米產量維持不變，總收成便會增加。|Splitting the same land equally at unchanged yields per m² would increase total output.|7 平方米會由每平方米 11 公斤轉為 7 公斤，總收成減少 7 × 4 ＝ 28 公斤。|Seven m² would shift from 11 to 7 kg per m². Total output would fall by 7 × 4 = 28 kg.
075-12+ *|乙班及格人數增加了 55 人，全年級及格人數卻減少了 30 人。|B added 55 passes, yet the whole year recorded 30 fewer passes.|乙班由 20 人增至 75 人，甲班由 180 人減至 95 人。合計由 200 人減至 170 人。|B rose from 20 to 75 passes. A fell from 180 to 95. The total fell from 200 to 170.
077-12- *|本期若兩班應考人數相同，維持本期各自及格率，全年級仍會有八成及格。|With equal class sizes at current pass rates, the whole year would still have an 80% pass rate.|本期兩班為 95% 和 50%，若人數相同，合計是兩者的平均 72.5%。|Current class rates are 95% and 50%. Giving both equal weight produces 72.5%.
080-12+ *|乙班佔全年級應考人數的比例由兩成增至六成，全年級及格率下跌 12 個百分點。|B’s share of candidates rose from 20% to 60% and the overall pass rate fell 12 percentage points.|乙班由 70/350 升至 210/350。全年級由 280/350 降至 238/350，即 80% 降至 68%。|B’s share rose from 70/350 to 210/350. Passes fell from 280/350 to 238/350, or 80% to 68%.
076-13- *|上期兩站的整體滿意率為 65%，本期為 67%。|Satisfaction across both sites was 65% before and is now 67%.|65% 和 67% 是各站比重相同時的結果。圖中沒有提供各站人數。|65% and 67% assume equal weights. No survey counts are shown for either site.
078-13+ *|若兩期都是甲乙各訪問一百人，兩站合計滿意率就會由七成升至 72%。|With 100 respondents per site in both periods, combined satisfaction would rise from 70% to 72%.|兩站各佔一半。上期有 60 ＋ 80 ＝ 140 人滿意，本期有 62 ＋ 82 ＝ 144 人，分母同為 200。|With equal weights there are 60 + 80 = 140 satisfied people, then 62 + 82 = 144, out of 200 each time.
080-13- *|乙站的滿意率較高，表示兩期在乙站表示滿意的人數都較多。|B’s higher rates mean more satisfied respondents at B in both periods.|本期若甲訪問 200 人、乙訪問 100 人，滿意的分別有 134 人和 87 人。圖中沒有訪問人數。|If A surveyed 200 and B surveyed 100 now, the counts would be 134 and 87. Survey sizes are missing.
076-14+ *|來回各走 300 公里，去程佔全程行車時間的三分之二。|Each leg covers 300 km, but the outward leg takes two thirds of the driving time.|去程 300 ÷ 30 ＝ 10 小時，回程 300 ÷ 60 ＝ 5 小時。去程佔 10/15。|The outward leg takes 300 ÷ 30 = 10 hours, the return 300 ÷ 60 = 5. The outward share is 10/15.
078-14- *|若把去程時速由 30 公里提高至 60 公里，來回所需時間會減半。|Raising the outward speed from 30 to 60 km/h would halve the entire trip time.|原來需 12 ＋ 6 ＝ 18 小時，改後需 6 ＋ 6 ＝ 12 小時。只節省三分之一時間。|The trip goes from 12 + 6 = 18 hours to 6 + 6 = 12 hours. That saves one third.
080-14+ *|若兩程均以每小時 40 公里行駛，所需總時間會與圖中相同。|Driving both legs at 40 km/h would take the same total time as shown.|圖中需 420 ÷ 30 ＋ 420 ÷ 60 ＝ 21 小時。以時速 40 公里走 840 公里也需 21 小時。|The table gives 420 ÷ 30 + 420 ÷ 60 = 21 hours. Driving 840 km at 40 km/h also takes 21 hours.
075-15- *|乙的退回件數是甲的 6 倍，所以退回率相差 6 個百分點。|B had six times the returns, putting its return rate 6 percentage points above A’s.|甲為 5/50 ＝ 10%，乙為 30/150 ＝ 20%。相差 10 個百分點。|A had 5/50 = 10% and B had 30/150 = 20%. The gap is 10 percentage points.
078-15- *|兩組的退回件數中，乙組所佔比例與其銷量佔比相同。|B’s share of all returns equals its share of all items sold.|乙售出 180/240 ＝ 75% 的貨品，卻佔退回件數的 36/42，約 85.7%。|B sold 180/240 = 75% of the items but accounted for 36/42, about 85.7% of returns.
079-15- *|若把乙的退回率降至甲的水平，合計可少退回 14 件。|If B matched A’s return rate at current sales, there would be 14 fewer returns.|甲的退回率是 7/70 ＝ 10%。乙的 210 件中只需退回 21 件，較原來少 21 件。|At A’s rate of 7/70 = 10%, B would have 21 returns on 210 sales. That is 21 fewer.
085-00- *|練習由 10 分鐘增至 40 分鐘，每多練 10 分鐘，得分就增加 2 分。|Between 10 and 40 minutes the score rose by two points per 10-minute step.|三段變化是 ＋4、−1、＋4 分，幅度和方向都不相同。|The successive changes are +4, −1 and +4. Neither the size nor the direction stays constant.
087-00+ 03|40 分鐘組比 10 分鐘組高 7 分，仍不能據此確定多花半小時的效果。|The 40-minute group scored seven more than the 10-minute group. This does not isolate the effect of time.|49 − 42 ＝ 7 分。這是不同組的觀察紀錄，原有程度也可能不同。|49 − 42 = 7. These were observed groups whose starting skills could differ.
090-00- 12|20 和 30 分鐘組的分數證明，額外 10 分鐘會令人少得一分。|The 20- and 30-minute groups prove that an extra 10 minutes costs one point.|兩組分別得 49 和 48 分，但並非隨機分組。其他差異也可能影響分數。|The scores are 49 and 48. Without random assignment, other differences may also explain the gap.
085-01+ 03|由 24°C 至 30°C，雪糕銷量多了 12 杯，增幅超過三成。|The 30°C day saw 12 more ice creams sold than the 24°C day, a rise of over 30%.|相差 51 − 39 ＝ 12 杯。以 39 杯為基數，增幅約 30.8%。|51 − 39 = 12. Relative to 39 sales, that is about 30.8%.
088-01- *|這四天的紀錄顯示，32°C 當天實際售出 58 杯雪糕。|These four days show 58 ice creams actually sold on the 32°C day.|最高氣溫只記至 30°C。54 ＋ 4 ＝ 58 是延續趨勢的推算值。|Observations end at 30°C. Extending the pattern to 54 + 4 = 58 is a projection.
090-01+ *|若每升高 2°C 銷量仍多 4 杯，34°C 時可推算售出 65 杯。|If sales kept rising by four per 2°C, the estimate at 34°C would be 65 ice creams.|由 30°C 至 34°C 有兩段，按假設由 57 加至 65 杯。沒有 34°C 的實測數字。|From 30°C to 34°C is two steps. The estimate is 57 + 8 = 65, with no observation at 34°C.
085-04- *|這次兩組測驗平均分相差 6 分，新教法組的最高分也比舊組高 6 分。|The six-point gap between means also holds between the highest scores in the two groups.|45 和 39 是兩組平均分。每組有 8 人，沒有列出最高分。|45 and 39 are means for groups of eight. Neither maximum is given.
087-04+ *|把 18 份試卷放在一起，平均分會比新教法組的平均分低 3 分。|Across the 18 scripts, the mean is three points below the new group’s mean.|兩組各 9 人，合計平均為 (48 ＋ 42) ÷ 2 ＝ 45 分，比 48 分低 3 分。|There are nine in each group. The pooled mean is (48 + 42) ÷ 2 = 45, three below 48.
089-04- *|兩組人數相同，表示新教法組及格的人數也一定較多。|With equal group sizes, the new group must have had more pupils who passed.|每組有 10 人。只有平均分 51 和 45，沒有及格分數線或分數分布。|Each group has 10 pupils. The means of 51 and 45 give neither the pass mark nor the distribution.
083-05- *|延長開放時間後，每小時平均入場人次增加了兩成。|After hours were extended, admissions per hour rose by 20%.|總人次由 70 增至 84。若開放時間也增加兩成，每小時平均便會不變。|Totals rose from 70 to 84. If hours also rose 20%, the hourly rate would be unchanged.
087-05+ *|若兩期開放時數也相差兩成，後期較長，每小時平均入場人次便相同。|If opening hours also rose 20%, admissions per hour would be unchanged.|後期入場人次為 108 ÷ 90 ＝ 1.2 倍。時數若同為 1.2 倍，比率便相同。|Admissions rose by a factor of 108 ÷ 90 = 1.2. Scaling hours by 1.2 as well leaves the rate unchanged.
089-05+ *|改動後多了 20 人次。單憑這些數據，無法判斷售票收入是否上升。|There were 20 extra admissions. The figures do not settle whether ticket revenue rose.|入場人次由 100 增至 120，但未列改動前後的票價或售票量。|Admissions went from 100 to 120. The ticket prices and numbers of paid tickets are missing.
086-06- *|試驗組最後領先 6 分，表示起初兩組的平均分相同。|The trial group’s final lead of six points means both groups started level.|起初是 39 分對 36 分，試驗組本來已領先 3 分。最後的領先幅度為 48 − 42 ＝ 6 分。|The trial group started ahead by 39 − 36 = 3 points and finished ahead by 48 − 42 = 6.
087-06+ *|試驗組的領先幅度增加一倍，但進步分數沒有對照組的兩倍。|The trial group doubled its lead, yet its gain was less than twice the control group’s gain.|領先由 42 − 39 ＝ 3 分擴大至 51 − 45 ＝ 6 分。兩組進步分別是 9 分和 6 分。|The lead rose from 42 − 39 = 3 to 51 − 45 = 6 points. The gains themselves were 9 and 6.
090-06- *|兩組都進步了，對照組的平均分升幅較大。|Both improved, with the larger percentage gain in the control group.|試驗組升 9/45 ＝ 20%。對照組升 6/42，約 14.3%。|The trial group gained 9/45 = 20%. Controls gained 6/42, about 14.3%.
085-07+ *|無論兩個重量在各自範圍內如何取值，兩者相差都不會超過 9 公斤。|Whatever the two weights within the ranges, the gap cannot exceed 9 kg.|最大可能差距不會超過乙的上限 46 減甲的下限 37，即 9 公斤。|B is at most 46 and A is at least 37. The gap is bounded by 46 − 37 = 9 kg.
088-07- *|兩個範圍闊度相同，表示乙的實際重量比甲重 6 公斤。|Equal widths mean B’s actual weight exceeds A’s by exactly 6 kg.|兩個下限相差 6 公斤，但甲可重 43 公斤，乙可重 46 公斤，兩者只差 3 公斤。|The lower limits differ by 6 kg, but A at 43 and B at 46 would be just 3 kg apart.
090-07+ *|把甲乙的重量相加，總重量至少為 92 公斤，最多為 98 公斤。|The two weights together are at least 92 kg and at most 98 kg.|兩個下限合計 43 ＋ 49 ＝ 92 公斤。兩個上限合計 46 ＋ 52 ＝ 98 公斤。|The lower limits add to 43 + 49 = 92 kg. The upper limits add to 46 + 52 = 98 kg.
086-08- *|星期三的人手是星期一的兩倍，等候時間也恰好加倍。|Wednesday had twice Monday’s staff and exactly twice the wait.|人手由 2 人增至 4 人。等候由 8 分鐘增至 14 分鐘，只增長了 75%。|Staffing doubled from 2 to 4. The wait increased from 8 to 14 minutes, a rise of 75%.
088-08+ *|每多一名員工，記錄的等候時間就多 3 分鐘，仍不能推斷減少人手能縮短等候時間。|The recorded wait rose 3 minutes per extra staff member. This does not show that cutting staff would help.|人手為 2、3、4 人，等候為 9、12、15 分鐘。不同日子的客流量也可能不同。|Staffing was 2, 3 and 4, with waits of 9, 12 and 15 minutes. Customer traffic may also have varied.
089-08- *|維持星期三的人手，星期四的等候時間便可確定為 16 分鐘。|Keeping Wednesday’s staffing guarantees a 16-minute wait on Thursday.|4 名人手對應 16 分鐘的紀錄只有星期三一筆，沒有星期四的客流資料。|Only Wednesday shows 4 staff with a 16-minute wait. Thursday’s demand is unknown.
087-09- *|按這兩個長度範圍，乙比甲最多長 2 厘米。|Within these ranges, B can be at most 2 cm longer than A.|甲可短至 89 厘米，乙可長至 93 厘米，兩端相差 4 厘米。|The endpoints allow A at 89 cm and B at 93 cm, a gap of 4 cm.
090-09- *|兩件都可能長 100 厘米。|Both items could be 100 cm long.|甲的範圍為 99 至 101 厘米，但乙最短也有 101 厘米。|A ranges from 99 to 101 cm, but B is at least 101 cm long.
086-10- *|首末兩站平均等候 13 分鐘，也等於五站平均。|The first and last stops average 13 minutes, the same as all five stops.|首末平均為 (12 ＋ 14) ÷ 2 ＝ 13。五站總共 54 分鐘，平均 10.8 分鐘。|The endpoint mean is (12 + 14) ÷ 2 = 13. All five waits add to 54, averaging 10.8 minutes.
087-10+ *|首站和末站相差 2 分鐘，但五站中最長和最短的等候時間相差 6 分鐘。|The endpoints differ by two minutes, but the longest and shortest waits differ by six.|第 3 站只等 3 分鐘，第 5 站要等 9 分鐘。首站則等 7 分鐘。|Stop 3 has a wait of 3 minutes and stop 5 a wait of 9. The first stop has a wait of 7.
090-10- *|沿途每多走一站，等候時間平均增加 2 分鐘。|The average change per stop along the route is an increase of two minutes.|由第 1 站的 9 分鐘到第 5 站的 11 分鐘，相隔 4 段，平均每段增加 2 ÷ 4 ＝ 0.5 分鐘。|From 9 at stop 1 to 11 at stop 5 there are four steps. The mean change is 2 ÷ 4 = 0.5 minutes.
085-11+ *|未參加組平均分追近了 1 分，但仍比參加組低 7 分。|Nonparticipants closed the gap by one point but still finished seven points behind.|起初相差 47 − 39 ＝ 8 分，最後相差 51 − 44 ＝ 7 分。|The gap was 47 − 39 = 8 points and ended at 51 − 44 = 7 points.
088-11- *|未參加組多進步 1 分，證明參加訓練會令學生少得 1 分。|Nonparticipants gained an extra point, proving that training costs pupils one point.|未參加組由 42 增至 47，參加組由 50 增至 54。學生自行選組，起點也不同。|Scores rose from 42 to 47 and from 50 to 54. Pupils chose their groups and started at different levels.
089-11- *|訓練後兩組合計的平均分必為 53.5 分。|The post-training mean across all pupils must be 53.5.|53.5 是 57 和 50 的簡單平均。沒有兩組人數，無法計算全體平均。|53.5 is the simple average of 57 and 50. A pooled mean needs the two group sizes.
086-12- *|把兩組訂單合併，兩個預測誤差可互相抵銷，總數只差一張。|Pooling the orders cancels the errors down to just one order.|甲高估 3 張，乙高估 2 張。方向相同，合計高估 5 張。|A overestimated by 3 and B by 2. Both errors run in the same direction, totalling 5.
088-12+ *|以各自實際訂單量為基數，甲的預測偏差超過 3%，乙的則少於 3%。|Relative to actual orders, A’s forecast error exceeds 3% and B’s is below 3%.|甲為 3/87，約 3.45%。乙為 2/96，約 2.08%。|A’s error is 3/87, about 3.45%. B’s is 2/96, about 2.08%.
086-13+ *|新區幼苗的平均高度是原區的 1.5 倍，但未能斷定新區每株都較高。|The new plot’s mean height is 1.5 times the old plot’s. Individual plants need not all be taller.|12 ÷ 8 ＝ 1.5。兩個平均值沒有顯示個別幼苗的高度。|12 ÷ 8 = 1.5. The two means say nothing about individual plant heights.
087-13- *|兩區相差 4 厘米，可把其中 2 厘米歸功於肥料，另外 2 厘米歸功於日照。|Of the 4 cm gap, fertiliser accounts for 2 cm and sunlight for the other 2 cm.|13 − 9 ＝ 4 厘米。要分辨兩者的影響，還需要只改肥料或只改日照的比較。|13 − 9 = 4 cm. Separating the effects would require a comparison changing just one factor.
090-13+ *|若兩區幼苗數目相同，兩區合計平均株高就是 12 厘米。|With the same number of plants in each plot, their combined mean height would be 12 cm.|數目相同才可直接平均，(10 ＋ 14) ÷ 2 ＝ 12 厘米。|Equal counts give equal weights, so (10 + 14) ÷ 2 = 12 cm.
086-15+ *|兩次調查的樣本贊成率相同。乙少一人贊成，對其樣本比例的影響較小。|Both polls show the same support. One switch from yes to no would move B’s rate less.|兩次都是六成。改動一票，甲變動 1/80，乙只變動 1/800。|Both show 60%. One switch changes A by 1/80 and B by only 1/800.
088-15- *|乙的樣本人數是甲的十倍，估計全體贊成率時便不會有抽樣誤差。|B’s tenfold sample size eliminates sampling uncertainty about the overall support rate.|900 人中的 540 人贊成。即使樣本較大，每次隨機抽得的人仍可不同。|540 of 900 were in favour. Even with a larger sample, a fresh random draw can include different people.
089-15+ *|若只合計這兩次訪問的答覆，贊成比例仍是六成。|Pooling the responses from the two polls still gives 60% support.|贊成有 60 ＋ 600 ＝ 660 份。答覆有 100 ＋ 1,000 ＝ 1,100 份。660/1,100 ＝ 60%。|There are 60 + 600 = 660 yes responses out of 100 + 1,000 = 1,100, or 60%.
096-00+ *|本期每多印兩份報紙，淨銷量平均只增加一份。|Net sales grew by one copy for every two extra copies printed this period.|多印 600 − 500 ＝ 100 份，退回也增多 50 份，淨銷量只多 50 份。|Printing rose by 600 − 500 = 100 copies and returns by 50. Net sales gained 50.
098-00- *|退回份數升了五成，退回率便由兩成升至三成。|With 50% more copies returned, the return rate rose from 20% to 30%.|上期為 120/600 ＝ 20%。本期為 180/720 ＝ 25%，因為印量也增加了。|The rates are 120/600 = 20% and 180/720 = 25%. The print run also increased.
099-00+ *|若本期能維持上期的退回率，在印量不變下便可多售 42 份。|At the current print run, matching the earlier return rate would sell another 42 copies.|上期退回率為 140/700 ＝ 20%。本期按此算會退回 168 份，較 210 份少 42 份。|At 140/700 = 20%, 168 of the 840 copies would be returned. That is 42 fewer than 210.
095-01- *|晚間每班上車人次是早上的兩倍，所以全日上車人次有三分之二來自晚間。|Evening boardings per trip doubled the morning figure, giving evenings two thirds of all boardings.|早上共 15 × 40 ＝ 600 人次，晚上共 5 × 80 ＝ 400 人次。晚間佔四成。|Morning trips carried 15 × 40 = 600. Evening trips carried 5 × 80 = 400, a 40% share.
098-01+ *|若早晚每班上車人次維持不變，把早上兩班改到晚上，全日上車人次會多 80。|With the same boardings per trip in each period, shifting two morning trips to evening would add 80 boardings.|每班由 40 增至 80 人次，兩班合計增加 2 × 40 ＝ 80 人次。|Each trip would go from 40 to 80 boardings. Two changes add 2 × 40 = 80.
100-01- *|早上和晚上合共接載 1,400 名不同的乘客。|Morning and evening trips carried 1,400 distinct passengers.|21 × 40 ＋ 7 × 80 ＝ 1,400 人次。同一乘客可多次上車，不能換算成不同人數。|21 × 40 + 7 × 80 = 1,400 boardings. The same person can board more than once.
095-02+ *|只計已回覆住戶，贊成率超過八成。以全區計，至少有六成住戶贊成。|Over 80% of respondents agree. At least 60% of all households agree.|回覆有 30 ＋ 5 ＝ 35 戶，贊成比例為 30/35。全區有 50 戶，已知 30 戶贊成。|30 of the 35 respondents agree. Across all 50 households, 30 have already said yes.
098-02- *|未回覆住戶的意向尚未確定，全區贊成率最高可達 95%。|With some households silent, district support could be as high as 95%.|60 戶中已有 6 戶反對。即使 18 戶全部贊成，最多也是 54/60 ＝ 90%。|Six of 60 households already oppose. Even with all 18 silent households in favour, the limit is 54/60 = 90%.
099-02+ *|全區要有八成住戶贊成，未回覆的住戶中至少要有 14 戶贊成。|For district support to reach 80%, at least 14 silent households would have to agree.|全區 70 戶，八成是 56 戶。扣除已有的 42 戶，仍需 14 戶。|80% of 70 is 56 households. Subtract the 42 known supporters to get 14.
095-03- *|合計兩班，實際應考學生的及格率低於八成。|Fewer than 80% of pupils who sat the exam passed across the two classes.|實際應考共 40 − 10 ＋ 50 ＝ 80 人。及格共 65 人，比例為 81.25%。|40 − 10 + 50 = 80 pupils sat the test. Of those, 65 passed, or 81.25%.
097-03+ *|若缺席也計入分母，甲班的及格率會從約 83.3% 降至 62.5%，低於乙班。|Counting absences in the denominator drops A’s rate from about 83.3% to 62.5%, below B’s.|甲班由 30/36 改為 30/48。乙班全員應考，仍是 48/60 ＝ 80%。|A changes from 30/36 to 30/48. Everyone in B sat the test, so its rate stays at 48/60 = 80%.
100-03- *|若甲班缺席的學生全部補考及格，甲班及格人數仍會比乙班少 14 人。|If every absent pupil in A passed a make-up test, A would still have 14 fewer passes than B.|甲班最多可有 35 ＋ 14 ＝ 49 人及格，與乙班 56 人只差 7 人。|A could reach 35 + 14 = 49 passes. That would be just seven short of B’s 56.
095-04+ *|全部受檢物件中只有一成有問題，但發出警報的比例為 17%。|Only 10% of all inspected items were faulty, while 17% were flagged.|合計 500 件，有問題的有 40 ＋ 10 ＝ 50 件，報警的有 40 ＋ 45 ＝ 85 件。|Of 500 items, 40 + 10 = 50 were faulty. The check flagged 40 + 45 = 85.
097-04- *|有問題的物件中有兩成漏報，未報警的物件中也有兩成有問題。|The check missed 20% of faults, so 20% of unflagged items were faulty.|漏報 12 件，佔問題件 12/60。未報警的共有 498 件，當中只有 12/498 有問題，約 2.4%。|The misses were 12/60 of faults. Among unflagged items, only 12/498 were faulty, about 2.4%.
099-04+ *|誤報的件數比漏報多，兩者合計佔全部受檢物件的 11%。|False alarms outnumbered missed faults. Together they involved 11% of all items.|誤報 63 件，漏報 14 件。合計 77 件，佔總數 700 件的 11%。|There were 63 false alarms and 14 misses. Their sum is 77 out of 700, or 11%.
096-05- *|甲款減價 25%，乙款減價 20%。兩款各買一件，便可合共節省原價的 45%。|A is 25% off and B is 20% off. One of each saves 45% of the total list price.|原價共 150 元，實付 115 元。節省 35/150，約為 23.3%。|The total drops from HK$150 to HK$115. The saving is 35/150, about 23.3%.
098-05+ *|買一件甲和兩件乙，兩款標價總額相同，合計節省 22.5%。|With one A and two of B, the two lines have equal list totals. The overall saving is 22.5%.|兩款原價各共 120 元，合計實付 90 ＋ 96 ＝ 186 元，節省 54/240。|Each line lists at HK$120. The cost is 90 + 96 = HK$186, saving 54/240.
099-05- *|甲每件省下的金額是乙的 2.5 倍，減價百分比也是乙的 2.5 倍。|A saves 2.5 times as much per item as B and has 2.5 times the percentage discount.|每件節省 35 元和 14 元。相對標價看，35/140 為 25%，14/70 為 20%，只相差 5 個百分點。|The savings are HK$35 and HK$14. Their rates are 35/140 = 25% and 14/70 = 20%, a five-point gap.
094-06- *|兩隊各自的命中率都增加 10 個百分點，合計命中率也必然如此。|Each team gained 10 percentage points, so the pooled hit rate rose by 10 percentage points too.|上季合計為 44/80 ＝ 55%，今季為 68/120，約 56.7%。乙隊的出手比重增加了。|The totals are 44/80 = 55% and 68/120 ≈ 56.7%. B took a larger share of the shots this season.
097-06- *|今季乙的命中次數只比甲少 6 次，兩隊的命中率也只差 10 個百分點。|B made only six fewer hits this season, putting its hit rate just 10 percentage points below A’s.|今季甲為 54/60 ＝ 90%，乙為 48/120 ＝ 40%。乙的出手次數是甲的兩倍。|A hit 54/60 = 90% and B hit 48/120 = 40%. B attempted twice as many shots.
100-06+ *|今季較上季多命中的次數，乙是甲的 5 倍，兩隊的命中率卻都上升了 10 個百分點。|B added five times as many hits as A. Both teams still gained 10 percentage points in hit rate.|甲多 63 − 56 ＝ 7 次，乙多 56 − 21 ＝ 35 次。甲由八成升至九成，乙由三成升至四成。|A added 63 − 56 = 7 hits and B added 56 − 21 = 35. A rose from 80% to 90%, B from 30% to 40%.
096-07- *|無論取哪一組可能數值，本期收成都比上期增加至少一成。|Every possible comparison gives a yield increase of at least 10%.|若上期為 52 公斤，本期為 55 公斤，增幅只是 3/52，約 5.8%。|From 52 kg to 55 kg the increase is only 3/52, about 5.8%.
098-07+ *|若用上期收成作基數，可能的最大增幅是兩成。|Relative to the earlier yield, the largest possible increase is 20%.|取本期最高 72 公斤和上期最低 60 公斤，增幅為 12/60 ＝ 20%。|Combine the highest current yield of 72 kg with the lowest earlier yield of 60 kg. The gain is 12/60 = 20%.
100-07- *|本期收成的可能範圍較闊，因此仍有機會低於上期。|The wider range this period means the yield could still fall below the earlier one.|本期最低 75 公斤，仍比上期最高 72 公斤多 3 公斤，範圍沒有重疊。|Even the current low of 75 kg exceeds the previous high of 72 by 3 kg. The ranges do not overlap.
096-08+ *|新制站等候時間的百分比跌幅較大，但本期仍比原制站平均多等 6 分鐘。|The trial site had the larger percentage reduction but still averaged six minutes longer.|新制站減少 6/45，約 13.3%。原制站減少 4/37，約 10.8%。本期相差 39 − 33 ＝ 6 分鐘。|The cuts were 6/45 ≈ 13.3% and 4/37 ≈ 10.8%. The current gap is 39 − 33 = 6 minutes.
097-08- *|合併兩站顧客計算，本期每名顧客平均等候 41 分鐘。|Customers across both sites waited an average of 41 minutes this period.|44 和 38 的平均是 41。沒有各站顧客人數，不能確定每名顧客的整體平均。|44 and 38 average to 41. We need customer counts to calculate the mean across all customers.
099-08+ *|若兩期每站都各有一百名顧客，兩站合計等候時間便可減少一千分鐘。|With 100 customers at each site in each period, total waiting time would fall by 1,000 minutes.|兩站平均各減 55 − 49 ＝ 6 分鐘和 47 − 43 ＝ 4 分鐘。合計減少 (6 ＋ 4) × 100 分鐘。|The means fell by 55 − 49 = 6 and 47 − 43 = 4 minutes. Across both sites that saves (6 + 4) × 100 minutes.
092-09- *|甲版的回覆率是乙版的兩倍，因此兩版讀者的合計支持率達六成。|A’s response rate is twice B’s, bringing support among all readers to 60%.|回覆率分別為 15/30 和 45/90，兩者都是五成。未回覆讀者的意向也未知。|Response rates are 15/30 and 45/90, both 50%. We also lack the views of readers who did not reply.
095-09+ *|以全體讀者為分母，已回覆並贊成的佔四分之一，仍有一半讀者未回覆。|One quarter of all readers replied in favour, while half did not reply.|全體共 200 人，當中 20 ＋ 30 ＝ 50 人贊成，25 ＋ 75 ＝ 100 人回覆。|Among 200 readers there were 20 + 30 = 50 yes replies and 25 + 75 = 100 replies in total.
097-09+ *|若只看贊成的回覆，乙版佔六成，儘管它的回覆者贊成率較低。|B supplied 60% of the yes replies despite a lower rate of support among its respondents.|乙佔贊成回覆的 36/60。兩版回覆者的贊成率分別為 24/30 和 36/90，即八成和四成。|B accounted for 36/60 yes replies. The support rates were 24/30 and 36/90, or 80% and 40%.
093-10- *|本期每小時訂單增加了 20 張，只需營業 5 小時就能達到上期全日的總量。|With 20 extra orders per hour, five hours at the new rate would match the previous full day.|上期共 8 × 40 ＝ 320 張。本期按每小時 60 張計，5 小時只有 300 張。|The earlier total was 8 × 40 = 320. At 60 per hour, five hours yield only 300.
098-10+ *|本期若維持每小時 90 張訂單，營業 5 小時 20 分鐘便可達到上期總量。|At a steady 90 orders per hour, 5 hours 20 minutes would match the earlier total.|上期為 8 × 60 ＝ 480 張。480 ÷ 90 ＝ 5 又 1/3 小時，即 5 小時 20 分鐘。|8 × 60 = 480 orders. Dividing 480 by 90 gives 5⅓ hours, or 5 hours 20 minutes.
100-10+ *|兩期合計共營業 14 小時，平均每小時接到 85 張訂單。|Over 14 trading hours across both periods, the average was 85 orders an hour.|上期 8 × 70 ＝ 560 張，本期 6 × 105 ＝ 630 張。1,190 ÷ 14 ＝ 85。|8 × 70 = 560 and 6 × 105 = 630. Dividing 1,190 by 14 gives 85.
096-11+ *|所有入場券平均每張收入為 56.25 元，低於兩種票價的簡單平均。|Receipts averaged HK$56.25 per ticket, below the simple average of the two prices.|總收入 5 × 90 ＋ 15 × 45 ＝ 1,125 元。除以 20 張得 56.25 元，低於 67.50 元。|The 20 tickets earned 5 × 90 + 15 × 45 = HK$1,125. That gives HK$56.25, below HK$67.50.
097-11+ *|若把其中 4 張優惠票改售正價，總收入會增加 200 元，票數不變。|Selling four of the reduced tickets at full price would add HK$200 with no change in ticket count.|票價相差 100 − 50 ＝ 50 元。4 張的差額為 4 × 50 ＝ 200 元。|Each ticket adds 100 − 50 = HK$50. Four such tickets add 4 × 50 = HK$200.
099-11- *|按圖中票價，正價票多賣 3 張就能與目前的優惠票收入相同。|Selling three more full-price tickets would match current reduced-ticket revenue.|正價票多賣 3 張，收入會是 10 × 110 ＝ 1,100 元。優惠票收入是 21 × 55 ＝ 1,155 元。|10 full tickets at HK$110 give HK$1,100. The reduced tickets earned 21 × 55 = HK$1,155.
096-12+ *|剔除最慢的一人後，其餘四人的平均完成時間少於原本五人的中位數。|Without the slowest finisher, the other four average less than the original median.|五人中位數為 46 分鐘。餘下 42、46、45、48 分鐘，平均為 181 ÷ 4 ＝ 45.25 分鐘。|The original median is 46. The other four times are 42, 46, 45 and 48, averaging 181 ÷ 4 = 45.25 minutes.
096-13- *|甲區受訪者的贊成率較高，按人口推算，贊成的人數也會較多。|A has higher support among respondents, so its projected number of supporters is also larger.|按各區比例推算，甲為 100 × 90% ＝ 90 人。乙為 400 × 40% ＝ 160 人。|Applying each rate gives A 100 × 90% = 90 supporters and B 400 × 40% = 160.
097-13+ *|直接合併受訪者，所得贊成率比按人口推算的結果高 15 個百分點。|Pooling the samples gives support 15 percentage points above the population-weighted estimate.|受訪者有 78/120 贊成，即 65%。按人口計算為 (108 ＋ 192) ÷ 600 ＝ 50%。|The sample gives 78/120 = 65%. Weighting by residents gives (108 + 192) ÷ 600 = 50%.
099-13- *|兩區各訪問 70 人，抽中的居民比例因而相同。|Interviewing 70 residents per district covers the same share of each population.|甲區訪問了 70/140 ＝ 50% 的居民。乙區只訪問了 70/560 ＝ 12.5%。|A covered 70/140 = 50% of residents. B covered only 70/560 = 12.5%.
096-14+ *|甲線日均增加一萬人次，剛好抵銷乙線日均減少的人次。|A gained 10,000 daily boardings, exactly offsetting B’s loss.|單位為千人次。甲由 50 增至 60，乙由 100 降至 90，各相差 10 千人次。|The unit is thousands. A went from 50 to 60 and B from 100 to 90. Each change is 10,000.
098-14- *|年末甲線佔兩線日均總人次的比例，比年初多了 20 個百分點。|A’s share of combined daily boardings ended 20 percentage points above its starting share.|甲線由 60/180 升至 72/180，即約 33.3% 升至 40%，升幅約 6.7 個百分點。|A’s share rose from 60/180 to 72/180, about 33.3% to 40%. That is about 6.7 percentage points.
100-14+ *|乙線與甲線的日均人次差距由七萬縮至四萬二千，縮小了四成。|The daily gap between B and A narrowed by 40%, from 70,000 to 42,000 boardings.|差距由 140 − 70 ＝ 70 降至 126 − 84 ＝ 42，單位為千人次。縮小 28/70 ＝ 40%。|In thousands the gap fell from 140 − 70 = 70 to 126 − 84 = 42. That is a drop of 28/70 = 40%.
095-15- *|兩版合計發出 125 封電郵，扣除退件後的回覆率是 36%。|The two editions sent 125 emails. Excluding bounces gives a 36% response rate.|退件共 35 封，送達 90 封，收到 45 封回覆。36% 是用未扣除退件的 125 作分母。|Of 125 emails, 35 bounced and 90 arrived. The 45 replies give 36% only when all 125 are counted.
098-15+ *|甲版發出的電郵較少，退件率也較低，但兩版送達後的回覆率相同。|A sent fewer emails and had a lower bounce rate, yet the response rates on delivered mail were equal.|退件率是 12/60 和 30/90。送達後的回覆率為 24/48 和 30/60，均為五成。|Bounce rates are 12/60 and 30/90. After delivery the reply rates are 24/48 and 30/60, both 50%.
099-15- *|乙版比甲版多收到 7 封回覆，原因是每封送達的電郵較容易獲得回覆。|B received seven more replies because a delivered email was more likely to get a response.|甲版為 28/56，乙版為 35/70，回覆率均為五成。乙版多送達了 14 封。|A received 28/56 replies and B received 35/70. Both rates are 50%, but B delivered 14 more messages.
`.trim()
const edits=new Map()
for(const line of copy.split('\n')){
 const [flag,zh,en,reason,why]=line.split('|')
 const [,key,verdict,marks]=flag.match(/^(\d{3}-\d\d)([+-]) ([\d*]+)$/)
 const id='e'+key
 if(edits.has(id)||!why)throw Error('Invalid edition copy '+id)
 edits.set(id,{supports:verdict==='+',marks,claim:[zh,en],reason:[reason,why]})
}
export function newAngle(card){
 const edit=edits.get(card.id)
 if(!edit)return card
 const {supports,marks,claim,reason}=edit
 if(card.supports!==supports)throw Error('Inconsistent assignment '+card.id)
 const points=marks==='*'?card.values.flat().map((_,i)=>i):marks.split('').map(Number)
 return {...card,claim,reason,points,check:null,edited:true}
}
