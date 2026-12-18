import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react'
import { Fragment, useDeferredValue, useEffect, useMemo, useRef, useState, type MouseEvent } from 'react'
import type { L } from '../../content/types'
import { useLang } from '../../i18n/useLang'
import { formatNumber, useStoredState } from '../shared'
import { encode, train, type Merge, type Trained } from './bpe'

const MAX_MERGES = 400

const SAMPLES: Record<'uz' | 'en' | 'code', string> = {
  uz: 'Katta til modellari matnni harflar yoki so‘zlar bilan emas, tokenlar bilan o‘qiydi. Token — matnda tez-tez uchraydigan harflar birikmasi: ba’zan butun so‘z, ba’zan so‘zning bir bo‘lagi. Tokenizator avval matnni alohida harflarga ajratadi, keyin eng ko‘p uchraydigan qo‘shni juftlikni bitta tokenga birlashtiradi va shuni qayta-qayta takrorlaydi. Shuning uchun ko‘p ishlatiladigan so‘zlar bitta tokenga aylanadi, kam uchraydiganlari esa bo‘laklarga bo‘linib qoladi. O‘zbek tilida qo‘shimchalar ko‘p: kitob, kitoblar, kitoblarimiz, kitoblarimizdan, maktab, maktablar, maktablarimiz — tokenizator “kitob”, “maktab” va “lar” kabi bo‘laklarni tez topadi.',
  en: 'Large language models do not read text letter by letter or word by word. They read tokens: chunks of characters that appear often in the training data. A tokenizer starts from single characters, finds the most frequent pair of neighbours, merges it into a new token, and repeats. Common words end up as a single token, while rare words are split into pieces. That is why the same sentence can cost a different number of tokens in different languages, and why the price of a model is counted in tokens rather than words.',
  code: `function sum(numbers) {
  let total = 0
  for (const n of numbers) {
    total += n
  }
  return total
}

function average(numbers) {
  if (numbers.length === 0) return 0
  return sum(numbers) / numbers.length
}

console.log(average([4, 8, 15, 16, 23, 42]))`,
}

const S = {
  heading: {
    uz: 'Token laboratoriyasi — BPE tokenizatori (demo)',
    en: 'Token lab — a BPE tokenizer (demo)',
  },
  text: { uz: 'Matn', en: 'Text' },
  samples: { uz: 'Namunalar', en: 'Samples' },
  sampleUz: { uz: 'O‘zbekcha', en: 'Uzbek' },
  sampleEn: { uz: 'Inglizcha', en: 'English' },
  sampleCode: { uz: 'Kod', en: 'Code' },
  textHint: {
    uz: 'O‘z matningizni yozing — tokenizator shu matnda noldan o‘qitiladi.',
    en: 'Type your own text — the tokenizer is trained from scratch on it.',
  },
  chars: { uz: 'Belgilar', en: 'Characters' },
  tokens: { uz: 'Tokenlar', en: 'Tokens' },
  vocab: { uz: 'Lug‘at', en: 'Vocabulary' },
  perToken: { uz: 'Belgi / token', en: 'Chars / token' },
  merges: { uz: 'Birlashtirishlar', en: 'Merges' },
  mergeSlider: { uz: 'Birlashtirishlar soni', en: 'Number of merges' },
  back: { uz: 'Bitta orqaga', en: 'One back' },
  forward: { uz: 'Bitta oldinga', en: 'One forward' },
  play: { uz: 'O‘ynatish', en: 'Play' },
  pause: { uz: 'To‘xtatish', en: 'Pause' },
  tokensTitle: { uz: 'Matn tokenlarda', en: 'The text as tokens' },
  tokensHint: {
    uz: 'Har bir bo‘lak — bitta token. “·” — bo‘shliq. Ko‘k ramka — oxirgi birlashtirish yaratgan tokenlar.',
    en: 'Each chunk is one token. “·” is a space. A blue outline marks tokens made by the latest merge.',
  },
  chartTitle: {
    uz: 'Tokenlar qanday kamayadi',
    en: 'How the token count falls',
  },
  chartLabel: {
    uz: 'Birlashtirishlar soniga qarab tokenlar soni grafigi',
    en: 'Line chart of token count against number of merges',
  },
  mergesTitle: { uz: 'Oxirgi birlashtirishlar', en: 'Latest merges' },
  noMerges: {
    uz: 'Hali birlashtirish yo‘q: har bir belgi — alohida token.',
    en: 'No merges yet: every character is its own token.',
  },
  times: { uz: 'marta', en: 'times' },
  howTitle: { uz: 'Bu nima uchun kerak', en: 'Why it matters' },
  how: {
    uz: 'LLM API’larida narx ham, kontekst limiti ham tokenlarda hisoblanadi. Model ko‘p ko‘rgan so‘zlar kam token oladi; kam ko‘rgan til yoki so‘zlar ko‘p bo‘laklarga bo‘linadi — shuning uchun bir xil gap turli tillarda turlicha “turadi”.',
    en: 'With LLM APIs both the price and the context limit are counted in tokens. Words the model has seen a lot cost few tokens; rarer languages and words split into many pieces, so the same sentence “costs” differently in different languages.',
  },
  limit: {
    uz: 'Bu o‘quv namunasi: haqiqiy modellar tokenizatorni ulkan matnlar to‘plamida o‘qitadi va lug‘atida 100 mingdan ortiq token bo‘ladi. Shuning uchun bu yerdagi bo‘linish ChatGPT’nikiga to‘liq mos kelmaydi.',
    en: 'This is a teaching model: real models train their tokenizer on huge text collections and have 100,000+ tokens in the vocabulary, so the split here won’t match ChatGPT’s exactly.',
  },
  empty: {
    uz: 'Matn bo‘sh. Namunani tanlang yoki o‘zingiz yozing.',
    en: 'The text is empty. Pick a sample or type your own.',
  },
} satisfies Record<string, L>

