import { useEffect, useState, type Dispatch, type SetStateAction } from 'react'

/**
 * localStorage'da saqlanadigan holat. Saqlab bo'lmasa (maxfiy rejim, to'lgan xotira) —
 * oddiy holat sifatida ishlayveradi.
 */
export function useStoredState<T>(
  key: string,
  initial: () => T,
  isValid: (value: unknown) => value is T = (v): v is T => v !== null && v !== undefined,
): [T, Dispatch<SetStateAction<T>>] {
  const [value, setValue] = useState<T>(() => {
    try {
      const raw = localStorage.getItem(key)
      if (raw !== null) {
        const parsed: unknown = JSON.parse(raw)
        if (isValid(parsed)) return parsed
      }
    } catch {
      // buzilgan yoki yopiq xotira — boshlang'ich qiymat
    }
    return initial()
  })

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch {
      // saqlab bo'lmadi — demo baribir ishlaydi
    }
  }, [key, value])

  return [value, setValue]
}

export const uid = () => Math.random().toString(36).slice(2, 10)

export const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v))

/** Matnni fayl qilib yuklab olish */
export function downloadText(filename: string, text: string) {
  downloadBlob(filename, new Blob([text], { type: 'text/plain;charset=utf-8' }))
}

export function downloadBlob(filename: string, blob: Blob) {
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  document.body.append(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}

export const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/**
 * Raqamni tanlangan tilda formatlash: o'zbekchada "1 128" va "1,71", inglizchada "1,128" va "1.71".
 * Chrome'ning ICU ma'lumotida o'zbek raqam formati yo'q, shuning uchun o'zbekchasi qo'lda.
 */
export function formatNumber(n: number, lang: string, digits = 0): string {
  if (lang !== 'uz') return n.toLocaleString('en-US', { minimumFractionDigits: digits, maximumFractionDigits: digits })
  const [int, frac] = n.toFixed(digits).split('.')
  const grouped = int.replace(/\B(?=(\d{3})+(?!\d))/g, '\u202f')
  return frac ? `${grouped},${frac}` : grouped
}
