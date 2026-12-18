import { createContext } from 'react'
import type { L, Lang } from '../content/types'

export interface LanguageValue {
  lang: Lang
  setLang: (lang: Lang) => void
  toggle: () => void
  /** Ikki tilli matndan joriy tildagisini qaytaradi */
  t: (text: L) => string
}

export const LanguageContext = createContext<LanguageValue | null>(null)
