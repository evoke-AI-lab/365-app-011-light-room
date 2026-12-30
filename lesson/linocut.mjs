// Original relief-print illustrations. These are vignettes, not data encodings.
const ink='#211e16',stock='#fff9e8',hatch='url(#engrave)',light='url(#mezzotint)',lines='url(#incisions)'
const many=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
const path=(d,fill=ink,stroke='none',w=1.5)=>'<path d="'+d+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+w+'"/>'
const cut=(d,w=1.5,c=stock)=>path(d,'none',c,w)
const line=(d,w=1.5)=>cut(d,w,ink)
const ring=(x,y,r,fill=stock,stroke=ink,w=2)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+w+'"/>'
const box=(x,y,w,h,fill=ink)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+fill+'"/>'
const rays=(x,y,r,span=26)=>many(span,i=>{
 const a=i*2*Math.PI/span,b=a+.042
 return path('M'+(x+r*Math.cos(a))+' '+(y+r*Math.sin(a))+'L'+(x+380*Math.cos(a))+' '+(y+380*Math.sin(a))+' '+(x+380*Math.cos(b))+' '+(y+380*Math.sin(b))+'Z',i%2?light:hatch)
})
const wave=(offset=0)=>many(60,i=>cut('M'+((i*119)%286-6)+' '+(offset+139+i%14*3.2)+'l'+(4+(i*79)%36)+' -1',i%3?1:2))
const motes=(x,y,n=7)=>many(n,i=>line('M'+(x+(i*37)%44)+' '+(y+(i*17)%25)+'q4 -3 8 1q4 -5 8 -4',1.8))
const skyline=(floor=135)=>many(22,i=>{
 const h=(i*79)%43+18,w=11+(i*113)%13,x=i*14-4
 return box(x,floor-h,w,h)+box(x+3,floor-h-5,w*.64,5)+many(Math.floor(h/5)-1,j=>cut('M'+(x+3)+' '+(floor-h+4+j*5)+'h'+(i%2?w-5:4),.95))
})
const city=()=>skyline()+
 path('M64 135V57L80 41V24H82V42L98 58V135M112 135V75L145 54V34H147V54L155 47V135M222 134V66Q222 27 238 27Q254 27 254 66V134')+
 cut('M66 132 96 107 66 82 96 58 81 43 66 58 96 82 66 107 96 132M115 82L152 58V132L115 105 152 81 115 129Z',2)+
 many(5,i=>cut('M'+(226+i*6)+' 127V58l'+(12-i*6)+' -27',1.4))+
 cut('M55 89h5m44 14h5m-47 32h47M216 134h39',1)
const junk=()=>path('M79 156Q126 155 205 150L223 141 214 162Q161 165 103 164Z',stock,ink,2.6)+
 path('M83 157L218 150 214 162 105 165Z')+cut('M101 159l112 -5M132 162l65 -4',1.4)+
 line('M156 155V48M112 157V94M199 152V78',3)+
 path('M156 51Q106 75 119 144L171 144Q148 103 156 51ZM111 92Q90 110 85 149L117 148Q106 126 111 92ZM201 81Q176 111 177 141H212Q195 111 201 81Z',stock,ink,2)+
 path('M150 62Q114 81 123 140H161Q145 100 150 62ZM108 99Q92 115 88 146H111Q102 120 108 99ZM197 89Q182 115 181 138H206Q193 112 197 89Z',hatch)+
 line('M125 82l26 -9m-31 26 32 -6m-34 21 37 -4m-36 19 42 -2m16 1 26 -3m-21 -10 18 -4m-107 10 15 -3m-20 19 22 -2',2.3)+
 path('M156 49l24 3 -24 6ZM201 78l14 1 -14 5Z')
