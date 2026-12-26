// Ray vector (height, slope). Air, paraxial, thin lenses. All lengths in cm.
export function bench({ rail, height, lenses, screen }) {
  ensure(rail > 0 && height > 0 && rail <= 2000 && height <= 100, '請核對光軌和物高。')
  ensure(lenses.length > 0 && lenses.length <= 8, '請安放一至八個鏡件。')
  let A = 1,
    B = 0,
    C = 0,
    D = 1,
    last = 0,
    lo = -Infinity,
    hi = Infinity
  const steps = lenses.map(([x, f, diameter]) => {
    ensure(
      x > last && x < rail && diameter > 0 && Math.abs(f) >= 0.1,
      '鏡件依序放在軌內，焦距不可太小，口徑必須大於零。',
    )
    A += (x - last) * C
    B += (x - last) * D
    if (Math.abs(B) > 1e-10) {
      const p = (-diameter / 2 - A * height) / B,
        q = (diameter / 2 - A * height) / B
      lo = Math.max(lo, Math.min(p, q))
      hi = Math.min(hi, Math.max(p, q))
    } else if (Math.abs(A * height) > diameter / 2) lo = Infinity
    C -= A / f
    D -= B / f
    last = x
    ensure(
      [A, B, C, D].every((x) => Number.isFinite(x) && Math.abs(x) < 1e9),
      '倍率超出近軸模型。',
    )
    return { x, A, B, C, D }
  })
  const infinite = Math.abs(D) < 1e-9,
    dist = infinite ? null : -B / D,
    pos = infinite ? null : last + dist,
    mag = infinite ? null : 1 / D
  const visible = hi > lo,
    real = !infinite && dist > 1e-8,
    inside = real && pos <= rail + 1e-8
  const result = !visible
    ? '頂端光束受阻'
    : infinite
      ? '平行出射'
      : !real
        ? '無法在鏡後投屏'
        : !inside
          ? '超出光軌'
          : '軌內實像'
  const at = (x) => [A + (x - last) * C, B + (x - last) * D]
  const [sa, sb] = at(screen),
    on = screen > last && screen <= rail && visible
  const blur = on ? Math.abs(sb) * (hi - lo) : null
  const centre = on ? height * sa + ((lo + hi) / 2) * sb : null
  function trace(slope) {
    return [
      [0, height],
      ...steps.map((k) => [k.x, k.A * height + k.B * slope]),
      [rail, at(rail)[0] * height + at(rail)[1] * slope],
    ]
  }
  return {
    steps,
    last,
    dist,
    pos,
    mag,
    inside: visible && inside,
    result,
    visible,
    infinite,
    real,
    lo,
    hi,
    blur,
    centre,
    trace,
  }
}
function ensure(ok, msg) {
  if (!ok) throw Error(msg)
}

