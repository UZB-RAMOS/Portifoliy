import { KITS, PITCHES, type KitId, type PitchId } from './formations'

/**
 * Maydon chiziqlari SVG path matni sifatida: bir xil matn ham <path d>, ham Canvas'dagi Path2D uchun ishlatiladi.
 * Haqiqiy o'lchamlar (68 × 105 m) berilgan to'rtburchakka cho'ziladi.
 */
export function pitchLines(x0: number, y0: number, w: number, h: number) {
  const sx = w / 68
  const sy = h / 105
  const cx = x0 + w / 2
  const f = (n: number) => n.toFixed(1)
  const rect = (x: number, y: number, rw: number, rh: number) => `M${f(x)} ${f(y)}h${f(rw)}v${f(rh)}h${f(-rw)}Z`
  const ellipse = (ex: number, ey: number, rx: number, ry: number) =>
    `M${f(ex - rx)} ${f(ey)}A${f(rx)} ${f(ry)} 0 1 0 ${f(ex + rx)} ${f(ey)}A${f(rx)} ${f(ry)} 0 1 0 ${f(ex - rx)} ${f(ey)}`

  const boxW = 40.32 * sx
  const boxD = 16.5 * sy
  const goalW = 18.32 * sx
  const goalD = 5.5 * sy
  const r = 9.15
  const dx = Math.sqrt(r * r - 5.5 * 5.5) * sx

  const d = [
    rect(x0, y0, w, h),
    `M${f(x0)} ${f(y0 + h / 2)}h${f(w)}`,
    ellipse(cx, y0 + h / 2, r * sx, r * sy),
    // Yuqori (raqib) jarima maydoni
    rect(cx - boxW / 2, y0, boxW, boxD),
    rect(cx - goalW / 2, y0, goalW, goalD),
    `M${f(cx - dx)} ${f(y0 + boxD)}A${f(r * sx)} ${f(r * sy)} 0 0 0 ${f(cx + dx)} ${f(y0 + boxD)}`,
    // Pastki (o'zimizning) jarima maydoni
    rect(cx - boxW / 2, y0 + h - boxD, boxW, boxD),
    rect(cx - goalW / 2, y0 + h - goalD, goalW, goalD),
    `M${f(cx - dx)} ${f(y0 + h - boxD)}A${f(r * sx)} ${f(r * sy)} 0 0 1 ${f(cx + dx)} ${f(y0 + h - boxD)}`,
  ].join('')

  const spots = [
    { x: cx, y: y0 + h / 2 },
    { x: cx, y: y0 + 11 * sy },
    { x: cx, y: y0 + h - 11 * sy },
  ]
  return { d, spots, stripes: 12 }
}

export interface PosterPlayer {
  num: string
  name: string
  role: string
  x: number
  y: number
}

export interface PosterInput {
  title: string
  subtitle: string
  players: PosterPlayer[]
  kit: KitId
  pitch: PitchId
}

const FONT = '"Manrope Variable", "Manrope", "Segoe UI", system-ui, sans-serif'

function fitText(ctx: CanvasRenderingContext2D, text: string, maxWidth: number, weight: number, size: number) {
  let s = size
  ctx.font = `${weight} ${s}px ${FONT}`
  while (s > 12 && ctx.measureText(text).width > maxWidth) {
    s -= 1
    ctx.font = `${weight} ${s}px ${FONT}`
  }
  return s
}