const harbour=(kind)=>rays(184,50,36,48)+ring(184,50,32,light,ink,1)+
 path('M0 106l29 -21 15 8L98 61l42 27 11 -5 22 9 21 -11 8 6 66 -25 44 22V144H0Z',lines,ink)+
 city()+box(0,133,310,55)+wave()+motes(14,24,4)+
 (kind==='hot'?junk():kind==='rain'?many(52,i=>line('M'+(i*49%331)+' '+(i*7%108)+'l-15 24',1.6))+
 path('M4 55Q7 32 30 36Q46 0 76 28Q115 21 122 48L158 48Q185 24 212 36Q226 3 272 21Q298 13 310 41V57Z')+cut('M12 49h105M153 53h141M22 44h65m130 2h62'):ferry())
const ferry=()=>path('M37 155H264L249 175H57ZM57 133L69 122H231L243 133V154H57ZM84 120V101H210V120Z',stock,ink,3)+
 path('M36 159H265L247 171H55ZM57 123H242V128H57ZM75 100H217V105H75ZM115 98L104 75H133L142 98Z')+
 cut('M110 84h22M51 162h198',2)+line('M161 101V59M149 72H175M139 99L161 68 190 100',2.4)+
 many(14,i=>box(64+i*12.5,133,9,12))+many(9,i=>box(90+i*13,109,10,9))
const diamond=()=>rays(153,107,24)+path('M18 131Q76 -26 283 60L236 165Z',light,ink)+
 path('M34 145L159 14 282 145 159 180Z',hatch,ink)+
 path('M158 39L252 134 158 168 65 134Z',stock,ink,3)+
 path('M158 66L215 126 158 148 103 126Z',light,ink)+
 path('M39 151Q33 143 44 141L92 118Q115 104 223 31Q242 15 255 24Q271 33 255 51L60 150Q62 164 50 166Z',stock,ink,3)+
 path('M49 147L212 47Q247 23 252 31Q266 41 239 53L55 153Z',hatch)+
 line('M61 136l9 9m-1 -13 8 9m1 -14 7 9m2 -14 7 8m2 -14 7 11',3)+
 ring(190,113,56,stock,ink,4)+path('M142 134Q205 178 238 96Q242 146 198 166Q165 172 142 134',light)+
 line('M150 75Q201 94 162 160M220 66Q177 116 235 146',2.5)+
 many(9,i=>'<g transform="rotate('+(i*12-37)+' 131 114)">'+line('M168 112l7 4 -7 4',2.2)+'</g>')+
 many(9,i=>'<g transform="rotate('+(i*12-125)+' 249 108)">'+line('M243 65l6 6 6 -6',2.1)+'</g>')
const render={hot:()=>harbour('hot'),rain:()=>harbour('rain'),harbour:()=>harbour('harbour'),baseball:diamond}
export function printCut(key){
 const draw=render[key]||render.harbour
 return '<svg class="dispatch-cut" viewBox="0 0 308 186" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" fill-rule="nonzero" stroke-linejoin="round" stroke-linecap="round"><defs>'+
 '<pattern id="engrave" width="5" height="5" patternUnits="userSpaceOnUse"><path d="M-2 2L2-2M0 5L5 0M3 7L7 3" stroke="#251c10" stroke-width="1.5"/></pattern>'+
 '<pattern id="mezzotint" width="5" height="5" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".99" fill="#251c10"/><circle cx="3.5" cy="3.5" r=".8" fill="#251c10"/></pattern>'+
 '<pattern id="incisions" width="4" height="5" patternUnits="userSpaceOnUse"><path d="M0 1H4" stroke="#251c10" stroke-width="1.25"/></pattern></defs>'+
 box(0,0,308,186,stock)+draw()+line('M1 1H307V185H1Z',3)+'</svg>'
}

