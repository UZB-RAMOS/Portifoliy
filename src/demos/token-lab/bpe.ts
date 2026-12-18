/**
 * O'quv BPE (Byte Pair Encoding) tokenizatori.
 * 1) Matn "so'z"larga bo'linadi (oldidagi bo'shliq so'zga qo'shiladi — GPT uslubida).
 * 2) Har bir so'z belgilarga bo'linadi.
 * 3) Eng ko'p uchraydigan qo'shni juftlik bitta tokenga birlashtiriladi; bu takrorlanadi.
 */

export interface Merge {
  a: string
  b: string
  count: number
}

export interface Trained {
  /** Matndagi so'zlar tartibi bilan (takrorlar bilan) */
  sequence: string[]
  unique: string[]
  merges: Merge[]
  /** counts[k] — k ta birlashtirishdan keyingi jami tokenlar soni */
  counts: number[]
  alphabet: number
  chars: number
}

const PRETOKEN = / ?[\p{L}\p{M}'‘’ʻʼ`]+| ?\p{N}+| ?[^\s\p{L}\p{N}]+|\s+(?!\S)|\s+/gu

export function pretokenize(text: string): string[] {
  return text.match(PRETOKEN) ?? []
}

const SEP = '\u0000'

export function train(text: string, maxMerges: number): Trained {
  const sequence = pretokenize(text)
  const freq = new Map<string, number>()
  for (const w of sequence) freq.set(w, (freq.get(w) ?? 0) + 1)
  const unique = [...freq.keys()]
  const words = unique.map((w) => ({
    tokens: Array.from(w),
    freq: freq.get(w)!,
  }))
  const alphabet = new Set(Array.from(text)).size

  const total = () => words.reduce((sum, w) => sum + w.tokens.length * w.freq, 0)
  const counts = [total()]
  const merges: Merge[] = []

  for (let m = 0; m < maxMerges; m++) {
    const pairs = new Map<string, number>()
    for (const w of words) {
      for (let i = 0; i < w.tokens.length - 1; i++) {
        const key = w.tokens[i] + SEP + w.tokens[i + 1]
        pairs.set(key, (pairs.get(key) ?? 0) + w.freq)
      }
    }
    let bestKey = ''
    let best = 1
    for (const [key, count] of pairs) {
      if (count > best) {
        best = count
        bestKey = key
      }
    }
    // Ikki martadan kam uchraydigan juftlikni birlashtirishdan foyda yo'q
    if (!bestKey) break
    const [a, b] = bestKey.split(SEP)
    merges.push({ a, b, count: best })
    for (const w of words) w.tokens = applyMerge(w.tokens, a, b)
    counts.push(total())
  }

  return {
    sequence,
    unique,
    merges,
    counts,
    alphabet,
    chars: Array.from(text).length,
  }
}

function applyMerge(tokens: string[], a: string, b: string): string[] {
  const out: string[] = []
  for (let i = 0; i < tokens.length; i++) {
    if (i < tokens.length - 1 && tokens[i] === a && tokens[i + 1] === b) {
      out.push(a + b)
      i++
    } else out.push(tokens[i])
  }
  return out
}

/** Birinchi k ta birlashtirish bilan matnni tokenlarga bo'lish */
export function encode(trained: Trained, k: number): string[][] {
  const cache = new Map<string, string[]>()
  for (const w of trained.unique) {
    let tokens = Array.from(w)
    for (let m = 0; m < k; m++) tokens = applyMerge(tokens, trained.merges[m].a, trained.merges[m].b)
    cache.set(w, tokens)
  }
  return trained.sequence.map((w) => cache.get(w)!)
}
