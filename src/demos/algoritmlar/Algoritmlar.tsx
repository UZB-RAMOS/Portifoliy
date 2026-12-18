import { ChevronLeft, ChevronRight, Pause, Play, Shuffle, SkipBack, SkipForward } from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import type { L } from '../../content/types'
import { useLang } from '../../i18n/useLang'
import { formatNumber, useStoredState } from '../shared'
import { ALGO_IDS, applyOp, DATASET_IDS, makeData, record, stateAt, type AlgoId, type DatasetId, type Op } from './algorithms'

/* Holat ranglari (dataviz validatoridan o'tgan: qorong'i fonda, barcha juftliklar) */
const C = {
  idle: '#3b424c',
  sorted: '#8fa1b3',
  compare: '#338ced',
  write: '#e76624',
  pivot: '#00a888',
}

const ALGO: Record<
  AlgoId,
  {
    name: string
    text: L
    best: string
    avg: string
    worst: string
    memory: string
    stable: boolean
  }
> = {
  bubble: {
    name: 'Bubble sort',
    text: {
      uz: 'Qo‘shni elementlarni taqqoslab, kattasini o‘ngga “suzdiradi”. Har o‘tishda eng kattasi oxiriga yetib boradi. Bitta ham almashtirish bo‘lmasa, to‘xtaydi.',
      en: 'Compares neighbours and “bubbles” the larger one to the right. Each pass carries the largest element to the end, and it stops early when a pass makes no swaps.',
    },
    best: 'O(n)',
    avg: 'O(n²)',
    worst: 'O(n²)',
    memory: 'O(1)',
    stable: true,
  },
  selection: {
    name: 'Selection sort',
    text: {
      uz: 'Har safar qolgan qismdan eng kichigini topib (firuza rang), navbatdagi joyga qo‘yadi. Almashtirishlar kam, lekin taqqoslashlar soni ma’lumotga qaramay doim bir xil.',
      en: 'Finds the smallest remaining element each time (teal) and puts it in the next slot. Few swaps, but the number of comparisons never depends on the data.',
    },
    best: 'O(n²)',
    avg: 'O(n²)',
    worst: 'O(n²)',
    memory: 'O(1)',
    stable: false,
  },
  insertion: {
    name: 'Insertion sort',
    text: {
      uz: 'Elementlarni bittadan olib, chapdagi saralangan qismdagi o‘z joyiga suqib qo‘yadi. Deyarli saralangan ma’lumotda juda tez — “Deyarli saralangan”ni tanlab ko‘ring.',
      en: 'Takes elements one by one and slides each into place in the sorted part on the left. Very fast on nearly sorted data — try the “Nearly sorted” dataset.',
    },
    best: 'O(n)',
    avg: 'O(n²)',
    worst: 'O(n²)',
    memory: 'O(1)',
    stable: true,
  },
  merge: {
    name: 'Merge sort',
    text: {
      uz: 'Massivni ikkiga bo‘ladi, har yarmini alohida saralaydi va ikkita saralangan qismni bitta qilib birlashtiradi. Har doim n log n, lekin qo‘shimcha xotira oladi.',
      en: 'Splits the array in half, sorts each half and merges the two sorted halves. Always n log n, at the cost of extra memory.',
    },
    best: 'O(n log n)',
    avg: 'O(n log n)',
    worst: 'O(n log n)',
    memory: 'O(n)',
    stable: true,
  },
  quick: {
    name: 'Quick sort',
    text: {
      uz: 'Tayanch (firuza) tanlab, undan kichiklarni chapga, kattalarni o‘ngga o‘tkazadi va har qismni alohida saralaydi. Bu yerda tayanch — oxirgi element, shuning uchun saralangan yoki teskari ma’lumotda n² gacha sekinlashadi.',
      en: 'Picks a pivot (teal), moves smaller elements left and larger ones right, then sorts each side. Here the pivot is the last element, so sorted or reversed data slows it down to n².',
    },
    best: 'O(n log n)',
    avg: 'O(n log n)',
    worst: 'O(n²)',
    memory: 'O(log n)',
    stable: false,
  },
}

const DATASET: Record<DatasetId, L> = {
  random: { uz: 'Tasodifiy', en: 'Random' },
  nearly: { uz: 'Deyarli saralangan', en: 'Nearly sorted' },
  reversed: { uz: 'Teskari', en: 'Reversed' },
  few: { uz: 'Ko‘p takroriy', en: 'Many duplicates' },
}

