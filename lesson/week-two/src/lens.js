// icons: CircleDashed Eclipse Maximize2 Box Focus ScanLine Shapes ListOrdered Lightbulb Lock LockOpen Telescope FlipHorizontal Ruler
import {
  $,
  $$,
  btn,
  ico,
  sheet,
  tasks,
  board,
  shell,
  clamp,
  say,
  taskId,
  press,
  pointer,
  coords,
  prepare,
  shareImage,
  download,
  paper,
  label,
  rect,
} from './ui.js'
import { lenses, lab, labs, start, locks, analyse, checked, outcome, num } from './engines/optics.js'
import { slides, validShape, twoSlips, sameImage } from './engines/slides.js'
import { editSlide, darkroom } from './labs/negative.js'
import { room, screenImage, layout } from './engines/light.js'
import { opticalScene } from './engines/bench3.js'
let instrument,
  benchView,
  created = false
let p = start(taskId()),
  book = [],
  show = false,
  shape = slides[0][1],
  tip = false
const half = matchMedia('(max-width:640px)')
const slider = (key, name, more = '') =>
  `<div class="opt-slider ${more}"><label for="${key}">${name}</label><div class="line">${btn('step', '向左移動' + name, 'Minus', 'square icon-sm', 'data-k="' + key + '-"')}<input class="flex" type="range" id="${key}" step="0.25" aria-label="${name}位置（厘米）">${btn('step', '向右移動' + name, 'Plus', 'square icon-sm', 'data-k="' + key + '+"')}</div><b id="${key}Val"></b></div>`
const lensMini = (f) =>
  `<button data-act="lens" data-k="${f}" aria-label="焦距 ${f} 厘米"><svg viewBox="0 0 30 42" aria-hidden="true"><path fill="#75dcdd66" stroke="#228490" stroke-width="1.6" d="${f < 0 ? 'M6 2H24Q11 21 24 40H6Q19 21 6 2Z' : 'M15 2 Q' + (15 + 114 / f) + ' 21 15 40 Q' + (15 - 114 / f) + ' 21 15 2Z'}"/></svg>${f > 0 ? '+' : ''}${f}</button>`