/** Token ichidagi bo'shliq va qator ko'chishini ko'rinadigan qilish */
function Visible({ token }: { token: string }) {
  const parts = Array.from(token)
  return (
    <>
      {parts.map((ch, i) =>
        ch === ' ' ? (
          <span key={i} className="text-faint">
            ·
          </span>
        ) : ch === '\n' ? (
          <Fragment key={i}>
            <span className="text-faint">↵</span>
            <br />
          </Fragment>
        ) : (
          <Fragment key={i}>{ch}</Fragment>
        ),
      )}
    </>
  )
}

export default function TokenLab() {
  const { t, lang } = useLang()
  const [text, setText] = useStoredState<string>(
    'demo:token-lab:text',
    () => SAMPLES.uz,
    (v): v is string => typeof v === 'string',
  )
  const deferredText = useDeferredValue(text)
  const trained = useMemo(() => train(deferredText.slice(0, 6000), MAX_MERGES), [deferredText])
  const total = trained.merges.length

  const [kState, setK] = useState<{ text: string; k: number }>({
    text: deferredText,
    k: -1,
  })
  // Matn almashsa — oxirgi holatning 40 foizi (yoki eng ko'pi bilan 60 ta birlashtirish)
  const k = kState.text === deferredText && kState.k >= 0 ? Math.min(kState.k, total) : Math.min(total, Math.max(0, Math.min(60, Math.round(total * 0.4))))
  const setKValue = (value: number) => setK({ text: deferredText, k: Math.max(0, Math.min(total, value)) })

  const [playing, setPlaying] = useState(false)
  const isPlaying = playing && k < total
  const kRef = useRef(k)
  useEffect(() => {
    kRef.current = k
  })
  useEffect(() => {
    if (!isPlaying) return
    const id = setInterval(() => {
      const next = kRef.current + 1
      kRef.current = next
      setK({ text: deferredText, k: next })
      if (next >= total) setPlaying(false)
    }, 160)
    return () => clearInterval(id)
  }, [isPlaying, deferredText, total])

  const words = useMemo(() => encode(trained, k), [trained, k])
  // Har bir so'zning birinchi tokeni matndagi nechanchi token ekani — qo'shni tokenlar navbatma-navbat rangda
  const offsets = useMemo(() => {
    const out: number[] = []
    let sum = 0
    for (const w of words) {
      out.push(sum)
      sum += w.length
    }
    return out
  }, [words])
  const tokenCount = trained.counts[k] ?? 0
  const lastMerge: Merge | undefined = k > 0 ? trained.merges[k - 1] : undefined
  const lastToken = lastMerge ? lastMerge.a + lastMerge.b : null

  return (
    <div className="mx-auto grid w-full grid-cols-1 max-w-[90rem] gap-4 px-3 py-5 sm:px-5 lg:grid-cols-[minmax(0,1fr)_24rem] lg:py-6">
      <h1 className="sr-only">{t(S.heading)}</h1>

      <div className="flex min-w-0 flex-col gap-3">
        <section aria-labelledby="tl-text" className="rounded-2xl border border-accent/10 bg-ink-2 p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 id="tl-text" className="text-[0.9rem] font-semibold text-fg">
              {t(S.text)}
            </h2>
            <div role="group" aria-label={t(S.samples)} className="flex flex-wrap gap-1.5">
              {(
                [
                  ['uz', S.sampleUz],
                  ['en', S.sampleEn],
                  ['code', S.sampleCode],
                ] as const
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  aria-pressed={text === SAMPLES[id]}
                  onClick={() => {
                    setText(SAMPLES[id])
                    setPlaying(false)
                  }}
                  className={`min-h-9 rounded-lg border px-3 pointer-coarse:min-h-10 text-[0.82rem] font-semibold ${
                    text === SAMPLES[id] ? 'border-accent bg-accent text-ink' : 'border-accent/15 text-fg-2 hover:border-accent/50'
                  }`}
                >
                  {t(label)}
                </button>
              ))}
            </div>
          </div>
          <textarea
            value={text}
            onChange={(e) => {
              setText(e.target.value)
              setPlaying(false)
            }}
            aria-labelledby="tl-text"
            rows={4}
            maxLength={6000}
            spellCheck={false}
            className="mt-3 w-full resize-y rounded-xl border border-accent/15 bg-ink p-3 font-mono text-[0.85rem] leading-relaxed text-fg-2 focus:border-accent/60 focus:outline-none"
          />
          <p className="mt-1.5 text-[0.78rem] text-faint">{t(S.textHint)}</p>
        </section>

        <section aria-labelledby="tl-tokens" className="rounded-2xl border border-accent/15 bg-ink-2 p-4">
          <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {(
              [
                [S.chars, formatNumber(trained.chars, lang)],
                [S.tokens, formatNumber(tokenCount, lang)],
                [S.vocab, formatNumber(trained.alphabet + k, lang)],
                [S.perToken, tokenCount ? formatNumber(trained.chars / tokenCount, lang, 2) : '—'],
              ] as const
            ).map(([label, value]) => (
              <div key={label.en} className="rounded-xl bg-ink px-3 py-2.5">
                <dt className="text-[0.75rem] text-muted">{t(label)}</dt>
                <dd className="font-serif text-[1.6rem] leading-tight text-fg tabular-nums">{value}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-4 flex flex-wrap items-center gap-2">
            <button
              type="button"
              aria-label={t(S.back)}
              onClick={() => {
                setPlaying(false)
                setKValue(k - 1)
              }}
              disabled={k === 0}
              className="grid h-10 w-10 place-items-center rounded-full border border-accent/15 text-fg-2 hover:border-accent/50 disabled:opacity-30"
            >
              <ChevronLeft size={18} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => {
                if (k >= total) setKValue(0)
                setPlaying(!isPlaying)
              }}
              disabled={total === 0}
              className="btn btn-primary btn-sm min-w-[7.5rem]"
            >
              {isPlaying ? <Pause size={15} aria-hidden="true" /> : <Play size={15} aria-hidden="true" />}
              {isPlaying ? t(S.pause) : t(S.play)}
            </button>
            <button
              type="button"
              aria-label={t(S.forward)}
              onClick={() => {
                setPlaying(false)
                setKValue(k + 1)
              }}
              disabled={k >= total}
              className="grid h-10 w-10 place-items-center rounded-full border border-accent/15 text-fg-2 hover:border-accent/50 disabled:opacity-30"
            >
              <ChevronRight size={18} aria-hidden="true" />
            </button>
            <label className="flex min-w-[min(14rem,100%)] flex-1 items-center gap-3 text-[0.82rem] text-muted">
              <span className="whitespace-nowrap">{t(S.mergeSlider)}</span>
              <input
                type="range"
                min={0}
                max={total}
                value={k}
                onChange={(e) => {
                  setPlaying(false)
                  setKValue(Number(e.target.value))
                }}
                className="min-w-0 flex-1 accent-[#8fa1b3]"
              />
              <span className="min-w-[3.4rem] text-right whitespace-nowrap text-fg-2 tabular-nums">
                {k} / {total}
              </span>
            </label>
          </div>

          <h2 id="tl-tokens" className="mt-5 text-[0.9rem] font-semibold text-fg">
            {t(S.tokensTitle)}
          </h2>
          <p className="mt-0.5 text-[0.78rem] text-muted">{t(S.tokensHint)}</p>
          <div className="mt-3 max-h-[46svh] overflow-y-auto rounded-xl bg-ink p-3 font-mono text-[0.95rem] leading-[2.1] text-fg">
            {words.length === 0 && <p className="font-sans text-[0.9rem] text-faint">{t(S.empty)}</p>}
            {words.map((tokens, wi) => (
              <Fragment key={wi}>
                {tokens.map((tok, ti) => {
                  const i = offsets[wi] + ti
                  const fresh = tok === lastToken
                  return (
                    <Fragment key={ti}>
                      <span
                        className="mx-[1px] rounded-[4px] px-[2px] py-[1px] [box-decoration-break:clone]"
                        style={{
                          background: fresh ? 'rgb(51 140 237 / 0.28)' : i % 2 ? 'rgb(143 161 179 / 0.10)' : 'rgb(143 161 179 / 0.24)',
                          boxShadow: fresh ? 'inset 0 0 0 1.5px #338ced' : undefined,
                        }}
                      >
                        <Visible token={tok} />
                      </span>
                      <wbr />
                    </Fragment>
                  )
                })}
              </Fragment>
            ))}
          </div>
        </section>
      </div>

      <aside className="flex flex-col gap-3">
        <section aria-labelledby="tl-chart" className="rounded-2xl border border-accent/10 bg-ink-2 p-4">
          <h2 id="tl-chart" className="text-[0.9rem] font-semibold text-fg">
            {t(S.chartTitle)}
          </h2>
          <TokenChart
            trained={trained}
            k={k}
            onPick={(value) => {
              setPlaying(false)
              setKValue(value)
            }}
          />
        </section>

        <section aria-labelledby="tl-merges" className="rounded-2xl border border-accent/10 bg-ink-2 p-4">
          <h2 id="tl-merges" className="text-[0.9rem] font-semibold text-fg">
            {t(S.mergesTitle)}
          </h2>
          {k === 0 ? (
            <p className="mt-2 text-[0.82rem] text-muted">{t(S.noMerges)}</p>
          ) : (
            <ol className="mt-2 space-y-1 font-mono text-[0.82rem]">
              {trained.merges
                .slice(Math.max(0, k - 8), k)
                .map((m, i, arr) => ({ m, n: k - arr.length + i + 1 }))
                .reverse()
                .map(({ m, n }) => (
                  <li key={n} className={`flex items-center gap-2 rounded-lg px-2 py-1 ${n === k ? 'bg-[#338ced]/15 text-fg' : 'text-fg-2'}`}>
                    <span className="w-9 flex-none text-faint tabular-nums">#{n}</span>
                    <span className="min-w-0 flex-1 truncate">
                      <Chip text={m.a} /> + <Chip text={m.b} /> → <Chip text={m.a + m.b} strong />
                    </span>
                    <span className="flex-none text-[0.75rem] text-muted tabular-nums">×{m.count}</span>
                  </li>
                ))}
            </ol>
          )}
        </section>

        <section className="rounded-2xl border border-accent/10 p-4 text-[0.82rem] leading-relaxed">
          <h2 className="font-semibold text-fg-2">{t(S.howTitle)}</h2>
          <p className="mt-1.5 text-muted">{t(S.how)}</p>
          <p className="mt-2 text-faint">{t(S.limit)}</p>
        </section>
      </aside>
    </div>
  )
}

function Chip({ text, strong = false }: { text: string; strong?: boolean }) {
  return (
    <span className={`rounded px-1 py-[1px] ${strong ? 'bg-accent/25 text-fg' : 'bg-ink-3'}`}>
      <Visible token={text} />
    </span>
  )
}

/* ---------------- Grafik: tokenlar soni ↔ birlashtirishlar ---------------- */

const W = 320
const H = 170
const M = { top: 12, right: 12, bottom: 26, left: 42 }

function TokenChart({ trained, k, onPick }: { trained: Trained; k: number; onPick: (k: number) => void }) {
  const { t, lang } = useLang()
  const [hover, setHover] = useState<number | null>(null)
  const counts = trained.counts
  const n = counts.length - 1
  const maxY = counts[0] || 1
  const minY = Math.min(...counts)
  const yLo = Math.max(0, Math.floor((minY * 0.9) / 10) * 10)
  const x = (i: number) => M.left + (n ? (i / n) * (W - M.left - M.right) : 0)
  const y = (v: number) => M.top + (1 - (v - yLo) / (maxY - yLo || 1)) * (H - M.top - M.bottom)
  const path = counts.map((v, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)} ${y(v).toFixed(1)}`).join('')
  const ticks = [maxY, Math.round((maxY + yLo) / 2), yLo]

  const pick = (e: MouseEvent<SVGSVGElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const px = ((e.clientX - rect.left) / rect.width) * W
    const i = Math.round(((px - M.left) / (W - M.left - M.right)) * n)
    return Math.max(0, Math.min(n, i))
  }
  const shown = hover ?? k

  return (
    <div className="relative mt-3">
      <svg
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-label={`${t(S.chartLabel)}: ${counts[0]} → ${counts[n]}`}
        className="w-full touch-none"
        onPointerMove={(e) => setHover(pick(e))}
        onPointerLeave={() => setHover(null)}
        onClick={(e) => onPick(pick(e))}
      >
        {ticks.map((v) => (
          <g key={v}>
            <line x1={M.left} x2={W - M.right} y1={y(v)} y2={y(v)} stroke="rgb(143 161 179 / 0.12)" />
            <text x={M.left - 6} y={y(v)} textAnchor="end" dominantBaseline="central" fontSize="10" fill="#98a1ac">
              {v}
            </text>
          </g>
        ))}
        <text x={M.left} y={H - 6} fontSize="10" fill="#98a1ac">
          0
        </text>
        <text x={W - M.right} y={H - 6} fontSize="10" fill="#98a1ac" textAnchor="end">
          {n}
        </text>
        <text x={(W + M.left) / 2} y={H - 6} fontSize="10" fill="#98a1ac" textAnchor="middle">
          {t(S.merges)}
        </text>
        <path d={path} fill="none" stroke="#8fa1b3" strokeWidth="2" strokeLinejoin="round" />
        <line
          x1={x(shown)}
          x2={x(shown)}
          y1={M.top}
          y2={H - M.bottom}
          stroke={hover !== null ? 'rgb(242 244 247 / 0.35)' : 'rgb(51 140 237 / 0.6)'}
          strokeDasharray="3 3"
        />
        <circle cx={x(k)} cy={y(counts[k] ?? 0)} r="5" fill="#338ced" stroke="#181b20" strokeWidth="2" />
        {hover !== null && <circle cx={x(hover)} cy={y(counts[hover])} r="4" fill="#f2f4f7" stroke="#181b20" strokeWidth="2" />}
      </svg>
      <p className="pointer-events-none mt-1 text-[0.78rem] text-muted tabular-nums" aria-live="polite">
        {shown} {t(S.merges).toLowerCase()} → <span className="font-semibold text-fg">{formatNumber(counts[shown] ?? 0, lang)}</span> {t(S.tokens).toLowerCase()}
      </p>
    </div>
  )
}
