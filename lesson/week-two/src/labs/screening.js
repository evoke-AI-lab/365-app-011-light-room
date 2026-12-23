import { $, $$, paper, rect, label, download, png, press, say, getFile } from '../ui.js'
import {
  mount,
  ic,
  fire,
  txt,
  chip,
  panel,
  range,
  dataFile,
  readFile,
  loadImg,
  lim,
  bindDrag,
} from './room.js'
import {
  commissions,
  stock as labels,
  reel,
  examine,
  grading,
  pairs,
  validReel,
} from '../engines/projector.js'
import { screen, rail, contact } from './cinema.js'
import { together, passOn, takeIn } from '../../../soundtrack/src/transfer.js'
import { lightStory } from './reel-story.js'
import film from '../../art/negatives.webp'
import ice from '../../art/v4/type.jpg'
const meta = {
  name: '校園放映室',
  lab: '光具座',
  icon: 'Focus',
  notes: [
    [
      '首映 · 倒像從哪裏來？',
      '讓學生先放正燈片，然後觀察投影的上下和左右。凸透鏡在此形成倒立實像。把燈片轉動 180° 後，畫面才會正立。嘗試移動鏡片，讓 2 cm 高的燈片在光屏上成為 4 cm 高的清晰畫面。',
    ],
    [
      '兩個鏡位 · 交換物距和像距',
      '固定光屏，使用同一塊透鏡。先拍下第一幅清晰像，再把透鏡移過中點。比較兩張照片，指出哪些長度互換，放大率的大小有甚麼關係。',
    ],
    [
      '半邊鏡 · 讓學生先預測',
      '先在清晰時拍一張，預測遮去上半塊鏡片的結果，再遮鏡、拍照、並排比較。可以改變口徑，對照影像清晰度和通光面積。',
    ],
    [
      '用自己的照片',
      '選用經准許的校園照片或自己的畫作。在分頁內會縮小至 3 比 2 的燈片，保持全幅比例並留黑邊。以標記圖案討論方向。更換自選相片時會移走相簿內舊照片，請先下載。',
    ],
    [
      '模型界線',
      '近軸薄透鏡，固定焦距 12 cm。燈片高 2 cm，光屏高 4.6 cm，光線圖的縱向比例已放大。光斑按圓形口徑作離散取樣。亮度是通光面積的示意，沒有模擬繞射或曝光補償。按快門後可在光具座以相同數值核對。',
    ],
  ],
}
const id = 'dd365-projector'
const isPhoto = (f) => f.type.match(/^image\/(jpeg|png|webp|avif)$/)
export function openCinema() {
  mount(meta, (api) => {
    const example = location.hash === '#ice'
    const stock = labels.slice()
    let g = example ? reel(2) : reel(),
      album = [],
      images = [],
      marks = false,
      guess = '',
      ready,
      frame = 0,
      high = 0,
      picSeq = 0
    const { host } = api
    host.innerHTML = `<div class="rTopline"><div><div class="rMeta">${ic('Film', 16)} 校園放映室　/　凸透鏡</div><h2 id="cmHeading"></h2></div>${fire('compare', '相簿', 'Images', 'cmCount')}</div>
 <div class="rSplit"><div class="rStack">
 <div class="cmStage">
 <canvas id="cmScreen" width="1200" height="800" aria-label="銀幕上的實際投影"></canvas>
 <div class="cmOver">${fire('mark', '量尺', 'Ruler', 'rIcon') + fire('zoom', '放大', 'Maximize', 'rIcon')}</div>
 <div id="cmLight" aria-hidden="true"></div></div>
 <div class="cmRoll" id="cmRoll"></div>
 </div><div class="rStack">
 <section class="rCard rStack cmControls">
 <div class="rGroup">${commissions.map(({ short }, i) => chip('job:' + i, short, i === 0)).join('')}</div>
 <div><p class="cmAim" id="cmAim"></p><div class="cmRail"><canvas width="1000" height="185" id="cmRail" aria-label="從燈片上一點出發的光線"></canvas></div></div>
 <div class="cmKnobs">${range('cmU', '移動鏡片', 18.25, 14, 40, 0.25, '18.25 cm')}${fire('jog:0', '前移 0.25 cm', 'Minus', 'rIcon') + fire('jog:1', '後移 0.25 cm', 'Plus', 'rIcon')}
 <div class="rBetween cmMeter"><span id="cmBlur"></span><strong id="cmSharp"></strong></div>
 </div>
 <div class="rGroup cmPair">${fire('flip', '倒放燈片', 'RotateCw') + fire('cover', '遮上半鏡', 'Aperture')}</div>
 <div class="cmKnobs">${range('cmA', '口徑', 4, 1, 4, 0.25, '4 cm')}</div>
 <div class="rBetween cmButtons">${fire('hint', '提示', 'Lightbulb', 'rLink') + fire('shoot', '按快門', 'Camera', 'rMain rBig')}</div>
 <div id="cmResult" role="status"></div>
 </section><div class="rFoot">${ic('Info', 16)}<span id="cmInfo"></span></div>
 </div></div>`
    const can = $('#cmScreen')
    function gallery() {
      $('#cmRoll').innerHTML =
        images
          .map(
            (_, i) =>
              `<button data-do="stock:${i}" aria-label="${stock[i]}"><canvas width="228" height="152"></canvas><span>${stock[i]}</span></button>`,
          )
          .join('') + fire('local', images[4] ? '更換' : '自選相片', 'ImagePlus')
      $$('#cmRoll canvas').forEach((c, i) => c.getContext('2d').drawImage(images[i], 0, 0, 228, 152))
    }
    ready = Promise.all([loadImg(film), example ? loadImg(ice) : null]).then(([im, sign]) => {
      for (let i = 0; i < 4; i++) {
        const c = paper(1080, 720)
        c.drawImage(
          im,
          ((i % 2) * im.width) / 2 + 2,
          (Math.floor(i / 2) * im.height) / 2 + 2,
          im.width / 2 - 4,
          im.height / 2 - 4,
          0,
          0,
          1080,
          720,
        )
        images.push(c.canvas)
      }
      if (sign) {
        install(sign, '冰室')
        host.inert = false
        $('#cmResult').hidden = false
        $('#cmResult').textContent = '已裝上開場的冰室招牌。拍下第一張，再遮上半鏡。'
        return
      }
      gallery()
      draw()
    })
    if (example) host.inert = true
    if (
      takeIn(
        ['sign'],
        async (file) => {
          await ready
          g = reel(2)
          await local(file)
          host.inert = false
          $('#cmResult').hidden = false
          $('#cmResult').textContent = '已裝上 009 的招牌。請先拍下全開的畫面，再遮上半鏡。'
        },
        (message) => {
          host.inert = false
          say(message)
        },
      )
    ) {
      host.inert = true
    }
    function draw(fast = false) {
      if (!api.alive() || !images[g.img]) return
      const m = commissions[g.k],
        p = g.p,
        q = examine(g),
        r = grading(g, album)
      $('#cmHeading').textContent =
        g.k === 0 && g.img !== 0
          ? '放映前，能把畫面調好嗎？'
          : g.k === 2 && g.img !== 1
            ? '遮住半邊鏡片，畫面會少一半嗎？'
            : m.title
      $('#cmAim').textContent = m.aim
      for (let [n, v] of [
        ['U', p.u],
        ['A', p.a],
      ]) {
        $('#cm' + n).value = v
        $('#cm' + n + 'Val').textContent = v + ' cm'
      }
      $('[data-do="jog:0"]', host).disabled = g.p.u <= 14
      $('[data-do="jog:1"]', host).disabled = g.p.u >= 40
      $('#cmBlur').textContent = '光斑直徑　' + q.blur.toFixed(2) + ' cm'
      $('#cmSharp').textContent = q.sharp ? '已對焦 · 高 ' + Number(q.height.toFixed(2)) + ' cm' : '尚未對焦'
      $('#cmSharp').classList.toggle('ready', q.sharp)
      $('#cmInfo').textContent = '燈片高 2 cm，光屏位於 ' + p.s + ' cm。焦距 12 cm。光線圖的縱向比例已放大。'
      for (let [k, v] of [
        ['job', g.k],
        ['stock', g.img],
      ])
        $$('[data-do^="' + k + ':"]', host).forEach((b, i) => press(b, i === v))
      for (let [k, on, caption] of [
        ['flip', g.flip, g.flip ? '放正燈片' : '倒放燈片'],
        ['cover', p.mask, p.mask ? '移除遮擋' : '遮上半鏡'],
        ['mark', marks, '量尺'],
        ['compare', false, '相簿 ' + album.length],
      ]) {
        const btn = $('[data-do=' + k + ']', host)
        press(btn, on)
        $('span', btn).textContent = caption
        btn.setAttribute('aria-label', caption)
      }
      $('#cmResult').textContent = r.captured ? '✓ 已完成　' + r.hint : album.length ? r.hint : ''
      $('#cmResult').hidden = !$('#cmResult').textContent
      $('#cmResult').classList.toggle('done', r.captured)
      can.setAttribute(
        'aria-label',
        stock[g.img] + '投影，' + $('#cmSharp').textContent + '，' + (g.flip ? '正立' : '倒立'),
      )
      rail($('#cmRail'), g)
      cancelAnimationFrame(frame)
      clearTimeout(high)
      function paint(quick) {
        screen(can, images[g.img], g, quick, marks)
      }
      if (fast === true) {
        frame = requestAnimationFrame(() => paint(true))
        high = setTimeout(() => paint(false), 115)
      } else paint(false)
    }
    $('#cmU').oninput = (e) => {
      g.p.u = +e.target.value
      draw(true)
    }
    $('#cmA').oninput = (e) => {
      g.p.a = +e.target.value
      draw(true)
    }
    function drag(x) {
      g.p.u = lim(Math.round((((x - 54) * g.p.s) / 892) * 4) / 4, 14, 40)
      draw(true)
    }
    bindDrag($('#cmRail'), drag, drag, draw)
    function reveal() {
      const q = examine(g),
        r = grading(g, album)
      const d = panel(
        '放映筆記',
        `<div class="rProse"><p>${txt(r.hint)}</p>
  <section><h3>薄透鏡公式</h3><p>1 / f = 1 / u + 1 / v</p><p>物距 u 是燈片至透鏡的距離。像距 v 是透鏡到清晰實像的距離。調整鏡片，令像距等於鏡片至光屏的距離。</p></section>
  <details><summary>核對本次數據</summary><p>計算像距　${q.target.toFixed(2)} cm<br>鏡片至光屏　${q.d} cm<br>鏡片的相對通光面積　${(q.light * 100).toFixed(1)}%<br>以直徑 4 cm、沒有遮擋為 100%。</p></details></div>`,
        fire('@close', '繼續調整', 'Focus', 'rMain'),
      )
    }
    function picture() {
      const d = panel(
        '銀幕上的像',
        `<canvas width="1200" height="800" class="cmStill"></canvas><p class="rDesc">${stock[g.img]}　/　${g.flip ? '燈片倒放' : '燈片正放'}　/　物距 ${g.p.u} cm　/　口徑 ${g.p.a} cm</p>`,
        fire('image', '下載這一格', 'Download', 'rMain'),
        'wide4',
      )
      screen($('canvas', d), images[g.img], g, false, marks)
    }
    function capture() {
      const flash = $('#cmLight')
      if (!matchMedia('(prefers-reduced-motion: reduce)').matches)
        flash.animate([{ opacity: 0.7 }, { opacity: 0 }], { duration: 220 })
      album.push(structuredClone(g))
      if (album.length > 12) album.shift()
      draw()
      if (gradeDone() && g.k && pairs(g, album).includes(album.at(-1))) showAlbum(true)
      else
        say(
          '已拍下第 ' + album.length + ' 格。' + (album.length === 12 ? '下一張相片將取代最早的一張。' : ''),
        )
    }
    function gradeDone() {
      return grading(g, album).captured
    }
    function overlay(d, list) {
      const area = $('.cmScan', d)
      if (!area) return
      const [left, right] = list,
        scene = $('.cmCut', d)
      const leftImage = paper(1200, 800).canvas,
        rightImage = paper(1200, 800).canvas
      screen(leftImage, images[left.img], left)
      screen(rightImage, images[right.img], right)
      // Keep the two photographs registered on the same screen. Never stretch
      // them independently as the student slides the divider.
      const c = scene.getContext('2d'),
        slider = $('#cmReveal', d)
      const describe = (a) => (g.k === 2 ? (a.p.mask ? '半遮' : '全開') : '物距 ' + a.p.u + ' cm')
      function reveal(percent) {
        const t = lim(Math.round(percent), 0, 100),
          x = 9.6 * t
        slider.value = t
        slider.setAttribute(
          'aria-valuetext',
          describe(left) + '佔 ' + t + '%，' + describe(right) + '佔 ' + (100 - t) + '%',
        )
        c.drawImage(rightImage, 60, 40, 1080, 720, 0, 0, 960, 640)
        if (t) c.drawImage(leftImage, 60, 40, (1080 * t) / 100, 720, 0, 0, x, 640)
        if (t && t < 100) {
          rect(c, x - 3, 0, 6, 640, 0, '#14293982')
          rect(c, x - 1.4, 0, 2.8, 640, 0, '#fff9e1')
          rect(c, x - 35, 292, 70, 56, 28, '#060f23ca')
          label(c, '↔', x, 320, 34, '#fffecf', 'center')
        }
      }
      slider.oninput = () => reveal(+slider.value)
      const drag = (x) => reveal(x / 9.6)
      bindDrag(scene, drag, drag, () => {})
      reveal(50)
    }
    function scanMarkup(list) {
      const sizes = list.map((q) => examine(q).height.toFixed(2))
      const key = g.k === 2
      const title = key ? '全開與半遮' : '兩個清晰鏡位'
      const sides = key ? ['全開', '半遮'] : list.map((v) => '物距 ' + v.p.u + ' cm')
      const hint = key
        ? '通光面積減半，兩張相片的實像都高 ' + sizes[0] + ' cm。畫面明暗僅作示意。'
        : '兩幅實像的高度分別為 ' + sizes[0] + ' cm 和 ' + sizes[1] + ' cm。比較兩者跟原來 2 cm 燈片的比例。'
      return `<section class="cmScan"><div class="cmPairHead"><b>${sides[0]}</b><span>拖動分界線</span><b>${sides[1]}</b></div>
   <canvas width="960" height="640" class="cmCut" aria-label="${title}的同尺疊圖。${hint}"></canvas>
   <input type="range" id="cmReveal" min="0" max="100" value="50" aria-label="兩張影像的分界線">
   <div>${key && guess ? '剛才的預測是「' + txt(guess) + '」。' : ''}${hint}</div></section>`
    }
    function showAlbum(short = false) {
      if (!album.length) return say('請先按快門拍下影像。')
      const d = panel(
        '放映相簿',
        '',
        fire('pool', '全部相片', 'Images') + fire('exportAlbum', '下載對照圖', 'Download', 'rMain'),
        'wide4',
      )
      function build() {
        let list = short ? pairs(g, album) : album
        if (!list.length) {
          short = false
          list = album
        }
        $('.dBody', d).innerHTML =
          `<div class="rStack">${gradeDone() ? '<h3>' + txt(grading(g, album).hint) + '</h3>' : ''}
    ${short ? scanMarkup(list) : `<p>最多保留最近十二格。按下相片可取回當時的鏡位和燈片。</p>${gradeDone() && g.k ? fire('scan', '疊圖比較', 'Layers') : ''}`}
    <div class="cmAlbum${short ? ' isComparing' : ''}">${list
      .map((photo, i) => {
        const q = examine(photo)
        return `<div><button data-do="take:${i}" aria-label="取回第 ${album.indexOf(photo) + 1} 格"><canvas width="720" height="480"></canvas></button>
     <b>${album.indexOf(photo) + 1}　${stock[photo.img]}　${photo.p.mask ? '半遮' : '全開'}　${q.sharp ? '清晰 · 高 ' + q.height.toFixed(2) + ' cm' : '未對焦'}</b>
     <p>物距 ${photo.p.u} cm　鏡至屏 ${q.d} cm　口徑 ${photo.p.a} cm</p>
     <div class="rBetween">${fire('one:' + i, '下載', '', 'rSm') + fire('drop:' + i, '移除', '', 'rSm')}</div></div>`
      })
      .join('')}</div>
    ${
      short && list.length === 2
        ? `<section class="cmScore"><strong>同一聲鐘響，先有聲還是先換鏡？</strong>
     <p>用這兩幅像製作八秒短片。兩版都在第 4 秒換鏡，只有鐘響的時間不同。</p>
     <div class="rButtons">${together() ? fire('cmPass', '送到 012 配樂', 'Send', 'rMain') : ''}${fire('cmProject', '下載配樂工程', 'Film')}</div>
     <small>只保留兩幅投影畫面。請先確認你有權使用這些圖像。</small>
     <p id="cmMsg" role="status"></p></section>`
        : ''
    }
   </div>`
        if (short) overlay(d, list)
        for (const k of ['cmProject', 'cmPass']) {
          const b = $('[data-do=' + k + ']', d)
          if (!b) continue
          b.onclick = async () => {
            if (b.disabled) return
            b.disabled = true
            const note = $('#cmMsg', d)
            const sources = images.slice(),
              frames = structuredClone(list)
            const make = () => lightStory(sources, frames)
            try {
              if (k === 'cmPass') {
                await passOn('light', make)
                note.textContent = '已送到聲畫實驗室。'
              } else {
                download('011-換鏡的一刻.dd365', await make())
                note.textContent = '在 012 的剪輯室讀取工程，然後按「配樂」。'
              }
            } catch (e) {
              note.textContent = e.message
            } finally {
              b.disabled = false
            }
          }
        }
        if ($('[data-do=scan]', d))
          $('[data-do=scan]', d).onclick = () => {
            short = true
            build()
          }
        $$('.cmAlbum canvas', d).forEach((can, i) => {
          const a = list[i]
          screen(can, images[a.img], a)
          can.parentElement.onclick = () => {
            g = structuredClone(a)
            d.close()
            draw()
          }
          $('[data-do="one:' + i + '"]', d).onclick = () => still(a)
          $('[data-do="drop:' + i + '"]', d).onclick = () => {
            album.splice(album.indexOf(a), 1)
            draw()
            if (album.length) build()
            else d.close()
          }
        })
        $('[data-do=exportAlbum]', d).onclick = () => png('放映對照圖', contact(images, list))
        $('[data-do=pool]', d).hidden = !short
        $('[data-do=pool]', d).onclick = () => {
          short = false
          build()
        }
      }
      build()
    }
    function still(v) {
      const shot = paper(1620, 1080).canvas
      screen(shot, images[v.img], v)
      png(stock[v.img] + '-放映', shot)
    }
    function install(o, name) {
      const c = paper(1080, 720)
      rect(c, 0, 0, 1080, 720, 0, '#050608')
      const z = Math.min(1080 / o.width, 720 / o.height)
      c.drawImage(o, (1080 - o.width * z) / 2, (720 - o.height * z) / 2, o.width * z, o.height * z)
      album = album.filter((a) => a.img !== 4)
      images[4] = c.canvas
      g.img = 4
      stock[4] = name
      gallery()
      draw()
    }
    async function local(f) {
      if (!isPhoto(f)) throw Error('請使用 PNG、JPEG、AVIF 或 WebP 圖片。')
      const key = ++picSeq,
        url = URL.createObjectURL(f)
      try {
        const o = await loadImg(url)
        if (key !== picSeq) return
        if (!o.width || o.width * o.height > 32000000) throw Error('請選用較小的相片。')
        install(o, labels[4])
      } finally {
        URL.revokeObjectURL(url)
      }
    }
    function own() {
      const d = panel(
        '製作相片燈片',
        `<div class="rProse"><p>選用獲准使用的圖像。相片只在本機顯示，下載的相片及對照圖會保留畫面。請勿使用有個人資料的照片。</p><p>${images[4] ? '更換時會移除相簿內用舊相片拍攝的影像。請先下載。' : '相片等比例縮放，不足的位置會留黑邊。'}</p></div>`,
        fire('@close', '取消') + fire('selectPhoto', '選擇相片', 'ImagePlus', 'rMain'),
      )
      $('[data-do=selectPhoto]', d).onclick = () => {
        d.close()
        getFile('image/png,image/jpeg,image/webp,image/avif', local, 16000000)
      }
    }
    function cover() {
      if (!g.p.mask && g.k === 2 && !guess) {
        const d = panel(
          '先預測，再遮鏡',
          `<div class="rStack"><p>保持鏡片和光屏位置不變，遮去透鏡上半部後，你認為畫面會怎樣改變？</p>${['上半幅消失', '下半幅消失', '完整但變暗', '完全看不見'].map((a, i) => fire('prediction:' + i, a)).join('')}</div>`,
        )
        $$('[data-do^="prediction:"]', d).forEach(
          (b) =>
            (b.onclick = () => {
              guess = b.textContent
              g.p.mask = true
              d.close()
              draw()
              say('你的預測是「' + guess + '」。按快門後比較。')
            }),
        )
      } else {
        g.p.mask = !g.p.mask
        draw()
      }
    }
    function continueBench() {
      const { shape } = api.read()
      api.lab()
      api.write({
        p: g.p,
        book: album.filter((a) => a.p.id === g.p.id).map((a) => ({ ...a.p, shape })),
        shape,
      })
    }
    const actions = {
      jog(k) {
        g.p.u = lim(g.p.u + (+k ? 0.25 : -0.25), 14, 40)
        draw()
      },
      job(k) {
        g = reel(+k)
        guess = ''
        draw()
      },
      stock(k) {
        g.img = +k
        draw()
      },
      local: own,
      cover,
      mark() {
        marks = !marks
        draw()
      },
      flip() {
        g.flip = !g.flip
        draw()
      },
      shoot: () => ready.then(capture),
      zoom: () => ready.then(picture),
      image: () => still(g),
      compare: () => showAlbum(false),
      hint: reveal,
    }
    return {
      actions,
      enter() {
        draw()
      },
      files: () => [
        ['銀幕照片', 'PNG · 只輸出投影畫面，供加入聲畫實驗室', 'Image', () => still(g)],
        album.length && ['放映相簿', '還原鏡位、下載對照圖', 'GalleryHorizontalEnd', () => showAlbum()],
        ['帶到光具座', '保留鏡位、光屏及口徑，改用原有燈片驗證光線', 'Focus', continueBench],
        [
          '儲存放映設定',
          'JSON · 不含自選相片及其相簿紀錄',
          'Save',
          () =>
            dataFile(
              id,
              { g: g.img === 4 ? { ...g, img: 0 } : g, album: album.filter((a) => a.img !== 4) },
              '放映室設定',
            ),
        ],
        [
          '開啟放映設定',
          '取代目前鏡位及相簿',
          'FolderOpen',
          () =>
            readFile(
              id,
              (x) =>
                Array.isArray(x?.album) &&
                x.album.length <= 12 &&
                [x.g, ...x.album].every((z) => validReel(z) && z.img !== 4),
              (v) => {
                g = v.g
                album = v.album
                guess = ''
                draw()
              },
            ),
        ],
      ],
    }
  })
}