const body = `<div class="lead"><div><span class="kicker" id="taskNo"></span><h2 id="goal"></h2></div><div class="line lightCmd">${btn('shape', '製作燈片', 'Palette', 'soft')}${btn('reset', '還原光軌', 'RotateCcw', 'square')}</div></div>
<div class="work">
<section class="lightroom"><div class="opt-head"><div class="status" id="labMode">光軌 60 cm</div><div class="line">${btn('mask', '遮蓋上半部', 'Eclipse')}${btn('reveal', '光線圖', 'Eye')}</div></div><div class="opt-stage"><canvas id="optic" class="interact" aria-label="光具座，拖動鏡片和光屏，亦可使用下方滑桿"></canvas></div><div class="opt-bar">${slider('u', '鏡片')}${slider('s', '光屏', 'blue')}</div></section>
<aside class="card side lens-tools">
<div class="projectionMini"><canvas id="projection" aria-label="面向光屏觀察所得的像，按畫面調整比例"></canvas><span>光屏正面</span>${btn('inspect', '放大比較', 'Maximize2', 'square icon-sm')}<div class="focusStrip" id="focusStrip"></div></div>
<div><div class="between racklabel"><b>選鏡片</b><span class="muted" id="lockLens">焦距 cm</span></div><div class="lensRack" style="margin-top:8px">${lenses.map(lensMini).join('')}</div></div>
<div class="broad">
<label class="measure">口徑<input id="a" class="flex" type="range" min="1" max="6" step="0.25"><b id="openVal"></b></label>
<div class="btnrow lightBook">${btn('note', '記錄', 'Plus', 'primary')}${btn('dual', '同尺比較', 'Images', 'soft', 'hidden')}${btn('book', '紀錄', 'ListOrdered')}</div>
<div class="between"><b id="lensGoal" hidden>達標</b><span id="lensInfo" class="muted flex" role="status"></span>${btn('tip', '提示', 'Lightbulb', 'small')}</div></div>
</aside></div><div id="theory" hidden class="card divider"></div>
<p class="footnote">${ico('Info', 15)}薄透鏡近軸模型，物高 2 cm。光路縱向放大，光屏近鏡自動縮放。光度只作示意。</p>`
function choose(k) {
  p = start(k)
  instrument?.reset()
  book = []
  show = false
  tip = false
  draw()
}
function problem() {
  return lab(p.id)
}
const read = (v) => (v === null ? '—' : num(v) + ' cm')
function formula(r) {
  return `<h3>${r.tag}</h3><div>物距 u = ${p.u} cm　　焦距 f = ${p.f} cm　　光屏距鏡 ${num(p.s - p.u)} cm</div>
<p>${r.infinite ? 'u = f，出射光束平行，像距並非有限值。' : '1/v = 1/f − 1/u，像距 v = <b>' + read(r.dist) + '</b>。' + (r.real ? '從物件量起的成像位置為 <b>' + read(r.pos) + '</b>。' : '負像距表示像與物件在透鏡的同一側，須沿出射光反向延長才能找到像的位置。')}</p>
<p>${r.infinite ? '來自同一物點的光線不會在有限距離內會聚。' : '放大率 −v/u = ' + num(r.mag) + '，像高約 ' + r.size + '（' + (r.real ? '倒立' : '正立') + '）。'} 光屏上單點的光斑直徑約 ${num(r.blur)} cm。</p>`
}
function draw() {
  const r = analyse(p),
    l = locks(p.id),
    [id, title, q, , hint] = problem()
  const done = outcome(p, book)
  $('#taskNo').textContent = id + '　/　' + title
  $('#goal').textContent = q
  if (!created) {
    created = true
    try {
      instrument = opticalScene(draw)
    } catch (e) {
      console.warn(e.message)
    }
  }
  screenImage($('#projection'), p, shape)
  benchView = null
  if (!show && instrument) {
    try {
      benchView = instrument.draw($('#optic'), p, shape, half.matches, $('#projection'))
    } catch (e) {
      console.warn(e.message)
      instrument = null
    }
  }
  if (!benchView) room($('#optic'), p, show, shape, half.matches)
  $('#labMode').textContent = benchView ? '3D 光軌　60 cm' : '薄透鏡　60 cm'
  const maskBtn = $('[data-act=mask]')
  press(maskBtn, !!p.mask)
  const maskText = p.mask ? '移除遮板' : '遮蓋上半部'
  $('span', maskBtn).textContent = maskText
  maskBtn.setAttribute('aria-label', maskText)
  $('[data-act=inspect]').title = '同一光軌，全開和半遮並排比較'
  $('#projection').setAttribute(
    'aria-label',
    '光屏示意。' + (r.sharp ? '清晰倒像' : r.blur > 0.8 ? '模糊' : '接近清晰'),
  )
  for (const key of ['u', 's']) {
    let el = $('#' + key)
    el.min = key === 'u' ? 5 : p.u + 1
    el.max = key === 'u' ? Math.min(50, p.s - 1) : 60
    el.value = p[key]
    el.disabled = !!l[key]
    $('#' + key + 'Val').textContent = p[key] + ' cm'
    for (const d of ['-', '+'])
      $('[data-k="' + key + d + '"]').disabled = l[key] || p[key] === (d === '-' ? +el.min : +el.max)
  }
  $('#a').value = p.a
  $('#openVal').textContent = p.a + ' cm'
  $$('[data-act=lens]').forEach((b) => {
    press(b, +b.dataset.k === p.f)
    b.disabled = l.lens
  })
  $('#lockLens').textContent = l.lens ? '已固定 · cm' : '焦距 cm'
  $('[data-act=book] span').textContent = '紀錄 ' + book.length
  const pair = twoSlips(p, book, shape)
  $('[data-act=dual]').hidden = !pair
  $('#focusStrip').classList.toggle('ready', r.sharp)
  $('#focusStrip').textContent = r.sharp
    ? '清晰倒像　高 ' + r.size
    : r.infinite
      ? '平行出射'
      : !r.real
        ? '無法對焦'
        : '光斑 ' + num(r.blur) + ' cm'
  $('#lensGoal').hidden = !done
  $('#lensInfo').textContent = tip
    ? hint
    : done
      ? pair
        ? '按「同尺比較」檢查兩次的像。'
        : '記錄清晰的像，再改變一項條件。'
      : show
        ? r.tag + ' · ' + (r.infinite ? '平行' : r.size)
        : ['L07', 'L03'].includes(id)
          ? hint
          : l.s
            ? '光屏固定，試調整鏡片。'
            : l.lens
              ? '鏡片已選定。試調整位置。'
              : benchView
                ? book.length
                  ? pair
                    ? '兩次投影可以同尺比較。'
                    : '改變一項條件，跟上次記錄比較。'
                  : '拖動鏡座或光屏，令光斑變小。'
                : '直接拖動鏡片，留意光屏正面。'
  const b = $('[data-act=reveal]')
  b.innerHTML =
    ico(show ? 'EyeOff' : 'Eye') +
    '<span>' +
    (show ? (instrument ? '立體光軌' : '收起答案') : '光線圖') +
    '</span>'
  press(b, show)
  b.setAttribute('aria-label', $('span', b).textContent)
  $('#theory').hidden = !show
  if (show) $('#theory').innerHTML = formula(r)
}
function change(k, v) {
  const el = $('#' + k)
  if (el.disabled) return
  p[k] = clamp(Math.round(v * 4) / 4, +el.min, +el.max)
  draw()
}
const choice = () => tasks('光軌挑戰', labs, p.id, choose)
function ledger() {
  const d = sheet(
    '實驗紀錄',
    `<div class="flow"><div class="formulas">${formula(analyse(p))}</div><h3>${problem()[1]}　·　${book.length} 組</h3>${book.length ? `<div class="scroller"><table><thead><tr><th>焦距</th><th>鏡位</th><th>屏位</th><th>口徑</th><th>遮板</th><th>像距</th><th>光斑</th><th>重看</th></tr></thead><tbody>${book.map((v, i) => `<tr>${[v.f, v.u, v.s, v.a, v.mask ? '半遮' : '全開', analyse(v).infinite ? '∞' : num(analyse(v).dist), num(analyse(v).blur)].map((a) => '<td>' + a + '</td>').join('')}<td>${btn('recall', '重看第 ' + (i + 1) + ' 組', 'Eye', 'square icon-sm', 'data-k="' + i + '"')}</td></tr>`).join('')}</tbody></table></div>` : '<p>調整鏡片位置後按「記錄」。試改變一個條件，再記錄另一組結果。</p>'}<p class="muted">所有長度以厘米計。紀錄會與工作檔一起儲存。對焦容許光屏偏離成像位置 0.15 cm，目標 4 cm 像高容許 ±0.2 cm。</p></div>`,
    book.length ? btn('csv', '下載紀錄', 'FileDown', 'primary') : '',
    'wide',
  )
}
function saveCsv() {
  const rows = book.length ? book : [p]
  download(
    '光軌-' + p.id + '.csv',
    '\ufeff題號,焦距 cm,鏡位 cm,屏位 cm,口徑 cm,像距 cm,放大率,光斑直徑上限 cm,判斷,開口面積比例\r\n' +
      rows
        .map((v) => {
          const r = analyse(v)
          return [
            v.id,
            v.f,
            v.u,
            v.s,
            v.a,
            r.infinite ? '∞' : num(r.dist),
            r.infinite ? '' : num(r.mag),
            num(r.blur),
            r.tag,
            v.mask ? '50%' : '100%',
          ].join(',')
        })
        .join('\r\n'),
    'text/csv',
  )
}
function photo() {
  const canvas = paper(1600, 960)
  rect(canvas, 0, 0, 1600, 960, 0, '#081c2d')
  const img = paper(10, 10).canvas
  room(img, p, true, shape)
  canvas.drawImage(img, 0, 0, 1600, 816)
  canvas.drawImage($('#projection'), 1260, 16, 300, 173)
  label(
    canvas,
    '鏡片  ' + p.u + ' cm       焦距  ' + p.f + ' cm       光屏  ' + p.s + ' cm       口徑  ' + p.a + ' cm',
    80,
    863,
    34,
    '#b0eddf',
  )
  const r = analyse(p)
  label(
    canvas,
    r.tag + '　  像距 ' + read(r.dist) + '　  像高 ' + r.size + '　  光斑 ' + read(r.blur),
    80,
    923,
    33,
    '#ffda8d',
  )
  shareImage(
    canvas.canvas,
    p.id + '   ' + problem()[1] + (p.mask ? '　遮蓋上半部' : '　全開'),
    '薄透鏡模型，縱向放大。物高 2 cm。右上為光屏示意。',
  )
}
shell({
  body,
  draw,
  demo: [
    'L03',
    (actions) => {
      book = [{ ...p, u: 20, shape }]
      p.u = 30
      draw()
      actions.dual()
    },
  ],
  choices: choice,
  project: () => board(p.id, problem()[2], '先預測，再拖動鏡片和光屏。記錄改動前後的一項差異。'),
  actions: {
    reset() {
      choose(p.id)
    },
    step(k) {
      const key = k[0]
      change(key, p[key] + (k[1] === '+' ? 0.25 : -0.25))
    },
    lens(k) {
      p.f = +k
      draw()
    },
    shape() {
      editSlide(shape, (bitmap) => {
        shape = bitmap
        draw()
      })
    },
    reveal() {
      show = !show
      tip = false
      draw()
      if (show && half.matches)
        sheet(
          '光線圖',
          `<div class="formulas">${formula(analyse(p))}</div>`,
          btn('_close', '返回光軌', 'ArrowRight', 'primary'),
        )
    },
    mask() {
      p.mask = !p.mask
      draw()
    },
    inspect: compareLight,
    dual() {
      darkroom(p, book, shape)
    },
    tip() {
      tip = !tip
      draw()
    },
    note() {
      if (book.some((y) => sameImage(y, p) && (y.shape ?? shape) === shape)) return say('這組設定已有紀錄。')
      if (book.length >= 60) return say('已經有 60 組，請先匯出紀錄。')
      book.push({ ...p, shape })
      draw()
      say('已記錄第 ' + book.length + ' 組。')
    },
    book: ledger,
    recall(k, b, d) {
      const { shape: original, ...setup } = book[k]
      shape = original ?? shape
      p = setup
      d.close()
      draw()
    },
    csv(k, b, d) {
      d.close()
      saveCsv()
    },
  },
  save: () => ({ p, book, shape }),
  load: (v) => {
    if (
      !checked(v.p) ||
      !Array.isArray(v.book) ||
      v.book.length > 60 ||
      !v.book.every((w) => checked(w) && w.id === v.p.id && (w.shape === undefined || validShape(w.shape))) ||
      !validShape(v.shape)
    )
      throw Error()
    p = v.p
    book = v.book.map((s) => ({ ...s, shape: s.shape ?? v.shape }))
    shape = v.shape
    show = false
    tip = false
    draw()
  },
  outputs: () => [
    ['光路及結果圖', 'PNG · 包括運算結果，講評用', 'Image', photo],
    ['實驗紀錄', 'CSV · 如未有紀錄，則使用目前的設定', 'FileDown', saveCsv],
  ],
  help: [
    [
      '自製發光燈片',
      '按「製作燈片」，選擇一種顏色，在格上畫出左右不對稱的圖案。請至少在首行及末行各點亮一格，令物高保持 2 cm。按「放到光軌」再觀察投影。亦可以用方向鍵選格，空白鍵填色，刪除鍵擦除。',
    ],
    [
      '用相同比例比較影像',
      '光屏近鏡會隨設定自動縮放。按「記錄」後改變一個條件，按「同尺比較」並排檢視最近一次不同的記錄和目前畫面。共用刻度上的一厘米長度相同。光斑為單一物點在光屏上形成的幾何光斑，半遮時取長徑。',
    ],

    [
      '三維實驗與光線圖',
      '拖動背景可改變角度。按「光線圖」顯示同一套器材的側視光路，圖中會標示焦點、延長線及成像位置。畫面已放大器材的橫截面，讀數以光軌刻度為準。',
    ],
    [
      '半鏡實驗',
      '先對焦，再按「遮蓋上半部」。按光屏上的放大圖示，並排比較全開和半遮的效果。口徑相同時，半遮的通光面積是原來的一半。',
    ],
    [
      '首次操作',
      '發光物件放在 0 cm 處。直接拖動綠色透鏡和黃色光屏，或用滑桿逐格移動，每格為 0.25 cm。按「製作燈片」更換圖案。鏡片和光屏的位置從光軌起點量起，像距則從透鏡量起。',
    ],
    [
      '如何判斷',
      '圖中的光束從物件頂點出發。光屏上每一點的模糊程度取決於口徑、成像位置和光屏與透鏡的距離。圓形口徑按面積抽樣合成，畫面亮度並非光度計讀數。圖中縱向比例已放大，近鏡亦會自動縮放。請根據像高的數值比較。',
    ],
    [
      '重複實驗',
      '「光線圖」顯示焦點 F、光線延長線、像和數值。須沿光束反向追蹤虛像的位置，虛像不能在光屏上呈現。按「紀錄」比較多組設定，換題或還原前請先匯出。',
    ],
    [
      '模型',
      '模型採用空氣中的薄透鏡和近軸幾何光學，未計算繞射、像差和鏡片厚度。遠離光軸或超出畫面時只作定性示意。參考 OpenStax University Physics Vol. 3 第 2.4 節。',
    ],
  ],
})
for (const k of ['u', 's', 'a']) $('#' + k).oninput = (e) => change(k, +e.target.value)
half.onchange = draw
pointer(
  $('#optic'),
  (e) => {
    if (benchView) {
      const can = $('#optic'),
        b = can.getBoundingClientRect(),
        [x, y] = coords(e, can, 1000, benchView.h)
      const { x1, x2, unit } = benchView,
        k = Math.abs(x - x1) < Math.abs(x - x2) ? 'u' : 's'
      const close = Math.abs(x - (k === 'u' ? x1 : x2)) < (half.matches ? 77 : 57)
      if (close && !locks(p.id)[k]) return { k, v: p[k], px: e.clientX, units: (unit * b.width) / 1000 }
      return { rotate: true, x: e.clientX, y: e.clientY, w: b.width, h: b.height }
    }
    const L = layout(p, show, half.matches),
      [x, y] = coords(e, $('#optic'), L.w, L.h)
    let k = Math.abs(L.xx(p.u) - x) < Math.abs(L.xx(p.s) - x) ? 'u' : 's'
    if (Math.abs(x - L.xx(p[k])) > (half.matches ? 66 : 40) || locks(p.id)[k]) return null
    return { k, v: p[k], px: e.clientX, units: (L.unit * $('#optic').clientWidth) / L.w }
  },
  (e, m) => {
    if (m.rotate) {
      instrument?.orbit((e.clientX - m.x) / m.w, (e.clientY - m.y) / m.h)
      m.x = e.clientX
      m.y = e.clientY
      draw()
    } else change(m.k, m.v + (e.clientX - m.px) / m.units)
  },
)

