import { paper, label, rect, line, dot, roundedClip, poly } from '../ui.js'
import { stock, examine } from '../engines/projector.js'
import { sampleDisk } from '../engines/optics.js'
function project(c, plate, g, width, height, fast) {
  const q = examine(g),
    scale = height / 4.6,
    zoom = scale * Math.abs(q.mag) * 2
  const n = q.blur < 0.0001 ? 1 : fast ? 24 : 88
  const destW = zoom * 1.5
  c.save()
  c.translate(width / 2, height / 2)
  rect(c, -width / 2, -height / 2, width, height, 0, '#06090e')
  c.globalCompositeOperation = 'lighter'
  c.globalAlpha = 1 / n
  for (let i = 0; i < n; i++) {
    let [dy, dx] = sampleDisk(i, n, g.p.mask)
    const r = (g.p.a / 2) * q.coeff * scale
    c.save()
    c.translate(dx * r, -dy * r)
    if (!g.flip) c.rotate(Math.PI)
    c.drawImage(plate, -destW / 2, -zoom / 2, destW, zoom)
    c.restore()
  }
  c.restore()
  // Exposure fixed for all comparisons. The scale represents area of the
  // entrance pupil with a perceptual transfer, not calibrated luminance.
  if (q.light < 1) rect(c, 0, 0, width, height, 0, 'rgba(1,3,6,' + (1 - Math.pow(q.light, 0.7)) + ')')
}
const cache = new Map()
function emulsion(plate, g, fast = false) {
  const w = fast ? 540 : 1080,
    h = w / 1.5
  if (!cache.has(w)) cache.set(w, paper(w, h))
  const c = cache.get(w)
  project(c, plate, g, w, h, fast)
  return c.canvas
}
export function screen(can, plate, g, fast = false, marks = false) {
  const c = can.getContext('2d'),
    q = examine(g)
  const w = can.width,
    h = can.height
  c.save()
  c.scale(w / 1200, h / 800)
  rect(c, 0, 0, 1200, 800, 0, '#0b1017')
  let wash = c.createRadialGradient(600, 400, 145, 600, 400, 660)
  wash.addColorStop(0, '#797063')
  wash.addColorStop(1, '#080d14')
  rect(c, 0, 0, 1200, 800, 0, wash)
  rect(c, 56, 26, 1088, 748, 5, '#16191c')
  for (let x of [19, 1153])
    for (let j = 0; j < 13; j++) rect(c, x, 29 + j * 60, 27, 34, 5, j % 4 ? '#8d836b' : '#c6b99a')
  const raw = emulsion(plate, g, fast)
  c.drawImage(raw, 60, 40, 1080, 720)
  const vignette = c.createRadialGradient(600, 400, 260, 600, 400, 625)
  vignette.addColorStop(0, '#03060c00')
  vignette.addColorStop(1, '#0a0c1b58')
  rect(c, 60, 40, 1080, 720, 0, vignette)
  if (marks) {
    for (let i = -8; i <= 8; i++) {
      const y = 400 + (i * 720) / 4.6 / 4
      line(
        c,
        [
          [65, y],
          [i % 4 ? 84 : 98, y],
        ],
        '#ffe8ba',
        2,
      )
      if (i % 4 === 0) label(c, String(-i / 4), 120, y, 18, '#ffefdc', 'center')
    }
    for (const x of [-1, 1])
      for (const y of [-1, 1]) {
        let a = 600 + x * 459,
          b = 400 + y * 313
        line(
          c,
          [
            [a - 58 * x, b],
            [a, b],
            [a, b - 37 * y],
          ],
          '#fff2bfbf',
          4,
        )
      }
    line(
      c,
      [
        [577, 400],
        [623, 400],
      ],
      '#faffffcf',
      2,
    )
    line(
      c,
      [
        [600, 377],
        [600, 423],
      ],
      '#faffffcf',
      2,
    )
  }
  label(
    c,
    'DD365    /    011        •        第 ' + (g.img + 1) + ' 格   ' + (q.sharp ? '●' : '○'),
    67,
    21,
    15,
    '#d8b479',
  )
  label(
    c,
    'ƒ 12 cm        •        ' + (g.p.mask ? '半遮' : '全開') + '        •        Ø ' + g.p.a + ' cm',
    1128,
    21,
    15,
    '#d8b479',
    'right',
  )
  for (let y of [38, 762]) rect(c, 60, y, 1080, 1, 0, '#ffe2a833')
  label(c, '▲    ' + String(g.img + 1).padStart(2, '0') + ' A', 68, 778, 17, '#caa974')
  label(c, '光屏高 4.6 cm', 1129, 779, 16, '#dec998', 'right')
  c.restore()
}
export function rail(can, g) {
  const c = can.getContext('2d'),
    { u, s, f, a, mask } = g.p,
    q = examine(g)
  const W = 1000,
    H = 185,
    mp = (x) => 54 + (892 * x) / s,
    axis = 90,
    dy = 23,
    join = mp(u)
  c.clearRect(0, 0, W, H)
  line(
    c,
    [
      [mp(0), axis],
      [mp(s), axis],
    ],
    '#8293a0',
    1.6,
    [6, 6],
  )
  const yy = axis + (g.flip ? 1 : -1) * dy
  for (let i = 0; i <= 10; i++) {
    const aperture = -a / 2 + (a * i) / 10
    if (mask && aperture > 0) continue
    let y = axis - dy * aperture,
      screenY = axis + ((axis - yy) * q.d) / u - dy * q.coeff * aperture
    line(
      c,
      [
        [mp(0), yy],
        [join, y],
        [mp(s), screenY],
      ],
      '#ffc65997',
      1.7,
    )
  }
  for (const sign of [-1, 1]) {
    const x = mp(u + sign * f)
    if (x < mp(0) || x > mp(s)) continue
    dot(c, x, axis, 4.5, '#dddde5')
    label(c, 'F', x, axis + 24, 17, '#dfdcdb', 'center')
  }
  rect(c, mp(0) - 5, axis - dy, 10, 2 * dy, 3, '#f8efe1')
  rect(c, mp(s) - 5, axis - 2.3 * dy, 10, 4.6 * dy, 3, '#e9e3d5')
  dot(c, mp(0), yy, 6, '#ffb329')
  c.beginPath()
  c.ellipse(join, axis, 10, 49, 0, 0, 2 * Math.PI)
  c.fillStyle = '#8ce3f8a1'
  c.fill()
  c.strokeStyle = '#b8ecff'
  c.lineWidth = 2
  c.stroke()
  if (mask) rect(c, join - 13, axis - 50, 26, 50, 2, '#929aa3')
  const text = '#e5dfce'
  label(c, '燈片', 53, 19, 20, text, 'center')
  label(c, '鏡片', join, 19, 20, '#81e2ff', 'center')
  label(c, '光屏', 946, 19, 20, text, 'center')
  label(c, '物距  ' + u + ' cm', (mp(0) + join) / 2, 167, 21, '#ffe3ae', 'center', 620, join - 70)
  label(
    c,
    '鏡片至光屏  ' + q.d + ' cm',
    (mp(s) + join) / 2,
    167,
    21,
    '#c7e5ea',
    'center',
    620,
    mp(s) - join - 28,
  )
}
export function contact(images, photos) {
  const n = photos.length,
    ctx = paper(1480, 140 + Math.ceil(n / 2) * 610)
  rect(ctx, 0, 0, 1480, ctx.canvas.height, 0, '#141b26')
  label(ctx, '校園放映室     /     沖印紀錄', 48, 64, 37, '#ffda84')
  label(ctx, 'DD365     •     光學暗房', 1430, 64, 24, '#e9e4d8', 'right')
  photos.forEach((a, i) => {
    const x = 38 + (i % 2) * 714,
      y = 126 + Math.floor(i / 2) * 610
    const can = paper(1080, 720).canvas
    screen(can, images[a.img], a)
    ctx.drawImage(can, x, y, 688, 459)
    const q = examine(a)
    label(
      ctx,
      i +
        1 +
        '    ' +
        stock[a.img] +
        '    ' +
        (a.p.mask ? '半遮' : '全開') +
        '    ' +
        (a.flip ? '燈片倒放' : '燈片正放') +
        '     ' +
        (q.sharp ? '已對焦' : '未對焦'),
      x + 13,
      y + 486,
      24,
      '#fff3da',
    )
    label(
      ctx,
      '物距 ' + a.p.u + ' cm　鏡至屏 ' + q.d + ' cm　口徑 ' + a.p.a + ' cm',
      x + 13,
      y + 526,
      23,
      '#a6c3ce',
    )
    label(
      ctx,
      '光斑直徑 ' +
        q.blur.toFixed(3) +
        ' cm　' +
        (q.sharp ? '實像高 ' + q.height.toFixed(2) + ' cm' : '光屏上未有清晰的像'),
      x + 13,
      y + 562,
      22,
      '#a6c3ce',
    )
  })
  return ctx.canvas
}
