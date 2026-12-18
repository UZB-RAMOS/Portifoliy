/**
 * O'zbek tili: lotin ⇄ kirill o'girish qoidalari.
 *
 * Lotin → kirill:
 *   o‘ g‘ (har qanday tutuq/apostrof bilan) → ў ғ;  sh ch → ш ч;  yo yu ya ye → ё ю я е
 *   e — so'z boshida va unlidan keyin → э, qolgan joyda → е
 *   ye — undoshdan keyin → ъе (obyekt → объект)
 *   s’h (Is’hoq) — tutuq "sh" ni ajratadi → сҳ
 *   so'z ichidagi tutuq belgisi (ma’no) → ъ
 *
 * Kirill → lotin:
 *   ў ғ → o‘ g‘ (uslub tanlanadi);  ш щ → sh;  ч → ch;  ё ю я → yo yu ya
 *   е — so'z boshida, unlidan va ъ/ь dan keyin → ye, aks holda → e
 *   ц — unlidan keyin → ts, aks holda → s;  ь → (tushib qoladi);  ъ → tutuq
 *   сҳ → s’h
 */

export type ApostropheStyle = 'typographic' | 'modifier' | 'ascii'

const STYLES: Record<ApostropheStyle, { okina: string; tutuq: string }> = {
  typographic: { okina: '‘', tutuq: '’' }, // o‘  ma’no
  modifier: { okina: 'ʻ', tutuq: 'ʼ' }, // oʻ  maʼno (rasmiy Unicode belgilar)
  ascii: { okina: "'", tutuq: "'" }, // o'  ma'no
}

const APOSTROPHES = new Set(["'", '‘', '’', '`', 'ʻ', 'ʼ', '´'])
const isApos = (ch: string | undefined) => ch !== undefined && APOSTROPHES.has(ch)

const LATIN_VOWELS = new Set(['a', 'e', 'i', 'o', 'u'])
const CYR_VOWELS = new Set(['а', 'е', 'ё', 'и', 'о', 'у', 'ў', 'э', 'ю', 'я', 'ы'])

const isLetter = (ch: string | undefined) => ch !== undefined && /\p{L}/u.test(ch)
const isUpper = (ch: string | undefined) => ch !== undefined && ch !== ch.toLowerCase() && ch === ch.toUpperCase()

/* ---------------- Lotin → kirill ---------------- */

const LAT_TO_CYR: Record<string, string> = {
  a: 'а', b: 'б', c: 'ц', d: 'д', f: 'ф', g: 'г', h: 'ҳ', i: 'и', j: 'ж', k: 'к', l: 'л', m: 'м',
  n: 'н', o: 'о', p: 'п', q: 'қ', r: 'р', s: 'с', t: 'т', u: 'у', v: 'в', w: 'в', x: 'х', z: 'з',
}

/** Oldingi belgi so'z chegarasimi (so'z boshi) */
function wordStart(s: string, i: number) {
  return i === 0 || !isLetter(s[i - 1]) && !isApos(s[i - 1])
}

/** Oldingi harf (tutuqlarni hisobga olmasdan) unlimi */
function prevLatinIsVowel(s: string, i: number) {
  const prev = s[i - 1]
  return prev !== undefined && LATIN_VOWELS.has(prev.toLowerCase())
}

const caseLike = (source: string, cyr: string) => (isUpper(source) ? cyr.toUpperCase() : cyr)

export function latinToCyrillic(input: string): string {
  const s = input.normalize('NFC')
  let out = ''
  let i = 0
  while (i < s.length) {
    const c = s[i]
    const lower = c.toLowerCase()
    const next = s[i + 1]
    const nextLower = next?.toLowerCase()

    // o‘ / g‘ — o'zi bitta harf
    if ((lower === 'o' || lower === 'g') && isApos(next)) {
      out += caseLike(c, lower === 'o' ? 'ў' : 'ғ')
      i += 2
      continue
    }
    if (lower === 's' && nextLower === 'h') {
      out += caseLike(c, 'ш')
      i += 2
      continue
    }
    if (lower === 'c' && nextLower === 'h') {
      out += caseLike(c, 'ч')
      i += 2
      continue
    }
    if (lower === 'y' && nextLower !== undefined && 'ouae'.includes(nextLower)) {
      // yo‘l → йўл: "yo" dan keyin tutuq bo'lsa, bu "y" + "o‘"
      if (nextLower === 'o' && isApos(s[i + 2])) {
        out += caseLike(c, 'й')
        i += 1
        continue
      }
      if (nextLower === 'e') {
        const afterConsonant = !wordStart(s, i) && !prevLatinIsVowel(s, i) && isLetter(s[i - 1])
        out += (afterConsonant ? 'ъ' : '') + caseLike(c, 'е')
        i += 2
        continue
      }
      const map: Record<string, string> = { o: 'ё', u: 'ю', a: 'я' }
      out += caseLike(c, map[nextLower])
      i += 2
      continue
    }
    if (lower === 'y') {
      out += caseLike(c, 'й')
      i += 1
      continue
    }
    if (lower === 'e') {
      out += caseLike(c, wordStart(s, i) || prevLatinIsVowel(s, i) ? 'э' : 'е')
      i += 1
      continue
    }
    if (isApos(c)) {
      const prev = s[i - 1]
      // s’h: tutuq faqat ajratib turadi
      if (prev?.toLowerCase() === 's' && nextLower === 'h') {
        i += 1
        continue
      }
      // So'z ichidagi tutuq belgisi → ъ; qolganlari (qo'shtirnoq va h.k.) o'z holicha
      out += isLetter(prev) && isLetter(next) ? (isUpper(prev) && isUpper(next) ? 'Ъ' : 'ъ') : c
      i += 1
      continue
    }
    const mapped = LAT_TO_CYR[lower]
    out += mapped ? caseLike(c, mapped) : c
    i += 1
  }
  return out
}

