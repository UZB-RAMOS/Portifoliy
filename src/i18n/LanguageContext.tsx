import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import type { L, Lang } from '../content/types'
import { ui } from '../content/ui'
import { LanguageContext, type LanguageValue } from './context'

const STORAGE_KEY = 'portfolio-lang'
const DEFAULT_LANG: Lang = 'uz'

function readInitialLang(): Lang {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved === 'uz' || saved === 'en') return saved
  } catch {
    // localStorage yopiq bo'lishi mumkin (masalan, maxfiy rejim) — standart tilni ishlatamiz
  }
  return DEFAULT_LANG
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(readInitialLang)

  const setLang = useCallback((next: Lang) => {
    setLangState(next)
    try {
      localStorage.setItem(STORAGE_KEY, next)
    } catch {
      // saqlab bo'lmasa ham til almashadi
    }
  }, [])

  const toggle = useCallback(() => setLang(lang === 'uz' ? 'en' : 'uz'), [lang, setLang])

  // <html lang>, sarlavha va meta tavsifni tilga moslash
  useEffect(() => {
    document.documentElement.lang = lang
    document.querySelector('meta[name="description"]')?.setAttribute('content', ui.meta.description[lang])
  }, [lang])

  const value = useMemo<LanguageValue>(
    () => ({ lang, setLang, toggle, t: (text: L) => text[lang] }),
    [lang, setLang, toggle],
  )

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}
