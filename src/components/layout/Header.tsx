import { Menu, X } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { profile } from '../../content/profile'
import { ui } from '../../content/ui'
import { useLang } from '../../i18n/useLang'
import { Enter, Stage } from '../../motion/Stage'
import { Link } from '../../router/Link'
import { useLocation } from '../../router/router'
import { Monogram } from '../ui/Monogram'
import { LanguageSwitch } from './LanguageSwitch'

/** Sahifalar: yo'l va menyudagi nomi */
const NAV = [
  { to: '/', label: 'home' },
  { to: '/projects', label: 'projects' },
  { to: '/about', label: 'about' },
  { to: '/lab', label: 'lab' },
  { to: '/contact', label: 'contact' },
] as const satisfies readonly { to: string; label: keyof typeof ui.nav }[]

const isActive = (pathname: string, to: string) => (to === '/' ? pathname === '/' : pathname === to || pathname.startsWith(`${to}/`))

export function Header() {
  const { t } = useLang()
  const { pathname } = useLocation()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)
  const firstLink = useRef<HTMLAnchorElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Mobil menyu: Esc bilan yopish, sahifa aylantirishni to'xtatish, fokusni boshqarish
  useEffect(() => {
    if (!open) return
    const button = menuButton.current
    document.documentElement.setAttribute('data-menu-open', '')
    firstLink.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    const onResize = () => {
      if (window.innerWidth >= 920) setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    window.addEventListener('resize', onResize)
    return () => {
      document.documentElement.removeAttribute('data-menu-open')
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('resize', onResize)
      button?.focus({ preventScroll: true })
    }
  }, [open])

  return (
    <>
      <Stage
        as="header"
        className={`clip-x safe-x fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-300 ${
          scrolled || open ? 'border-b border-accent/10 bg-ink/85 backdrop-blur-md' : 'border-b border-transparent'
        }`}
      >
        <div className="container-site flex h-16 items-center justify-between gap-6 md:h-[4.5rem]">
          <Enter from="left">
            <Link to="/" className="group flex min-h-11 items-center gap-3" aria-label={t(ui.nav.homeLink)}>
              <Monogram size={34} className="transition-transform duration-500 group-hover:rotate-[-18deg]" />
              <span className="font-serif text-[1.05rem] tracking-tight text-fg">{profile.shortName}</span>
            </Link>
          </Enter>

          <nav aria-label={t(ui.nav.primary)} className="hidden min-[920px]:block">
            <Enter as="ul" from="top" beat={1} className="!flex items-center gap-1">
              {NAV.map((item) => {
                const active = isActive(pathname, item.to)
                return (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      aria-current={active ? 'page' : undefined}
                      className={`relative rounded-full px-3.5 py-2 text-[0.9rem] font-medium transition-colors ${
                        active ? 'text-fg' : 'text-muted hover:text-fg'
                      }`}
                    >
                      {t(ui.nav[item.label])}
                      <span
                        aria-hidden="true"
                        className={`absolute inset-x-3.5 -bottom-0.5 h-px bg-accent transition-opacity duration-300 ${
                          active ? 'opacity-100' : 'opacity-0'
                        }`}
                      />
                    </Link>
                  </li>
                )
              })}
            </Enter>
          </nav>

          <Enter from="right" className="!flex items-center gap-3">
            <LanguageSwitch />
            <Link to="/contact" className="btn btn-primary btn-sm hidden sm:inline-flex">
              {t(ui.nav.cta)}
            </Link>
            <button
              ref={menuButton}
              type="button"
              className="grid h-10 w-10 place-items-center rounded-full border border-accent/20 text-fg min-[920px]:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? t(ui.nav.menuClose) : t(ui.nav.menuOpen)}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
            </button>
          </Enter>
        </div>
      </Stage>

      {/* Menyu header'dan tashqarida: header'dagi backdrop-filter fixed elementni o'z ichiga qamab qo'yadi */}
      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-menu"
            aria-label={t(ui.nav.primary)}
            className="safe-x fixed inset-x-0 top-16 bottom-0 z-40 overflow-x-hidden overflow-y-auto border-t border-accent/10 bg-ink md:top-[4.5rem] min-[920px]:hidden"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          >
            <ul className="container-site flex flex-col pt-8 pb-[max(2rem,env(safe-area-inset-bottom))] [@media(max-height:30rem)]:pt-2 [@media(max-height:30rem)]:pb-4">
              {NAV.map((item, i) => {
                const active = isActive(pathname, item.to)
                return (
                  <motion.li
                    key={item.to}
                    className="border-b border-accent/10"
                    initial={{ opacity: 0, x: i % 2 ? 72 : -72 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: i * 0.035, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <Link
                      ref={i === 0 ? firstLink : undefined}
                      to={item.to}
                      onClick={() => setOpen(false)}
                      aria-current={active ? 'page' : undefined}
                      className={`flex items-center justify-between py-4 font-serif text-[1.65rem] [@media(max-height:30rem)]:py-2.5 [@media(max-height:30rem)]:text-[1.3rem] ${
                        active ? 'text-accent-2' : 'text-fg'
                      }`}
                    >
                      {t(ui.nav[item.label])}
                      {active && <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />}
                    </Link>
                  </motion.li>
                )
              })}
            </ul>
            {/* sm va kattaroqda header o‘zida «Bog‘lanish» tugmasi bor — takrorlamaymiz */}
            <div className="container-site pb-[max(2.5rem,env(safe-area-inset-bottom))] sm:hidden">
              <Link to="/contact" onClick={() => setOpen(false)} className="btn btn-primary w-full">
                {t(ui.nav.cta)}
              </Link>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  )
}