/* ---------------- Kirill → lotin ---------------- */

const CYR_TO_LAT: Record<string, string> = {
  а: 'a', б: 'b', в: 'v', г: 'g', д: 'd', ж: 'j', з: 'z', и: 'i', й: 'y', к: 'k', л: 'l', м: 'm',
  н: 'n', о: 'o', п: 'p', р: 'r', с: 's', т: 't', у: 'u', ф: 'f', х: 'x', ч: 'ch', ш: 'sh', щ: 'sh',
  ы: 'i', э: 'e', ё: 'yo', ю: 'yu', я: 'ya', қ: 'q', ҳ: 'h',
}

/**
 * Ko'p harfli moslikning bosh harf shakli: "Ш" → "Sh" (Shahar), lekin butun so'z katta bo'lsa → "SH" (SHAHAR).
 */
function upperMulti(latin: string, s: string, i: number) {
  const next = s[i + 1]
  const prev = s[i - 1]
  const allCaps = (isLetter(next) && isUpper(next)) || (isLetter(prev) && isUpper(prev) && !(isLetter(next) && !isUpper(next)))
  return allCaps ? latin.toUpperCase() : latin[0].toUpperCase() + latin.slice(1)
}

export function cyrillicToLatin(input: string, style: ApostropheStyle = 'typographic'): string {
  const { okina, tutuq } = STYLES[style]
  const s = input.normalize('NFC')
  let out = ''
  for (let i = 0; i < s.length; i++) {
    const c = s[i]
    const lower = c.toLowerCase()
    const upper = isUpper(c)
    const prev = s[i - 1]
    const prevLower = prev?.toLowerCase()
    const next = s[i + 1]

    const emit = (latin: string) => {
      if (!upper) out += latin
      else out += latin.length > 1 ? upperMulti(latin, s, i) : latin.toUpperCase()
    }

    switch (lower) {
      case 'ў':
        emit('o')
        out += okina
        continue
      case 'ғ':
        emit('g')
        out += okina
        continue
      case 'е': {
        const ye = i === 0 || !isLetter(prev) || (prevLower !== undefined && (CYR_VOWELS.has(prevLower) || prevLower === 'ъ' || prevLower === 'ь'))
        emit(ye ? 'ye' : 'e')
        continue
      }
      case 'ц': {
        const afterVowel = prevLower !== undefined && CYR_VOWELS.has(prevLower)
        emit(afterVowel ? 'ts' : 's')
        continue
      }
      case 'ь':
        continue
      case 'ъ':
        // объект → obyekt: е o'zi "ye" bo'ladi; boshqa joyda — tutuq belgisi
        if (next?.toLowerCase() === 'е') continue
        out += tutuq
        continue
      case 'с':
        emit('s')
        // сҳ → s’h ("sh" bilan adashmasligi uchun)
        if (next?.toLowerCase() === 'ҳ') out += tutuq
        continue
      default: {
        const mapped = CYR_TO_LAT[lower]
        if (mapped) emit(mapped)
        else out += c
      }
    }
  }
  return out
}

/** Matn qaysi yozuvda ekanini taxmin qilish (avtomatik yo'nalish uchun) */
export function detectScript(text: string): 'latin' | 'cyrillic' | null {
  let lat = 0
  let cyr = 0
  for (const ch of text) {
    if (/[a-zA-Z]/.test(ch)) lat++
    else if (/[Ѐ-ӿ]/.test(ch)) cyr++
  }
  if (lat + cyr < 3) return null
  return cyr > lat ? 'cyrillic' : 'latin'
}
