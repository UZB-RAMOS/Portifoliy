import { useContext } from 'react'
import { LanguageContext } from './context'

export function useLang() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLang() LanguageProvider ichida ishlatilishi kerak')
  return ctx
}