// Foregrounds are cut from the same dark ink as the masthead.
const shift=(x,y,body,k=1)=>'<g transform="translate('+x+' '+y+') scale('+k+')">'+body+'</g>'
const turn=(angle,x,y,body)=>'<g transform="rotate('+angle+' '+x+' '+y+')">'+body+'</g>'
const shade=()=>box(0,0,308,186,light)
const field=()=>box(0,130,308,56,hatch)+line('M0 130H308M0 169H308',3)
const sun=()=>rays(246,47,28,46)+ring(246,47,25,lines)+motes(12,15)
const water=()=>box(0,135,308,55)+wave()
const hills=()=>path('M-5 128L39 72 63 91 150 37 186 65 213 36 314 97V144H-5Z',hatch,ink,2)+path('M12 125Q78 71 125 96Q221 42 310 94V145H0Z',lines,ink,2)
const panes=(x,y,n,m,w=10,h=15)=>many(m,j=>many(n,i=>box(x+i*(w+3),y+j*(h+4),w,h,stock)+path('M'+(x+i*(w+3))+' '+(y+j*(h+4))+'h'+(w*.68)+'l-'+(w*.68)+' '+(h*.7)+'Z',hatch)))
const tyre=(x,y,r)=>ring(x,y,r,ink)+ring(x,y,r*.58,stock)+ring(x,y,r*.32,hatch)
const traffic=()=>shade()+skyline(120)+box(0,119,308,67,stock)+line('M0 121H308M0 124H308M0 170H308M0 180H308',2)+path('M0 150L308 120V129L0 164Z',hatch)
const wheels=(x,y,d)=>tyre(x,y,17)+tyre(x+d,y,17)
function coach(tram){
 const body=path('M47 141V36Q47 29 58 29H237Q260 31 260 47V140L223 153H79Z',stock,ink,4)+box(52,36,168,44)+box(52,91,168,42)+panes(56,42,9,1,15,32)+panes(57,96,9,1,15,32)+
 path('M224 34L251 40 256 80 224 80ZM224 93H255V127H224Z')+panes(228,41,1,1,18,34)+panes(228,97,1,1,21,24)+cut('M57 66H211M58 106H217M230 61H249',1)+line('M51 86H257M60 139H217M220 31V151',3)+ring(233,137,5,hatch)+ring(249,134,5,hatch)+wheels(89,146,104)
 return traffic()+motes(4,11,2)+(tram?line('M90 32L131 6 159 31M0 5H308M0 16H308M110 17H145',3)+
  path('M32 173L284 162 52 186H0Z',hatch)+body+box(26,100,20,32)+line('M30 103V38L47 36M255 90l18 -3V63',3):body+cut('M81 114l5 6m57-5 9 6',2))
}
const train=()=>shade()+rays(225,49,20,38)+line('M0 20H308M0 31H308M23 0V170M29 0V170M0 145H308',3)+
 path('M14 185L123 129H180L291 185Z',hatch)+path('M3 186L129 125 143 126 25 186ZM305 186L166 126H182L289 186Z')+
 path('M16 114L98 36Q107 18 126 18H220Q249 22 251 48V141L224 161H98L19 133Z',stock,ink,4)+
 path('M94 43L20 117V124L94 95ZM100 36Q103 24 123 24H222Q245 27 245 46V93H100Z')+
 panes(110,40,2,1,61,43)+box(148,28,46,7,stock)+path('M111 102H239V125L218 140H131L111 126Z',hatch,ink,2)+
 ring(128,114,8,stock,ink,4)+ring(222,114,8,stock,ink,4)+box(155,129,42,20)+line('M97 41V145M20 130L97 119M37 98V122M60 68V122',2)
const tunnel=()=>sun()+hills()+path('M0 114Q7 27 93 28Q140 28 158 64Q177 36 230 37Q301 38 308 123V146H0Z',lines,ink,3)+
 path('M9 145V123C9 18 154 18 154 123V145ZM165 145V119C165 24 298 24 298 119V145Z',stock,ink,3)+
 path('M16 144V123C16 28 147 28 147 123V144ZM171 144V119C171 33 292 33 292 119V144Z')+
 path('M0 186L79 113H91L161 186ZM166 186L226 113H238L308 186Z',stock,ink,3)+
 path('M0 185L78 117 32 184ZM302 185L231 116 271 185Z',hatch)+
 many(4,i=>cut('M'+(29+i*12)+' '+(98+i*5)+'l4 1m13 -24 5 3m151 8 4 3m40 0 3 -3',3))+
 line('M82 175V153m0 -13v-9m151 47v-19m0 -13v-12',4)+
 box(63,54,38,17,stock)+box(216,57,33,16,stock)+line('M81 54V69m-6 -6 6 6 6 -6M231 57V70m-6 -6 6 6 6 -6',3)
