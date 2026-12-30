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
 <g class="chief-phone" transform="translate(-1 152) scale(.539 .438)">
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
 <path d="M189 185 219 246M331 184 305 231M122 248 135 226M211 278 207 261M326 282 344 254M324 274 335 253M384 222 402 240" fill="none" stroke-width="2"/>`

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

const bursts=` <g class="chief-bang">
  <path d="M136 78 169 92 149 12 193 73 282 51 364-3 332 70 488 19 369 99 531 100 358 139 464 193 327 157 391 246 292 161 192 185 170 168 174 113Z" stroke="#111" stroke-width="4" fill="white"/>
  <path d="M170 66 179 86M297 59 334 30 326 53M355 87 409 64M379 123 480 106M369 136 406 158" stroke-width="4"/>
 </g>`
const extras=`<g class="chief-curious"><g transform="translate(377 30) rotate(12)">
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
  <path d="M376 30 385 60 416 64 388 72 380 105 370 74 340 67 368 59ZM53 28 58 46 79 48 60 54 57 73 48 56 29 54 46 47ZM454 78 460 97 480 102 461 107 458 127 450 107 432 105 450 98Z"/>
 </g>
 <g class="chief-sparks" stroke="#111" stroke-width="4" fill="white">
  <path d="M4 39 43 56 34 63 72 92 14 65 23 58Z M4 82 49 98 31 104 56 119 11 106 19 101Z M335 156 363 118 359 136 385 123 352 157 354 141Z"/>
 </g>`

// His left hand holds the far edge. The fingers go behind the galley,
// the thumb and the edge of its nail lie in front of the paper.
const copyArm=`<g class="chief-copy">
 <path d="M409 306Q416 271 429 257L453 234 484 219 515 241 533 305Z" fill="white" stroke-width="4.8"/>
 <path d="M437 251Q475 260 518 237L500 266 513 259 494 286 501 306H425Z" fill="url(#ed-dots)" stroke="none"/>
 <path d="M412 302 427 265Q458 269 492 257L472 277 497 269Q483 277 476 301H452L469 281 441 293 447 277Z" fill="#111" stroke="none"/>
 <path d="M432 242Q469 214 480 208L513 224 517 250Q479 268 437 266Z" fill="#fff" stroke-width="3.4"/>
 <path d="M483 232Q491 249 490 258M492 253 514 243" stroke-width="1.7" fill="none"/>
 <circle cx="501" cy="244" r="4" fill="#111" stroke="none"/>
 <path d="M441 197 430 163C430 146 441 133 456 135Q467 132 474 139C491 138 501 149 500 159Q510 168 506 181C512 196 502 211 500 222L501 238 455 246 455 221Z" fill="#fff" stroke-width="4.5"/>
 <path d="M475 146Q485 141 498 157L497 165Q509 180 498 195L492 211 491 236 453 245 458 199Z" fill="url(#ed-dots)" stroke="none"/>
 <path d="M502 189Q499 210 486 217L500 215 489 228 491 236 453 245 456 220Z" fill="#111" stroke="none"/>
 <path d="M499 159Q490 152 482 157M505 180Q501 175 496 174M499 201 495 205" fill="none" stroke-width="2"/>
 <g class="chief-sheet">
  <path d="M369 131 444 106 471 122 452 289 361 304Z" fill="#fff" stroke-width="3"/>
  <path d="M388 123 462 108 478 139 455 269 325 312Z" fill="url(#ed-dots)" stroke-width="3.2"/>
  <path d="M353 105Q399 110 469 133Q447 208 438 310L318 283Q348 178 353 105Z" fill="#fff" stroke-width="4.2"/>
  <g transform="translate(361 122) rotate(13)" stroke-linecap="butt">
   <path d="M0 0H91M0 21H90M0 25H89M0 29H88" fill="none" stroke-width="2"/>
   <path d="M0 11H44M50 11H91" stroke-width="10"/>
   <path d="M0 38H40M0 43H40M0 48H40M0 53H39M1 58H39M1 63H30M1 75H40M1 80H40M1 85H37M1 90H40M1 95H40M1 100H40M1 105H42M1 110H42M2 115H41M2 120H34M48 80H91M48 85H92M48 90H92M49 95H93M49 100H71" stroke-width="2.3"/>
   <path d="M47 37H90V73H47Z" fill="url(#ed-dots)" stroke-width="1.5"/>
   <path d="M47 59 56 52 73 60 90 46V73H47Z" fill="#111" stroke="none"/>
   <path d="M44 37V122M4 131H91" fill="none" stroke-width="1"/>
  </g>
 </g>
 <path d="M460 218Q441 208 441 183L426 166Q421 156 428 152L465 165Z" fill="url(#ed-dots)" stroke="none"/>
 <g class="chief-paper-grip">
  <path d="M494 183C494 163 482 153 464 148L442 136C430 131 421 138 425 149Q428 159 445 166L454 172C460 177 447 189 450 202Q452 217 460 220L462 237 488 230" fill="white" stroke-width="4"/>
  <path d="M444 158 459 164Q467 169 463 178L470 167 482 176 489 190 486 217 488 232 461 236 457 213Q465 207 473 207L456 204 461 195 461 175Z" fill="url(#ed-dots)" stroke="none"/>
  <path d="M428 148Q426 139 435 139L449 146 442 155 435 153Z" stroke-width="1.65" fill="white"/>
  <path d="M448 149 451 145M449 154 453 151M470 157Q475 165 473 171M456 199Q457 190 465 185M480 197Q482 190 479 185M465 214 474 213" fill="none" stroke-width="1.95"/>
  <path d="M483 170Q490 178 489 197L492 188Q497 191 496 201Q491 215 483 226L470 232Q476 219 474 215L482 209Q488 197 483 170ZM435 157Q440 159 452 164L458 168 457 173Z" fill="#111" stroke="none"/>
 </g>
