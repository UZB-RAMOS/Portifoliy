import { profile } from '../../content/profile'
import { ui } from '../../content/ui'
import { useLang } from '../../i18n/useLang'
import { Enter, Stage } from '../../motion/Stage'
import { Link } from '../../router/Link'
import { Monogram } from '../ui/Monogram'

const YEAR = new Date().getFullYear()

const LINKS = [
  { to: '/projects', label: 'projects' },
  { to: '/about', label: 'about' },
  { to: '/lab', label: 'lab' },
  { to: '/contact', label: 'contact' },
] as const satisfies readonly { to: string; label: keyof typeof ui.nav }[]

export function Footer() {
  const { t } = useLang()
  return (
    <footer className="clip-x border-t border-accent/10">
      <Stage className="container-site flex flex-col gap-6 py-10 text-sm text-muted md:flex-row md:items-center md:justify-between">
        <Enter from="left" className="!flex items-center gap-3">
          <Monogram size={28} />
          <span>
            © {YEAR} {profile.name}
          </span>
        </Enter>
        <Enter as="nav" from="bottom" beat={1} aria-label={t(ui.nav.primary)}>
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {LINKS.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="link-underline hover:text-fg">
                  {t(ui.nav[l.label])}
                </Link>
              </li>
            ))}
          </ul>
        </Enter>
        <Enter as="p" from="right" beat={2} className="text-faint">
          {t(ui.footer.built)}
        </Enter>
      </Stage>
    </footer>
  )
}
