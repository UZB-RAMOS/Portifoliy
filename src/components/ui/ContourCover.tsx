import { memo, useMemo } from 'react'
import type { IconName } from '../../content/types'
import { Icon } from './icons'

/** Deterministik tasodifiy sonlar (bir xil seed — bir xil rasm). */
function mulberry32(seed: number) {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const W = 640
const H = 400

/**
 * Loyiha muqovasi: hero'dagi chuqurlik skaneri bilan bir xil "kontur" tili.
 * Bu skrinshot emas — loyihaning haqiqiy rasmi bo'lmaganda ishlatiladigan bezak.
 */
export const ContourCover = memo(function ContourCover({ seed, icon }: { seed: number; icon: IconName }) {
  const { paths, cx, cy } = useMemo(() => {
    const rnd = mulberry32(seed)
    const cx = W * (0.55 + rnd() * 0.3)
    const cy = H * (0.3 + rnd() * 0.4)
    const harmonics = [2, 3, 5].map((k) => ({ k, amp: (0.05 + rnd() * 0.09) / (k * 0.6), phase: rnd() * Math.PI * 2 }))
    const rings = 16
    const out: string[] = []
    for (let i = 0; i < rings; i++) {
      const r = 18 + i * 26
      const pts: string[] = []
      const steps = 120
      for (let s = 0; s <= steps; s++) {
        const th = (s / steps) * Math.PI * 2
        let f = 1
        for (const h of harmonics) f += h.amp * Math.sin(h.k * th + h.phase + i * 0.22)
        const x = cx + Math.cos(th) * r * f * 1.25
        const y = cy + Math.sin(th) * r * f * 0.82
        pts.push(`${x.toFixed(1)},${y.toFixed(1)}`)
      }
      out.push(`M${pts.join('L')}Z`)
    }
    return { paths: out, cx, cy }
  }, [seed])

  return (
    <div className="relative h-full w-full overflow-hidden bg-ink-2">
      <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden="true">
        <defs>
          <radialGradient id={`glow-${seed}`} cx={cx / W} cy={cy / H} r="0.6">
            <stop offset="0" stopColor="#8fa1b3" stopOpacity="0.16" />
            <stop offset="1" stopColor="#8fa1b3" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width={W} height={H} fill={`url(#glow-${seed})`} />
        {paths.map((d, i) => (
          <path
            key={i}
            d={d}
            fill="none"
            stroke="#b7c4d1"
            strokeOpacity={Math.max(0.05, 0.5 - i * 0.03)}
            strokeWidth={i % 4 === 0 ? 1.3 : 0.8}
          />
        ))}
        <circle cx={cx} cy={cy} r="4" fill="#b7c4d1" />
      </svg>
      <div className="absolute right-4 bottom-4 grid h-11 w-11 sm:right-auto sm:bottom-5 sm:left-5 sm:h-12 sm:w-12 place-items-center rounded-full border border-accent/30 bg-ink/70 text-accent backdrop-blur-sm">
        <Icon name={icon} size={22} />
      </div>
    </div>
  )
})