const bridge=()=>sun()+hills()+water()+path('M0 125L308 97V108L0 142Z')+line('M34 142V22H55V140M224 121V16H244V122M34 37H55M224 32H244',6)+
 line('M5 86L35 24Q151 166 225 17L307 72M5 102L55 24Q154 168 244 18L307 91',2)+
 many(17,i=>{const k=i/16;return line('M'+(35+k*190)+' '+(25*(1-k)**2+326*k*(1-k)+k*k*17)+'V'+(123-17*k),1.3)})+cut('M0 130L308 102')
const truck=()=>traffic()+motes(27,24)+box(23,43,166,94,stock)+box(26,47,159,83,hatch)+
 line('M23 43H189V137H23ZM26 49H185V130H26Z',3)+many(8,i=>line('M'+(34+i*20)+' 47V131',2))+
 path('M196 55H246L277 97V142H193Z',stock,ink,4)+path('M205 65H243L264 97H205Z')+cut('M217 71l-9 12m25 -10 -15 19',3)+box(16,131,271,14)+box(202,104,14,4)+tyre(53,145,18)+tyre(99,145,18)+tyre(237,145,18)
const taxi=()=>traffic()+path('M19 130L29 96 68 91 108 52H202L239 91 284 102 290 140H18Z',stock,ink,4)+path('M85 92L113 59H151V92ZM158 59H198L229 92H158Z')+cut('M109 84l19 -20m-10 23 15 -16m54 -4 -17 18',2)+line('M20 101H284M20 126H288M152 92V137M83 91V119M231 95V119',2)+box(113,104,17,5)+box(166,104,17,5)+box(132,39,38,12)+box(20,128,272,12)+tyre(67,139,23)+tyre(233,139,23)+ring(272,110,8,hatch)
const bike=()=>traffic()+tyre(67,131,34)+tyre(243,131,34)+path('M27 106Q83 56 108 74H141Q151 54 179 62L188 75 218 36 248 46 237 80Q171 86 186 147H99Q87 89 27 106Z',stock,ink,4)+box(48,59,67,13)+path('M107 94H177L159 136H116Z',hatch,ink,2)+line('M57 134L113 122M241 132L204 31H176',7)+ring(237,61,12,stock,ink,4)+cut('M133 111h28m-29 7h21',3)
const ship=()=>sun()+skyline()+water()+path('M12 119L283 107 254 162 45 168Z',stock,ink,3)+path('M24 135L273 120 254 159 48 165Z')+
 many(5,i=>many(i===4?2:3,j=>box(100+i*32,90-j*20-i,31,20,stock)+box(103+i*32,92-j*20-i,26,17,hatch)+line('M'+(100+i*32)+' '+(90-j*20-i)+'h31v20h-31Z',2)))+
 box(54,58,30,59,stock)+line('M54 117V58H84V114M64 58V31M51 38H82',3)+box(45,65,47,11)+box(45,82,47,11)+many(11,i=>ring(58+i*17,145-i,3,stock,ink,1))
const plane=()=>rays(194,91,52,54)+turn(-16,154,90,path('M12 37Q37 35 46 41L89 78 140 78 95 10 121 11 204 78 243 79Q294 78 298 104Q280 124 206 119L118 171H89L141 115 63 113 13 90Z',stock,ink,4)+path('M10 84L68 104 294 102Q273 118 200 111H70Z')+path('M146 117L193 119 111 166H97ZM150 70H183L112 17H103Z',hatch)+line('M24 48l45 42M265 90l14 6h-28',4)+many(16,i=>ring(89+i*10,92,2.4,ink)))+motes(16,137,4)
Object.assign(render,{tram:()=>coach(true),bus:()=>coach(false),train,taxi,tunnel,bridge,ship,bike,truck,plane})

