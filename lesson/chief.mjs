// Original drawn layers for a Hong Kong subeditor's window. The figures in
// the news story remain separate, with their own captions and sources.
const glass=(cx,side)=>`<g transform="translate(${cx},111)">
 <circle r="30.2" fill="#fffefa" stroke="#171b25" stroke-width="5.4"/>
 <circle r="27.2" fill="none" stroke="#c39747" stroke-width="1.6"/>
 <path d="M-25-4Q-21-28 4-25Q-19-19-25-4" stroke="none" fill="#9edbdf"/>
 <g class="chief-open">
  <g class="chief-pupil">
   <ellipse cx="-2" cy="3" rx="10" ry="14" stroke-width="2" fill="#171b25"/>
   <circle cx="-5" cy="-2" r="3.7" stroke="none" fill="white"/>
   <circle cx="1" cy="8" r="1.8" stroke="none" fill="#f3de83"/>
  </g>
 </g>
 <g class="chief-joy">
  <path d="M-17 8Q-1-18 17 7Q0-2-17 8Z" stroke-width="3" fill="#151821"/>
  <path d="M-10 14Q1 10 10 14" fill="none" stroke-width="1.7"/>
 </g>
 <g class="chief-spiral">
  <path stroke-width="3.5" fill="none" d="M-18 7C-22-8-11-21 5-18C25-13 20 17 2 18C-12 18-17-2-4-9C9-13 15 4 4 8Q-4 10-3 2"/>
 </g>
 <g class="chief-fire-eye" transform="scale(${side} 1)">
  <path fill="#ef632d" d="M-22-11L21 5Q8 21-8 12Q-15 7-22-11Z" stroke-width="2.6"/>
  <path fill="#fff4bb" d="M-11-3L10 5Q-4 15-11-3Z" stroke="none"/>
 </g>
 <path d="M-14-14L-7-21M-13-8L-1-20" fill="none" stroke="white" stroke-width="2.2" opacity=".8"/>
</g>`
const skyline=`<defs>
  <linearGradient id="chief-sky" x2="0" y2="1"><stop stop-color="#70c9da"/><stop offset=".55" stop-color="#fff4c3"/><stop offset="1" stop-color="#f3ab77"/></linearGradient>
  <pattern id="chief-dots" patternUnits="userSpaceOnUse" width="5" height="5" patternTransform="rotate(25)"><circle r="1.1" cx="2.5" cy="2.5" fill="#151a25"/></pattern>
  <pattern id="chief-block" patternUnits="userSpaceOnUse" width="8" height="9"><rect x="1" y="1" width="5" height="5" fill="#27707c"/><rect x="2" y="1" width="3" height="4" fill="#fee9ab"/></pattern>
  <pattern id="chief-pin" patternUnits="userSpaceOnUse" width="5" height="6" patternTransform="rotate(22)"><path stroke="#1c2d37" stroke-width="1" d="M0 0V8"/></pattern>
  <radialGradient id="chief-glow"><stop stop-color="#fff795"/><stop offset="1" stop-color="#ed6732"/></radialGradient>
 </defs>
 <g class="chief-window" stroke="none">
  <rect width="420" height="241" fill="url(#chief-sky)"/>
  <circle cx="350" cy="59" r="41" fill="#fffbdf"/>
  <path fill="#fffdf1" d="M-4 54H65Q66 43 56 45Q52 29 36 35Q29 23 15 31L-4 34ZM271 69H419L418 56H378Q374 42 355 54Q342 40 332 53Q320 49 314 64H278Z"/>
  <path fill="#85bebb" d="M0 113 21 99 40 98 72 81 83 83 111 67 132 86 158 73 176 95 248 101 284 78 307 88 326 70 355 93 386 75 402 97 420 87V208H0Z"/>
  <path fill="#438890" d="M0 163V116H13V101H29V133H77V88H83V80H94V97H109V119H257V98H293V114H303V83H319V123H336V112H349V128H375V98H380V87H394V112H420V170Z"/>
  <path fill="#234c60" d="M0 192V125H20V146H39V113H66V128H85V107H103V128H290V117H310V138H368V117H392V106H420V195Z"/>
  <path fill="url(#chief-block)" d="M0 189V130H16V155H64V124H80V110H93V151H290V125H307V163H385V122H401V117H420V196Z"/>
  <path fill="#2c6477" stroke="#254e60" stroke-width="3" d="M24 167V83L30 78V63Q42 48 52 63V79L58 83V167Z"/>
  <path fill="none" stroke="#acc9bf" stroke-width="2" d="M31 86V154M37 68V151M43 64V147M49 72V149M54 89V152"/>
  <path fill="#1c4458" stroke="#1e4358" stroke-width="2.7" d="M325 163V92L353 66V48M361 58V43M353 89 362 76V56L379 75V163Z"/>
  <path fill="#fff1be" opacity=".45" d="M327 96 353 70V118ZM354 119 376 99V77Z"/>
  <path fill="none" stroke="#c3eaed" stroke-width="2.2" d="M327 96 353 119 327 146M353 68V158M327 94 353 68M353 119 377 99 353 76M353 120 379 145"/>
  <path d="M0 179H420V222H0Z" fill="#77a6a5"/>
  <path d="M12 192H118M63 199H92M282 188H398M318 194H365M298 201H406" stroke="#fff1cc" stroke-width="2.4"/>
  <path d="M0 0H420V206H0Z" fill="url(#chief-dots)" opacity=".1"/>
  <path d="M0 0H420V14H0ZM78 0H89V206H78ZM294 0H305V206H294ZM0 190H420V205H0" fill="#173246"/>
  <path d="M0 9H420M82 8V184M298 7V183M0 197H420" stroke="#416376" stroke-width="4"/>
  <path d="M0 0H420V7H0M0 20H92M287 20H420" fill="#c48145" stroke="#f6d484" stroke-width="3"/>
  <path d="M0 14H420M0 24H92M298 24H420" stroke="#623623" stroke-width="2.2"/>
  <path d="M15 20V78" stroke="#231f29" stroke-width="1.5"/><circle cx="15" cy="79" r="4.4" fill="#ec412f" stroke="#141d29" stroke-width="1.6"/>
 </g>`
