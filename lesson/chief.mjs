// An original pen-and-ink drawing for the night desk. The copy, wrist,
// head, pupils and mouth move independently. Nothing is loaded off-device.
const office=`<defs>
 <pattern id="ed-dots" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(27)"><circle cx="2" cy="2" r="1.08" fill="#101010" stroke="none"/></pattern>
 <pattern id="ed-dark" width="3.4" height="3.4" patternUnits="userSpaceOnUse" patternTransform="rotate(-23)"><path d="M1 0V4" fill="none" stroke-width="2"/></pattern>
 <pattern id="ed-glass" width="10" height="12" patternUnits="userSpaceOnUse"><path d="M1 2h5v5H1Z" stroke="none" fill="white"/></pattern>
 <pattern id="ed-bands" width="25" height="23" patternUnits="userSpaceOnUse"><path d="M0 0H25V6H0Z" fill="#111" stroke="none"/><path d="M0 7H25" stroke-width="1.45"/></pattern>
 </defs>
 <rect width="520" height="300" fill="#fff" stroke="none"/>
 <path d="M0 0H520V144H0Z" fill="url(#ed-dots)" stroke="none"/>
 <g fill="#171717" stroke="#171717">
  <path d="M-4 117H18V90H27V76H43V90H54V136H72V113H86V83H92V71H111V83H119V120H133V99H168V153H330V93H357V104H373V65H389V50H402V65H418V145H443V109H471V91H504V82H524V231H-4Z"/>
  <path d="M13 107H48V210H13ZM96 93H113V192H96ZM140 104H166V184H140ZM379 73H412V140H379ZM448 114H500V163H448Z" fill="url(#ed-glass)" stroke="none"/>
  <path d="M-6 13H523V178H-6Z" fill="url(#ed-bands)" transform="rotate(-2 260 94)" stroke="none"/>
  <path d="M66 0V180M436 0V180" stroke="white" stroke-width="5"/>
  <path d="M65 0V177M435 0V175" stroke-width="2"/>
  <path d="M0 0H520L466 18H0Z M-4 176H520V305H-4Z"/>
  <path d="M0 184H520" stroke="white" stroke-width="3"/>
  <path d="M100 0V177M464 0V173" stroke-width="8"/>
 </g>
 <g stroke-width="3">
  <path d="M422 116 500 92 530 240 436 255Z" fill="white"/>
  <path d="M435 124 491 108M439 134 494 118M441 142 497 126M451 173 500 159" stroke-width="2"/>
 </g>
 <g transform="translate(-8 3)">
  <path d="M0 301 6 253 27 220 41 177 60 159 97 166 123 199 148 255 136 297Z" fill="#111" stroke="white" stroke-width="4"/>
  <path d="M20 263 54 202H100L128 263Z" fill="url(#ed-dark)" stroke="white" stroke-width="3"/>
  <ellipse cx="73" cy="234" rx="36" ry="25" fill="#fff"/>
  <ellipse cx="73" cy="233" rx="19" ry="13"/>
  ${Array.from({length:10},(_,i)=>`<circle cx="${73+26*Math.cos((i+1)*.49)}" cy="${234+18*Math.sin((i+1)*.49)}" r="3.4" fill="#111" stroke="none"/>`).join('')}
  <path d="M12 198Q8 178 26 161Q59 147 111 160L133 172 141 194 136 203 110 201 100 187Q76 178 51 187L43 207 16 209Z" fill="#0b0b0b" stroke="white"/>
  <path d="M19 190Q23 172 41 169L98 166 123 175M24 201 38 200 42 193M112 188 119 195 131 195" fill="none" stroke="white" stroke-width="3"/>
 </g>`

