import { useLayoutEffect, useRef } from 'react'
import { currentKey, lastNavigationType, savedScroll, scrollToHash, useLocation } from './router'

/**
 * Sahifa almashganda aylantirish joyini boshqaradi:
 *   yangi sahifa — boshidan (yoki #bo'limdan), "Orqaga" — oldingi joyga.
 * Shuningdek fokusni yangi sahifaning asosiy qismiga ko'chiradi (ekran o'quvchilar uchun).
 */
export function ScrollManager() {
  const { href, hash } = useLocation()
  const first = useRef(true)

  useLayoutEffect(() => {
    const type = lastNavigationType()
    const isFirst = first.current
    first.current = false
    const restore = type === 'pop' ? savedScroll(currentKey()) : undefined

    // Lazy sahifa hali chizilmagan bo'lishi mumkin — bir necha kadr urinib ko'ramiz
    let tries = 0
    let frame = 0
    const apply = () => {
      if (restore !== undefined) {
        window.scrollTo(0, restore)
        if (Math.abs(window.scrollY - restore) < 2 || tries++ > 30) return
      } else if (hash) {
        if (scrollToHash(hash) || tries++ > 30) return
      } else {
        window.scrollTo(0, 0)
        return
      }
      frame = requestAnimationFrame(apply)
    }
    if (!(isFirst && !hash)) apply()

    if (!isFirst && type === 'push') {
      document.getElementById('main')?.focus({ preventScroll: true })
    }
    return () => cancelAnimationFrame(frame)
  }, [href, hash])

  return null
}
