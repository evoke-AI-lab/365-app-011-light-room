import { dot, line, label, rect, grad, roundedClip, poly, clamp, prepare, paper } from '../ui.js'
import { analyse, num, pupilWeight, pupilAt, sampleDisk } from './optics.js'
import { drawCells } from './slides.js'
export function arrow(c, x, y, h, col, tag, alpha = 1) {
  c.save()
  c.translate(x, y)
  c.scale(h / 90, h / 90)
  c.globalAlpha = alpha
  c.fillStyle = col
  c.lineJoin = 'round'
  c.lineWidth = 1.5
  c.shadowColor = col
  c.shadowBlur = 9
  if (typeof tag === 'string') {
    c.shadowBlur = 0
    drawCells(c, tag, -32.142857, -90, 64.285714, 90)
  }
  if (tag === 0)
    poly(
      c,
      [
        [-4, 0],
        [-4, -62],
        [-15, -62],
        [0, -90],
        [15, -62],
        [4, -62],
        [4, 0],
      ],
      col,
    )
  if (tag === 1)
    poly(
      c,
      [
        [-24, 0],
        [-24, -90],
        [26, -90],
        [26, -76],
        [-10, -76],
        [-10, -52],
        [17, -52],
        [17, -38],
        [-10, -38],
        [-10, 0],
      ],
      col,
    )
  if (tag === 2) {
    c.save()
    c.translate(0, -45)
    c.rotate(0.12)
    poly(
      c,
      Array.from({ length: 10 }, (_, i) => [
        Math.sin((i * Math.PI) / 5) * (i % 2 ? 20 : 45),
        -Math.cos((i * Math.PI) / 5) * (i % 2 ? 20 : 45),
      ]),
      col,
    )
    c.restore()
  }
  c.restore()
}
const PI = Math.PI
// Each point on the object illuminates a disk at the screen. Sum a deterministic
// sampling of the circular pupil. No CSS blur, so WebKit matches the bench.
const sprites = new Map()
let apertureLayer
export function screenImage(canvas, state, shape = 1, common = null) {
  const r = analyse(state),
    w = 520,
    h = 300,
    c = prepare(canvas, w, h, 1.5)
  const glow = c.createRadialGradient(260, 140, 4, 260, 140, 325)
  glow.addColorStop(0, '#173b46')
  glow.addColorStop(1, '#071626')
  rect(c, 0, 0, w, h, 0, glow)
  const size =
    common?.size ?? clamp(195 / Math.max(4, Math.abs((2 * (state.s - state.u)) / state.u) + r.blur), 5, 46)
  const height = (-2 * size * (state.s - state.u)) / state.u
  const blur = (r.blur * size) / 2,
    n = blur < 0.35 ? 1 : Math.round(clamp(blur * 6, 18, 190))
  const x = w / 2,
    y = common?.origin ?? h / 2 + height / 2
  if (!sprites.has(shape)) {
    let cc = paper(340, 520)
    cc.save()
    cc.translate(170, 480)
    cc.scale(4.8, 4.8)
    arrow(cc, 0, 0, 90, '#ffe6a4', shape)
    cc.restore()
    if (sprites.size >= 8) sprites.delete(sprites.keys().next().value)
    sprites.set(shape, cc.canvas)
  }
  const gain = pupilWeight(state)
  const energy = Math.min(1.12, gain * (state.mask ? 2 : 1)) * (state.mask ? 0.44 : 0.88)
  const k = Math.abs(height) / 432
  const sprite = sprites.get(shape)
  // Reduce in batches. Applying alpha 1/190 to all 190 rays individually in an
  // 8-bit buffer quantises colours and can erase a dim, masked image.
  const batch = 16
  c.save()
  c.globalCompositeOperation = 'lighter'
  for (let first = 0; first < n; first += batch) {
    const count = Math.min(batch, n - first)
    if (!apertureLayer) apertureLayer = paper(780, 450)
    const a = apertureLayer
    a.setTransform(1.5, 0, 0, 1.5, 0, 0)
    a.clearRect(0, 0, w, h)
    a.globalCompositeOperation = 'lighter'
    a.translate(x, y)
    a.rotate(PI)
    a.globalAlpha = 1 / count
    for (let i = first; i < first + count; i++) {
      const [h0, z0] = sampleDisk(i, n, state.mask)
      const [vy, vz] = pupilAt(state, state.s, (h0 * state.a) / 2, (z0 * state.a) / 2, 0)
      a.drawImage(sprite, -vz * size - 170 * k, vy * size - 480 * k, 340 * k, 520 * k)
    }
    c.globalAlpha = Math.min(1, (energy * count) / n)
    c.drawImage(a.canvas, 0, 0, w, h)
  }
  c.restore()
  if (common) {
    const step = [0.5, 1, 2, 5, 10, 20].find((n) => n * size >= 42) || 20
    const x = 448,
      dy = step * size
    const y0 = Math.min(254 - dy, Math.max(29, y))
    line(
      c,
      [
        [x - 8, y0],
        [x + 8, y0],
        [x, y0],
        [x, y0 + dy],
        [x - 8, y0 + dy],
        [x + 8, y0 + dy],
      ],
      '#abdcd0',
      2.1,
    )
    label(c, step + ' cm', x, y0 + dy + 21, 18, '#c0e6e0', 'center')
    line(
      c,
      [
        [32, y],
        [410, y],
      ],
      '#e2f6fb50',
      1.1,
      [3, 6],
    )
    return
  }
  for (let j = -5; j <= 5; j++) {
    const py = y + size * j
    if (py < 6 || py > h - 7) continue
    line(
      c,
      [
        [w * 0.73, py],
        [w * 0.73 + (j ? 8 : 14), py],
      ],
      '#9bbdc263',
      1.4,
    )
    if (j === 0)
      line(
        c,
        [
          [w * 0.28, py],
          [w * 0.73, py],
        ],
        '#a6d6e042',
        1.2,
        [3, 6],
      )
  }
}
function lensBody(c, x, y, r, conv) {
  c.save()
  const left = x - 18,
    gr = c.createLinearGradient(left, 0, x + 18, 0)
  for (const [a, b] of [
    [0, '#54dff1aa'],
    [0.15, '#a9ffff44'],
    [0.36, '#86fafe18'],
    [0.72, '#50d3f55a'],
    [1, '#94fff994'],
  ])
    gr.addColorStop(a, b)
  c.beginPath()
  if (conv) {
    c.moveTo(x, y - r)
    c.bezierCurveTo(x + 22, y - r * 0.63, x + 22, y + r * 0.63, x, y + r)
    c.bezierCurveTo(x - 22, y + r * 0.63, x - 22, y - r * 0.63, x, y - r)
  } else {
    c.moveTo(x - 16, y - r)
    c.lineTo(x + 16, y - r)
    c.quadraticCurveTo(x - 6, y, x + 16, y + r)
    c.lineTo(x - 16, y + r)
    c.quadraticCurveTo(x + 6, y, x - 16, y - r)
  }
  c.closePath()
  c.fillStyle = gr
  c.strokeStyle = '#87f7f8'
  c.lineWidth = 1.6
  c.shadowColor = '#18ceef'
  c.shadowBlur = 16
  c.fill()
  c.stroke()
  c.restore()
}
export function layout(state, show, narrow) {
  const r = analyse(state)
  const start = show && !r.real && r.pos !== null ? Math.max(-40, Math.min(-5, r.pos - 4)) : -5
  const w = 1000,
    h = narrow ? 624 : 510,
    unit = 1000 / (65 - start),
    ox = -start * unit,
    xx = (v) => ox + unit * v,
    y = h * 0.493,
    sy = narrow ? 39 : 31.6
  return { w, h, unit, ox, xx, y, sy, r, rail: h - 86 }
}
function holder(c, x, base, end, active, col) {
  rect(c, x - 5, base, 10, Math.max(0, end - base), 3, '#37546b')
  rect(c, x - 24, end - 12, 48, 26, 6, '#102c40')
  rect(c, x - 23, end - 11, 46, 23, 6, active ? col : '#38576c')
  if (active)
    for (const j of [-1, 0, 1])
      line(
        c,
        [
          [x + 6 * j, end - 5],
          [x + 6 * j, end + 5],
        ],
        '#002638aa',
        2.4,
      )
}
export function room(canvas, state, show, shape, narrow = false) {
  const { u, s, a, f } = state,
    { w, h, unit, ox, xx, y, sy, r, rail } = layout(state, show, narrow)
  const c = prepare(canvas, w, h, 1.75)
  const lens = xx(u),
    screen = xx(s),
    half = (a * sy) / 2,
    top = y - 2 * sy
  rect(c, 0, 0, w, h, 0, grad(c, 0, h, '#071c2d', '#0c2a3c', '#071c2d'))
  const g = c.createRadialGradient(lens, y, 8, lens, y, 420)
  g.addColorStop(0, '#14789548')
  g.addColorStop(1, '#14789500')
  rect(c, 0, 0, w, h, 0, g)
  const n = narrow ? 28 : 19
  for (let k = -40; k <= 60; k += 2)
    line(
      c,
      [
        [xx(k), 82],
        [xx(k), rail],
      ],
      k % 10 ? '#c1eaff09' : '#bfe8fa15',
    )
  for (let i = -3; i <= 3; i++)
    line(
      c,
      [
        [0, y + i * sy],
        [w, y + i * sy],
      ],
      '#c1eaff0f',
    )
  line(
    c,
    [
      [0, y],
      [w, y],
    ],
    '#91c5d285',
    1.5,
    [9, 7],
  )
  rect(c, ox, rail - 6, 60 * unit, 15, 4, grad(c, rail - 6, 16, '#7693a7', '#32516a', '#1a354b'))
  for (let v = 0; v <= 60; v++) {
    const tick = xx(v)
    line(
      c,
      [
        [tick, rail + 14],
        [tick, rail + (v % 5 ? 20 : 27)],
      ],
      '#99b7c6aa',
      v % 5 ? 1 : 1.8,
    )
    if (!(v % 10)) label(c, String(v), tick, rail + 49, n, '#c5dce6', 'center', 520)
  }
  label(c, 'cm', xx(60) + 38, rail + 49, n - 5, '#adc6d3', 'center', 540)
  holder(c, ox, y, rail, false, '#ffb460')
  holder(c, lens, y + half, rail, true, '#70dfd2')
  holder(c, screen, y + sy * 2.92, rail, true, '#ffba63')
  const panel = sy * 4.22
  rect(
    c,
    screen - 7,
    y - panel,
    14,
    panel * 2,
    6,
    grad(c, y - panel, panel * 2, '#f7e5bb', '#899fa7', '#fdf2d2'),
  )
  rect(c, screen - 11, y - panel - 5, 22, 7, 3, '#ffcd83')
  c.save()
  roundedClip(c, 0, narrow ? 92 : 62, w, rail - (narrow ? 116 : 82))
  const endX = screen
  const pt = (sign) => [lens, y - sign * half],
    after = (sign, x) =>
      y - (sign * half + ((x - lens) / unit) * ((sign * half - 2 * sy) / u - (sign * half) / f))
  const topEdge = state.mask ? 0 : 1
  const y1 = after(topEdge, endX),
    y2 = after(-1, endX),
    color = c.createLinearGradient(ox, 0, endX, 0)
  color.addColorStop(0, '#ffce7220')
  color.addColorStop(0.5, '#ffe3922b')
  color.addColorStop(1, '#fff69e0d')
  poly(c, [[ox, top], pt(topEdge), [endX, y1], [endX, y2], pt(-1)], color)
  c.save()
  c.shadowColor = '#f78f25'
  c.shadowBlur = 9
  c.globalCompositeOperation = 'lighter'
  for (let i = -5; i <= (state.mask ? 0 : 5); i++) {
    let p = i / 5
    if (!show && i !== -5 && i !== 0 && i !== 5 && i % 2 === 0) continue
    line(
      c,
      [[ox, top], pt(p), [endX, after(p, endX)]],
      Math.abs(i) === 5 ? '#ffc465de' : i === 0 ? '#fff9b2dc' : '#ffd78061',
      Math.abs(i) === 5 || i === 0 ? 2.15 : 1.35,
    )
  }
  c.restore()
  rect(c, screen - 8, Math.min(y1, y2) - 2, 7, Math.abs(y2 - y1) + 4, 3, '#ffd06e')
  if (show) {
    if (!r.infinite) {
      const ix = xx(r.pos),
        iy = y - r.mag * 2 * sy
      if (r.real && r.pos > s)
        for (const v of state.mask ? [-1, -0.5, 0] : [-1, 0, 1])
          line(
            c,
            [
              [screen, after(v, screen)],
              [ix, iy],
            ],
            '#f6d685ab',
            2,
            [7, 7],
          )
      if (!r.real)
        for (const v of state.mask ? [-1, -0.5, 0] : [-1, 0, 1])
          line(c, [pt(v), [ix, iy]], '#9feadfbb', 2, [8, 6])
      dot(c, ix, iy, 5, '#fff6ca')
      if (r.real) {
        c.save()
        c.translate(ix, y)
        c.rotate(Math.PI)
        arrow(c, 0, 0, -r.mag * 2 * sy, '#ffda85', shape, 0.78)
        c.restore()
      } else arrow(c, ix, y, r.mag * 2 * sy, '#67f0df', shape, 0.65)
    }
    for (let v of [u - Math.abs(f), u + Math.abs(f)]) {
      dot(c, xx(v), y, 5, '#fbd793')
      label(c, '焦點', xx(v), y - 17, n - 4, '#ffdfa3', 'center')
    }
  }
  c.restore()
  arrow(c, ox, y, 2 * sy, '#ffdb79', shape)
  lensBody(c, lens, y, half, f > 0)
  if (state.mask) {
    rect(c, lens - 21, y - half - 3, 42, half + 3, 3, '#67352c')
    for (let i = 0; i < half - 1; i += 7)
      line(
        c,
        [
          [lens - 17, y - i],
          [lens + 18, y - i - 3],
        ],
        '#f8c48c',
        1.5,
      )
    rect(c, lens - 22, y - 2, 44, 4, 0, '#fed39c')
  }
  for (const dir of [-1, 1]) {
    rect(c, lens - 13, y + dir * half - 4, 26, 8, 3, '#74e1d6')
    if (half < sy * 3)
      rect(
        c,
        lens - 5,
        dir === 1 ? y + half + 4 : y - sy * 3,
        10,
        Math.max(0, sy * 3 - half - 4),
        2,
        '#305566',
      )
  }
  const above = narrow ? 124 : 82
  label(c, '2 cm', ox, top - (narrow ? 27 : 20), n - 2, '#ffe8b5', 'center')
  const gap = screen - lens
  const mx = clamp(lens, 82, w - 90),
    sx = clamp(screen, 75, w - 75)
  const dx = Math.max(0, (narrow ? 170 : 117) - gap)
  label(
    c,
    (f < 0 ? '凹' : '凸') + '  ' + (f > 0 ? '+' : '') + f,
    mx - dx * 0.6,
    above,
    n,
    '#a1f9ee',
    'center',
    680,
  )
  label(c, '光屏', sx + dx * 0.17, above, n, '#ffe6ae', 'center', 650)
}
