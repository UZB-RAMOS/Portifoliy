import { ArrowLeftRight, Check, Copy, Download, Eraser, FileUp, Info, Sparkles } from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import type { L } from '../../content/types'
import { useLang } from '../../i18n/useLang'
import { downloadText, useStoredState } from '../shared'
import { cyrillicToLatin, detectScript, latinToCyrillic, type ApostropheStyle } from './translit'

type Direction = 'lat2cyr' | 'cyr2lat'

const SAMPLE_LATIN =
  'O‘zbekiston — Markaziy Osiyodagi davlat, poytaxti Toshkent shahri.\n\nYoshlar yangi kasblarni o‘rganmoqda: dasturlash, dizayn va sun’iy intellekt. Ertaga yig‘ilishda Is’hoq aka “Yo‘l xaritasi” haqida ma’ruza qiladi.\n\nSHIOR: BILIM — KUCH!'

const S = {
  heading: { uz: 'Lotin ⇄ Kirill o‘girgichi — demo', en: 'Latin ⇄ Cyrillic converter — demo' },
  latin: { uz: 'Lotin', en: 'Latin' },
  cyrillic: { uz: 'Kirill', en: 'Cyrillic' },
  direction: { uz: 'O‘girish yo‘nalishi', en: 'Direction' },
  swap: { uz: 'Natijani manba qilib, yo‘nalishni almashtirish', en: 'Use the result as input and switch direction' },
  input: { uz: 'Asl matn', en: 'Source text' },
  output: { uz: 'Natija', en: 'Result' },
  placeholderLat: { uz: 'Lotincha matnni shu yerga yozing yoki joylang…', en: 'Type or paste Latin-script text here…' },
  placeholderCyr: { uz: 'Kirillcha matnni shu yerga yozing yoki joylang…', en: 'Type or paste Cyrillic-script text here…' },
  outputEmpty: { uz: 'O‘girilgan matn shu yerda paydo bo‘ladi.', en: 'The converted text will appear here.' },
  chars: { uz: 'belgi', en: 'characters' },
  words: { uz: 'so‘z', en: 'words' },
  copy: { uz: 'Nusxalash', en: 'Copy' },
  copied: { uz: 'Nusxalandi', en: 'Copied' },
  copyFailed: { uz: 'Nusxalab bo‘lmadi — matnni qo‘lda belgilang', en: 'Couldn’t copy — select the text manually' },
  download: { uz: '.txt yuklab olish', en: 'Download .txt' },
  open: { uz: '.txt ochish', en: 'Open .txt' },
  sample: { uz: 'Namuna', en: 'Sample' },
  clear: { uz: 'Tozalash', en: 'Clear' },
  style: { uz: 'Tutuq belgisi', en: 'Apostrophe' },
  styleTypographic: { uz: 'o‘ ma’no (tipografik)', en: 'o‘ ma’no (typographic)' },
  styleModifier: { uz: 'oʻ maʼno (rasmiy Unicode)', en: 'oʻ maʼno (official Unicode)' },
  styleAscii: { uz: "o' ma'no (oddiy apostrof)", en: "o' ma'no (plain apostrophe)" },
  detectedCyr: { uz: 'Bu matn kirillda yozilganga o‘xshaydi.', en: 'This text looks like Cyrillic.' },
  detectedLat: { uz: 'Bu matn lotinda yozilganga o‘xshaydi.', en: 'This text looks like Latin script.' },
  switchDir: { uz: 'Yo‘nalishni almashtirish', en: 'Switch direction' },
  rulesTitle: { uz: 'Qaysi qoidalar ishlaydi', en: 'Which rules apply' },
  rules: {
    uz: 'sh, ch, o‘, g‘ — bitta harf; e so‘z boshida va unlidan keyin “э”; ye, yo, yu, ya — “е, ё, ю, я”; “s’h” (Is’hoq) — “сҳ”; so‘z ichidagi tutuq — “ъ”. Teskari yo‘nalishda “ц” unlidan keyin “ts”, aks holda “s” bo‘ladi.',
    en: 'sh, ch, o‘, g‘ are single letters; e at the start of a word or after a vowel becomes “э”; ye, yo, yu, ya become “е, ё, ю, я”; “s’h” (Is’hoq) becomes “сҳ”; an apostrophe inside a word becomes “ъ”. In reverse, “ц” becomes “ts” after a vowel and “s” elsewhere.',
  },
  limit: {
    uz: 'Cheklov: ruschadan o‘zlashgan ba’zi so‘zlar kirillda “ь” yoki “ц” bilan yoziladi (sentyabr → сентябрь). Ularni qoidadan aniqlab bo‘lmaydi — natijani ko‘zdan kechiring.',
    en: 'Limitation: some words borrowed from Russian are spelled with “ь” or “ц” in Cyrillic (sentyabr → сентябрь). No rule can detect them, so give the result a quick read.',
  },
  offline: { uz: 'Hammasi brauzeringizda ishlaydi — matn hech qayerga yuborilmaydi.', en: 'Everything runs in your browser — your text isn’t sent anywhere.' },
} satisfies Record<string, L>

