// icons: Eraser PencilRuler Images Focus GalleryHorizontalEnd Contact Shrink Palette
import {
  $,
  $$,
  btn,
  ico,
  press,
  sheet,
  clamp,
  pointer,
  coords,
  paper,
  prepare,
  rect,
  line,
  dot,
  label,
  png,
} from '../ui.js'
import { analyse, num } from '../engines/optics.js'
import { arrow, screenImage } from '../engines/light.js'
import {
  cols,
  rows,
  dyes,
  dyeNames,
  clearSlide,
  slides,
  toSlide,
  drawCells,
  validShape,
  stroke,
  twoSlips,
  differences,
  onOneScale,
} from '../engines/slides.js'

export function editSlide(current, apply) {
  const d = sheet(
    '製作 2 cm 發光燈片',
    `<div class="filmDesk">
    <div class="filmStage"><canvas id="pixelSlide" tabindex="0" role="application" aria-label="十列十四行燈片。拖動填色，或用方向鍵移動，空白鍵填色，刪除鍵清除一格。"></canvas></div>
    <div class="filmTools"><div><h3>燈片</h3>
    <div class="slideList">${slides.map(([title], i) => `<button data-slide="${i}" aria-label="${title}" title="${title}"><canvas></canvas></button>`).join('')}</div></div>
    <div><h3>選色或擦除</h3><div class="dyeList">${dyes.map((v, i) => `<button title="${dyeNames[i]}" aria-label="${dyeNames[i]}" data-ink="${i}">${i ? '<i style="background:' + v + '"></i>' : ico('Eraser')}</button>`).join('')}</div></div>
    <div class="slideEdit">${btn('backPixel', '復原', 'Undo2', 'small') + btn('clearPixel', '清空', 'Trash2', 'small')}</div>
    <p class="muted">在方格上拖動填色。最上和最下兩行都要有發光格，物高才是 2 cm。</p></div>
  </div><p class="dyeHint" id="slideMsg" role="status"></p>`,
    btn('applySlide', '放到光軌', 'Check', 'primary'),
    'filmSheet',
  )
  let currentValue = current,
    bitmap = toSlide(current),
    dye = 2,
    cursor = [4, 6],
    keyboard = false
  const undo = [],
    can = $('#pixelSlide', d),
    commit = $('[data-act=applySlide]', d)
  const store = () => {
    undo.push([currentValue, bitmap])
    if (undo.length > 40) undo.shift()
  }
  for (const [i, b] of $$('[data-slide]', d).entries()) {
    const ctx = prepare($('canvas', b), 80, 92, 1.4)
    arrow(ctx, 40, 87, 82, '#fff4c8', slides[i][1])
    b.onclick = () => {
      store()
      currentValue = slides[i][1]
      bitmap = toSlide(currentValue)
      paint()
    }
  }
  for (const [i, b] of $$('[data-ink]', d).entries()) {
    b.onclick = () => {
      dye = i
      paint()
    }
  }
  function paint() {
    const c = prepare(can, cols * 24, rows * 24, 2)
    rect(c, 0, 0, 240, 336, 0, '#071826')
    drawCells(c, bitmap, 0, 0, 240, 336, 1)
    const missing = []
    if (!/[1-6]/.test(bitmap.slice(0, cols))) missing.push(0)
    if (!/[1-6]/.test(bitmap.slice(-cols))) missing.push(rows - 1)
    c.lineWidth = 2
    c.strokeStyle = '#ff9b46'
    for (const r of missing) c.strokeRect(1, 24 * r + 1, 238, 22)
    if (keyboard) {
      c.lineWidth = 3
      c.strokeStyle = 'white'
      c.strokeRect(cursor[0] * 24 + 1.5, cursor[1] * 24 + 1.5, 21, 21)
      c.lineWidth = 1
      c.strokeStyle = '#152435'
      c.strokeRect(cursor[0] * 24 + 3.5, cursor[1] * 24 + 3.5, 17, 17)
    }
    commit.disabled = !validShape(currentValue)
    $('#slideMsg', d).textContent = missing.length
      ? '請在' + (missing.length === 2 ? '首行和末行' : missing[0] ? '末行' : '首行') + '各點亮至少一格。'
      : typeof currentValue === 'number'
        ? '已選擇原有的線條圖案。在格上作畫即可轉成方格燈片。'
        : '燈片高 2 cm。投影後，哪一角的顏色會移到左下方？'
    $('[data-act=backPixel]', d).disabled = !undo.length
    $$('[data-slide]', d).forEach((b, i) => press(b, slides[i][1] === currentValue))
    $$('[data-ink]', d).forEach((b, i) => press(b, i === dye))
  }
  function point(e) {
    return coords(e, can, cols, rows).map((v, i) => clamp(Math.floor(v), 0, (i ? rows : cols) - 1))
  }
  function write(from, to, color = dye) {
    currentValue = bitmap = stroke(bitmap, from, to, color)
    cursor = to
    paint()
  }
  pointer(
    can,
    (e) => {
      keyboard = false
      store()
      const q = point(e)
      write(q, q)
      return { q }
    },
    (e, st) => {
      const pt = point(e)
      if (pt[0] === st.q[0] && pt[1] === st.q[1]) return
      write(st.q, pt)
      st.q = pt
    },
  )
  can.onfocus = () => {
    keyboard = true
    paint()
  }
  can.onblur = () => {
    keyboard = false
    paint()
  }
  can.onkeydown = (e) => {
    if (
      !['ArrowLeft', 'ArrowRight', 'ArrowDown', 'ArrowUp', ' ', 'Enter', 'Delete', 'Backspace'].includes(
        e.key,
      )
    )
      return
    e.preventDefault()
    keyboard = true
    if (e.key.startsWith('Arrow')) {
      const ix = ['ArrowLeft', 'ArrowRight'].includes(e.key) ? 0 : 1
      cursor[ix] = clamp(
        cursor[ix] + (['ArrowRight', 'ArrowDown'].includes(e.key) ? 1 : -1),
        0,
        (ix ? rows : cols) - 1,
      )
      paint()
    } else {
      store()
      write(cursor, cursor, e.key === 'Delete' || e.key === 'Backspace' ? 0 : dye)
    }
  }
  $('[data-act=clearPixel]', d).onclick = () => {
    store()
    currentValue = bitmap = clearSlide
    paint()
  }
  $('[data-act=backPixel]', d).onclick = () => {
    if (undo.length) {
      ;[currentValue, bitmap] = undo.pop()
      paint()
    }
  }
  commit.onclick = () => {
    if (validShape(currentValue)) {
      apply(currentValue)
      d.close()
    }
  }
  paint()
}