</g>`
// The wrist slips into a cuff with a curved opening. Both sleeve panels
// swing about the same elbow; the hand has a second pivot inside that cuff.
const rolledSleeve=`<path d="M82 315Q79 284 99 260L116 246 167 232Q187 249 197 279L214 316Z" fill="white" stroke-width="5"/>
 <path d="M93 268 131 276 157 268 142 287 186 264 175 284 192 279 186 308H90Z" fill="url(#ed-dots)" stroke="none"/>
 <path d="M95 271Q109 273 135 271L109 288 130 282 100 308H79ZM144 282Q168 280 184 258L179 271 191 279 160 302H142L166 283 148 289 165 276Z" fill="#111" stroke="none"/>
 <path d="M101 246Q92 233 120 221C146 212 165 211 173 219L179 246 116 276Z" fill="#111" stroke-width="4.2"/>`

const cuffFront=`<path d="M100 238Q112 241 135 231L172 217Q178 221 181 231L187 252Q169 264 126 275L110 274Z" stroke-width="4.2" fill="white"/>
 <path d="M104 243Q135 246 175 222L175 229Q135 247 113 249L118 271 112 272Z" fill="url(#ed-dots)" stroke="none"/>
 <path d="M145 235Q151 244 156 264M151 235 160 260M158 257Q173 252 184 244" stroke-width="1.7" fill="none"/>
 <path d="M177 229 184 246 181 234ZM110 270 116 271 125 276 110 274ZM125 244Q132 240 142 240L139 243Z" stroke="none" fill="#111"/>
 <ellipse cx="166" cy="242" rx="6.2" ry="5.6" stroke-width="1.4" fill="#111"/>
 <path d="M163 242 166 239" stroke="white" stroke-width="1.8"/>`
// The shaft rests on the middle finger. Its sharpened end clears the
// fingertips; the index and the thumb overlap it on the near side.
const writing=`<g class="chief-pose ed-writing">
 <path d="M113 245C107 223 101 222 89 208Q77 195 79 181Q69 177 70 163L75 141Q91 111 126 119C143 127 157 148 160 169L160 193Q157 205 170 230L146 253Z" fill="white" stroke-width="4.6"/>
 <path d="M133 128Q143 155 136 174L119 194 105 210 116 223 124 239 164 228Q153 198 157 184C160 162 149 142 133 128Z" fill="url(#ed-dots)" stroke="none"/>
 <path d="M87 150Q103 148 128 170L115 204 104 211 120 217Q138 212 145 193L148 200 139 216 151 210 147 219 165 226 124 239 117 218 101 219 82 198Z" stroke="none" fill="#111"/>
 <path d="M78 146Q68 154 70 166Q71 177 83 180L100 180C113 178 120 171 112 162L98 151 89 148" fill="white" stroke-width="3.45"/>
 <path d="M81 175Q75 168 80 159L98 162 110 171 101 177Z" fill="url(#ed-dots)" stroke="none"/>
 <path d="M75 177Q72 184 79 192Q87 200 98 198L116 191C127 186 120 174 110 173L94 175 84 172" fill="white" stroke-width="3.8"/>
 <path d="M86 190 114 183 117 189 98 196 88 196Z" fill="url(#ed-dots)" stroke="none"/>
 <path d="M87 196C86 206 98 216 108 214L124 206C134 200 129 188 119 190L103 195 99 196" fill="white" stroke-width="3.35"/>
 <path d="M100 211 121 199 128 199 124 204 109 213Z" stroke="none" fill="url(#ed-dots)"/>
 <path d="M98 177 109 176Q113 177 115 181L109 187 99 188M113 198 122 194Q126 196 125 199L117 205 114 203M83 183 87 181M93 198 97 201M95 187 98 185" stroke-width="1.6" fill="none"/>
 <path d="M123 215Q131 214 140 201M152 198 153 210M154 214 157 218" stroke-width="1.8" fill="none"/>
 <g transform="translate(20 26) scale(.80)"><g class="chief-pencil">
  <path d="M29 218 41 191 151 60Q156 57 162 63L165 69 51 200Z" fill="white" stroke-width="3.2"/>
  <path d="M42 191 145 67 157 76 51 199 48 194 44 195Z" fill="#111" stroke="none"/>
  <path d="M28 219 34 205 40 209Z" stroke-width="1.4" stroke="#fff" fill="#111"/>
  <path d="M47 191 144 74M54 191 151 76" fill="none" stroke="white" stroke-width="1.8" stroke-linecap="butt"/>
  <path d="M143 71 154 80M146 67 158 75M151 62 162 70M42 190 44 196 48 195 51 200" stroke-width="1.65" fill="none"/>
  <path d="M152 60Q155 56 162 62L165 68Z" fill="#111" stroke-width="1.5"/>
 </g></g>
 <g class="ed-pinch">
  <path d="M79 150C74 154 63 153 61 143Q60 136 67 125L81 109Q85 104 95 105C108 107 122 111 128 119L139 136 127 157 105 135 92 129Z" fill="white" stroke-width="4.1"/>
  <path d="M64 143Q69 151 76 144L87 127 96 121 126 134 131 149 98 131 92 128 83 142 76 151Z" fill="url(#ed-dots)" stroke="none"/>
  <path d="M66 141Q66 134 72 131L80 134 77 143Q71 151 66 145ZM84 125 88 120M90 120 94 118M109 116 114 117M111 121 115 124" stroke-width="1.65" fill="none"/>
  <path d="M80 147 88 130 96 125 109 133 103 135 94 131 90 133Z" fill="#111" stroke="none"/>
  <path d="M157 164Q151 148 137 141L111 129C100 123 91 130 93 140Q95 153 110 157L123 166C130 176 121 186 129 202" fill="#fff" stroke-width="4.1"/>
  <path d="M114 157Q126 160 138 159L139 165Q130 177 137 194L130 200 126 185 124 167Z" fill="url(#ed-dots)" stroke="none"/>
  <path d="M97 140Q95 133 101 131L114 136Q114 142 107 147L100 145Z" fill="#eee" stroke-width="1.7"/>
  <path d="M115 148 120 142M118 151 122 147M147 155 150 162M136 168Q131 182 136 189M141 189 145 180" fill="none" stroke-width="1.95"/>
  <path d="M103 153 118 158Q128 157 130 160L125 162Q132 165 133 171L128 184 126 173 122 166 108 157Z" fill="#111" stroke="none"/>
 </g>