const basket=()=>shade()+rays(125,85,65,42)+path('M158 16H289V101H158Z',stock,ink,4)+path('M199 47H263V91H199Z',lines,ink,4)+box(273,101,12,90)+path('M164 100L181 159H225L247 100Z',stock,ink,3)+many(5,i=>line('M'+(167+i*15)+' 100l'+(31-i*7)+' 59M'+(243-i*15)+' 100l-'+(31-i*7)+' 59',2))+box(150,95,107,8)+ring(94,95,72,stock,ink,4)+path('M28 111Q101 191 163 87Q169 137 126 158Q57 184 28 111Z',hatch)+turn(-33,94,95,line('M21 95H167M94 23V167M45 44Q107 91 44 149M144 40Q83 93 146 149',4))+cut('M61 55Q74 42 92 42',4)
const jump=()=>rays(150,65,36,38)+box(0,123,308,63,light)+line('M0 122H308M0 128H308M0 153H308M0 175H308',2)+many(22,i=>line('M'+(8+i*14)+' 179v-'+(i%5?6:14),2))+
 path('M145 88Q154 92 164 93L200 64Q210 58 216 64L259 84 279 82Q286 84 278 91L259 97 212 84 185 113Q176 120 159 116L126 106 90 123 34 120 24 124 6 118Q7 108 17 110L37 109 80 105 125 80Z')+
 path('M114 103L93 68 46 49 31 50 24 43 42 39 99 52 141 64 174 35 190 30 182 42 149 78 157 96Z')+
 ring(122,37,15,ink)+path('M113 42L139 53 133 69H117Z')+path('M110 61L135 68 131 97 108 83Z',stock)+line('M112 71l16 4m-17 4 14 4',2)+cut('M164 103l37 -30m8 0 38 15M100 65l-42 -14M65 113h-32',2)
const museum=()=>shade()+rays(153,53,27,46)+box(24,64,260,112,stock)+
 path('M7 68L154 11 300 68Z')+path('M28 62L154 19 281 62Z',stock)+path('M54 57L154 26 256 57Z',hatch,ink,2)+
 box(19,70,271,13)+many(6,i=>{const x=30+i*45;return box(x,81,23,73,ink)+box(x+5,83,11,70,stock)+box(x+9,83,5,70,hatch)+box(x-5,81,33,7)+box(x-2,148,27,6)})+line('M23 157H286M17 164H291M8 172H300',5)+ring(154,43,11,stock,ink,3)+box(148,39,12,8,hatch)