const exuberance=`<g class="chief-rush">
 <path fill="#ffde37" d="M85 76 28 68 63 55 44 29 93 40 69 3 131 41 137 16 184 29 233 0 221 27 309 5 288 40 363 16 322 62 411 61 369 88 408 99 314 124 415 163 286 148 348 196 250 182 208 233 89 224 49 199 19 181 45 162 0 122 48 118 3 88Z"/>
 <path d="M172 124 16 106 99 117 51 82 141 108 72 50 178 94 167 12 200 87 271 22 255 72 353 46 282 98 393 91 295 117 403 147 294 143 339 177 265 168 217 218 93 203 14 166Z" stroke="none" fill="#fff5cc"/>
 <g class="chief-stars" fill="#ffe05b">
 <path d="M43 36 51 63 80 64 57 82 67 109 44 93 18 111 27 80 3 64 34 62Z"/>
 <path d="M350 31 359 53 385 54 365 71 369 98 349 81 326 96 332 71 314 55 339 54Z"/>
 <path fill="white" d="M67 116 72 130 86 136 72 140 67 156 60 139 46 136 61 130ZM305 4 309 19 324 24 309 31 306 44 300 29 287 25 301 18Z"/>
 </g></g>
 <g class="chief-question" fill="#ffde45" stroke-width="4">
  <path d="M313 45C320 8 383 13 374 53C368 74 338 72 336 91L315 86C317 56 354 61 350 43Q339 31 333 50Z"/>
  <path d="M310 95L332 100 326 120 305 114Z"/>
  <path d="M328 32Q344 21 358 35M315 102L318 103" stroke="white" stroke-width="3" fill="none"/>
  <path d="M61 43 55 67M73 35 72 75M86 32 89 59M44 51 40 67" fill="none" stroke-width="4"/>
 </g>
 <g class="chief-alarms">
 <path d="M-3 86 32 87 12 45 72 78 54 5 163 112 227 115 312 23 305 67 393 26 372 76 421 66 404 113 424 123 416 207 1 211Z" fill="#ffac48" stroke="none" opacity=".72"/>
 <path fill="#fff7c0" stroke-width="4" d="M314 25 351 38 321 96 305 90ZM302 100Q327 102 314 121Q294 131 291 111Z"/>
 <path fill="#ffe743" d="M44 66 64 56 79 94 64 100ZM73 104Q89 102 86 118Q74 128 68 115Z"/>
 </g>
 <g class="chief-boil">
 <path fill="#ec3530" stroke="none" d="M0 0H420V234H0Z"/>
 <path fill="#ff8e28" stroke="#68181e" d="M0 139Q49 144 17 57Q94 88 44 6Q128 38 121 152L259 98Q275 11 324 0Q314 50 335 64Q382 77 374 13Q422 71 388 124Q420 119 422 81V238H0Z"/>
 <path fill="#ffee64" stroke="none" d="M0 120Q102 170 61 58L140 158 290 92Q302 143 384 49Q350 158 410 128L389 171 420 168V239H0Z"/>
 <path fill="url(#chief-dots)" opacity=".24" stroke="none" d="M0 0H420V245H0Z"/>
 </g>`