</g>`
// Thumb raised from its saddle joint. Four bent fingers sit at different
// depths across the palm. The index overlaps the toe of the thumb.
const approval=`<g class="chief-pose ed-approve">
 <path d="M109 242Q107 223 93 215L74 201 70 147Q93 112 113 110L142 115Q165 127 159 165L153 190C152 204 159 211 169 227L148 245Z" fill="#fff" stroke-width="4.7"/>
 <g class="ed-thumb">
  <path d="M86 131 98 114C106 99 102 88 97 75Q92 64 96 57C103 47 117 53 123 63Q130 73 130 89L136 103 148 122Q157 135 156 149" fill="white" stroke-width="4.2"/>
  <path d="M116 59Q125 70 125 87L134 110Q142 118 147 134L145 139 133 123 127 116 128 132 109 138 112 118Q125 106 115 96L120 96 117 85 119 74Z" fill="url(#ed-dots)" stroke="none"/>
  <path d="M96 61Q100 56 105 58L109 70 99 72M104 78Q110 77 113 74M106 83 109 82M125 88 121 89M111 104Q115 106 117 109M126 111 125 116" fill="none" stroke-width="1.85"/>
  <path d="M102 91Q108 89 113 87L109 92Q112 102 106 112L101 121 93 123 102 105Z" fill="#111" stroke="none"/>
 </g>
 <path d="M81 195Q113 177 117 151L112 131 129 130Q117 145 143 166L135 183 145 175 135 204 143 201 127 221 155 211 166 226 123 239 112 221Z" stroke="none" fill="url(#ed-dots)"/>
 <path d="M72 184 98 172 109 136 120 132Q111 157 133 156Q118 158 121 172L127 168 110 200 126 191Q120 210 103 210L121 221 109 219 97 215 82 203Z M149 190Q146 207 156 214L139 220 154 219 165 227 119 239 115 224 128 229 123 225 142 211Z" fill="#111" stroke="none"/>
 <path d="M87 183C75 192 81 201 95 210L113 211Q122 209 121 200Q120 193 108 189L97 182" fill="white" stroke-width="3.7"/>
 <path d="M71 157C58 162 59 179 69 188L89 197 109 195Q122 194 120 183Q120 174 107 174L96 170Z" fill="white" stroke-width="3.9"/>
 <path d="M69 134Q56 134 53 146L55 159Q58 168 71 170L91 176 110 175C123 173 126 157 110 153L88 145Z" fill="white" stroke-width="4"/>
 <path d="M60 139Q52 122 66 116Q76 112 87 114L108 118 120 125Q129 135 120 144L110 147 89 142 76 143Q68 144 60 139Z" fill="white" stroke-width="4.25"/>
 <path d="M60 128Q68 137 83 135L109 140 119 137 117 143 108 146 89 141 67 142 60 138ZM57 149Q62 160 81 162L104 167 117 165 112 172 90 175 63 167ZM67 175 82 186 113 187 116 191 98 195 88 195 69 186ZM91 200 101 205 119 204 114 209 96 208Z" fill="url(#ed-dots)" stroke="none"/>
 <path d="M95 121 92 125M91 126 88 132M75 117 72 119M71 124 68 128M80 148 76 154M76 158 74 161M85 175 82 181M93 199 93 202M105 127Q116 125 119 131L117 138 107 138 100 135ZM101 157Q114 155 115 162L111 168 100 167 97 163ZM103 178Q112 177 115 182L112 187 101 188M108 198 115 199 116 204 109 206" stroke-width="1.6" fill="none"/>
 <path d="M134 146Q142 149 146 161M146 165 146 171M126 180 122 185M103 215 118 218M146 211 140 215" fill="none" stroke-width="2"/>