function compareLight() {
  const r = analyse(p)
  const view = sheet(
    '全開和半遮時，像有甚麼分別？',
    `<div class="twoScreen">
 <figure><canvas id="fullA"></canvas><figcaption>全開　·　面積 100%</figcaption></figure>
 <figure><canvas id="halfA"></canvas><figcaption>遮上半部　·　面積 50%</figcaption></figure>
 </div><p class="muted">焦距 ${p.f} cm　·　鏡位 ${p.u} cm　·　屏位 ${p.s} cm　·　口徑 ${p.a} cm</p>
 <div class="formulas"><b>${r.sharp ? '先檢查圖案是否完整，再比較亮度。' : '這組設定尚未對焦。'}</b>
 <p>${r.sharp ? '來自同一物點的光仍可經透鏡下半部到達原來的像點。因此整個像仍然可見，但通過透鏡的光減少了。' : '離焦時比較的是光斑形狀。半遮會改變光斑分佈。請先調整至清晰成像，再比較同一組設定。'}</p>
 <small>兩圖同一比例，亮度只供比較。口徑內假設均勻受光。</small></div>`,
    btn('_close', '繼續實驗', 'ArrowRight', 'primary'),
    'wide',
  )
  screenImage($('#fullA', view), { ...p, mask: false }, shape)
  screenImage($('#halfA', view), { ...p, mask: true }, shape)
}
$('#projection').onclick = compareLight
$('#optic').ondblclick = () => {
  instrument?.reset()
  draw()
}

import { openCinema } from './labs/screening.js'
openCinema()