const S = {
  heading: {
    uz: 'Algoritmlar ichidan — saralash vizualizatori (demo)',
    en: 'Algoritmlar ichidan — sorting visualizer (demo)',
  },
  algorithm: { uz: 'Algoritm', en: 'Algorithm' },
  data: { uz: 'Ma’lumot', en: 'Data' },
  size: { uz: 'Elementlar', en: 'Elements' },
  speed: { uz: 'Tezlik', en: 'Speed' },
  perSecond: { uz: 'qadam/s', en: 'steps/s' },
  play: { uz: 'Boshlash', en: 'Play' },
  pause: { uz: 'To‘xtatish', en: 'Pause' },
  stepBack: { uz: 'Bir qadam orqaga', en: 'Step back' },
  stepForward: { uz: 'Bir qadam oldinga', en: 'Step forward' },
  toStart: { uz: 'Boshiga', en: 'To the start' },
  toEnd: { uz: 'Oxiriga', en: 'To the end' },
  shuffle: { uz: 'Yangi ma’lumot', en: 'New data' },
  step: { uz: 'Qadam', en: 'Step' },
  comparisons: { uz: 'Taqqoslash', en: 'Comparisons' },
  writes: { uz: 'Yozish', en: 'Writes' },
  legendCompare: { uz: 'taqqoslanmoqda', en: 'comparing' },
  legendWrite: { uz: 'yozilmoqda / almashmoqda', en: 'writing / swapping' },
  legendPivot: { uz: 'tayanch / eng kichik', en: 'pivot / current min' },
  legendSorted: { uz: 'o‘z joyida', en: 'in place' },
  best: { uz: 'Eng yaxshi', en: 'Best' },
  avg: { uz: 'O‘rtacha', en: 'Average' },
  worst: { uz: 'Eng yomon', en: 'Worst' },
  memory: { uz: 'Xotira', en: 'Memory' },
  stable: { uz: 'Barqaror', en: 'Stable' },
  yes: { uz: 'ha', en: 'yes' },
  no: { uz: 'yo‘q', en: 'no' },
  compareTitle: { uz: 'Shu ma’lumotda beshalasi', en: 'All five on this data' },
  compareLede: {
    uz: 'Yuqoridagi aynan shu massivni har bir algoritm qancha ish bilan saralaydi. Qatorni bossangiz, o‘sha algoritm tanlanadi.',
    en: 'How much work each algorithm needs for this exact array. Click a row to switch to that algorithm.',
  },
  finished: { uz: 'Saralandi', en: 'Sorted' },
  barsLabel: {
    uz: 'Saralanayotgan massiv ustunlar ko‘rinishida',
    en: 'The array being sorted, shown as bars',
  },
} satisfies Record<string, L>

interface View {
  key: string
  a: number[]
  done: Uint8Array
  k: number
  cmp: number
  writes: number
  last: Op | null
  pivot: number | null
}

const initialView = (key: string, input: number[]): View => ({
  key,
  a: input.slice(),
  done: new Uint8Array(input.length),
  k: 0,
  cmp: 0,
  writes: 0,
  last: null,
  pivot: null,
})

/** k qadamdan keyingi holat (hisoblagichlar bilan) — orqaga yurish uchun boshidan */
function viewAt(key: string, input: number[], ops: Op[], k: number): View {
  const { a, done } = stateAt(input, ops, k)
  let cmp = 0
  let writes = 0
  let pivot: number | null = null
  for (let i = 0; i < k; i++) {
    const op = ops[i]
    if (op.t === 'cmp') cmp++
    else if (op.t === 'swap' || op.t === 'set') writes++
    else if (op.t === 'pivot') pivot = op.i
  }
  if (pivot !== null && done[pivot]) pivot = null
  return {
    key,
    a,
    done,
    k,
    cmp,
    writes,
    last: k > 0 ? ops[k - 1] : null,
    pivot,
  }
}

function advance(view: View, ops: Op[], steps: number): View {
  const a = view.a.slice()
  const done = view.done.slice()
  let { k, cmp, writes, pivot } = view
  let last = view.last
  const end = Math.min(ops.length, k + steps)
  for (; k < end; k++) {
    const op = ops[k]
    applyOp(a, done, op)
    if (op.t === 'cmp') cmp++
    else if (op.t === 'swap' || op.t === 'set') writes++
    else if (op.t === 'pivot') pivot = op.i
    last = op
  }
  if (pivot !== null && done[pivot]) pivot = null
  return { key: view.key, a, done, k, cmp, writes, last, pivot }
}