const shirt=`<path d="M158 179 197 161 219 151 315 158 347 183Q414 199 438 240L465 306H64L81 260Q99 223 158 179" fill="#fff" stroke-width="5"/>
 <path d="M84 301Q102 247 153 208L133 254 173 211 150 303M349 185Q419 200 443 257L396 218 423 276 380 239 410 303H347L327 221Z" fill="url(#ed-dots)" stroke="none"/>
 <path d="M144 302Q151 210 182 181L203 171Q181 216 182 301M324 172 352 186Q381 235 393 302H357Q356 227 324 172" fill="#0c0c0c"/>
 <path d="M153 299Q162 222 181 194M337 189Q365 248 365 297" fill="none" stroke="white" stroke-width="2"/>
 <path d="M192 148 211 130 305 122 324 160 283 253 250 239 221 207Z" fill="#111"/>
 <path d="M177 185 195 152 221 193 258 225 221 257Z M307 127 323 139 345 180 302 257 268 223 314 162Z" fill="#fff" stroke-width="3.4"/>
 <path d="M222 257 234 245 251 240 241 302H220L229 274ZM277 232 304 267 313 252 336 218 311 268 292 254 303 302 268 297Z" fill="#111" stroke="none"/>
 <path d="M239 228 266 216 285 228 271 259 289 302 228 307 251 253Z" fill="#111" stroke-width="3"/>
 <path d="M249 235 273 225M253 247 275 238M251 271 274 260M243 290 278 272M240 303 280 283" stroke="white" stroke-width="4"/>
 <path d="M189 185 219 246M331 184 305 231M122 248 135 226M211 278 207 261M326 282 344 254M324 274 335 253M384 222 402 240" fill="none" stroke-width="2"/>
 <path d="M67 304 76 262 100 227 137 216 177 245 178 282 159 306Z" fill="white"/>
 <path d="M87 259 69 291 131 267 105 288 144 281 147 304H72" fill="#111"/>
 <path d="M72 261 97 235 132 229 168 252 170 273 129 251 85 269Z" fill="url(#ed-dots)"/>`
const pencil=`<g class="chief-fist">
 <g transform="rotate(-19 132 198)" stroke-width="3">
  <path d="M117 106 124 75 131 106V254H117Z" fill="white"/>
  <path d="M121 91 124 75 128 91ZM118 105H131V250H118Z" fill="#111"/>
  <path d="M122 111V245M126 110V231" stroke="#fff" stroke-width="1.6"/>
 </g>
 <path d="M117 226 102 217 99 205 103 197 102 187 108 177 126 164 137 161 147 166 146 176 152 174 167 186 170 198 166 208 171 221 161 236 143 249 118 245Z" fill="white" stroke-width="3.6"/>
 <path d="M103 211 119 221 136 212 129 203 145 194 142 184 133 184 148 175 158 183 168 202 166 210 169 219 160 233 142 247 118 237" fill="url(#ed-dots)" stroke="none"/>
 <path d="M102 197 115 186 133 177 141 177 144 183 137 190 119 201M102 209 114 200 132 194 139 198 138 204 119 215M112 220 130 211 138 214 137 221 123 228M163 205 157 194 153 188 142 187 133 200 142 205 150 201 143 216 150 226M130 169 137 168 139 173" fill="none" stroke-width="2.7"/>
 <path d="M103 192 107 179 124 167 128 168 113 184ZM141 204 149 202 144 218 152 229 138 223 140 213 133 205ZM118 226 137 230 143 238 157 234 143 249 116 242Z" fill="#111" stroke-width="1"/>
 <path d="M154 202 151 215 158 221M117 188 123 183M107 200 112 197M112 212 117 210M120 220 124 218" stroke-width="1.3" fill="none"/>
 <path d="M98 246 107 222 150 243 160 259 145 274Z" fill="#fff"/>
 <circle cx="121" cy="243" r="4" fill="#151515"/>
 </g>`


