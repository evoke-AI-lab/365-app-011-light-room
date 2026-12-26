// A slide is either one of the three original line drawings, or a small, portable
// colour bitmap. The first and last scanlines must both emit for the 2 cm datum.
export const cols = 10,
  rows = 14
export const dyes = ['#081b2a', '#fff4ce', '#ffbc35', '#fa6552', '#46e4d7', '#73abff', '#ff8fc3']
export const dyeNames = ['擦除', '象牙白', '明黃', '朱紅', '青綠', '湖藍', '櫻粉']
export const clearSlide = '0'.repeat(cols * rows)
const pattern = (lines) => lines.join('').replaceAll('.', '0')
export const slides = [
  [
    '電車',
    pattern([
      '....11....',
      '...1..1...',
      '..111111..',
      '.22222222.',
      '.24424442.',
      '.24424442.',
      '.22222222.',
      '.33333333.',
      '.31531513.',
      '.31531513.',
      '.33333333.',
      '.12322321.',
      '.33333333.',
      '..11..11..',
    ]),
  ],
  [
    '小火箭',
    pattern([
      '....33....',
      '...3333...',
      '...1111...',
      '..111111..',
      '..155551..',
      '..154451..',
      '..155551..',
      '..111111..',
      '.33111133.',
      '.33333333.',
      '.3.2222.3.',
      '...2332...',
      '....33....',
      '....2.....',
    ]),
  ],
  [
    '小鳥',
    pattern([
      '......66..',
      '.....66...',
      '...44444..',
      '..4441414.',
      '..4441014.',
      '..44444122',
      '.55444111.',
      '555544111.',
      '.55551111.',
      '..551111..',
      '...4111...',
      '..42..2...',
      '.542..2...',
      '5..22.22..',
    ]),
  ],
  ['F', 1],
  ['箭嘴', 0],
  ['星星', 2],
]
export function validShape(shape) {
  return (
    [0, 1, 2].includes(shape) ||
    (typeof shape === 'string' &&
      shape.length === cols * rows &&
      !/[^0-6]/.test(shape) &&
      /[1-6]/.test(shape.slice(0, cols)) &&
      /[1-6]/.test(shape.slice(-cols)))
  )
}
export function toSlide(shape) {
  if (typeof shape === 'string') return shape
  return Array.from(clearSlide, (_, t) => {
    const x = t % cols,
      y = Math.floor(t / cols)
    if (shape === 1)
      return x === 1 || x === 2 || (y <= 1 && x >= 1 && x <= 8) || (y >= 6 && y <= 7 && x >= 1 && x <= 7)
        ? '1'
        : '0'
    if (shape === 0) return Math.abs(x - 4.5) <= (y <= 5 ? y + 0.5 : 0.5) ? '1' : '0'
    return Math.abs(x - 4.5) <= [0.5, 0.5, 1.5, 1.5, 4.5, 4.5, 3.5, 2.5, 2.5, 2.5, 3.5, 3.5, 3.5, 3.5][y] &&
      (y < 10 || Math.abs(x - 4.5) >= y - 10.5)
      ? '1'
      : '0'
  }).join('')
}
export function drawCells(c, shape, x, y, w, h, space = 0) {
  const dx = w / cols,
    dy = h / rows
  for (let j = 0; j < rows; j++)
    for (let i = 0; i < cols; i++) {
      const pixel = +shape[j * cols + i]
      if (pixel || space) {
        c.fillStyle = pixel ? dyes[pixel] : '#1d394d'
        const lo = x + i * dx,
          top = y + j * dy
        c.fillRect(
          lo + space,
          top + space,
          dx - 2 * space + (space ? 0 : 0.025),
          dy - 2 * space + (space ? 0 : 0.025),
        )
      }
    }
}
export function stroke(bitmap, from, to, colour) {
  const [x, y] = from,
    [u, v] = to
  const n = Math.max(Math.abs(u - x), Math.abs(v - y), 1)
  const bytes = [...bitmap]
  for (let a = 0; a <= n; a++) {
    const i = Math.round(x + ((u - x) * a) / n),
      j = Math.round(y + ((v - y) * a) / n)
    if (i < 0 || i >= cols || j < 0 || j >= rows) continue
    bytes[i + j * cols] = String(colour)
  }
  return bytes.join('')
}
export const sameImage = (x, y) => ['u', 'f', 'a', 's'].every((k) => x[k] === y[k]) && !!x.mask === !!y.mask
export function twoSlips(current, book, shape) {
  const entry = { ...current, shape }
  const first = book.findLastIndex((row) => !sameImage(row, entry) || (row.shape ?? shape) !== shape)
  if (first < 0) return null
  return [{ ...book[first], shape: book[first].shape ?? shape, n: first + 1 }, entry]
}
// Optical axis and pixels/cm must match, including when one view is defocused.
// q = r*k - (s-u)/u * y. A disk of radius a|k|/2 surrounds every ideal sample.
export function footprint(p) {
  const d = p.s - p.u
  const k = 1 + d * (1 / p.u - 1 / p.f)
  const base = (2 * d) / p.u,
    radius = Math.abs(k) * p.a * 0.5
  return { height: base, upper: radius, lower: base + radius, diameter: 2 * radius }
}
export function onOneScale(pair) {
  const extents = pair.map(footprint)
  const above = Math.max(...extents.map((q) => q.upper))
  const below = Math.max(...extents.map((q) => q.lower))
  const size = Math.min(82, 246 / Math.max(1, above + below))
  const origin = (300 - size * (below - above)) / 2
  return { size, origin }
}
export function differences(a, b) {
  return [
    ['u', '鏡位'],
    ['s', '屏位'],
    ['f', '焦距'],
    ['a', '口徑'],
    ['mask', '遮板'],
    ['shape', '燈片'],
  ].filter(([key]) => (key === 'mask' ? !!a.mask !== !!b.mask : a[key] !== b[key]))
}