const frame=()=>shade()+many(6,i=>line('M0 '+(23+26*i)+'H308'))+path('M75 29L154 3 241 29',stock,ink,2)+box(29,25,251,144)+box(35,31,239,132,stock)+box(38,34,233,126,hatch)+box(47,42,215,110)+box(51,46,207,101,stock)+ring(204,73,18,light)+path('M51 135L127 62 181 105 209 89 258 125V147H51Z',hatch,ink)+path('M49 129Q91 96 132 125Q171 86 258 124V147H51Z')+cut('M56 132Q130 143 189 123M96 141l25 1m67 -8h45m-27 -4h31')+motes(61,53,3)
const gallery=()=>sun()+field()+path('M16 146V69L98 79V24H205V50L289 16V140Z',stock,ink,3)+box(111,40,76,89,hatch)+box(119,74,63,50,stock)+panes(31,92,4,2)+path('M218 65L282 36V136H218Z',lines,ink)+path('M224 113Q241 60 263 106V131H224Z')+line('M3 154H302M28 162H285',3)+box(125,85,51,40)+panes(129,88,3,2)
const fossil=()=>box(0,0,310,190,hatch)+box(6,6,296,174,ink)+cut('M8 157H299M49 157V120M249 157V99',2)+
 cut('M18 119Q68 129 108 82Q144 41 208 65Q225 49 229 27L261 25 291 43 280 61 255 53 228 44',6)+
 path('M231 29L270 20 295 44 291 55 264 45 231 43Z',stock)+ring(252,32,6,ink)+many(7,i=>cut('M'+(256+i*5)+' '+(47+i%2*4)+'l1 8',2))+
 many(10,i=>cut('M'+(98+10*i)+' '+(83-4*i+Math.max(0,i-5)*8)+'q-7 '+(29-i)+' 15 41',3))+
 cut('M117 81L97 119 81 142H105M153 77L134 109 153 137H170M194 68L212 118 233 141H249M186 80L190 104 219 142',6)+
 many(20,i=>cut('M'+(23+5*i)+' '+(119+5*Math.sin(i*.3)-Math.max(i-9,0)*3.5)+'v-8',2))
const stars=()=>many(36,i=>{const x=i*113%308,y=i*41%186;return i%4?ring(x,y,1.2,stock,stock,1):cut('M'+x+' '+(y-4)+'v8m-4 -4h8',1.5)})
const planet=()=>box(0,0,308,186)+stars()+turn(-20,154,93,ring(154,93,72,stock,stock,2)+ring(154,93,68,hatch,stock)+
 many(10,i=>cut('M'+(91+Math.abs(5-i)*5)+' '+(41+i*11)+'q67 18 '+(109-Math.abs(i-5)*6)+' 0',i%3===0?5:2))+
 path('M87 62C-49 64 -25 143 176 130Q360 118 284 73L224 62V69Q328 92 160 108C15 121 27 82 85 73Z',stock,ink,2)+line('M81 67Q-73 142 184 120Q340 99 226 66',2))+ring(265,44,15,stock,stock)+ring(270,43,12,ink,ink)
const sky=()=>box(0,0,308,186)+stars()+ring(104,50,30,stock,stock)+ring(118,42,27,ink,ink)+
 path('M0 117Q76 57 176 92Q263 58 309 83V186H0Z',stock)+skyline(151)+box(0,150,308,36,ink)+cut('M0 159H308M0 167H308M0 179H308',1)
const school=()=>shade()+rays(151,68,38,42)+path('M12 52Q68 34 154 68Q237 34 296 52V154Q219 142 154 175 67 142 12 154Z',stock,ink,4)+
 line('M24 46V142Q112 134 154 165V69M281 49V141Q206 136 154 165',2)+
 many(6,i=>line('M39 '+(82+i*9)+'q47 -8 98 14M172 '+(95+i*9)+'q44 -20 97 -15',i%3?1.6:3))+
 path('M65 36L146 9 243 35 153 73Z')+path('M112 61V83Q153 102 206 81V60L153 77Z')+cut('M78 36L147 16 224 34M153 40L225 40',1.6)+line('M224 38V87L219 98H231L224 87',2.4)
const repair=()=>gallery()+turn(-25,128,80,path('M25 63V37H81L113 53V66H83V169H55V65Z',stock,ink,4)+box(60,67,18,96,hatch)+box(32,43,42,13))+turn(20,200,90,path('M194 84Q164 68 188 34L199 61H216L221 30Q247 71 216 84V159H194Z',stock,ink,4)+ring(205,144,6,ink))
const home=()=>shade()+sun()+path('M18 84L115 12 206 74V169H18Z',stock,ink,3)+path('M1 77L111 4 218 77 208 88 111 23 12 90Z')+
 box(93,104,42,64)+box(99,111,31,56,hatch)+ring(110,70,18,stock,ink,3)+line('M93 70H128M110 54V86',2)+box(29,91,48,48)+panes(32,94,3,2)+box(150,91,48,48)+panes(153,94,3,2)+box(243,96,10,70)+ring(248,78,35,hatch)+ring(246,53,25,lines)+box(0,167,308,7)
