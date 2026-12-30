import {districtNames} from './facts.mjs'
import {printCut} from './linocut.mjs'

const sections={
 front:['頭版','Front'],harbour:['港聞','Local'],science:['科學圖解','Science'],sport:['體育戰報','Sport'],
 arts:['文化特寫','Culture'],world:['國際電訊','World wire'],city:['城市追蹤','City life'],market:['生活經濟','Economy'],earth:['自然觀察','Nature'],school:['校園專頁','Education']
}
const feature={
 section:'front',art:'hot',place:['香港尖沙咀','Hong Kong'],when:'2023–24',caption:['維港盛夏','Victoria Harbour'],
 lede:['天文台總部一日最高氣溫達 33°C 或以上，便算一個酷熱日。兩年相差多少日？','A daily high of 33°C or more counts as a very hot day at the Observatory. How did the count change?'],
 effect:['相差兩天，不能說戶外工作者面對的暑熱已減四成。','Two fewer days cannot tell us how much heat outdoor workers faced.'],
 source:['香港天文台 · 年度天氣回顧','Hong Kong Observatory'],
 refs:[['2023','https://www.hko.gov.hk/en/wxinfo/pastwx/2023/ywx2023.htm'],['2024','https://www.hko.gov.hk/en/wxinfo/pastwx/2024/ywx2024.htm']]
}
export const storyOf=q=>q.id==='short-bars'?feature:q.story

export function column(q,claim,chart,t,e){
 const {section,art,place,when,caption,lede,source,refs}=storyOf(q)
 const text=pair=>e(t(...pair))
 const label='<b class="dispatch-beat">'+text(sections[section])+'</b>'
 const line='<div class="dispatch-byline">'+label+'<span>'+text(place)+'</span><i>'+e(when)+'</i><em>'+t('本報數據組','DATA DESK')+'</em></div>'
 const engraving='<div class="dispatch-plate">'+printCut(art)+'<small>'+text(caption)+'</small></div>'
 const links=refs.map(([k,url])=>'<a href="'+e(url)+'" title="'+t('查閱原表，須連線並開啟新分頁','Read the source online in a new tab')+'" rel="noopener noreferrer" target="_blank">'+e(Array.isArray(k)?t(...k):k)+' ↗</a>').join(' ')
 const map=q.story?.source[0].includes('政府統計處 · 人口普查')?q.labels.filter(v=>v[1] in districtNames).map(v=>v[1]+' = '+districtNames[v[1]]):[]
 const glossary=map.length&&t(false,true)?'<details class="dispatch-key"><summary>Districts</summary><p>'+e(map.join(' · '))+'</p></details>':''
 const credit='<div class="press-source"><span>'+text(source)+'</span>'+glossary+'<span>'+links+'</span></div>'
 const headline='<h1 class="press-claim" tabindex="-1">'+claim+'</h1>'
 const intro='<p class="dispatch-intro">'+text(lede).replace(/(33|28)°C/g,'<span class="press-term">$&</span>')+'</p>'
 const figure='<figure class="press-figure">'+chart+'</figure>'
 const illustrated='<div class="dispatch-lede">'+engraving+intro+'</div>'
 const tag='<div class="dispatch-kicker"><i></i><span>'+text(caption)+'</span><i></i></div>'
 if(section==='sport'||section==='arts')return line+
   '<div class="dispatch-banner">'+engraving+'<div>'+headline+intro+'</div></div>'+figure+credit
 if(section==='market'||section==='school')return line+headline+
   '<div class="dispatch-strip">'+engraving+'<div>'+tag+intro+'</div></div>'+figure+credit
 if(section==='earth'||section==='science')return line+headline+
   '<div class="dispatch-field"><div class="dispatch-sketch">'+engraving+tag+intro+'</div>'+figure+'</div>'+credit
 return line+headline+'<div class="dispatch-body">'+illustrated+figure+'</div>'+credit

}
export function consequence(q,t,e){
 const note=storyOf(q)
 return note?'<p class="dispatch-note"><b>'+t('解讀','Context')+'</b> '+e(t(...note.effect))+'</p>':''
}