const eye=(x,near)=>`<g transform="translate(${x} 103) scale(${near?1:-.82} 1)">
 <path d="M-22-5Q-12-17 5-16L23-9 16-4 24 8 16 14-4 12-14 11Z" stroke="none" fill="url(#ed-dots)"/>
 <path class="chief-brow ${near?'near':'far'}" d="M-23-12Q-17-23-6-22L13-20 22-14 27-8 12-12 6-10-11-10-20-6Z" stroke-width="1.7" fill="#0b0b0b"/>
 <path d="M-18-2-12-7-3-8 11-6 17-2M-15 8Q-4 17 8 10M15 4 25 7M16 2 28 0M12 10 17 12" stroke-width="1.55" fill="none"/>
 <g class="chief-open">
  <path d="M-18 0Q-8-13 9-7L18-1Q7 9-8 6Z" fill="white" stroke-width="2.7"/>
  <g transform="scale(${near?1:-1} 1)"><g class="chief-pupil">
   <circle cx="-2" cy="-.5" r="6.1" fill="#111" stroke-width=".8"/>
   <circle cx="-3.4" cy="-2.7" r="1.65" fill="white" stroke="none"/>
  </g></g>
  <path d="M-17-1Q-7-12 10-7L18-1Q4-10-17-1" stroke-width="1.6" fill="black"/>
 </g>
 <path class="chief-squint" d="M-17 1Q-1-11 15-1L22-3 16 3Q2-4-17 4Z" fill="#111" stroke-width="1.6"/>
 </g>`