const stepsPerSecond = (speed: number) => Math.round(1.5 * Math.pow(1.075, speed))

export default function Algoritmlar() {
  const { t, lang } = useLang()
  const [algo, setAlgo] = useStoredState<AlgoId>(
    'demo:algoritmlar:algo',
    () => 'quick',
    (v): v is AlgoId => ALGO_IDS.includes(v as AlgoId),
  )
  const [dataset, setDataset] = useState<DatasetId>('random')
  const [size, setSize] = useStoredState<number>(
    'demo:algoritmlar:size',
    () => 48,
    (v): v is number => typeof v === 'number' && v >= 8 && v <= 100,
  )
  const [speed, setSpeed] = useStoredState<number>(
    'demo:algoritmlar:speed',
    () => 55,
    (v): v is number => typeof v === 'number' && v >= 1 && v <= 100,
  )
  const [seed, setSeed] = useState(7)
  const [playing, setPlaying] = useState(false)

  const input = useMemo(() => makeData(dataset, size, seed), [dataset, size, seed])
  const run = useMemo(() => record(algo, input), [algo, input])
  const all = useMemo(() => ALGO_IDS.map((id) => ({ id, ...record(id, input) })), [input])
  const key = `${algo}|${dataset}|${size}|${seed}`

  const [stored, setView] = useState<View>(() => initialView(key, input))
  // Algoritm yoki ma'lumot almashsa — boshidan (effekt'siz: kalit mos kelmasa, boshlang'ich holat)
  const view = stored.key === key ? stored : initialView(key, input)
  const isPlaying = playing && stored.key === key && view.k < run.ops.length

  const viewRef = useRef(view)
  useEffect(() => {
    viewRef.current = view
  })

  useEffect(() => {
    if (!isPlaying) return
    let frame = 0
    let last = performance.now()
    let carry = 0
    const sps = stepsPerSecond(speed)
    const tick = (now: number) => {
      carry += ((now - last) / 1000) * sps
      last = now
      const steps = Math.floor(carry)
      if (steps > 0) {
        carry -= steps
        const next = advance(viewRef.current, run.ops, steps)
        viewRef.current = next
        setView(next)
        if (next.k >= run.ops.length) {
          setPlaying(false)
          return
        }
      }
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [isPlaying, speed, run.ops])

  const finished = view.k >= run.ops.length
  const togglePlay = () => {
    if (finished) {
      setView(initialView(key, input))
      setPlaying(true)
      return
    }
    if (stored.key !== key) setView(view)
    setPlaying(!isPlaying)
  }
  const stepTo = (k: number) => {
    setPlaying(false)
    setView(viewAt(key, input, run.ops, Math.max(0, Math.min(run.ops.length, k))))
  }

  const max = Math.max(...input, 1)
  const hl = new Map<number, string>()
  if (view.pivot !== null) hl.set(view.pivot, C.pivot)
  const op = view.last
  if (op && !finished) {
    if (op.t === 'cmp') {
      hl.set(op.a, C.compare)
      hl.set(op.b, C.compare)
    } else if (op.t === 'swap') {
      hl.set(op.a, C.write)
      hl.set(op.b, C.write)
    } else if (op.t === 'set') hl.set(op.i, C.write)
    else if (op.t === 'pivot') hl.set(op.i, C.pivot)
  }

  const info = ALGO[algo]
  const maxCmp = Math.max(...all.map((x) => x.comparisons), 1)
  const maxWrites = Math.max(...all.map((x) => x.writes), 1)

  return (
    <div className="mx-auto grid w-full grid-cols-1 max-w-[90rem] gap-4 px-3 py-5 sm:px-5 lg:grid-cols-[minmax(0,1fr)_23rem] lg:py-6">
      <h1 className="sr-only">{t(S.heading)}</h1>

      <div className="flex min-w-0 flex-col gap-3">
        {/* Sozlamalar */}
        <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-accent/10 bg-ink-2 p-2.5">
          <div role="group" aria-label={t(S.algorithm)} className="flex flex-wrap rounded-xl bg-ink p-1 max-sm:w-full">
            {ALGO_IDS.map((id) => (
              <button
                key={id}
                type="button"
                aria-pressed={algo === id}
                onClick={() => {
                  setAlgo(id)
                  setPlaying(false)
                }}
                className={`min-h-9 rounded-lg px-3 text-[0.84rem] font-semibold max-sm:flex-auto max-sm:px-1 max-sm:text-[0.78rem] pointer-coarse:min-h-10 ${algo === id ? 'bg-accent text-ink' : 'text-muted hover:text-fg'}`}
              >
                {ALGO[id].name.replace(' sort', '')}
              </button>
            ))}
          </div>
          <label className="flex items-center gap-2 text-[0.82rem] text-muted">
            {t(S.data)}
            <select
              value={dataset}
              onChange={(e) => {
                setDataset(e.target.value as DatasetId)
                setPlaying(false)
              }}
              className="min-h-9 rounded-lg border border-accent/15 bg-ink px-2 text-[0.84rem] text-fg-2 focus:border-accent/60 focus:outline-none"
            >
              {DATASET_IDS.map((d) => (
                <option key={d} value={d}>
                  {t(DATASET[d])}
                </option>
              ))}
            </select>
          </label>
          <label className="flex items-center gap-2 text-[0.82rem] text-muted">
            {t(S.size)}
            <input
              type="range"
              min={8}
              max={100}
              value={size}
              onChange={(e) => {
                setSize(Number(e.target.value))
                setPlaying(false)
              }}
              className="w-24 accent-[#8fa1b3]"
            />
            <span className="w-7 text-fg-2 tabular-nums">{size}</span>
          </label>
          <label className="flex items-center gap-2 text-[0.82rem] text-muted">
            {t(S.speed)}
            <input type="range" min={1} max={100} value={speed} onChange={(e) => setSpeed(Number(e.target.value))} className="w-24 accent-[#8fa1b3]" />
            <span className="w-20 text-fg-2 tabular-nums">
              {stepsPerSecond(speed)} {t(S.perSecond)}
            </span>
          </label>
        </div>

        {/* Ustunlar */}
        <section aria-label={t(S.barsLabel)} className="relative flex flex-col rounded-2xl border border-accent/15 bg-ink-2 p-4">
          <dl className="grid grid-cols-3 gap-3 text-[0.8rem] sm:max-w-lg">
            <div>
              <dt className="text-muted">{t(S.step)}</dt>
              <dd className="font-semibold text-fg tabular-nums">
                {formatNumber(view.k, lang)} / {formatNumber(run.ops.length, lang)}
              </dd>
            </div>
            <div>
              <dt className="text-muted">{t(S.comparisons)}</dt>
              <dd className="font-semibold text-fg tabular-nums">{formatNumber(view.cmp, lang)}</dd>
            </div>
            <div>
              <dt className="text-muted">{t(S.writes)}</dt>
              <dd className="font-semibold text-fg tabular-nums">{formatNumber(view.writes, lang)}</dd>
            </div>
          </dl>

          <div
            className="mt-4 flex h-[46svh] min-h-[16rem] items-end"
            style={{ gap: view.a.length > 56 ? 1 : 2 }}
            aria-hidden="true"
          >
            {view.a.map((v, i) => (
              <div
                key={i}
                className="flex-1 rounded-t-[4px]"
                style={{
                  height: `${Math.max(2, (v / max) * 100)}%`,
                  background: hl.get(i) ?? (view.done[i] || finished ? C.sorted : C.idle),
                }}
              />
            ))}
          </div>
          <p className="sr-only" aria-live="polite">
            {finished ? t(S.finished) : ''}
          </p>

          <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-[0.78rem] text-muted">
            {(
              [
                [C.compare, S.legendCompare],
                [C.write, S.legendWrite],
                [C.pivot, S.legendPivot],
                [C.sorted, S.legendSorted],
              ] as const
            ).map(([color, label]) => (
              <li key={color} className="inline-flex items-center gap-2">
                <span aria-hidden="true" className="h-3 w-3 rounded-[3px]" style={{ background: color }} />
                {t(label)}
              </li>
            ))}
          </ul>

          {/* Pleyer */}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-1.5 border-t border-accent/10 pt-4">
            <IconBtn
              label={t(S.shuffle)}
              onClick={() => {
                setSeed((s) => s + 1)
                setPlaying(false)
              }}
            >
              <Shuffle size={17} />
            </IconBtn>
            <IconBtn label={t(S.toStart)} onClick={() => stepTo(0)} disabled={view.k === 0}>
              <SkipBack size={17} />
            </IconBtn>
            <IconBtn label={t(S.stepBack)} onClick={() => stepTo(view.k - 1)} disabled={view.k === 0}>
              <ChevronLeft size={19} />
            </IconBtn>
            <button type="button" onClick={togglePlay} className="btn btn-primary mx-1 min-w-[8.5rem] max-sm:order-first max-sm:mx-0 max-sm:w-full">
              {isPlaying ? <Pause size={17} aria-hidden="true" /> : <Play size={17} aria-hidden="true" />}
              {isPlaying ? t(S.pause) : finished ? t(S.finished) + ' ↺' : t(S.play)}
            </button>
            <IconBtn label={t(S.stepForward)} onClick={() => stepTo(view.k + 1)} disabled={finished}>
              <ChevronRight size={19} />
            </IconBtn>
            <IconBtn label={t(S.toEnd)} onClick={() => stepTo(run.ops.length)} disabled={finished}>
              <SkipForward size={17} />
            </IconBtn>
          </div>
        </section>
      </div>

      <aside className="flex flex-col gap-3">
        <section aria-labelledby="algo-name" className="rounded-2xl border border-accent/10 bg-ink-2 p-5">
          <h2 id="algo-name" className="font-serif text-[1.6rem] leading-tight text-fg">
            {info.name}
          </h2>
          <p className="mt-2 text-[0.9rem] leading-relaxed text-fg-2">{t(info.text)}</p>
          <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 border-t border-accent/10 pt-4 text-[0.82rem]">
            {(
              [
                [S.best, info.best],
                [S.avg, info.avg],
                [S.worst, info.worst],
                [S.memory, info.memory],
                [S.stable, info.stable ? t(S.yes) : t(S.no)],
              ] as const
            ).map(([label, value]) => (
              <div key={label.en}>
                <dt className="text-muted">{t(label)}</dt>
                <dd className="font-mono font-semibold text-fg">{value}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section aria-labelledby="algo-compare" className="rounded-2xl border border-accent/10 bg-ink-2 p-5">
          <h2 id="algo-compare" className="font-semibold text-fg">
            {t(S.compareTitle)}
          </h2>
          <p className="mt-1 text-[0.8rem] leading-relaxed text-muted">{t(S.compareLede)}</p>
          <table className="mt-4 w-full text-left text-[0.8rem]">
            <thead>
              <tr className="text-muted">
                <th scope="col" className="pb-2 font-medium">
                  {t(S.algorithm)}
                </th>
                <th scope="col" className="pb-2 font-medium">
                  {t(S.comparisons)}
                </th>
                <th scope="col" className="pb-2 font-medium">
                  {t(S.writes)}
                </th>
              </tr>
            </thead>
            <tbody>
              {all.map((x) => {
                const current = x.id === algo
                return (
                  <tr
                    key={x.id}
                    onClick={() => {
                      setAlgo(x.id)
                      setPlaying(false)
                    }}
                    className={`cursor-pointer border-t border-accent/10 ${current ? 'text-fg' : 'text-fg-2 hover:text-fg'}`}
                  >
                    <th scope="row" className="pr-2 font-semibold">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation()
                          setAlgo(x.id)
                          setPlaying(false)
                        }}
                        aria-pressed={current}
                        className="flex min-h-11 w-full items-center text-left"
                      >
                        {current && <span aria-hidden="true">▸ </span>}
                        {ALGO[x.id].name.replace(' sort', '')}
                      </button>
                    </th>
                    <td className="py-2 pr-2">
                      <Meter value={x.comparisons} max={maxCmp} highlight={current} />
                    </td>
                    <td className="py-2">
                      <Meter value={x.writes} max={maxWrites} highlight={current} />
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </section>
      </aside>
    </div>
  )
}

function Meter({ value, max, highlight }: { value: number; max: number; highlight: boolean }) {
  const { lang } = useLang()
  return (
    <span className="block" title={formatNumber(value, lang)}>
      <span className="tabular-nums">{formatNumber(value, lang)}</span>
      <span aria-hidden="true" className="mt-1 block h-1.5 rounded-full bg-ink-3">
        <span
          className="block h-full rounded-full"
          style={{
            width: `${Math.max(2, (value / max) * 100)}%`,
            background: highlight ? '#f2f4f7' : '#8fa1b3',
          }}
        />
      </span>
    </span>
  )
}

function IconBtn({ label, onClick, disabled, children }: { label: string; onClick: () => void; disabled?: boolean; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={onClick}
      disabled={disabled}
      className="grid h-11 w-11 place-items-center rounded-full border border-accent/15 text-fg-2 hover:border-accent/50 hover:text-fg disabled:opacity-30"
    >
      <span aria-hidden="true" className="contents">
        {children}
      </span>
    </button>
  )
}
