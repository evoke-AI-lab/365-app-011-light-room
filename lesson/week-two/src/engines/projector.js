import { analyse, checked, pupilAt, pupilFraction } from './optics.js'
export const commissions = [
  {
    short: '首映',
    title: '電車倒轉了，能準時開場嗎？',
    aim: '把燈片放好，再移動鏡片。投出正立、清晰而高 4 cm 的畫面。',
    p: { id: 'L01', f: 12, u: 18.25, s: 54, a: 4, mask: false },
    img: 0,
    flip: false,
  },
  {
    short: '雙鏡位',
    title: '光屏不動，能找到兩幅清晰的像嗎？',
    aim: '光屏固定在 50 cm。用同一塊鏡片，拍下一大一小兩幅清晰的像。',
    p: { id: 'L03', f: 12, u: 20, s: 50, a: 4, mask: false },
    img: 2,
    flip: true,
  },
  {
    short: '半邊鏡',
    title: '遮住半邊鏡片，紙鳥會少一半嗎？',
    aim: '在清晰時拍下全開和半遮兩幅畫面。鏡片位置和口徑要保持相同。',
    p: { id: 'L01', f: 12, u: 18, s: 54, a: 4, mask: false },
    img: 1,
    flip: true,
  },
]
export const stock = ['電車', '紙鳥', '渡輪', '書店貓', '自選相片']
export function reel(k = 0) {
  const a = commissions[k]
  return { k, img: a.img, flip: a.flip, p: { ...a.p } }
}
export function examine(g) {
  const q = analyse(g.p),
    d = g.p.s - g.p.u,
    coeff = pupilAt(g.p, g.p.s, 1, 0, 0)[0]
  return {
    d,
    coeff,
    mag: -d / g.p.u,
    blur: Math.abs(coeff) * g.p.a,
    light: pupilFraction(g.p) * (g.p.a / 4) ** 2,
    sharp: q.sharp,
    real: q.real,
    height: q.h,
    focus: q.pos,
    target: q.dist,
  }
}
export function validReel(g) {
  const n = (x, max) => Number.isInteger(x) && x >= 0 && x <= max
  return !!(
    g &&
    n(g.k, 2) &&
    n(g.img, 4) &&
    typeof g.flip === 'boolean' &&
    g.p &&
    checked(g.p) &&
    g.p.id === commissions[g.k].p.id &&
    typeof g.p.mask === 'boolean' &&
    g.p.f === 12 &&
    g.p.s === commissions[g.k].p.s &&
    g.p.a <= 4 &&
    g.p.u >= 14 &&
    g.p.u <= 40
  )
}
export function grading(g, album) {
  const q = examine(g),
    pair = album.filter((p) => p.k === g.k && p.img === g.img && examine(p).sharp)
  const size = (a) => examine(a).height
  if (!g.k) {
    const done = q.sharp && g.flip && Math.abs(q.height - 4) < 0.04
    return {
      done,
      captured: done && pair.some((a) => a.flip && Math.abs(size(a) - 4) < 0.04),
      hint: done
        ? '四厘米，方向正確。按快門留下首映相片。'
        : !g.flip
          ? '燈片放正了，銀幕為甚麼仍然倒轉？'
          : q.sharp
            ? '已對焦，但畫面不夠大。試把鏡片移近燈片。'
            : '讓銀幕上的光斑縮得更小，留意畫面是否夠大。',
    }
  }
  if (g.k === 1) {
    const done = pair.some((a) => size(a) > 2 && pair.some((b) => size(b) < 2 && samePlate(a, b)))
    return {
      done,
      captured: done,
      hint: done
        ? '物距和像距互換了。到相簿推動分界線，比較影像大小。'
        : pair.length
          ? '保持燈片方向、口徑和遮擋，試把鏡片移到光軌中點的另一邊。'
          : q.sharp
            ? '先拍下第一張清晰的照片。'
            : '試把光斑縮至接近零，再按快門。',
    }
  }
  const done = pair.some((a) =>
    pair.some((b) => a.p.mask !== b.p.mask && a.p.a === b.p.a && a.p.u === b.p.u && a.flip === b.flip),
  )
  return {
    done,
    captured: done,
    hint: done
      ? '每個物點仍有光線進入鏡片。畫面完整，亮度改變了。'
      : !q.sharp
        ? '請先對焦。'
        : pair.length
          ? '保持鏡位和口徑，改變遮擋再拍一次。'
          : '先拍下清晰畫面，再預測遮擋的效果。',
  }
}
function samePlate(a, b) {
  return a.flip === b.flip && a.p.a === b.p.a && a.p.mask === b.p.mask && a.p.f === b.p.f && a.p.s === b.p.s
}
export function pairs(g, album) {
  const v = album.filter((r) => r.k === g.k && r.img === g.img)
  const good = v.filter((r) => examine(r).sharp).reverse()
  if (g.k)
    for (const a of good)
      for (const b of good) {
        if (a.flip !== b.flip) continue
        if (g.k === 1 && a.p.u + 2 < b.p.u && samePlate(a, b)) return [a, b]
        if (g.k === 2 && !a.p.mask && b.p.mask && a.p.u === b.p.u && a.p.a === b.p.a) return [a, b]
      }
  return v.slice(-2)
}