const grove=(x,y,scale=1)=>shift(x,y,path('M0 0L-17 31H-9L-26 58H-16L-30 84H30L14 57H25L9 30H17Z')+cut('M0 22L-10 38M0 42L-18 63M2 59L-12 78M5 65L18 77',2)+box(-3,80,6,20),scale)
const forest=()=>sun()+hills()+box(0,126,308,60,lines)+many(9,i=>grove(14+i*36,41+(i*31%29),.77))+grove(80,19,1.48)+grove(195,34,1.4)+grove(249,73,.92)
const sunbank=()=>sun()+hills()+field()+path('M15 160L52 67H218L185 160Z',stock,ink,4)+path('M25 154L56 74H210L180 154Z',hatch)+many(5,i=>line('M'+(54+i*37)+' 71l-30 86',3))+line('M42 101H204M30 129H195',3)+box(53,157,13,28)+box(147,157,13,28)
const power=()=>sun()+hills()+field()+many(2,i=>shift(i*104,0,path('M21 155Q58 101 38 39H110Q84 91 134 155Z',stock,ink,3)+path('M75 154Q91 82 75 41H102Q76 86 124 154Z',hatch)+line('M45 55H102M45 66H101M36 129H117M26 145H125',2)+path('M45 36Q26 25 45 21Q33 -6 85 3Q101 1 126 17Q91 16 95 36Z',light)))
const dam=()=>sun()+hills()+water()+path('M0 64L306 83 278 143H25Z',stock,ink,4)+many(6,i=>shift(15+i*45,0,path('M11 85Q31 63 38 86L45 135H3Z')+path('M15 91Q26 80 33 93L43 159H1Z',lines,stock,2)))+line('M1 60L307 79M1 55L307 74',2)
const antenna=()=>shade()+skyline()+water()+path('M93 166L153 25 214 166Z',stock,ink,4)+line('M117 109L184 149H120L180 105 132 75 166 75 117 109M154 131V15M125 97H184M111 130H198',3)+ring(154,28,9,ink)+many(4,i=>line('M'+(177+20*i)+' 13q34 20 0 48M'+(132-20*i)+' 13q-34 20 0 48',3.5))
Object.assign(render,{jump,basket,museum,gallery,painting:frame,fossil,planet,sky,class:school,repair,home,forest,sun:sunbank,power,dam,antenna})

const market=()=>shade()+line('M31 53V176M275 53V175',6)+path('M45 17H260L298 71H12Z',stock,ink,3)+many(9,i=>path('M'+(45+24*i)+' 17h22L'+(44+31*i)+' 69Q'+(28+31*i)+' 91 '+(12+31*i)+' 69Z',i%2?lines:ink,ink,2))+
 many(3,i=>many(6,j=>{const x=52+j*39+i%2*8,y=129-16*i;return ring(x,y,12,i%2?stock:light)+path('M'+x+' '+(y-8)+'q-19 -19 -3 -11l3 8q20 -15 0 3Z')}))+
 box(18,128,272,50)+box(23,134,262,37,stock)+box(29,139,250,27,hatch)+line('M78 130V176M152 130V176M225 130V176',4)