/** Tarkibni katta PNG uchun Canvas'ga chizish */
export async function renderPoster(input: PosterInput, width: number, height: number): Promise<Blob> {
  await Promise.all([document.fonts.load(`800 64px ${FONT}`), document.fonts.load(`600 30px ${FONT}`)]).catch(() => undefined)

  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const ctx = canvas.getContext('2d')
  if (!ctx) throw new Error('Canvas 2D mavjud emas')

  const kit = KITS[input.kit]
  const pitch = PITCHES[input.pitch]
  const tall = height / width > 1.5

  // Fon
  ctx.fillStyle = '#0e1013'
  ctx.fillRect(0, 0, width, height)
  const glow = ctx.createRadialGradient(width / 2, 0, 0, width / 2, 0, width)
  glow.addColorStop(0, 'rgba(143,161,179,0.18)')
  glow.addColorStop(1, 'rgba(143,161,179,0)')
  ctx.fillStyle = glow
  ctx.fillRect(0, 0, width, height)

  // Sarlavha
  const headerTop = tall ? 150 : 70
  ctx.textAlign = 'center'
  ctx.textBaseline = 'alphabetic'
  ctx.fillStyle = '#f2f4f7'
  fitText(ctx, input.title, width - 140, 800, tall ? 78 : 64)
  ctx.fillText(input.title, width / 2, headerTop + (tall ? 78 : 64))
  ctx.fillStyle = '#8fa1b3'
  fitText(ctx, input.subtitle, width - 160, 600, tall ? 36 : 30)
  ctx.fillText(input.subtitle, width / 2, headerTop + (tall ? 78 : 64) + (tall ? 58 : 48))

  // Maydon
  const top = headerTop + (tall ? 200 : 150)
  const bottomPad = tall ? 150 : 60
  const ph = height - top - bottomPad
  const pw = Math.min(width - 120, ph * (tall ? 0.62 : 0.7))
  const px = (width - pw) / 2
  const py = top
  const radius = 28

  ctx.save()
  ctx.beginPath()
  ctx.roundRect(px - 18, py - 18, pw + 36, ph + 36, radius)
  ctx.fillStyle = pitch.bg
  ctx.fill()
  ctx.clip()
  const lines = pitchLines(px, py, pw, ph)
  for (let i = 0; i < lines.stripes; i++) {
    ctx.fillStyle = i % 2 ? pitch.a : pitch.b
    ctx.fillRect(px - 18, py + (ph / lines.stripes) * i, pw + 36, ph / lines.stripes + 1)
  }
  ctx.restore()

  ctx.strokeStyle = pitch.line
  ctx.lineWidth = 4
  ctx.stroke(new Path2D(lines.d))
  ctx.fillStyle = pitch.line
  for (const s of lines.spots) {
    ctx.beginPath()
    ctx.arc(s.x, s.y, 5, 0, Math.PI * 2)
    ctx.fill()
  }

  // O'yinchilar
  const r = Math.round(pw * 0.058)
  for (const p of input.players) {
    const x = px + (p.x / 100) * pw
    const y = py + (p.y / 100) * ph
    ctx.save()
    ctx.shadowColor = 'rgba(0,0,0,0.45)'
    ctx.shadowBlur = 18
    ctx.shadowOffsetY = 6
    ctx.beginPath()
    ctx.arc(x, y, r, 0, Math.PI * 2)
    ctx.fillStyle = kit.fill
    ctx.fill()
    ctx.restore()
    ctx.lineWidth = 4
    ctx.strokeStyle = kit.ring
    ctx.beginPath()
    ctx.arc(x, y, r, 0, Math.PI * 2)
    ctx.stroke()

    ctx.fillStyle = kit.text
    ctx.textBaseline = 'middle'
    fitText(ctx, p.num || p.role, r * 1.6, 800, Math.round(r * (p.num ? 0.95 : 0.62)))
    ctx.fillText(p.num || p.role, x, y + 2)

    const label = p.name || (p.num ? p.role : '')
    if (label) {
      const size = fitText(ctx, label, r * 4.2, 700, Math.round(r * 0.5))
      const tw = ctx.measureText(label).width
      const ly = y + r + size * 0.95
      ctx.fillStyle = 'rgba(14,16,19,0.82)'
      ctx.beginPath()
      ctx.roundRect(x - tw / 2 - 12, ly - size * 0.75, tw + 24, size * 1.5, size * 0.75)
      ctx.fill()
      ctx.fillStyle = '#f2f4f7'
      ctx.fillText(label, x, ly + 1)
    }
    ctx.textBaseline = 'alphabetic'
  }

  return new Promise((resolve, reject) => canvas.toBlob((b) => (b ? resolve(b) : reject(new Error('PNG yaratilmadi'))), 'image/png'))
}
