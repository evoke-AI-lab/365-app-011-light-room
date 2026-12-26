import * as T from 'three'
import { studio, paint, fitCamera, ink, v3, atScreen, glow, rad, rng, studioLights } from './workshop.js'
import { grad, clamp, rect, label, dot, line, prepare } from '../ui.js'
import { pupilAt, analyse } from './optics.js'
import { arrow } from './light.js'
const W = 1000,
  Y = 0,
  stretch = 2
// Extruded equipment is enlarged across the axis to make aperture, blockers
// and blur visible on a phone. All intersections still use centimetres.
export function opticalScene(repaint) {
  const s = studio(1750, 900, { shadows: false, repaint })
  if (!s) return
  const { box, ball, tube, rod, torus, pane, scene, group, batch, put } = s
  const camera = new T.OrthographicCamera(-36, 36, 18.36, -18.36, 0.1, 280)
  studioLights(scene, 1.55)
  const metal = (color, metalness = 0.81, roughness = 0.31) =>
    new T.MeshStandardMaterial({ color, metalness, roughness })
  const chrome = metal('#b9d4e2', 0.86, 0.21),
    charcoal = metal('#354659'),
    rubber = metal('#172232', 0.29, 0.64),
    wood = metal('#cba169', 0.78, 0.25),
    black = metal('#122335', 0.48, 0.32)
  const sea = ink('#5af8e6'),
    amber = ink('#ffbd5f'),
    teal = metal('#25857e'),
    copper = metal('#bc7738'),
    white = ink('#dbedee')
  const { key } = s.lights(0xb8d6ec, 0x5c7292, 1.3, 1.8)
  key.position.set(-17, 32, 14)
  const rim = new T.DirectionalLight(0x70d3ff, 2.6)
  rim.position.set(4, 6, -11)
  scene.add(rim)
  const rail = group()
  const mat = paint(512, 512, (c, w, h) => {
    c.fillStyle = '#1e3144'
    c.fillRect(0, 0, w, h)
    for (let x = 32; x < w; x += 64)
      for (let y = 32; y < h; y += 64) {
        dot(c, x, y + 1, 5, '#6c8495')
        dot(c, x, y - 1, 5, '#0a1e33')
      }
  }).tex
  mat.wrapS = mat.wrapT = T.RepeatWrapping
  const table = pane(scene, mat, 26, -12.19, 0, 255, 286, true)
  table.rotation.x = -Math.PI / 2
  table.material.transparent = false
  table.material.metalness = 0.22
  table.material.color.set('#39536b')
  table.material.roughness = 0.94
  mat.repeat.set(13, 14)
  const shade = paint(1000, 196, (c, w, h) => {
    const gd = c.createLinearGradient(0, 0, 0, h)
    gd.addColorStop(0, '#03071400')
    gd.addColorStop(0.48, '#030814cc')
    gd.addColorStop(0.75, '#03081483')
    gd.addColorStop(1, '#03081400')
    c.fillStyle = gd
    c.fillRect(0, 0, w, h)
    c.globalCompositeOperation = 'destination-in'
    const az = c.createLinearGradient(0, 0, w, 0)
    az.addColorStop(0, '#0000')
    az.addColorStop(0.065, '#000')
    az.addColorStop(0.93, '#000')
    az.addColorStop(1, '#0000')
    c.fillStyle = az
    c.fillRect(0, 0, w, h)
  }).tex
  const under = pane(scene, shade, 30, -12.145, 0, 75, 14)
  under.rotation.x = -Math.PI / 2
  under.renderOrder = -6
  box(rail, black, 30, -10.5, 0, 65, 1.8, 3.6, 0.21)
  for (const z of [-1.47, 1.47]) {
    box(rail, chrome, 30, -10.4, z, 64.6, 1.44, 0.37, 0.13)
    box(rail, rubber, 30, -10.12, z + Math.sign(z) * 0.2, 64, 0.12, 0.06)
    rod(rail, chrome, v3(-2, -9.41, z * 0.82), v3(62, -9.41, z * 0.82), 0.23, 18)
  }
  const scale = paint(2048, 144, (c, w, h) => {
    c.fillStyle = '#cbd5dc'
    c.fillRect(0, 0, w, h)
    for (let j = 0; j <= 240; j++) {
      const x = 64 + j * 8
      c.fillStyle = '#172839'
      c.fillRect(x, 0, j % 4 ? 1 : 3, j % 20 ? (j % 4 ? 17 : 30) : 52)
      if (j % 20 === 0) label(c, j / 4, x, 91, 50, '#182331', 'center', 650)
    }
  }).tex
  pane(rail, scale, 30, -10.46, 1.901, 64, 1.74, true)
  for (const x of [-0.75, 60.75]) {
    box(rail, rubber, x, -11.49, 0, 4, 1.34, 6.5, 0.3)
    for (const z of [-2.58, 2.58]) tube(rail, chrome, x, -10.79, z, 0.31, 0.12)
  }
  batch(rail)
  function slider(col, top, wide = 3.4) {
    const a = group()
    box(a, charcoal, 0, -9.03, 0, wide, 1.06, 5, 0.15)
    box(a, black, 0, -9.43, 2.58, wide - 0.24, 1.63, 0.74, 0.19)
    box(a, col, 0, -9.06, 2.98, wide - 0.55, 0.37, 0.04)
    box(a, col, 0, -9.56, 2.99, 0.15, 1, 0.05)
    for (const x of [-1, 1]) {
      const bolt = tube(a, chrome, x * wide * 0.33, -9.55, 2.99, 0.17, 0.09, 0.17, 12)
      bolt.rotation.x = Math.PI * 0.5
    }
    tube(a, rubber, 0, -8.12, 0, 0.9, 0.97, 0.77)
    tube(a, chrome, 0, -8.45, 0, 0.96, 0.12)
    tube(a, chrome, 0, (top - 8.2) / 2, 0, 0.29, top + 8.2)
    tube(a, wood, 0, top - 0.29, 0, 0.44, 0.77)
    batch(a)
    return a
  }
  const source = slider(amber, -0.84)
  // Cold aluminium lamp with a luminous object surface facing the lens.
  box(source, rubber, -1.14, 1.98, 0, 2.3, 6.24, 4.33, 0.4)
  for (let j = 0; j < 6; j++) box(source, chrome, -1.92 + j * 0.31, 2.07, 0, 0.105, 5.98, 4.53, 0.04)
  box(source, wood, 0.07, 2.02, 0, 0.28, 5.73, 4.15, 0.14)
  box(source, black, 0.26, 2, 0, 0.08, 5.29, 3.97)
  const emitter = paint(384, 512)
  const em = pane(source, emitter.tex, 0.32, 2, 0, 3.75, 5)
  em.rotation.y = Math.PI / 2
  // Window into the screen. Its centre is the axis, so an inverted F hangs below it.
  const screenStand = slider(amber, -7.5, 2.85),
    collector = group(screenStand, 0, -1.65, 0)
  box(collector, copper, 0.11, 0, 0, 0.64, 14.65, 13.27, 0.23)
  box(collector, rubber, -0.17, 0, 0, 0.33, 14.2, 12.73, 0.15)
  box(collector, chrome, 0.15, 7.33, 0, 0.54, 0.11, 12.5)
  const projection = paint(780, 840)
  const glass = pane(collector, projection.tex, -0.36, 0, 0, 12.26, 13.44)
  glass.rotation.y = -Math.PI * 0.5
  glass.material.transparent = false
  glass.material.depthWrite = true
  for (const y of [-6.86, 6.86]) for (const z of [-6.11, 6.11]) ball(collector, chrome, -0.29, y, z, 0.132)
  const optic = slider(sea, -6.1)
  const ring = group(optic)
  for (const [x, color, r, th] of [
    [0, charcoal, 6.36, 0.52],
    [-0.32, chrome, 6.31, 0.16],
    [0.32, chrome, 6.31, 0.16],
    [-0.53, teal, 6.06, 0.14],
    [-0.58, sea, 6.06, 0.068],
    [0.5, sea, 6.26, 0.055],
  ]) {
    const o = torus(ring, color, x, 0, 0, r, th, 96)
    o.rotation.y = Math.PI / 2
  }
  for (let i = 0; i < 48; i++) {
    const a = (i * 2 * Math.PI) / 48
    const tick = box(
      ring,
      i % 6 === 0 ? white : chrome,
      -0.57,
      Math.cos(a) * 6.39,
      Math.sin(a) * 6.39,
      0.09,
      i % 6 === 0 ? 0.32 : 0.18,
      0.055,
    )
    tick.rotation.x = a
  }
  batch(ring)
  // The iris closes from outside in. The outer barrel remains the same.
  const iris = new T.Mesh(
    new T.RingGeometry(4, 6.12, 80),
    new T.MeshStandardMaterial({ color: '#536471', roughness: 0.4, metalness: 0.74, side: T.DoubleSide }),
  )
  iris.position.x = -0.19
  iris.rotation.y = -Math.PI / 2
  optic.add(iris)
  const rim2 = torus(optic, sea, -0.24, 0, 0, 1, 0.012, 100)
  rim2.rotation.y = Math.PI / 2
  const window1 = new T.MeshPhysicalMaterial({
    color: '#52c6d6',
    roughness: 0.1,
    metalness: 0.16,
    transparent: true,
    opacity: 0.44,
    side: T.DoubleSide,
    depthWrite: false,
    clearcoat: 1,
    clearcoatRoughness: 0.12,
    specularIntensity: 1.6,
    envMapIntensity: 1.9,
  })
  const convex = ball(optic, window1, 0, 0, 0, 1, 1, 1, 30)
  const points = []
  for (let k = 0; k <= 34; k++) {
    const t = k / 34
    points.push(new T.Vector2(t, -(0.14 + 0.68 * t * t)))
  }
  for (let k = 34; k >= 0; k--) {
    const t = k / 34
    points.push(new T.Vector2(t, 0.14 + 0.68 * t * t))
  }
  const concave = put(new T.LatheGeometry(points, 72), window1, optic, 0, 0, 0)
  concave.rotation.z = Math.PI / 2
  const coverMesh = new T.Mesh(
    new T.CircleGeometry(1, 72, 0, Math.PI),
    new T.MeshStandardMaterial({ color: '#513b39', roughness: 0.69, side: T.DoubleSide }),
  )
  coverMesh.position.x = -1.01
  coverMesh.rotation.y = -Math.PI / 2
  optic.add(coverMesh)
  const coverEdge = box(optic, amber, -1.04, 0, 0, 0.06, 0.085, 2)
  const pivot = v3(30, -2.48, 0)
  let tilt = 0.205,
    yaw = -0.49,
    lastA = -1,
    painted = -1
  const rays = group()
  const rayMats = ['#ffda8a', '#ffecc3', '#ffca65', '#7cdeff'].map(
    (color, i) =>
      new T.MeshBasicMaterial({
        color,
        opacity: [0.76, 0.98, 0.52, 0.38][i],
        depthWrite: false,
        transparent: true,
        blending: T.AdditiveBlending,
      }),
  )
  const rayLines = [],
    up = v3(0, 1, 0)
  let count = 0
  function ray(a, b, tint = 0, width = 0.023) {
    let line = rayLines[count++]
    if (!line) {
      line = tube(rays, rayMats[tint], 0, 0, 0, 1, 1, 1, 5)
      rayLines.push(line)
    }
    const delta = b.clone().sub(a)
    line.material = rayMats[tint]
    line.scale.set(width, delta.length(), width)
    line.quaternion.setFromUnitVectors(up, delta.normalize())
    line.position.copy(a).lerp(b, 0.5)
    line.visible = true
  }
  const beamGeo = new T.BufferGeometry()
  const beamArray = new Float32Array(84 * 3 * 3 * 3)
  const beamAtt = new T.BufferAttribute(beamArray, 3)
  beamGeo.setAttribute('position', beamAtt)
  const mist = put(
    beamGeo,
    new T.MeshBasicMaterial({
      color: '#ffb240',
      opacity: 0.084,
      side: T.DoubleSide,
      depthWrite: false,
      transparent: true,
      blending: T.AdditiveBlending,
    }),
    rays,
    0,
    0,
    0,
  )
  mist.frustumCulled = false
  function trace(p) {
    count = 0
    let off = 0
    const obj = v3(0.32, 4, 0)
    const tri = (a, b, c) => {
      for (const v of [a, b, c]) {
        v.toArray(beamArray, off)
        off += 3
      }
    }
    const pts = (t, r = p.a / 2, src = 2) => {
      const z = Math.cos(t) * r,
        y = Math.sin(t) * r
      const [y2, z2] = pupilAt(p, p.s, y, z, src)
      return [v3(p.u, stretch * y, stretch * z), v3(p.s - 0.38, stretch * y2, stretch * z2)]
    }
    let prev
    for (let i = 0; i <= 72; i++) {
      const t = p.mask ? Math.PI + (i * Math.PI) / 72 : (i * Math.PI) / 36
      const [l, e] = pts(t)
      if (prev) {
        tri(obj, prev[0], l)
        tri(prev[0], prev[1], e)
        tri(prev[0], e, l)
      }
      prev = [l, e]
      if (i % (p.mask ? 12 : 6) === 0 && (p.mask || i < 72)) {
        ray(obj, l, 0, 0.027)
        ray(l, e, 0, 0.027)
      }
    }
    for (let j = -3; j <= (p.mask ? 0 : 3); j++) {
      const y = (j * p.a) / 6
      const [l, e] = pts(Math.PI / 2, y)
      ray(obj, l, j === 0 ? 1 : 2, 0.037)
      ray(l, e, j === 0 ? 1 : 2, 0.037)
    }
    beamGeo.setDrawRange(0, off / 3)
    beamAtt.needsUpdate = true
    for (let i = count; i < rayLines.length; i++) rayLines[i].visible = false
  }
  function draw(can, p, shape, small, proj) {
    const h = small ? 624 : 510,
      ctx = prepare(can, W, h, 1.75)
    if (s.canvas.height !== Math.round(h * 1.75)) s.renderer.setSize(1750, Math.round(h * 1.75), false)
    rect(ctx, 0, 0, W, h, 0, grad(ctx, 0, h, '#061827', '#0b293b', '#071724'))
    if (painted !== shape) {
      painted = shape
      const c = emitter.c
      c.clearRect(0, 0, 384, 512)
      arrow(c, 192, 459, 406, '#ffedaa', shape)
      emitter.tex.needsUpdate = true
    }
    const c = projection.c
    c.fillStyle = '#122837'
    c.fillRect(0, 0, 780, 840)
    // The separate front screen view auto-fits. Here we explicitly recenter it
    // around the physical optical axis and undo that zoom.
    const r = analyse(p),
      size = clamp(195 / Math.max(4, Math.abs((2 * (p.s - p.u)) / p.u) + r.blur), 5, 46)
    const scale = 840 / 6.72 / size
    const offset = 150 - (size * (p.s - p.u)) / p.u
    c.drawImage(proj, 390 - 260 * scale, 317 - offset * scale, 520 * scale, 300 * scale)
    projection.tex.needsUpdate = true
    screenStand.position.x = p.s
    optic.position.x = p.u
    if (lastA !== p.a) {
      iris.geometry.dispose()
      iris.geometry = new T.RingGeometry(p.a, 6.16, 92)
      lastA = p.a
      rim2.scale.setScalar(p.a)
      coverMesh.scale.setScalar(p.a)
      coverEdge.scale.z = p.a
    }
    coverMesh.visible = coverEdge.visible = !!p.mask
    convex.visible = p.f > 0
    concave.visible = p.f < 0
    convex.scale.set(0.27 + 7.3 / p.f, p.a, p.a)
    concave.scale.set(p.a, 1, p.a)
    trace(p)
    const right = 36.75 * Math.cos(yaw) + 7.75 * Math.abs(Math.sin(yaw))
    const tall = Math.max(17, (right * h) / W)
    Object.assign(camera, { left: -right, right, top: tall, bottom: -tall })
    fitCamera(camera, pivot, yaw, tilt, 115)
    if (!s.frame(camera, ctx, W, h)) return false
    const screen = (v) => atScreen(v, camera, W, h)
    const unit = screen(v3(1, 0, 0))[0] - screen(v3())[0]
    const center = (x) => screen(v3(x, 0, 0))
    const x0 = center(0)[0],
      x1 = center(p.u)[0],
      x2 = center(p.s)[0]
    const loc = screen(v3(0.36, 4, 0))
    glow(ctx, loc[0], loc[1], 72, '#ffbc5857')
    // A front-facing identification mark on the source makes the shape legible from behind.
    const obj = screen(v3(-0.5, 0, 0))
    arrow(ctx, obj[0], obj[1], 4 * unit, '#fff0a5', shape)
    if (r.sharp || r.blur < 1.25) {
      const dotAt = screen(v3(p.s - 0.41, 2 * pupilAt(p, p.s, 0)[0], 0))
      glow(ctx, dotAt[0], dotAt[1], 45, '#fff09d4d')
    }
    const old = ctx.globalCompositeOperation
    ctx.globalCompositeOperation = 'source-over'
    rect(ctx, 0, 0, W, h * 0.24, 0, grad(ctx, 0, h * 0.24, '#041523f5', '#05162200'))
    rect(ctx, 0, h * 0.86, W, h * 0.14, 0, grad(ctx, h * 0.86, h * 0.14, '#04152100', '#051622b3'))
    ctx.globalCompositeOperation = old
    const n = small ? 26 : 18
    function tag(x, y, text, color) {
      const w = text.length * n * 0.7 + 29
      x = clamp(x, w / 2 + 16, W - w / 2 - 16)
      rect(ctx, x - w * 0.5, y - n, w, 2 * n, 9, '#071620da')
      label(ctx, text, x, y + 1, n, color, 'center', 650, w - 10)
    }
    let dy = small ? 129 : 91
    const f = (p.f > 0 ? '+' : '') + p.f + ' cm'
    tag(x1, dy, f, '#6cf4db')
    if (Math.abs(x2 - x1) > 154) tag(x2, dy - 5, '光屏', '#ffd778')
    if (Math.abs(x1 - x0) > 132) tag(x0, dy, '2 cm', '#ffe3a4')
    if (p.mask) tag(x1, dy + 2.19 * n, '上半遮光', '#ffd3b0')
    const tick = h - (small ? 39 : 22)
    for (const t of [0, p.u, p.s]) {
      const marker = screen(v3(t, -9.4, 3.28))
      const x = marker[0],
        val = t + '',
        color = t === p.u ? '#81ffe1' : '#ffdb95'
      if ((t === 0 && p.u < 6) || (t === p.s && p.s - p.u < 7)) continue
      line(
        ctx,
        [
          [x, Math.min(tick - 23, marker[1] + 11)],
          [x, tick - 20],
        ],
        color,
        1.5,
      )
      label(ctx, val, x, tick, n, color, 'center', 650)
    }
    return { x1, x2, x0, h, unit }
  }
  return {
    draw,
    reset() {
      tilt = 0.205
      yaw = -0.49
    },
    orbit(dx, dy) {
      yaw = clamp(yaw - dx * 1.8, -1.01, 0.13)
      tilt = clamp(tilt + dy * 0.97, 0.03, 0.465)
    },
  }
}
