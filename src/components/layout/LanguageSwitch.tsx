import type { Lang } from '../../content/types'
import { ui } from '../../content/ui'
import { useLang } from '../../i18n/useLang'

const LANGS: { id: Lang; label: string }[] = [
  { id: 'uz', label: 'UZ' },
  { id: 'en', label: 'EN' },
]

/** UZ | EN almashtirgich. Ikki tugma — qaysi biri faol ekani aria-pressed bilan bildiriladi. */
export function LanguageSwitch({ className = '' }: { className?: string }) {
  const { lang, setLang, t } = useLang()
  return (
    <div role="group" aria-label={t(ui.lang.label)} className={`flex items-center rounded-full border border-accent/20 p-0.5 ${className}`}>
      {LANGS.map((l) => {
        const active = l.id === lang
        return (
          <button
            key={l.id}
            type="button"
            lang={l.id}
            aria-pressed={active}
            onClick={() => setLang(l.id)}
            className={`min-h-8 min-w-10 rounded-full pointer-coarse:min-h-10 px-2.5 text-xs font-bold tracking-wide transition-colors ${
              active ? 'bg-accent text-ink' : 'text-muted hover:text-accent'
            }`}
          >
            {l.label}
          </button>
        )
      })}
    </div>
  )
}