const countWords = (s: string) => (s.trim() ? s.trim().split(/\s+/u).length : 0)

export default function LotinKirill() {
  const { t } = useLang()
  const [direction, setDirection] = useStoredState<Direction>('demo:lotin-kirill:dir', () => 'lat2cyr', (v): v is Direction => v === 'lat2cyr' || v === 'cyr2lat')
  const [style, setStyle] = useStoredState<ApostropheStyle>(
    'demo:lotin-kirill:style',
    () => 'typographic',
    (v): v is ApostropheStyle => v === 'typographic' || v === 'modifier' || v === 'ascii',
  )
  const [input, setInput] = useStoredState<string>('demo:lotin-kirill:text', () => SAMPLE_LATIN, (v): v is string => typeof v === 'string')
  const [copy, setCopy] = useState<'idle' | 'copied' | 'failed'>('idle')
  const fileRef = useRef<HTMLInputElement>(null)

  const output = useMemo(
    () => (direction === 'lat2cyr' ? latinToCyrillic(input) : cyrillicToLatin(input, style)),
    [direction, input, style],
  )
  const detected = useMemo(() => detectScript(input), [input])
  const mismatch = (direction === 'lat2cyr' && detected === 'cyrillic') || (direction === 'cyr2lat' && detected === 'latin')

  useEffect(() => {
    if (copy === 'idle') return
    const id = setTimeout(() => setCopy('idle'), 2200)
    return () => clearTimeout(id)
  }, [copy])

  const from = direction === 'lat2cyr' ? S.latin : S.cyrillic
  const to = direction === 'lat2cyr' ? S.cyrillic : S.latin

  const swap = () => {
    setInput(output)
    setDirection(direction === 'lat2cyr' ? 'cyr2lat' : 'lat2cyr')
  }

  const loadSample = () => {
    setInput(direction === 'lat2cyr' ? SAMPLE_LATIN : latinToCyrillic(SAMPLE_LATIN))
  }

  const copyOutput = async () => {
    try {
      await navigator.clipboard.writeText(output)
      setCopy('copied')
    } catch {
      setCopy('failed')
    }
  }

  const openFile = async (file: File | undefined) => {
    if (!file) return
    const text = await file.text()
    setInput(text)
    const script = detectScript(text)
    if (script) setDirection(script === 'latin' ? 'lat2cyr' : 'cyr2lat')
  }

  return (
    <div className="mx-auto w-full max-w-[84rem] px-3 py-5 sm:px-5 lg:py-8">
      <h1 className="sr-only">{t(S.heading)}</h1>

      {/* Boshqaruv */}
      <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-accent/10 bg-ink-2 p-2.5">
        <div role="group" aria-label={t(S.direction)} className="flex rounded-xl bg-ink p-1">
          {(['lat2cyr', 'cyr2lat'] as const).map((d) => (
            <button
              key={d}
              type="button"
              aria-pressed={direction === d}
              onClick={() => setDirection(d)}
              className={`min-h-10 rounded-lg px-3.5 text-[0.88rem] font-semibold transition-colors ${
                direction === d ? 'bg-accent text-ink' : 'text-muted hover:text-fg'
              }`}
            >
              {d === 'lat2cyr' ? `${t(S.latin)} → ${t(S.cyrillic)}` : `${t(S.cyrillic)} → ${t(S.latin)}`}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={swap}
          title={t(S.swap)}
          aria-label={t(S.swap)}
          className="grid h-10 w-10 place-items-center rounded-xl border border-accent/15 text-fg-2 hover:border-accent/50 hover:text-fg"
        >
          <ArrowLeftRight size={17} aria-hidden="true" />
        </button>

        {direction === 'cyr2lat' && (
          <label className="flex items-center gap-2 text-[0.85rem] text-muted">
            {t(S.style)}
            <select
              value={style}
              onChange={(e) => setStyle(e.target.value as ApostropheStyle)}
              className="min-h-10 rounded-xl border border-accent/15 bg-ink px-2.5 text-[0.85rem] text-fg-2 focus:border-accent/60 focus:outline-none"
            >
              <option value="typographic">{t(S.styleTypographic)}</option>
              <option value="modifier">{t(S.styleModifier)}</option>
              <option value="ascii">{t(S.styleAscii)}</option>
            </select>
          </label>
        )}

        <div className="ml-auto flex flex-wrap gap-1.5">
          <button type="button" onClick={loadSample} className="btn btn-ghost btn-sm">
            <Sparkles size={15} aria-hidden="true" />
            {t(S.sample)}
          </button>
          <button type="button" onClick={() => fileRef.current?.click()} className="btn btn-ghost btn-sm">
            <FileUp size={15} aria-hidden="true" />
            {t(S.open)}
          </button>
          <input
            ref={fileRef}
            type="file"
            accept=".txt,text/plain"
            className="hidden"
            onChange={(e) => {
              void openFile(e.target.files?.[0])
              e.target.value = ''
            }}
          />
          <button type="button" onClick={() => setInput('')} className="btn btn-ghost btn-sm" disabled={!input}>
            <Eraser size={15} aria-hidden="true" />
            {t(S.clear)}
          </button>
        </div>
      </div>

      {mismatch && (
        <div role="status" className="mt-3 flex flex-wrap items-center gap-3 rounded-xl border border-accent/30 bg-accent/[0.07] px-4 py-2.5 text-[0.88rem] text-fg-2">
          <Info size={16} aria-hidden="true" className="text-accent" />
          {detected === 'cyrillic' ? t(S.detectedCyr) : t(S.detectedLat)}
          <button
            type="button"
            onClick={() => setDirection(detected === 'cyrillic' ? 'cyr2lat' : 'lat2cyr')}
            className="font-semibold text-accent-2 underline decoration-accent/40 underline-offset-4 hover:text-fg"
          >
            {t(S.switchDir)}
          </button>
        </div>
      )}

      {/* Ikki panel */}
      <div className="mt-3 grid gap-3 md:grid-cols-2">
        <section aria-labelledby="lk-in" className="flex flex-col rounded-2xl border border-accent/10 bg-ink-2">
          <header className="flex items-center justify-between border-b border-accent/10 px-4 py-3">
            <h2 id="lk-in" className="text-[0.92rem] font-semibold text-fg">
              {t(S.input)} <span className="font-normal text-muted">· {t(from)}</span>
            </h2>
            <span className="text-[0.78rem] text-faint tabular-nums">
              {input.length} {t(S.chars)} · {countWords(input)} {t(S.words)}
            </span>
          </header>
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={direction === 'lat2cyr' ? t(S.placeholderLat) : t(S.placeholderCyr)}
            aria-labelledby="lk-in"
            spellCheck={false}
            className="min-h-[18rem] flex-1 resize-y bg-transparent p-4 text-[1.02rem] leading-relaxed text-fg placeholder:text-faint focus:outline-none md:min-h-[24rem]"
          />
        </section>

        <section aria-labelledby="lk-out" className="flex flex-col rounded-2xl border border-accent/25 bg-ink-2">
          <header className="flex items-center justify-between border-b border-accent/10 px-4 py-3">
            <h2 id="lk-out" className="text-[0.92rem] font-semibold text-fg">
              {t(S.output)} <span className="font-normal text-muted">· {t(to)}</span>
            </h2>
            <span className="text-[0.78rem] text-faint tabular-nums">
              {output.length} {t(S.chars)}
            </span>
          </header>
          <output
            aria-labelledby="lk-out"
            aria-live="off"
            className="block min-h-[18rem] flex-1 overflow-auto p-4 text-[1.02rem] leading-relaxed whitespace-pre-wrap text-fg md:min-h-[24rem]"
          >
            {output || <span className="text-faint">{t(S.outputEmpty)}</span>}
          </output>
          <footer className="flex flex-wrap items-center gap-2 border-t border-accent/10 px-3 py-2.5">
            <button type="button" onClick={copyOutput} disabled={!output} className="btn btn-primary btn-sm">
              {copy === 'copied' ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
              {copy === 'copied' ? t(S.copied) : t(S.copy)}
            </button>
            <button
              type="button"
              disabled={!output}
              onClick={() => downloadText(direction === 'lat2cyr' ? 'matn-kirill.txt' : 'matn-lotin.txt', output)}
              className="btn btn-ghost btn-sm"
            >
              <Download size={15} aria-hidden="true" />
              {t(S.download)}
            </button>
            <p role="status" className="text-[0.82rem] text-muted">
              {copy === 'failed' && t(S.copyFailed)}
            </p>
          </footer>
        </section>
      </div>

      <div className="mt-4 grid gap-3 text-[0.85rem] leading-relaxed md:grid-cols-2">
        <div className="rounded-2xl border border-accent/10 p-4">
          <p className="font-semibold text-fg-2">{t(S.rulesTitle)}</p>
          <p className="mt-1.5 text-muted">{t(S.rules)}</p>
        </div>
        <div className="rounded-2xl border border-accent/10 p-4">
          <p className="text-muted">{t(S.limit)}</p>
          <p className="mt-2 text-faint">{t(S.offline)}</p>
        </div>
      </div>
    </div>
  )
}