</g>`

// The stop sign shows his right palm. Read left to right: the little,
// ring, middle and index fingers. The thumb fans out towards his face.
const halt=`<g class="chief-pose ed-halt">
 <path d="M109 245Q108 227 91 215C70 204 58 184 49 161L38 129 21 97C15 84 26 77 34 88Q40 96 46 107L57 120 44 77 37 51C35 39 48 34 55 46L66 73 78 103 76 68 75 36C75 23 88 21 93 31L98 61 103 101 109 75 115 51C118 39 132 39 134 51L133 64 126 102 125 123Q128 145 137 138L147 125Q157 115 169 121C177 125 171 134 165 142L158 157 153 179 151 197Q153 211 169 226L142 248Z" fill="#fff" stroke-width="4.6"/>
 <path d="M25 89 41 119 53 144 58 136 51 122 41 108 33 94ZM44 48 58 87 67 114 75 124 82 121 76 104 72 108 57 72 46 44ZM83 32 88 70 91 108 98 118 103 101 95 100 91 62 89 36ZM126 47 120 77 116 104 119 123 126 125 125 102 132 60 130 46Z" fill="url(#ed-dots)" stroke="none"/>
 <path d="M36 103 46 118 54 128 50 125 44 127 50 131 49 138 44 127ZM57 119 64 125 65 115 68 115 67 130 59 132ZM74 94 80 109 78 115 84 117 87 110 83 103 81 90 80 113ZM100 80 105 102 111 89 107 111 111 119 104 115 99 120Z" fill="#111" stroke="none"/>
 <path d="M32 105 37 102M39 118 44 115M51 70 58 68M58 91 66 88M61 94 69 94M82 58 91 57M83 80Q87 77 95 79M87 83 96 84M117 69 126 72M112 94 123 96M111 98 118 101M54 141 60 137M67 130 76 127M87 121 98 122M108 116 120 121" stroke-width="1.75" fill="none"/>
 <path d="M53 147 72 144 86 145Q99 141 119 144L99 150Q88 164 99 182L105 192 109 172 127 145 137 142 126 161 120 176 120 196 129 205 134 204 144 190Q141 206 151 215L165 226 119 238 109 220 97 213Q75 198 63 174L91 198 83 180 72 169 79 168 71 158Z" fill="url(#ed-dots)" stroke="none"/>
 <path d="M53 148Q71 145 89 154L108 172Q91 158 78 155ZM88 144Q111 130 126 140L113 137ZM78 165Q93 161 99 164L87 165ZM103 183Q113 156 132 141L122 154Q112 165 103 183ZM77 190Q91 207 112 211L104 200 126 214 136 214 143 209 138 218 149 216 163 227 116 239 108 220 95 213ZM160 130 168 124Q171 127 164 134L154 145Z" fill="#111" stroke="none"/>
 <path d="M82 135Q92 139 103 136M87 185 98 194M69 166 76 173M89 168 95 167M114 191Q117 202 126 205M135 151Q142 149 146 144M149 152 153 149M138 185 137 191M106 215 114 218M117 224 126 225" stroke-width="1.85" fill="none"/>