export const lenses = [-12, 8, 10, 12, 16, 18, 20, 24]
export const labs = [
  [
    'L01',
    '有限的光軌長度',
    '光軌長 60 cm，怎樣得到高 4 cm 的清晰倒像？',
    [18, 24, 60, 4],
    '先選鏡片，嘗試把光束最窄的位置移回光軌範圍內，再將光屏拖到該處。',
  ],
  [
    'L02',
    '大小相同的倒像',
    '光屏固定在 48 cm 處。能否得到與物件等大的倒像？',
    [16, 20, 48, 4],
    '移動鏡片，留意前後兩段距離。物件高 2 cm。',
  ],
  [
    'L03',
    '一面屏，兩個鏡位',
    '固定光屏，移動同一塊鏡片。哪兩個鏡片位置都能清晰成像？',
    [12, 15, 50, 4],
    '每次對焦後按「記錄」。找出兩個不同的位置，比較兩個像的大小。',
  ],
  [
    'L04',
    '放大鏡',
    '換上凸透鏡，怎樣得到像高為物高兩倍的正立虛像？',
    [10, 15, 45, 4],
    '按「光線圖」觀察光線的反向延長線。虛像無法在光屏上呈現。',
  ],
  [
    'L05',
    '光束平行',
    '保持光源不動，怎樣使同一點發出的光經透鏡後互相平行？',
    [18, 28, 57, 4],
    '移動鏡片，直至出射光束的闊度保持不變。再移動光屏，觀察能否清晰成像。',
  ],
  [
    'L06',
    '凹透鏡',
    '使用同一塊凹透鏡，怎樣得到像高為物高一半的正立虛像？',
    [-12, 22, 55, 4],
    '按「光線圖」，再縮短物件與鏡片的距離。',
  ],
  [
    'L07',
    '景深的代價',
    '光屏沒有對焦。保持光屏和鏡片不動，可以縮小光斑嗎？',
    [12, 20, 55, 5],
    '記錄兩種口徑下的光斑直徑。哪一幅較明亮？成像位置有否改變？',
  ],
  [
    'L08',
    '縮小一半',
    '使用 60 cm 光軌，得到高 1 cm 的清晰倒像。',
    [16, 18, 50, 4],
    '試使像距短於物距。物件高 2 cm。',
  ],
]
export const lab = (id) => labs.find((x) => x[0] === id) || labs[0]
export function start(id) {
  const [k, , , [f, u, s, a]] = lab(id)
  return { id: k, f, u, s, a }
}
export function locks(id) {
  return {
    lens: ['L03', 'L05', 'L06', 'L07'].includes(id),
    s: ['L02', 'L03', 'L07'].includes(id),
    u: id === 'L07',
  }
}
export const num = (n) => Number(n.toFixed(2))
export function analyse({ id, f, u, s, a }) {
  const v = bench({ rail: 60, height: 2, lenses: [[u, f, a]], screen: s })
  const { pos, dist, mag, infinite, real, blur } = v,
    sharp = real && pos <= 60 + 1e-8 && Math.abs(s - pos) < 0.151
  const tag = infinite
    ? '平行出射'
    : !real
      ? '正立虛像'
      : pos > 60 + 1e-8
        ? '成像位置超出光軌'
        : sharp
          ? '清晰倒像'
          : '光屏未對準'
  const h = mag === null ? null : Math.abs(2 * mag)
  return {
    ...v,
    h,
    tag,
    sharp,
    size: h === null ? '—' : num(h) + ' cm',
    offset: pos === null ? null : s - pos,
  }
}
export function checked(x) {
  if (
    !x ||
    (x.mask !== undefined && typeof x.mask !== 'boolean') ||
    !labs.some((l) => l[0] === x.id) ||
    !lenses.includes(x.f)
  )
    return false
  const orig = start(x.id),
    l = locks(x.id)
  return (
    [x.u, x.s, x.a].every((v) => Number.isFinite(v) && Number.isInteger(4 * v)) &&
    x.u >= 5 &&
    x.u <= 50 &&
    x.s <= 60 &&
    x.s >= x.u + 1 &&
    x.a >= 1 &&
    x.a <= 6 &&
    (!l.u || orig.u === x.u) &&
    (!l.lens || orig.f === x.f) &&
    (!l.s || orig.s === x.s)
  )
}
export function outcome(x, history = []) {
  const r = analyse(x),
    close = (v, t, d = 0.025) => v !== null && Math.abs(v - t) <= d
  const check = {
    L01: r.sharp && close(r.h, 4, 0.2),
    L02: r.sharp && close(r.h, 2, 0.05),
    L03: new Set(history.filter((y) => analyse(y).sharp).map((y) => Math.round(y.u))).size >= 2,
    L04: !r.real && !r.infinite && close(r.mag, 2),
    L05: r.infinite,
    L06: !r.real && close(r.mag, 0.5, 0.01),
    L07: new Set(history.map((y) => y.a)).size >= 2,
    L08: r.sharp && close(r.h, 1, 0.05),
  }
  return !!check[x.id]
}

// Coordinates perpendicular to the optical axis. A pupil mask removes rays,
// not matching pieces of the object. The sign of k flips beyond the focus.
export function pupilAt(p, x, h, z = 0, point = 2) {
  const delta = x - p.u,
    k = 1 + delta * (1 / p.u - 1 / p.f)
  return [h * k - (point * delta) / p.u, z * k]
}
export function pupilFraction(p) {
  return p.mask ? 0.5 : 1
}
export function pupilWeight(p) {
  return pupilFraction(p) * (p.a / 4) ** 2
}
export function sampleDisk(i, count, lower = false) {
  const r = Math.sqrt((i + 0.5) / count),
    phi = i * 2.399963229728653
  const y = Math.sin(phi) * r
  return [lower ? -Math.abs(y) : y, Math.cos(phi) * r]
}