const dark = '#071a2a',
  mint = '#9ae6d5',
  gold = '#ffcf76',
  muted = '#b2c7d4',
  white = '#fafafa'
const signed = (f) => (f > 0 ? '+' + f : f)
const parameters = (s) =>
  '焦距 ' +
  signed(s.f) +
  '　鏡位 ' +
  s.u +
  '　屏位 ' +
  s.s +
  '　口徑 ' +
  s.a +
  '　' +
  (s.mask ? '半遮' : '全開')
const report = (s) => {
  const r = analyse(s)
  return r.sharp ? '清晰倒像　高 ' + r.size : r.tag + '　光斑 ' + num(r.blur) + ' cm'
}
const observation = (pair) => {
  const [a, b] = pair,
    diff = differences(a, b)
  const va = analyse(a),
    vb = analyse(b)
  if (!diff.length) return '兩次設定相同。移動光屏或鏡片，再比較兩個影像。'
  if (diff.length > 1)
    return '有多項改變，包括' + diff.map((x) => x[1]).join('、') + '。要檢驗一個因素，請保留其他設定再試。'
  if (diff[0][0] === 'mask')
    return va.sharp
      ? '只改變遮板。完整圖案仍可在原處成像，亮度降低。'
      : '只改變遮板。光斑的形狀會改變，成像位置維持不變。'
  if (diff[0][0] === 'u' && va.sharp && vb.sharp)
    return '同一塊鏡片和同一個屏位，兩次都能清晰成像。把兩次的物距和像距並列，哪些數值互相交換了？'
  if (diff[0][0] === 'a') return '只改變口徑。觀察光斑有否變小，再比較亮度和成像位置。'
  if (diff[0][0] === 'shape') return '只改變燈片。跟隨一個色塊，辨認成像後的上下、左右方向。'
  return '只改變' + diff[0][1] + '。比較光斑直徑，哪次較接近對焦？'
}
function compareCard(pair) {
  const scale = onOneScale(pair),
    c = paper(1560, 1080)
  rect(c, 0, 0, 1560, 1080, 0, dark)
  label(c, 'DD365   /   011        光學暗房', 54, 60, 27, mint)
  label(c, '同一比例，兩次投影', 54, 146, 55, white)
  label(c, pair[0].id + '   ·   長度單位為 cm', 1500, 146, 28, muted, 'right')
  for (const [i, t] of pair.entries()) {
    const x = 54 + i * 740,
      y = 216,
      col = i ? gold : mint
    rect(c, x, y, 712, 623, 26, '#102f43')
    const pic = paper(1, 1)
    screenImage(pic.canvas, t, t.shape, scale)
    c.drawImage(pic.canvas, x + 10, y + 73, 692, 399)
    arrow(c, x + 48, y + 56, 42, '#ffedb3', t.shape)
    label(c, t.n ? '第 ' + t.n + ' 次記錄' : '目前設定', x + 86, y + 39, 27, col)
    label(c, report(t), x + 680, y + 39, 26, white, 'right')
    label(c, parameters(t), x + 24, y + 511, 25, white, 'left', 600, 660)
    const r = analyse(t)
    label(
      c,
      '物距 ' + t.u + '　像距 ' + (r.infinite ? '非有限值' : num(r.dist)) + '　光屏距鏡 ' + num(t.s - t.u),
      x + 24,
      y + 574,
      26,
      col,
    )
  }
  label(c, observation(pair), 55, 915, 31, white, 'left', 600, 1450)
  label(c, '虛構燈片高 2 cm。虛線為光軸高度，兩圖共用同一比例。半遮時光斑數值為長徑。', 55, 995, 25, muted)
  label(c, '空氣中的薄透鏡近軸模型，亮度只供比較。', 55, 1038, 24, muted)
  return c.canvas
}
export function darkroom(p, book, shape) {
  const pair = twoSlips(p, book, shape)
  if (!pair) return
  const d = sheet(
    '同一比例，兩次投影',
    `<div class="plateDesk">
 <div class="platePair">${pair
   .map(
     (t, i) => `<figure>
   <div class="plateHead"><canvas class="tinySrc"></canvas><b>${t.n ? '第 ' + t.n + ' 次記錄' : '目前設定'}</b></div>
   <canvas class="plateScreen" role="img" aria-label="${report(t)}"></canvas>
   <figcaption>${report(t)}</figcaption>
 </figure>`,
   )
   .join('')}</div>
 <div class="plateRows">${[
   ['焦距', (s) => signed(s.f)],
   ['物距', (s) => s.u],
   ['像距', (s) => (analyse(s).infinite ? '非有限值' : num(analyse(s).dist))],
   ['屏位', (s) => s.s],
   ['光屏距鏡', (s) => num(s.s - s.u)],
   ['口徑', (s) => s.a],
   ['遮板', (s) => (s.mask ? '半遮' : '全開')],
 ]
   .map(
     ([key, fn]) =>
       `<div class="${fn(pair[0]) !== fn(pair[1]) ? 'differs' : ''}"><span>${fn(pair[0])}</span><b>${key}</b><span>${fn(pair[1])}</span></div>`,
   )
   .join('')}</div>
 <p class="muted">長度單位為 cm。兩圖的光軸等高，比例相同。亮度只供比較。</p>
 <div class="challenge">${observation(pair)}</div></div>`,
    btn('plateCard', '下載對照圖', 'Image') + btn('_close', '繼續實驗', 'ArrowRight', 'primary'),
    'plateSheet wide',
  )
  const scale = onOneScale(pair)
  pair.forEach((t, i) => {
    const plate = $$('.platePair figure', d)[i]
    const c = prepare($('.tinySrc', plate), 50, 56)
    arrow(c, 25, 52, 48, '#ffedb3', t.shape)
    screenImage($('.plateScreen', plate), t, t.shape, scale)
  })
  $('[data-act=plateCard]', d).onclick = () => png('光學暗房-' + p.id + '-兩次投影', compareCard(pair))
}