</g>`
// One finger up for the deadline, with the other three folded diagonally.
const pointing=`<g class="chief-pose ed-point">
 <path d="M109 243 102 218Q76 207 67 180L67 139 89 118Q104 107 122 111C145 114 153 131 155 150L156 186Q154 202 167 228L144 246Z" fill="white" stroke-width="4.45"/>
 <g class="ed-index">
  <path d="M92 126 89 96Q85 78 86 63L85 42C86 26 103 26 107 39L111 63 116 85 123 114 129 130" stroke-width="4.3" fill="white"/>
  <path d="M89 40Q94 36 98 39L100 52Q94 57 90 53M91 59 98 58M87 64 94 63M94 85 102 81M95 89 100 87M104 68 108 66M109 94 112 91" stroke-width="1.75" fill="none"/>
  <path d="M104 50 105 66 102 69 109 86 107 100 111 118 105 126 122 124 113 85 111 87Z" stroke="none" fill="url(#ed-dots)"/>
  <path d="M87 67 94 64 91 70 94 80 91 82ZM90 97 100 89 95 97 99 120 93 118Z" fill="#111" stroke="none"/>
 </g>
 <path d="M71 153 93 124 130 133 157 171 145 197 148 208 140 213 155 214 164 229 121 240 104 219 76 199Z" stroke="none" fill="url(#ed-dots)"/>
 <path d="M78 165 109 138 130 154 123 178 114 197 121 195Q115 213 101 211L128 224 116 224 122 236Q111 233 104 218L76 197ZM140 219 157 208 165 225 137 229 145 224Z" fill="#111" stroke="none"/>
 <path d="M76 161Q59 177 75 193L88 203Q93 208 105 202C113 196 101 179 98 174Z" fill="white" stroke-width="3.75"/>
 <path d="M61 136 55 154Q53 163 63 174L83 188Q94 193 101 184C104 178 93 165 89 157L83 139Z" fill="white" stroke-width="3.85"/>
 <path d="M68 149Q60 144 64 131L69 119Q73 110 84 113L95 119 102 133 115 151C122 164 114 173 103 170L86 158Z" fill="white" stroke-width="3.9"/>
 <path d="M67 137Q84 150 88 150L113 158 114 165 105 168 84 157 70 149ZM58 157 78 171 94 180 93 187 81 185 61 168ZM71 181 86 191 105 196 98 204 86 201 76 192Z" fill="url(#ed-dots)" stroke="none"/>
 <path d="M72 124Q79 128 83 130M73 130 79 133M74 155 71 159M91 165Q100 173 97 181L91 183 83 177ZM92 192Q100 190 103 197L98 201 91 201M77 180 74 184M91 151 89 156" stroke-width="1.6" fill="none"/>
 <path d="M151 137Q145 119 128 116L110 119 90 128C74 138 89 152 104 151L122 148Q142 160 130 184L126 194" stroke-width="4.05" fill="white"/>
 <path d="M86 138Q91 143 100 141L109 136 123 134Q145 141 148 160L142 183 136 185Q142 162 125 147L108 149Q89 153 86 138Z" fill="url(#ed-dots)" stroke="none"/>
 <path d="M89 135Q90 132 101 129L108 137Q99 144 90 141ZM113 130 116 136M117 129 121 131M132 138 137 142M125 158 127 166M141 183 139 189M121 202 130 197M126 210 130 207" fill="none" stroke-width="1.7"/>
