import { paper } from '../ui.js'
import { screen } from './cinema.js'
import { freshScore } from '../../../soundtrack/src/scoring.js'
import { stockStory, makeShot, projectFile } from '../../../soundtrack/src/timeline.js'

// Preserve the two images at the same size and use the same two sound cues.
// Only the bell moves across the cut. Neither a student file nor the original
// local image is passed to the other tab.
export async function lightStory(images, pair) {
  const m = stockStory(0, 'swing-a')
  m.title = pair[0].k === 2 ? '燈光暗下來的一刻' : '換鏡的一刻'
  m.note = '第 4 秒換鏡。同一聲鐘響在轉場之前和之後出現，像在提醒觀眾，還是在回應畫面？試把它移到換鏡的一刻。'
  m.shots = ['u1', 'u2'].map((ref) => ({ ...makeShot(ref, 4), fit: 'fit' }))
  m.score = freshScore()
  const assets = {}
  for (const [i, p] of pair.entries()) {
    const c = paper(1200, 800)
    screen(c.canvas, images[p.img], p)
    const out = paper(1600, 900)
    out.fillStyle = '#0b1017'
    out.fillRect(0, 0, 1600, 900)
    out.drawImage(c.canvas, 125, 0, 1350, 900)
    const blob = await new Promise((ok) => out.canvas.toBlob(ok, 'image/jpeg', 0.96))
    if (!blob) throw Error('無法製作分鏡。')
    assets[m.shots[i].ref] = { blob, name: 'Projection-' + (i + 1) + '.jpg' }
    const t = m.score.takes[i]
    t.gain = 18
    t.hits = [
      { k: 4, g: 75, at: 1.4 },
      { k: 17, g: 94, at: i === 0 ? 3.45 : 4.55 },
    ]
  }
  return projectFile(m, assets)
}
