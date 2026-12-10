import * as THREE from 'three'

type P = (c: CanvasRenderingContext2D, x: number, y: number) => void

const rr = (c: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) => {
  c.beginPath()
  c.roundRect(x, y, w, h, r)
}

const glyphs: P[] = [
  // grocery basket
  (c, x, y) => { c.beginPath(); c.moveTo(x - 24, y - 2); c.lineTo(x + 24, y - 2); c.lineTo(x + 18, y + 20); c.lineTo(x - 18, y + 20); c.closePath(); c.stroke(); c.beginPath(); c.arc(x, y - 2, 14, Math.PI, 0); c.stroke() },
  // shop bag
  (c, x, y) => { rr(c, x - 22, y - 12, 44, 38, 8); c.stroke(); c.beginPath(); c.arc(x, y - 12, 13, Math.PI, 0); c.stroke() },
  // food plate
  (c, x, y) => { c.beginPath(); c.arc(x, y + 2, 22, 0, Math.PI * 2); c.stroke(); c.beginPath(); c.arc(x, y + 2, 10, 0, Math.PI * 2); c.stroke() },
  // wrench
  (c, x, y) => { c.beginPath(); c.moveTo(x - 20, y + 22); c.lineTo(x + 8, y - 6); c.stroke(); c.beginPath(); c.arc(x + 14, y - 14, 13, 0.6, Math.PI * 2 - 0.9); c.stroke() },
  // rental box
  (c, x, y) => { rr(c, x - 22, y - 16, 44, 36, 7); c.stroke(); c.beginPath(); c.moveTo(x - 22, y - 2); c.lineTo(x + 22, y - 2); c.stroke(); c.beginPath(); c.moveTo(x, y - 2); c.lineTo(x, y + 20); c.stroke() },
  // daily bottle / carton
  (c, x, y) => { rr(c, x - 14, y - 8, 28, 32, 6); c.stroke(); c.beginPath(); c.moveTo(x - 10, y - 8); c.lineTo(x - 6, y - 18); c.lineTo(x + 6, y - 18); c.lineTo(x + 10, y - 8); c.stroke() },
]

const cats = [
  { l: 'Grocery', c: '#12b886' }, { l: 'Shop', c: '#1f5cff' }, { l: 'Food', c: '#ff7a00' },
  { l: 'Services', c: '#0f9bd8' }, { l: 'Rent', c: '#e0475b' }, { l: 'Daily', c: '#0ca678' },
]

export function drawAppScreen(canvas: HTMLCanvasElement) {
  const w = canvas.width, h = canvas.height
  const c = canvas.getContext('2d')!
  c.clearRect(0, 0, w, h)
  c.save()
  rr(c, 0, 0, w, h, 64)
  c.clip()
  c.fillStyle = '#f3f7ff'
  c.fillRect(0, 0, w, h)

  // header
  const g = c.createLinearGradient(0, 0, w, 420)
  g.addColorStop(0, '#0a2a75')
  g.addColorStop(1, '#1f5cff')
  c.fillStyle = g
  c.beginPath(); c.roundRect(0, 0, w, 400, [0, 0, 52, 52]); c.fill()

  c.fillStyle = '#000'
  rr(c, w / 2 - 70, 26, 140, 40, 20); c.fill()

  c.textBaseline = 'alphabetic'
  c.font = '800 46px "Sora Variable", Sora, sans-serif'
  c.fillStyle = '#fff'
  c.fillText('Apna', 44, 140)
  const aw = c.measureText('Apna').width
  c.fillStyle = '#ff9a3d'
  c.fillText('zo', 44 + aw, 140)

  c.font = '500 26px "Inter Variable", Inter, sans-serif'
  c.fillStyle = 'rgba(255,255,255,.85)'
  c.textAlign = 'right'
  c.fillText('Rourkela', w - 44, 134)
  c.textAlign = 'left'

  // search
  c.fillStyle = '#fff'
  rr(c, 36, 190, w - 72, 84, 30); c.fill()
  c.strokeStyle = '#5a6785'; c.lineWidth = 5
  c.beginPath(); c.arc(84, 230, 14, 0, 7); c.stroke()
  c.beginPath(); c.moveTo(95, 241); c.lineTo(106, 252); c.stroke()
  c.fillStyle = '#7b87a3'
  c.font = '500 28px "Inter Variable", Inter, sans-serif'
  c.fillText('Search groceries, food, services', 128, 242)

  c.fillStyle = '#fff'
  c.font = '700 26px "Sora Variable", Sora, sans-serif'
  c.fillText('Your everyday world', 44, 346)

  // category grid
  const tw = (w - 72 - 2 * 20) / 3
  cats.forEach((cat, i) => {
    const col = i % 3, row = Math.floor(i / 3)
    const x = 36 + col * (tw + 20), y = 440 + row * (tw + 62)
    c.fillStyle = '#fff'
    rr(c, x, y, tw, tw + 44, 30); c.fill()
    c.fillStyle = cat.c
    c.beginPath(); c.arc(x + tw / 2, y + tw / 2 - 6, 50, 0, 7); c.fill()
    c.strokeStyle = '#fff'; c.fillStyle = '#fff'; c.lineWidth = 5.5; c.lineCap = 'round'; c.lineJoin = 'round'
    glyphs[i](c, x + tw / 2, y + tw / 2 - 6)
    c.fillStyle = '#0f1a33'
    c.font = '600 26px "Sora Variable", Sora, sans-serif'
    c.textAlign = 'center'
    c.fillText(cat.l, x + tw / 2, y + tw + 24)
    c.textAlign = 'left'
  })

  // banner
  const by = 440 + 2 * (tw + 62) + 6
  const bg = c.createLinearGradient(36, by, w - 36, by + 190)
  bg.addColorStop(0, '#0a1f52'); bg.addColorStop(1, '#0f43b3')
  c.fillStyle = bg
  rr(c, 36, by, w - 72, 190, 34); c.fill()
  c.fillStyle = '#ff7a00'
  rr(c, 64, by + 30, 190, 40, 20); c.fill()
  c.fillStyle = '#fff'
  c.font = '700 22px "Sora Variable", Sora, sans-serif'
  c.fillText('Launching soon', 88, by + 57)
  c.font = '700 36px "Sora Variable", Sora, sans-serif'
  c.fillText('Five services,', 64, by + 120)
  c.fillText('one app.', 64, by + 164)
  c.fillStyle = 'rgba(255,255,255,.14)'
  c.beginPath(); c.arc(w - 120, by + 95, 70, 0, 7); c.fill()
  c.beginPath(); c.arc(w - 80, by + 150, 40, 0, 7); c.fill()

  // tab bar
  c.fillStyle = '#fff'
  c.fillRect(0, h - 120, w, 120)
  ;['#1f5cff', '#c3cbe0', '#c3cbe0', '#c3cbe0'].forEach((col, i) => {
    c.fillStyle = col
    c.beginPath(); c.arc(w / 8 + (i * w) / 4 + 0, h - 70, 16, 0, 7); c.fill()
  })
  c.restore()
}

export function makeScreenTexture() {
  const canvas = document.createElement('canvas')
  canvas.width = 540
  canvas.height = 1170
  drawAppScreen(canvas)
  const tex = new THREE.CanvasTexture(canvas)
  tex.colorSpace = THREE.SRGBColorSpace
  tex.anisotropy = 8
  const redraw = () => { drawAppScreen(canvas); tex.needsUpdate = true }
  document.fonts?.ready.then(redraw)
  document.fonts?.load('800 46px "Sora Variable"').then(redraw).catch(() => {})
  return { tex, redraw }
}
