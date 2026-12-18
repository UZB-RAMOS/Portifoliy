import { Download, Eraser, LoaderCircle, RotateCcw } from 'lucide-react'
import { useRef, useState, type KeyboardEvent, type PointerEvent } from 'react'
import type { L } from '../../content/types'
import { useLang } from '../../i18n/useLang'
import { clamp, downloadBlob, useStoredState } from '../shared'
import { pitchLines, renderPoster } from './draw'
import { FORMATION_IDS, FORMATIONS, KITS, PITCHES, type FormationId, type KitId, type PitchId } from './formations'

interface Player {
  num: string
  name: string
}

interface Pos {
  x: number
  y: number
}

interface Lineup {
  title: string
  subtitle: string
  formation: FormationId
  players: Player[]
  custom: (Pos | null)[]
  kit: KitId
  pitch: PitchId
}

const SAMPLE_NAMES = ['Sardor', 'Jasur', 'Bekzod', 'Otabek', 'Diyor', 'Shoxrux', 'Aziz', 'Ulug‘bek', 'Doston', 'Eldor', 'Javohir']
const SAMPLE_NUMBERS = ['1', '3', '4', '5', '2', '8', '6', '10', '11', '9', '7']

const makeDefault = (lang: 'uz' | 'en'): Lineup => ({
  title: lang === 'uz' ? 'Mahalla terma jamoasi' : 'Neighbourhood XI',
  subtitle: lang === 'uz' ? 'Asosiy tarkib' : 'Starting lineup',
  formation: '4-3-3',
  players: SAMPLE_NAMES.map((name, i) => ({ num: SAMPLE_NUMBERS[i], name })),
  custom: Array(11).fill(null),
  kit: 'white',
  pitch: 'grass',
})

const isLineup = (v: unknown): v is Lineup => {
  const l = v as Lineup
  return (
    !!l &&
    typeof l.title === 'string' &&
    l.formation in FORMATIONS &&
    Array.isArray(l.players) &&
    l.players.length === 11 &&
    Array.isArray(l.custom) &&
    l.kit in KITS &&
    l.pitch in PITCHES
  )
}

const S = {
  heading: { uz: 'Tarkib — futbol tarkibi quruvchi (demo)', en: 'Tarkib — football lineup builder (demo)' },
  pitchLabel: {
    uz: 'Futbol maydoni. O‘yinchini sudrab yoki tanlab, strelka tugmalari bilan suring.',
    en: 'Football pitch. Drag a player, or select one and move it with the arrow keys.',
  },
  team: { uz: 'Jamoa nomi', en: 'Team name' },
  subtitle: { uz: 'Izoh', en: 'Caption' },
  formation: { uz: 'Sxema', en: 'Formation' },
  kit: { uz: 'Forma rangi', en: 'Kit colour' },
  pitch: { uz: 'Maydon', en: 'Pitch' },
  grass: { uz: 'Yashil', en: 'Grass' },
  night: { uz: 'Tungi', en: 'Night' },
  players: { uz: 'O‘yinchilar', en: 'Players' },
  number: { uz: 'Raqam', en: 'Number' },
  name: { uz: 'Ism', en: 'Name' },
  resetPositions: { uz: 'Sxemaga qaytarish', en: 'Snap back to formation' },
  clearNames: { uz: 'Ismlarni tozalash', en: 'Clear names' },
  sample: { uz: 'Namuna', en: 'Sample' },
  export: { uz: 'PNG yuklab olish', en: 'Download PNG' },
  post: { uz: 'Post · 4:5', en: 'Post · 4:5' },
  reels: { uz: 'Reels · 9:16', en: 'Reels · 9:16' },
  exporting: { uz: 'Rasm tayyorlanmoqda…', en: 'Preparing the image…' },
  exported: { uz: 'Rasm yuklab olindi.', en: 'Image downloaded.' },
  exportFailed: { uz: 'Rasm yaratilmadi. Boshqa brauzerda urinib ko‘ring.', en: 'Couldn’t create the image. Try another browser.' },
  dragHint: {
    uz: 'O‘yinchini maydonda sudrang. Sxema almashsa, hamma o‘z joyiga suriladi.',
    en: 'Drag players on the pitch. Switching formation glides everyone to their new spot.',
  },
  saved: { uz: 'Tarkib shu brauzerda saqlanadi.', en: 'The lineup is saved in this browser.' },
} satisfies Record<string, L>