const core=`<g class="chief-body">
 <path d="M48 240Q48 200 100 177L155 159 224 161 280 179Q323 187 355 239Z" fill="#c2e8eb" stroke-width="4.5"/>
 <path d="M67 207Q99 175 148 170L128 194 167 237 91 239 69 222M229 171 279 184Q305 192 313 222L287 228 218 189" fill="#fffff2" stroke="none"/>
 <path d="M86 231Q84 197 110 193M269 192 288 228M122 205 131 236M230 222 227 240" fill="none" stroke-width="2.6"/>
 <path d="M110 235Q119 203 110 179L129 171Q144 192 135 238M247 237Q240 193 254 170L275 178Q264 198 268 241Z" fill="#dc362a" stroke-width="3"/>
 <path d="M122 233Q134 200 119 178M258 231Q253 196 265 174" fill="none" stroke="#ff974d" stroke-width="3.5"/>
 <path d="M129 174 156 152 224 151 252 183 221 215 187 198 151 214Z" fill="#fffce9" stroke-width="3"/>
 <path d="M157 159 225 152 229 185 190 202 151 183Z" fill="#c9653b" stroke-width="3"/>
 <path d="M184 202Q146 180 150 205Q145 229 158 222L186 211Q221 232 221 215Q227 187 214 192L190 202Z" fill="#e23b2a"/>
 <path d="M156 204 173 207 160 216M211 204 201 207 214 213" fill="#8d2928" stroke-width="1.4"/>
 <rect x="176" y="198" width="20" height="19" rx="6" fill="#ffca43"/>
 <path d="M183 223V244M193 223V244" stroke-width="2" fill="none"/>
 <circle cx="188" cy="229" r="2.5" fill="#18313c" stroke="none"/>
</g>`
const head=`<g class="chief-head">
 <path d="M104 108C76 83 45 116 73 146Q89 162 108 144M264 107C307 86 317 128 286 149Q270 158 259 143" fill="#f49661" stroke-width="4"/>
 <path d="M95 128Q80 104 75 124Q85 120 89 138M275 131Q289 102 296 123Q288 120 282 137" fill="none" stroke-width="2.6"/>
 <path class="chief-cheek" d="M93 108C86 56 120 26 179 29C244 22 279 59 273 111C300 145 265 172 231 177Q212 193 186 190Q153 192 134 177Q87 171 86 139Q83 121 93 108Z" fill="#ffb877" stroke-width="4.8"/>
 <path d="M97 109C98 75 113 45 146 48Q171 57 208 46L245 64 232 102Q236 110 256 122L260 155Q208 182 181 173Q144 185 113 157Q94 143 97 109Z" fill="#ffce91" stroke="none"/>
 <path d="M95 143Q103 163 135 163Q150 179 187 181Q220 181 241 165Q278 157 278 131Q281 165 232 174Q210 193 175 188Q151 186 133 176Q100 169 95 143" fill="#e67d4f" stroke="none"/>
 <path d="M95 136Q94 159 135 170L127 155Q115 142 95 136M231 176Q274 167 279 133L256 138Q254 155 231 176" fill="url(#chief-dots)" opacity=".4" stroke="none"/>
 <path d="M89 115Q74 99 83 65Q89 41 111 38Q82 23 113 8Q108 18 131 15C192 -5 213 9 232 21Q264 11 273 28Q257 26 259 34Q293 40 278 61L286 58Q280 100 273 116L258 103 250 74Q220 72 207 47C195 61 147 74 115 62L105 102Z" fill="#151c2a" stroke-width="4.8"/>
 <path d="M91 62Q93 42 122 46C177 58 202 29 215 30C199 40 196 54 148 56Q116 46 91 62ZM125 29Q194-3 217 25Q183 15 163 27L179 25Q157 37 125 29ZM226 32Q275 33 271 71L260 51 263 63Q254 40 226 32Z" fill="#386076" stroke="none"/>
 <path d="M130 20Q178 3 196 12M115 53Q172 68 205 39M231 42Q243 62 261 65M133 33 144 32M157 21 169 18M244 32 257 37" fill="none" stroke="#83acb6" stroke-width="1.9"/>
 <path d="M108 39Q142 49 174 35M87 94 92 70 98 97M248 57 266 78 267 98" stroke="#2b4656" stroke-width="3" fill="none"/>
 <path d="M102 103H79M267 102H289" stroke-width="8"/>
 <path d="M86 102H102M266 101H284" stroke="#bf975b" stroke-width="2"/>
 <ellipse cx="115" cy="141" rx="17" ry="9" fill="#fc8258" stroke="none"/>
 <ellipse cx="252" cy="141" rx="17" ry="9" fill="#fc8258" stroke="none"/>
 <path d="M102 143 108 137M111 144 117 138M120 145 125 140M244 145 249 139M253 144 258 139M262 144 267 138" stroke="#c13d30" stroke-width="1.9"/>
 <g class="chief-specs">
  <path d="M168 108Q181 97 197 107" stroke-width="6" fill="none"/>
  ${glass(142,1)}${glass(224,-1)}
  <g class="chief-doubt">
   <path d="M198 107C201 69 250 72 250 110Q223 105 198 107Z" fill="#bbd7de" stroke-width="3"/>
   <path d="M113 54 117 85M123 55 125 80M132 62 133 79M140 64 141 73" fill="none" stroke-width="2.5"/>
  </g>
  <path class="chief-brow-l" d="M106 84Q112 61 137 66L165 74Q168 82 156 81Q123 70 106 84Z" fill="#171c25" stroke-width="3"/>
  <path class="chief-brow-r" d="M196 76Q228 54 257 79Q234 71 205 86Q197 87 196 76Z" fill="#171c25" stroke-width="3"/>
 </g>
 <g class="chief-jaw">
  <g class="chief-small">
   <path d="M160 158Q184 174 207 157Q191 184 160 158Z" stroke-width="2.5" fill="#541f28"/>
   <path d="M179 177Q187 180 193 176" fill="none" stroke-width="1.7"/>
  </g>
  <g class="chief-yell">
   <path d="M147 149C150 190 219 203 222 149Z" fill="#531f27" stroke-width="3.5"/>
   <path d="M151 152H219L216 160Q180 169 153 159Z" fill="white" stroke-width="2"/>
   <path d="M168 175Q175 165 183 171Q196 167 201 177Q184 186 168 175Z" fill="#f15f5b" stroke-width="1.5"/>
  </g>
  <g class="chief-doubt" fill="#632b2f">
   <path d="M151 174Q171 148 215 174Q181 162 151 174Z" stroke-width="3.7"/>
   <path d="M176 177Q183 173 192 178" fill="none" stroke-width="1.8"/>
  </g>
  <path class="chief-gasp" d="M164 174C163 148 197 146 201 167C203 186 172 192 164 174Z" fill="#57202d" stroke-width="3.2"/>
  <g class="chief-grit">
   <path d="M153 176Q155 143 211 156L217 175Q187 164 153 176Z" fill="#fff" stroke-width="3.5"/>
   <path d="M162 164H211M172 157V170M191 156V170M201 156V171" stroke-width="1.5" fill="none"/>
  </g>
 </g>
 <g class="chief-tache">
  <path d="M185 142Q164 122 143 143Q132 152 121 142Q130 168 160 160Q170 160 185 149Q206 166 226 158Q240 153 243 141Q234 151 219 142Q201 122 185 142Z" fill="#171b25" stroke-width="3.6"/>
  <path d="M133 151Q145 159 161 143M146 155Q158 152 165 146M202 142Q225 161 233 149M205 149 215 155" stroke="#516578" stroke-width="2.2" fill="none"/>
 </g>
 <path d="M164 129Q164 112 180 112Q195 112 202 127C211 148 168 150 164 129Z" fill="#f68152" stroke-width="3.3"/>
 <ellipse cx="178" cy="121" rx="7" ry="4" fill="#ffedbd" stroke="none"/>
 <path d="M173 138Q191 142 199 132" stroke="#cc462e" fill="none" stroke-width="2.4"/>
 <path class="chief-drop" d="M260 54Q242 76 254 80Q276 87 260 54Z" fill="#59e1ff"/>
 <g class="chief-fury">
  <path fill="#fff8d4" stroke="#9a1a1c" stroke-width="3.4" d="M233 28Q243 40 247 18Q248 40 259 29Q248 42 259 51Q246 41 245 60Q244 41 230 52Q242 39 233 28Z"/>
  <path fill="#fffbd8" d="M291 61Q332 37 311 32Q294 36 291 22Q287 10 302 12Q310-6 336 5Q357 1 354 18Q375 28 343 37Q337 54 291 61M82 45Q53 39 57 28Q74 15 58 12Q49 0 35 12Q9 10 17 25Q8 36 30 36Q52 50 82 45Z"/>
 </g>
</g>`
const hands=`<g class="chief-writer">
 <path d="M84 238Q43 244 29 199L52 187 77 198Q102 192 100 233Z" fill="#64a4b2" stroke-width="3.6"/>
 <path d="M32 185Q73 172 91 207L82 222Q65 194 23 210Z" fill="#fffbea" stroke-width="3.2"/>
 <g class="chief-pencil">
  <path class="chief-point" d="M7 130L6 103 27 121 83 198 65 209Z" fill="#ffcf44" stroke-width="3.2"/>
  <path d="M11 128 68 205M22 121 80 199" fill="none" stroke="#e56732" stroke-width="3"/>
  <path d="M7 130 6 103 27 121Z" fill="#f8e1b0" stroke-width="2.6"/>
  <path d="M6 103 15 111 7 115Z" fill="#152b34" stroke-width="1.8"/>
  <path d="M59 198 76 187 85 199 68 211Z" fill="#e94333"/>
 </g>
 <path d="M49 188Q20 189 17 175Q7 169 16 159Q11 148 23 144Q21 137 30 133Q46 125 57 142C61 139 77 143 74 155Q78 168 64 177L70 190Z" fill="#ffbc77" stroke-width="3.6"/>
 <path d="M23 144Q39 138 44 148M17 158Q29 151 42 157M19 175 34 169M58 142Q30 140 40 157Q48 163 59 157Q44 165 52 177" fill="none" stroke-width="2.7"/>
 <path class="chief-thumb" d="M50 157Q35 150 41 133Q42 114 52 115Q57 116 57 129Q59 138 69 143L72 152" fill="#ffcb89"/>
 <path d="M26 143 32 141M17 155 25 151M18 168 25 166" stroke="#ffebc6" stroke-width="3.3"/>
</g>
<g class="chief-reader">
 <path d="M255 236Q248 201 297 194L322 212Q298 244 277 240Z" fill="#8fcbd0"/>
 <path d="M267 201Q277 186 309 187L323 208 282 220Z" fill="white"/>
 <path d="M247 236 259 174 288 179 344 149 370 202 320 233Z" fill="#f5f6d7" stroke-width="3.8"/>
 <path d="M260 186 282 191 290 218M298 183 342 163M302 191 345 171M307 199 349 179" stroke-width="3.3" fill="none"/>
 <path d="M327 221Q338 205 351 206Q335 201 339 191Q343 179 365 186Q386 190 383 204Q389 216 379 221Q381 232 359 234Z" fill="#ffb873" stroke-width="3.6"/>
 <path d="M380 205Q364 195 354 201M379 219 362 214" stroke-width="2" fill="none"/>
</g>`
const sill=`<g>
 <path d="M-5 234H425V251H-5Z" fill="#a45632" stroke-width="4"/>
 <path d="M0 239H420" stroke="#ffda7d" stroke-width="4"/>
 <path d="M0 246H420" stroke="#70341d" stroke-width="3"/>
 <path d="M3 210 89 218 82 235 3 229Z" fill="#eee2bf"/>
 <path d="M6 202 93 209 92 217 4 211Z" fill="#fffdea"/>
 <path d="M13 216 58 221M10 222 67 227M64 208 83 209" stroke-width="1.7"/>
</g>`
export function chief(){
 return `<svg class="chief-portrait" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 250" stroke="#131d2b" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round">
 ${skyline}${exuberance}<g class="chief-actor">${core}${head}${hands}</g>${sill}</svg>`
}