const face=`<g class="chief-head">
 <path d="M185 64 188 46Q205 19 267 26L311 41 319 95 333 100 315 142 309 166 274 203 263 208 220 208 211 204 197 182 189 156 181 130 186 112 179 98Z" fill="white" stroke-width="4.7"/>
 <path d="M188 63 204 49 251 41 292 50 299 88 318 111 305 165 270 201 247 205 221 201 211 195 248 194 259 183 268 178 274 151 265 137 267 129 289 117 279 87 278 62 236 52 201 64 192 82Z" fill="url(#ed-dots)" stroke="none"/>
 <path d="M296 85 317 107 308 163 270 198 262 205 225 204 216 199 258 199 269 188 291 163 295 147 281 144 296 124 291 116Z" fill="#111" stroke="none"/>
 <path d="M262 191 281 170 291 144 272 138 279 161Z" fill="url(#ed-dark)" stroke="none"/>
 <path d="M184 114 193 126 205 119 202 137 194 145Z" fill="url(#ed-dots)" stroke="none"/>
 <path d="M184 123 192 129 201 126M194 155 201 147 205 139M267 125 281 117 287 118M267 133 279 128M259 139 267 145 273 162M202 155 198 164 201 174M210 183 216 192M222 190 229 189 232 191M250 193 260 183" fill="none" stroke-width="2"/>
 <path d="M274 140 285 149M278 139 288 146M280 136 289 142M273 151 278 157M270 161 276 171M267 165 273 175M265 169 269 178M262 175 265 182M252 187 257 192M247 189 251 194M241 192 244 196M211 185 216 184M212 189 216 188M211 179 214 178M190 136 196 133M191 140 197 136M192 144 196 141" fill="none" stroke-width="1.2"/>
 <path d="M307 108Q326 83 334 105L330 123 321 138Q312 148 306 136" fill="white" stroke-width="3.5"/>
 <path d="M314 109 322 102 327 105 320 107 319 116 311 123ZM325 119 320 131 313 134 318 126Z" fill="#111" stroke-width="1.5"/>
 <path d="M314 115 319 108M316 126 321 119M311 133 309 130" fill="none" stroke-width="1.3"/>
 <g class="chief-hair">
  <path d="M185 92 178 81 181 62 172 49 180 51Q170 42 179 22L182 34Q200 6 245 15L232 9Q272 10 284 27Q318 25 326 54L334 47 333 66 339 62 328 88 319 96 312 111 302 120 299 94 288 76 293 62 278 44 260 48Q228 62 199 54L192 75 185 74Z" stroke-width="3.1" fill="#0b0b0b"/>
  <path d="M180 39Q197 19 240 19 204 24 183 47ZM187 45Q210 24 254 26 220 28 204 41 227 32 259 33 227 35 215 45 240 41 264 36 230 51 189 50ZM282 31 311 41 324 62 310 49 316 63 304 48Z" fill="white" stroke="none"/>
  <path d="M188 30Q196 22 211 19M183 50 189 52M223 24Q260 17 274 30M252 20 263 23M243 46 268 39 277 32M274 40 284 34 300 43M284 44 298 58M297 64Q302 91 316 92M304 62 310 79 322 84M309 66 317 78M317 63 325 76M301 80 309 95M302 88 306 98M296 73 300 83M320 52 325 61" fill="none" stroke="white" stroke-width="1.75"/>
  <path d="M195 49Q221 56 230 55L213 59 225 62 199 59M325 66 338 54M323 78 336 69" fill="none" stroke-width="2.3"/>
 </g>
 <path d="M197 70Q207 65 222 68L233 69 251 65 269 67M202 76Q219 72 230 75L247 72 256 73M228 81 232 85 238 79M259 55 274 61 281 74M273 70 282 76" stroke-width="1.6" fill="none"/>
 <g class="chief-gaze">${eye(207,false)}${eye(266,true)}</g>
 <path d="M224 93Q227 103 224 109L210 130 218 136 228 136 240 131" stroke-width="3.6" fill="white"/>
 <path d="M233 96 234 114 244 128 242 134 232 136 227 140 215 135 227 135 231 130 237 129Z" fill="#111" stroke-width="1.3"/>
 <path d="M231 108 228 117 218 128 232 128 238 125Z" fill="url(#ed-dots)" stroke="none"/>
 <path d="M241 121 247 126 247 132M215 138 207 145 204 151M250 134 259 140 265 152M221 142 224 147M230 141 232 145" fill="none" stroke-width="1.8"/>
 <path class="chief-lip-shadow" d="M216 172 225 177 246 173 241 179 225 181Z" fill="#111" stroke-width="1.1"/>
 <g class="chief-mouth" transform="translate(233 157)">
  <g class="ed-closed">
   <path d="M-26 3-13-2 11-3 27-7 22-1 10 1-13 1Z" fill="#111" stroke-width="1.6"/>
   <path d="M-10 6 3 7 13 4" fill="none" stroke-width="1.9"/>
  </g>
  <g class="ed-doubt">
   <path d="M-25 9-17-2 13-4 22 3 29 9 9 2-15 3Z" stroke-width="1.6" fill="#111"/>
   <path d="M-8 7 11 8" fill="none" stroke-width="2.3"/>
  </g>
  <g class="ed-smile">
   <path d="M-28-5Q-10-2 5-6L30-11Q22 12-3 13Q-16 11-28-5Z" fill="#111" stroke-width="3.3"/>
   <path d="M-24-4Q4-3 26-9L19-1Q-3 4-16 2Z M-14 8Q4 8 13 5L7 9Q-3 13-14 8" stroke="none" fill="#fff"/>
  </g>
  <g class="ed-shout">
   <path d="M-25-2Q-22-14-11-13L9-14Q25-11 26 11L23 21Q-3 16-19 21L-24 13Z" fill="#0c0c0c" stroke-width="3.6"/>
   <path d="M-21-4-13-11 8-11 17-6Q-3-3-21-4Z M-16 17Q-6 12 21 17L18 11Q-2 8-14 11Z" fill="white" stroke="none"/>
   <path d="M-11 7Q-10 0 1 2Q9-1 16 7Z" fill="#999" stroke="none"/>
  </g>
  <g class="ed-grit">
   <path d="M-24-5-14-7 8-9 21-6 27 5 20 8Q-4 3-22 10Z" fill="white" stroke-width="3.6"/>
   <path d="M-22 2-1-1 23 1" stroke-width="1.6" fill="none"/>
   <path d="M-15-5V3M-8-6V1M3-6V1M12-7V0M-10 0V6M9 0V5" fill="none" stroke-width="1.05"/>
  </g>
  <g class="ed-round">
   <path d="M-16-9Q-1-18 10-8L15 4 6 17-9 16-17 6Z" stroke-width="3.1" fill="#111"/>
   <path d="M-12-8 Q-4-13 8-8L9-4H-13Z M-9 12Q-4 8 4 12L2 14H-7Z" fill="white" stroke="none"/>
  </g>
  <g class="ed-mid">
   <path d="M-24-4-10-6 6-6 20-8 24 5 13 7-14 9-21 4Z" fill="black"/>
   <path d="M-19-4Q-7-3 16-6L16-3-14-1Z M-11 6Q1 3 10 6Z" stroke="none" fill="white"/>
  </g>
 </g>
 <path class="chief-shock" d="M187 55 192 86M194 60 198 80M200 61 203 73M207 64 208 72" stroke-width="2.8"/>
 <path class="chief-vein" d="M256 58 266 65 271 56M276 59 273 69 283 72M280 77 271 73 267 81M264 78 265 71 257 68" fill="none" stroke-width="3.3"/>
 </g>`