</g>`

// A foreshortened fist. The thumb comes from the side of the index and
// crosses the first two curled fingers, the heel is tipped towards camera.
const clenched=`<g class="chief-pose ed-fist">
 <path d="M110 244 100 216Q79 200 68 187L53 158 80 120 145 129 159 155 153 188Q149 205 168 227L142 249Z" fill="white" stroke-width="4.5"/>
 <path d="M79 184 99 139 133 132 153 178 145 201 151 215 163 228 121 239 104 215Z" fill="url(#ed-dots)" stroke="none"/>
 <path d="M73 175 92 185 117 160 140 153 131 178 116 191 101 195 110 203 100 201 123 219 131 213 137 217 151 211 163 226 116 239 104 216 78 195Z" stroke="none" fill="#111"/>
 <path d="M63 121Q47 120 44 134L44 154 52 171 68 180Q82 183 87 172L77 147Z" fill="white" stroke-width="4"/>
 <path d="M90 105 76 103Q66 101 61 113L63 137 74 158 78 171Q84 185 99 180L106 173 99 121Z" fill="white" stroke-width="4.1"/>
 <path d="M119 97Q115 89 103 91L96 93Q86 95 85 107L89 131 102 155Q111 174 125 166L134 154Z" stroke-width="4.1" fill="white"/>
 <path d="M113 112Q109 96 119 91L131 88Q143 87 147 101L154 119 153 151 129 157 126 143Z" stroke-width="4.2" fill="white"/>
 <path d="M49 139 57 156 65 165 78 167 76 176 68 179 53 169 47 154ZM65 116 75 143 96 161 99 176 90 179 82 173 76 155 65 135ZM90 111 99 130 123 149 119 165 110 162 96 142ZM117 108 128 124 151 113 141 135 132 145Z" fill="url(#ed-dots)" stroke="none"/>
 <path d="M47 136 55 131M52 144 59 142M69 122 77 118M70 127 80 124M95 110 104 106M95 115 101 114M121 103 133 98M127 105 134 103M67 169 76 169 76 174 69 176M86 160 95 160 98 172 91 174 85 167M112 148 122 143 127 154 118 160 114 157" fill="none" stroke-width="1.7"/>
 <path d="M153 188Q169 168 159 140C156 127 143 118 133 120L112 124 94 135Q86 140 90 148C95 158 112 154 117 152L130 148C138 152 131 165 135 175L141 185" stroke-width="4.1" fill="white"/>
 <path d="M94 145 113 142 125 135 139 135Q151 143 148 165L144 178Q133 171 137 164L133 151 129 146 107 153 99 152Z" fill="url(#ed-dots)" stroke="none"/>
 <path d="M93 142Q93 138 104 133L112 141Q108 148 94 147ZM116 132 120 137M120 129 123 132M141 129 148 134M150 142Q155 150 153 155M145 169 142 174M116 185 123 182M131 192 139 193M130 200 141 196" fill="none" stroke-width="1.95"/>
</g>`

const frontArm=`<g class="chief-elbow">
 ${rolledSleeve}
 <g class="chief-wrist">${writing}${approval}${pointing}${clenched}${halt}</g>
 ${cuffFront}
</g>`

export function chief(){
 return `<svg class="chief-portrait" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 520 300" stroke="#101010" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round">
  ${office}${bursts}<g class="chief-body">${shirt}${copyArm}${face}${frontArm}</g>${extras}
  <path d="M0 294H520V300H0Z" fill="#111" stroke="none"/>
 </svg>`
}
