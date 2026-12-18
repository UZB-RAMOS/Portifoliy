import { useEffect, type RefObject } from 'react'

/**
 * Element ekrandan o'tish ulushini (0..1) --p o'zgaruvchisiga yozadi; siljishning o'zi CSS da.
 *   leave — element ekran tepasidan chiqib ketishi (0: hali joyida, 1: butunlay o'tdi)
 *   pass  — ekranga pastdan kirib, tepadan chiqqunicha
 */
export function useScrollVar(ref: RefObject<HTMLElement | null>, mode: 'leave' | 'pass') {
  useEffect(() => {
    const el = ref.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let frame = 0
    let last = -1
    const update = () => {
      frame = 0
      const { top, height } = el.getBoundingClientRect()
      const raw = mode === 'leave' ? -top / height : (window.innerHeight - top) / (window.innerHeight + height)
      const p = Math.round(Math.min(1, Math.max(0, raw)) * 1000) / 1000
      if (p !== last) el.style.setProperty('--p', String((last = p)))
    }
    const schedule = () => {
      frame ||= requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [ref, mode])
}