const KIT_NAMES: Record<KitId, L> = {
  white: { uz: 'Oq', en: 'White' },
  navy: { uz: 'To‘q ko‘k', en: 'Navy' },
  red: { uz: 'Qizil', en: 'Red' },
  yellow: { uz: 'Sariq', en: 'Yellow' },
  green: { uz: 'Yashil', en: 'Green' },
  steel: { uz: 'Po‘lat', en: 'Steel' },
}

const VB_W = 680
const VB_H = 1050
const PAD = 40

export default function Tarkib() {
  const { t, lang } = useLang()
  const [lineup, setLineup] = useStoredState<Lineup>('demo:tarkib:lineup', () => makeDefault(lang), isLineup)
  const [selected, setSelected] = useState<number | null>(null)
  const [dragging, setDragging] = useState<number | null>(null)
  const [exportState, setExportState] = useState<'idle' | 'busy' | 'done' | 'failed'>('idle')
  const svgRef = useRef<SVGSVGElement>(null)
  const dragInfo = useRef<{ index: number; startX: number; startY: number; moved: boolean } | null>(null)
  const nameRefs = useRef<(HTMLInputElement | null)[]>([])

  const slots = FORMATIONS[lineup.formation]
  const positions: Pos[] = slots.map((s, i) => lineup.custom[i] ?? { x: s.x, y: s.y })
  const kit = KITS[lineup.kit]
  const pitch = PITCHES[lineup.pitch]
  const field = pitchLines(PAD, PAD, VB_W - PAD * 2, VB_H - PAD * 2)

  const update = (patch: Partial<Lineup>) => setLineup((l) => ({ ...l, ...patch }))
  const setPlayer = (i: number, patch: Partial<Player>) =>
    setLineup((l) => ({ ...l, players: l.players.map((p, j) => (j === i ? { ...p, ...patch } : p)) }))
  const setCustom = (i: number, pos: Pos | null) => setLineup((l) => ({ ...l, custom: l.custom.map((c, j) => (j === i ? pos : c)) }))

  const toPercent = (clientX: number, clientY: number): Pos | null => {
    const svg = svgRef.current
    const ctm = svg?.getScreenCTM()
    if (!svg || !ctm) return null
    const p = new DOMPoint(clientX, clientY).matrixTransform(ctm.inverse())
    return {
      x: clamp(((p.x - PAD) / (VB_W - PAD * 2)) * 100, 3, 97),
      y: clamp(((p.y - PAD) / (VB_H - PAD * 2)) * 100, 3, 97),
    }
  }

  const onPointerDown = (e: PointerEvent<SVGGElement>, index: number) => {
    e.currentTarget.setPointerCapture(e.pointerId)
    dragInfo.current = { index, startX: e.clientX, startY: e.clientY, moved: false }
  }
  const onPointerMove = (e: PointerEvent<SVGGElement>) => {
    const info = dragInfo.current
    if (!info) return
    if (!info.moved && Math.hypot(e.clientX - info.startX, e.clientY - info.startY) < 5) return
    if (!info.moved) {
      info.moved = true
      setDragging(info.index)
      setSelected(info.index)
    }
    const pos = toPercent(e.clientX, e.clientY)
    if (pos) setCustom(info.index, pos)
  }
  const onPointerUp = () => {
    const info = dragInfo.current
    dragInfo.current = null
    setDragging(null)
    if (info && !info.moved) {
      setSelected(info.index)
      nameRefs.current[info.index]?.focus({ preventScroll: true })
    }
  }
  const onTokenKey = (e: KeyboardEvent<SVGGElement>, index: number) => {
    const step = e.shiftKey ? 5 : 1.5
    const delta: Record<string, [number, number]> = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] }
    if (delta[e.key]) {
      e.preventDefault()
      const [dx, dy] = delta[e.key]
      const p = positions[index]
      setCustom(index, { x: clamp(p.x + dx, 3, 97), y: clamp(p.y + dy, 3, 97) })
      setSelected(index)
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      setSelected(index)
      nameRefs.current[index]?.focus()
    }
  }

  const exportPng = async (w: number, h: number) => {
    setExportState('busy')
    try {
      const blob = await renderPoster(
        {
          title: lineup.title || 'Tarkib',
          subtitle: [lineup.formation, lineup.subtitle].filter(Boolean).join('  ·  '),
          players: positions.map((p, i) => ({ ...p, num: lineup.players[i].num, name: lineup.players[i].name, role: slots[i].role })),
          kit: lineup.kit,
          pitch: lineup.pitch,
        },
        w,
        h,
      )
      const slug = (lineup.title || 'tarkib').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '') || 'tarkib'
      downloadBlob(`${slug}-${lineup.formation}-${w}x${h}.png`, blob)
      setExportState('done')
    } catch {
      setExportState('failed')
    }
  }

  const r = 30

  return (
    <div className="mx-auto grid w-full grid-cols-1 max-w-[84rem] gap-5 px-3 py-5 sm:px-5 lg:grid-cols-[minmax(0,1fr)_24rem] lg:py-6">
      <h1 className="sr-only">{t(S.heading)}</h1>

      {/* Maydon */}
      <div className="flex flex-col items-center">
        <div className="mb-3 text-center">
          <p className="font-serif text-[clamp(1.5rem,3vw,2.1rem)] leading-tight text-fg">{lineup.title || 'Tarkib'}</p>
          <p className="text-[0.92rem] font-semibold text-accent">{[lineup.formation, lineup.subtitle].filter(Boolean).join('  ·  ')}</p>
        </div>
        <svg
          ref={svgRef}
          viewBox={`0 0 ${VB_W} ${VB_H}`}
          role="group"
          aria-label={t(S.pitchLabel)}
          className="h-auto w-full max-w-[32rem] touch-none select-none lg:h-[calc(100svh-12.5rem)] lg:max-h-[56rem] lg:w-auto lg:max-w-none"
        >
          <rect x="6" y="6" width={VB_W - 12} height={VB_H - 12} rx="26" fill={pitch.bg} />
          {Array.from({ length: field.stripes }, (_, i) => (
            <rect
              key={i}
              x={PAD}
              y={PAD + ((VB_H - PAD * 2) / field.stripes) * i}
              width={VB_W - PAD * 2}
              height={(VB_H - PAD * 2) / field.stripes + 0.5}
              fill={i % 2 ? pitch.a : pitch.b}
            />
          ))}
          <path d={field.d} fill="none" stroke={pitch.line} strokeWidth="3" />
          {field.spots.map((s, i) => (
            <circle key={i} cx={s.x} cy={s.y} r="4" fill={pitch.line} />
          ))}

          {positions.map((p, i) => {
            const x = PAD + (p.x / 100) * (VB_W - PAD * 2)
            const y = PAD + (p.y / 100) * (VB_H - PAD * 2)
            const player = lineup.players[i]
            const isSel = selected === i
            const label = player.name || slots[i].role
            return (
              <g
                key={i}
                tabIndex={0}
                role="button"
                aria-label={`${slots[i].role} ${player.num} ${player.name}`.trim()}
                aria-pressed={isSel}
                onPointerDown={(e) => onPointerDown(e, i)}
                onPointerMove={onPointerMove}
                onPointerUp={onPointerUp}
                onPointerCancel={onPointerUp}
                onKeyDown={(e) => onTokenKey(e, i)}
                onFocus={() => setSelected(i)}
                className="cursor-grab outline-none active:cursor-grabbing"
                style={{
                  transform: `translate(${x}px, ${y}px)`,
                  transition: dragging === i ? 'none' : 'transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)',
                }}
              >
                {/* Ko'rinmas kattaroq doira: tor ekranda barmoq bilan ushlash oson bo'lsin */}
                <circle r={r + 22} fill="transparent" />
                {isSel && <circle r={r + 9} fill="none" stroke="#f2f4f7" strokeWidth="2.5" strokeDasharray="5 5" />}
                <circle r={r} fill={kit.fill} stroke={kit.ring} strokeWidth="3" style={{ filter: 'drop-shadow(0 4px 6px rgb(0 0 0 / 0.4))' }} />
                <text
                  textAnchor="middle"
                  dominantBaseline="central"
                  fill={kit.text}
                  fontWeight="800"
                  fontSize={player.num ? 26 : 17}
                  className="pointer-events-none font-sans"
                >
                  {player.num || slots[i].role}
                </text>
                <g className="pointer-events-none">
                  <rect
                    x={-Math.max(label.length * 4.5, 22) - 10}
                    y={r + 7}
                    width={Math.max(label.length * 9, 44) + 20}
                    height="26"
                    rx="13"
                    fill="rgb(14 16 19 / 0.82)"
                  />
                  <text textAnchor="middle" y={r + 21} dominantBaseline="central" fill="#f2f4f7" fontSize="15" fontWeight="700" className="font-sans">
                    {label}
                  </text>
                </g>
              </g>
            )
          })}
        </svg>
        <p className="mt-3 text-center text-[0.8rem] text-faint">{t(S.dragHint)}</p>
      </div>

      {/* Sozlamalar */}
      <aside className="flex flex-col gap-4 lg:max-h-[calc(100svh-6rem)] lg:overflow-y-auto lg:pr-1">
        <section className="rounded-2xl border border-accent/10 bg-ink-2 p-4">
          <label className="block text-[0.8rem] font-semibold text-muted" htmlFor="tk-title">
            {t(S.team)}
          </label>
          <input
            id="tk-title"
            value={lineup.title}
            maxLength={40}
            onChange={(e) => update({ title: e.target.value })}
            className="mt-1.5 min-h-11 w-full rounded-xl border border-accent/15 bg-ink px-3 text-fg focus:border-accent/60 focus:outline-none"
          />
          <label className="mt-3 block text-[0.8rem] font-semibold text-muted" htmlFor="tk-sub">
            {t(S.subtitle)}
          </label>
          <input
            id="tk-sub"
            value={lineup.subtitle}
            maxLength={50}
            onChange={(e) => update({ subtitle: e.target.value })}
            className="mt-1.5 min-h-11 w-full rounded-xl border border-accent/15 bg-ink px-3 text-fg focus:border-accent/60 focus:outline-none"
          />

          <p className="mt-4 text-[0.8rem] font-semibold text-muted">{t(S.formation)}</p>
          <div role="group" aria-label={t(S.formation)} className="mt-1.5 grid grid-cols-3 gap-1.5">
            {FORMATION_IDS.map((f) => (
              <button
                key={f}
                type="button"
                aria-pressed={lineup.formation === f}
                onClick={() => update({ formation: f, custom: Array(11).fill(null) })}
                className={`min-h-10 rounded-lg border text-[0.88rem] font-semibold tabular-nums ${
                  lineup.formation === f ? 'border-accent bg-accent text-ink' : 'border-accent/15 text-fg-2 hover:border-accent/50'
                }`}
              >
                {f}
              </button>
            ))}
          </div>

          <p className="mt-4 text-[0.8rem] font-semibold text-muted">{t(S.kit)}</p>
          <div role="radiogroup" aria-label={t(S.kit)} className="mt-1.5 flex flex-wrap gap-2">
            {(Object.keys(KITS) as KitId[]).map((k) => (
              <button
                key={k}
                type="button"
                role="radio"
                aria-checked={lineup.kit === k}
                aria-label={t(KIT_NAMES[k])}
                title={t(KIT_NAMES[k])}
                onClick={() => update({ kit: k })}
                className={`pointer-coarse:h-10 pointer-coarse:w-10 h-9 w-9 rounded-full border-2 ${lineup.kit === k ? 'border-fg' : 'border-transparent'}`}
                style={{ background: KITS[k].fill, boxShadow: `inset 0 0 0 2px ${KITS[k].ring}` }}
              />
            ))}
          </div>

          <p className="mt-4 text-[0.8rem] font-semibold text-muted">{t(S.pitch)}</p>
          <div role="group" aria-label={t(S.pitch)} className="mt-1.5 flex gap-1.5">
            {(['grass', 'night'] as const).map((p) => (
              <button
                key={p}
                type="button"
                aria-pressed={lineup.pitch === p}
                onClick={() => update({ pitch: p })}
                className={`min-h-10 flex-1 rounded-lg border text-[0.88rem] font-semibold ${
                  lineup.pitch === p ? 'border-accent bg-accent text-ink' : 'border-accent/15 text-fg-2 hover:border-accent/50'
                }`}
              >
                {t(S[p])}
              </button>
            ))}
          </div>
        </section>

        <section aria-labelledby="tk-players" className="rounded-2xl border border-accent/10 bg-ink-2 p-4">
          <h2 id="tk-players" className="text-[0.8rem] font-semibold text-muted">
            {t(S.players)}
          </h2>
          <ol className="mt-2 space-y-1.5">
            {lineup.players.map((p, i) => (
              <li
                key={i}
                className={`flex items-center gap-2 rounded-xl p-1 transition-colors ${selected === i ? 'bg-accent/[0.1]' : ''}`}
              >
                <span className="w-11 flex-none text-center font-mono text-[0.72rem] text-accent-2">{slots[i].role}</span>
                <input
                  value={p.num}
                  maxLength={2}
                  inputMode="numeric"
                  aria-label={`${slots[i].role}: ${t(S.number)}`}
                  onFocus={() => setSelected(i)}
                  onChange={(e) => setPlayer(i, { num: e.target.value.replace(/\D/g, '') })}
                  className="min-h-9 w-12 flex-none rounded-lg border border-accent/15 bg-ink text-center text-[0.9rem] text-fg tabular-nums focus:border-accent/60 focus:outline-none"
                />
                <input
                  ref={(el) => {
                    nameRefs.current[i] = el
                  }}
                  value={p.name}
                  maxLength={18}
                  aria-label={`${slots[i].role}: ${t(S.name)}`}
                  placeholder={t(S.name)}
                  onFocus={() => setSelected(i)}
                  onChange={(e) => setPlayer(i, { name: e.target.value })}
                  className="min-h-9 min-w-0 flex-1 rounded-lg border border-accent/15 bg-ink px-2.5 text-[0.9rem] text-fg placeholder:text-faint focus:border-accent/60 focus:outline-none"
                />
              </li>
            ))}
          </ol>
          <div className="mt-3 flex flex-wrap gap-1.5">
            <button type="button" onClick={() => update({ custom: Array(11).fill(null) })} className="btn btn-ghost btn-sm" disabled={lineup.custom.every((c) => !c)}>
              <RotateCcw size={14} aria-hidden="true" />
              {t(S.resetPositions)}
            </button>
            <button type="button" onClick={() => update({ players: lineup.players.map((p) => ({ ...p, name: '' })) })} className="btn btn-ghost btn-sm">
              <Eraser size={14} aria-hidden="true" />
              {t(S.clearNames)}
            </button>
            <button type="button" onClick={() => setLineup(makeDefault(lang))} className="btn btn-ghost btn-sm">
              {t(S.sample)}
            </button>
          </div>
        </section>

        <section aria-labelledby="tk-export" className="rounded-2xl border border-accent/25 bg-ink-2 p-4">
          <h2 id="tk-export" className="flex items-center gap-2 text-[0.92rem] font-semibold text-fg">
            <Download size={16} aria-hidden="true" className="text-accent" />
            {t(S.export)}
          </h2>
          <div className="mt-3 grid grid-cols-2 gap-2">
            <button type="button" onClick={() => exportPng(1080, 1350)} disabled={exportState === 'busy'} className="btn btn-primary btn-sm">
              {t(S.post)}
            </button>
            <button type="button" onClick={() => exportPng(1080, 1920)} disabled={exportState === 'busy'} className="btn btn-primary btn-sm">
              {t(S.reels)}
            </button>
          </div>
          <p role="status" className="mt-2 flex min-h-5 items-center gap-2 text-[0.8rem] text-muted">
            {exportState === 'busy' && <LoaderCircle size={14} className="animate-spin" aria-hidden="true" />}
            {exportState === 'busy' && t(S.exporting)}
            {exportState === 'done' && t(S.exported)}
            {exportState === 'failed' && t(S.exportFailed)}
          </p>
          <p className="text-[0.75rem] text-faint">{t(S.saved)}</p>
        </section>
      </aside>
    </div>
  )
}
