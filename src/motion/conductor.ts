/**
 * Dirijyor: butun sayt uchun bitta kuzatuvchi va bitta ritm.
 *
 * "Sahna" (Stage) ekranga kirganda unga data-in belgisi qo'yiladi, ichidagi .enter elementlari esa
 * o'z tomonidan joyiga keladi (harakatning o'zi — index.css da). Bir vaqtda ko'ringan sahnalar yuqoridan
 * pastga, chapdan o'ngga navbat oladi (--order), shuning uchun hammasi bir maromda joylashadi.
 *
 * Kuzatiladigan element hech qachon surilmaydi: surilgan element ekrandan tashqarida bo'lib,
 * kuzatuvchiga ko'rinmay qolardi.
 */
import { lastNavigationType } from '../router/router'

/** Navbat shundan oshmaydi — sahifa oxiridagi narsalar kutib qolmasin */
const MAX_ORDER = 5

let observer: IntersectionObserver | undefined

/** go — harakat bilan, now — darhol (harakatsiz) */
function reveal(el: Element, mode: 'go' | 'now', order = 0) {
  const stage = el as HTMLElement
  stage.style.setProperty('--order', String(Math.min(order, MAX_ORDER)))
  stage.dataset.in = mode
}

function getObserver() {
  observer ??= new IntersectionObserver(
    (entries, io) => {
      const entering: IntersectionObserverEntry[] = []
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        // Tez aylantirilganda yoki #havola bilan o'tib ketilgan narsa — o'ynatmasdan ko'rsatamiz
        if (entry.boundingClientRect.bottom < 0) reveal(entry.target, 'now')
        else entering.push(entry)
        io.unobserve(entry.target)
      }
      entering
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top || a.boundingClientRect.left - b.boundingClientRect.left)
        .forEach((entry, i) => reveal(entry.target, 'go', i))
    },
    // Tepa chegara ataylab juda uzoq: ekrandan o'tib ketgan narsa ham "ko'rindi" deb hisoblanadi
    { rootMargin: '1000000px 0px -48px 0px' },
  )
  return observer
}

export function watchStage(el: HTMLElement): () => void {
  if (el.dataset.in) return () => {}
  // "Orqaga" bosilganda sahifa avvalgi holida, kutdirmasdan turishi kerak
  if (lastNavigationType() === 'pop' || typeof IntersectionObserver === 'undefined') {
    reveal(el, 'now')
    return () => {}
  }
  const io = getObserver()
  io.observe(el)
  return () => io.unobserve(el)
}
