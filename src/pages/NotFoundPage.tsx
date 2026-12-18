import type { L } from '../content/types'
import { ui } from '../content/ui'
import { usePageTitle } from '../hooks/usePageTitle'
import { useLang } from '../i18n/useLang'
import { Enter, Stage, Words } from '../motion/Stage'
import { Link } from '../router/Link'

export function NotFoundPage({ message }: { message?: L }) {
  const { t } = useLang()
  usePageTitle(ui.notFound.title)
  return (
    <Stage as="section" className="container-site flex min-h-[70svh] flex-col items-start justify-center pt-28 pb-20">
      <p className="font-serif text-[clamp(4rem,12vw,8rem)] leading-none text-accent/40">
        <Enter as="span" from="top">
          404
        </Enter>
      </p>
      <h1 className="mt-4 font-serif text-[clamp(2rem,4.5vw,3.2rem)] leading-tight text-fg">
        <Words text={t(ui.notFound.title)} />
      </h1>
      <p className="lede mt-4">
        <Enter as="span" from="left" beat={3}>
          {t(message ?? ui.notFound.text)}
        </Enter>
      </p>
      <Enter from="bottom" beat={4} className="mt-8 !flex flex-wrap gap-3">
        <Link to="/" className="btn btn-primary">
          {t(ui.notFound.home)}
        </Link>
        <Link to="/projects" className="btn btn-ghost">
          {t(ui.projects.back)}
        </Link>
      </Enter>
    </Stage>
  )
}