const fish=()=>shade()+many(3,i=>shift(14+i*14,8+i*56,path('M0 22Q50 -14 152 13L204 26 252 4 244 25 251 48 204 31Q69 74 0 28Z',stock,ink,3)+path('M40 10L70 2 104 11 165 14 208 28 54 24Z',hatch)+ring(29,21,7,stock,ink,1.4)+ring(30,21,3,ink)+line('M47 9Q71 21 46 45M2 27L24 32M77 31l24 9 -2 -8M219 20l17 -8m-18 15h22m-23 7 18 5',2)+many(7,j=>line('M'+(70+j*14)+' 22q14 7 0 11',1.5))))
const farm=()=>sun()+hills()+field()+path('M0 99Q156 148 308 91V185H0Z',stock,ink,3)+many(10,i=>line('M'+(85+i*13)+' 125l'+(i*31-111)+' 61',4))+box(69,65,48,57,stock)+path('M18 79L86 30 152 77 133 90 85 55 30 93Z')+box(78,91,18,30)+line('M44 84V123H126V83',3)+many(4,i=>shift(206+i*22,61-i*4,line('M0 16V82',2)+many(4,j=>path('M0 '+(j*10+16)+'q-18 -8 -10 0l10 9 13 -10q2 -13 -13 1Z'))))
const bird=()=>shade()+sun()+path('M0 114Q41 53 88 90Q144 53 190 100Q242 75 308 103V141H0Z',lines)+water()+line('M98 111L86 164M107 111L117 154M85 163h24m7 -8h18',3)+
 path('M16 124Q30 67 105 76Q151 94 151 56Q151 16 196 21Q206 24 217 52Q196 44 191 56Q177 128 125 126Q62 139 30 114Z',stock,ink,3)+
 path('M38 112Q69 58 131 94Q118 124 71 116L42 121Z',hatch,ink,1.8)+path('M173 33Q201 17 211 48L268 87Q299 98 292 110Q278 126 258 99L201 55Q165 57 173 33Z')+
 cut('M204 49L276 102M259 95Q273 92 284 104',1.3)+ring(192,37,4,stock,stock)+ring(192,37,1.7,ink,ink)+line('M79 119l28 -8M60 108l24 -10M98 85l-24 11',2)
Object.assign(render,{market,fish,farm,bird})


// Woodcuts of the giant's belts and the four inner orbits. The labelled
// table, rather than the artist's plate, is the scale drawing for comparison.
const jovian=()=>box(0,0,308,186)+stars()+turn(-9,156,93,
 ring(156,93,80,stock,stock,3)+ring(156,93,78,light,ink)+
 many(18,i=>{
  const y=24+i*8,dx=Math.sqrt(78**2-(y-93)**2)-3
  return line('M'+(156-dx)+' '+y+'q'+dx*.47+' '+(9+i%3)+' '+dx+' 5t'+dx+' -5',[1,2,4,1,3,7,2,4,1,1,7,3,6,1,4,2,3,1][i])
 })+path('M91 67q18 -5 48 5t87 -9M82 95q22 -6 51 4t97 -4M94 123q22 -9 45 3t79 -5','none',ink,3)+
 path('M146 115c6 -13 48 -18 61 -8 18 13 -15 22 -36 20q-24 1 -25 -12Z',stock,ink,3)+
 path('M155 115c13 -10 31 -10 45 -6q12 7 -16 13 -23 3 -29 -7Z')+cut('M164 115q17 -9 30 -2t-17 4',1.5)+
 path('M145 16Q48 48 114 156Q51 117 97 43Z',hatch)+ring(156,93,79,'none',stock,2))+
 ring(36,129,8,stock,stock)+ring(275,52,5,stock,stock)+ring(257,147,6,light,stock)
const orbits=()=>box(0,0,308,186)+stars()+turn(-14,154,93,
 many(4,i=>'<ellipse cx="154" cy="93" rx="'+[44,78,111,153][i]+'" ry="'+[21,35,51,71][i]+'" fill="none" stroke="#fff9e8" stroke-width="1.8"/>')+
 many(18,i=>turn(20*i,154,93,cut('M154 72v-5',1.5)))+ring(154,93,17,stock,stock)+ring(154,93,13,light)+
 ring(115,84,6,stock,stock)+ring(222,110,11,light,stock)+ring(143,144,12,stock,stock)+
 path('M134 139l8 -6 7 2 -5 5 5 6 -2 7 -6 -3 -2 -6Z')+ring(293,64,8,hatch,stock))
Object.assign(render,{jovian,orbits})
