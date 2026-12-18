/**
 * Kichik router: History API ustida. Kutubxona kerak emas — saytda 8 ta yo'l bor.
 *
 *   /                 bosh sahifa
 *   /projects         loyihalar
 *   /projects/:id     loyiha tafsiloti
 *   /demo/:id         jonli demo (to'liq ekran)
 *   /about            men haqimda (ko'nikmalar va o'rganish yo'li bilan)
 *   /lab              AI laboratoriya
 *   /contact          aloqa
 */
import { useSyncExternalStore } from 'react'

export type Route =
  | { name: 'home' }
  | { name: 'projects' }
  | { name: 'project'; id: string }
  | { name: 'demo'; id: string }
  | { name: 'about' }
  | { name: 'lab' }
  | { name: 'contact' }
  | { name: 'notFound' }

export type PageName = Route['name']

export function matchRoute(pathname: string): Route {
  const parts = pathname.split('/').filter(Boolean).map(decodeURIComponent)
  const [first, second, ...rest] = parts
  if (rest.length > 0) return { name: 'notFound' }
  if (!first) return { name: 'home' }
  if (first === 'projects') return second ? { name: 'project', id: second } : { name: 'projects' }
  if (first === 'demo' && second) return { name: 'demo', id: second }
  if (second) return { name: 'notFound' }
  if (first === 'about' || first === 'lab' || first === 'contact') return { name: first }
  return { name: 'notFound' }
}

/* ---------------- Joylashuv holati ---------------- */

const listeners = new Set<() => void>()
let navType: 'push' | 'pop' | 'initial' = 'initial'

function notify() {
  listeners.forEach((l) => l())
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

/**
 * Sayt ichki manzilda turishi mumkin: GitHub Pages'da u /Portifoliy/ ostida ochiladi.
 * Vite `base` sozlamasidan olinadi ('' — domen ildizida, '/Portifoliy' — ichki manzilda).
 * Ilova ichida yo'llar doim /projects ko'rinishida yoziladi, brauzer manziliga esa base qo'shiladi.
 */
const BASE = import.meta.env.BASE_URL.replace(/\/+$/, '')

/** Ilova ichidagi yo'lni (/projects, /portrait/portrait.webp) brauzerdagi haqiqiy manzilga aylantiradi. */
export function withBase(path: string): string {
  return BASE && path.startsWith('/') ? BASE + path : path
}

function stripBase(pathname: string): string {
  if (!BASE) return pathname
  if (pathname === BASE) return '/'
  return pathname.startsWith(`${BASE}/`) ? pathname.slice(BASE.length) : pathname
}

const getHref = () => stripBase(window.location.pathname) + window.location.search + window.location.hash

if (typeof window !== 'undefined') {
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual'
  if (!history.state?.key) history.replaceState({ key: newKey() }, '')
  window.addEventListener('popstate', () => {
    // #havola bosilganda yangi yozuvda kalit bo'lmaydi — qo'shib qo'yamiz
    if (!history.state?.key) history.replaceState({ key: newKey() }, '')
    navType = 'pop'
    notify()
  })
}

function newKey() {
  return Math.random().toString(36).slice(2, 10)
}

/** Har bir tarix yozuvi uchun aylantirish joyi — "Orqaga" bosilganda shu joyga qaytiladi. */
const scrollPositions = new Map<string, number>()

export function currentKey(): string {
  return (history.state?.key as string | undefined) ?? 'initial'
}

export function savedScroll(key: string): number | undefined {
  return scrollPositions.get(key)
}

export function lastNavigationType() {
  return navType
}

export function navigate(to: string, { replace = false }: { replace?: boolean } = {}) {
  const url = new URL(withBase(to), window.location.href)
  if (url.origin !== window.location.origin) {
    window.location.assign(url.href)
    return
  }
  const next = url.pathname + url.search + url.hash
  if (stripBase(url.pathname) + url.search + url.hash === getHref() && !replace) {
    // Shu sahifaning o'zi: faqat yuqoriga yoki #bo'limga aylantiramiz
    scrollToHash(url.hash)
    return
  }
  scrollPositions.set(currentKey(), window.scrollY)
  const state = { key: newKey() }
  if (replace) history.replaceState(state, '', next)
  else history.pushState(state, '', next)
  navType = 'push'
  notify()
}

/** #bo'limga (yoki hash bo'lmasa — sahifa boshiga) aylantiradi. Element topilsa true. */
export function scrollToHash(hash: string, behavior: ScrollBehavior = 'auto'): boolean {
  if (!hash || hash === '#') {
    window.scrollTo({ top: 0, behavior })
    return true
  }
  const el = document.getElementById(decodeURIComponent(hash.slice(1)))
  if (!el) return false
  el.scrollIntoView({ behavior, block: 'start' })
  return true
}

/** Joriy manzil (pathname + hash). Manzil o'zgarsa komponent qayta chiziladi. */
export function useLocation() {
  const href = useSyncExternalStore(subscribe, getHref, () => '/')
  const url = new URL(href, 'http://x')
  return { pathname: url.pathname, hash: url.hash, href }
}

export function useRoute(): Route {
  return matchRoute(useLocation().pathname)
}