const gestures=`<g class="chief-card">
 <path d="M340 288 384 177 514 203 478 303H342Z" fill="white" stroke-width="4"/>
 <path d="M366 283 397 187 499 207 469 301H355Z" fill="url(#ed-dots)" stroke-width="2"/>
 <path d="M348 289 371 157 514 178 494 300Z" fill="#fff" stroke-width="3"/>
 <g transform="translate(388 173) rotate(9)">
  <path d="M-5 0H113M-5 20H110M-5 26H107" fill="none" stroke-width="2"/>
  <path d="M-5 10H39M47 10H100" stroke-width="9"/>
  <path d="M-5 38H52M58 38H102M-5 44H52M58 44H100M-5 50H52M58 50H100M-5 56H52M58 56H100" stroke-width="2.7"/>
 </g>
 <path d="M348 260 352 231 364 213 383 199 391 202 389 214 377 223 380 239 367 267Z" fill="white"/>
 <path d="M355 235 368 230 377 222M374 208 383 208 386 213" stroke-width="1.8" fill="none"/>
 </g>
 <g class="chief-bang">
  <path d="M26 75 167 113 69 25 176 88 140-6 193 73 282 51 364-3 332 70 488 19 369 99 531 100 358 139 464 193 327 157 391 246 292 161 192 185 161 201 169 133 10 144 148 121Z" stroke="#111" stroke-width="4" fill="white"/>
  <path d="M32 83 131 111M119 68 162 95M297 59 334 30 326 53M355 87 409 64M379 123 480 106M369 136 406 158M58 139 120 132" stroke-width="4"/>
 </g>`
const extras=`<g class="chief-curious"><g transform="translate(376 36) rotate(12)">
 <path d="M-13 12Q-12-12 14-11Q41-10 39 16Q39 31 18 35L12 47H0V30Q21 17 16 10 14 4 7 16Z M-1 52H15V67H-1Z" fill="#0b0b0b" stroke="white" stroke-width="3.8"/>
 </g></g>
 <g class="chief-sweat" fill="white" stroke-width="3.5">
  <path d="M341 89Q346 49 365 54C379 60 362 78 341 89ZM353 98Q380 72 389 90T353 98ZM355 107Q385 100 381 116T355 107Z"/>
 </g>
 <g class="chief-fume" stroke-width="3.2" fill="white">
  <path d="M325 102 360 77 351 92 389 82Q377 61 393 48Q388 26 410 27Q426 2 446 28Q471 19 474 47Q498 60 474 76Q481 100 456 100Q438 122 421 107Q397 125 390 99L334 110 340 101Z"/>
  <path d="M394 83Q395 100 415 95M399 51Q395 33 417 37M444 41Q458 28 462 50M464 77Q475 93 452 93" stroke-width="2.2" fill="none"/>
 </g>
 <g class="chief-sun" stroke="#111" stroke-width="3" fill="white">
  <path d="M376 30 385 60 416 64 388 72 380 105 370 74 340 67 368 59ZM111 23 118 43 142 47 121 54 117 78 108 55 86 52 107 42ZM454 78 460 97 480 102 461 107 458 127 450 107 432 105 450 98Z"/>
 </g>
 <g class="chief-sparks" stroke="#111" stroke-width="4" fill="white">
  <path d="M92 53 143 67 134 78 174 104 112 86 122 75Z M44 116 111 103 101 114 166 119 90 128 94 119Z M335 156 370 117 366 140 430 124 360 165 364 149Z"/>
 </g>`

export function chief(){
 return `<svg class="chief-portrait" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 520 300" stroke="#101010" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round">
  ${office}${gestures}<g class="chief-body">${shirt}${face}${pencil}</g>${extras}
  <path d="M0 294H520V300H0Z" fill="#111" stroke="none"/>
 </svg>`
}
