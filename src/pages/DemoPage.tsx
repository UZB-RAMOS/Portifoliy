import { ArrowLeft, LoaderCircle } from 'lucide-react'
import { Suspense } from 'react'
import { LanguageSwitch } from '../components/layout/LanguageSwitch'
import { ErrorBoundary } from '../components/ui/ErrorBoundary'
import { Monogram } from '../components/ui/Monogram'
import { projectById } from '../content/projectGroups'
import { ui } from '../content/ui'
import { demoComponents, isDemoId } from '../demos/registry'
import { usePageTitle } from '../hooks/usePageTitle'
import { useLang } from '../i18n/useLang'
import { Link } from '../router/Link'
import { NotFoundPage } from './NotFoundPage'

/** Demo sahifasi: ingichka yuqori panel va to'liq ekranli demo. */
export function DemoPage({ id }: { id: string }) {
  const { t } = useLang()
  const project = projectById(id)
  const found = isDemoId(id) && !!project
  usePageTitle(found ? `${project.title} — demo` : ui.notFound.title)

  if (!found) {
    return (
      <main id="main" tabIndex={-1} className="outline-none">
        <NotFoundPage message={ui.projects.notFound} />
      </main>
    )
  }
  const Demo = demoComponents[id]

  return (
    <div className="flex min-h-svh flex-col">
      <header className="sticky top-0 z-40 border-b border-accent/10 bg-ink/90 backdrop-blur-md">
        <div className="safe-x flex h-14 items-center gap-2 sm:gap-3">
          <Link
            to={`/projects/${id}`}
            className="ml-2 inline-flex min-h-10 min-w-10 flex-none items-center justify-center gap-2 rounded-full px-2.5 text-sm font-semibold text-muted hover:bg-ink-3 hover:text-fg"
          >
            <ArrowLeft size={17} aria-hidden="true" />
            <span className="sr-only sm:not-sr-only">{t(ui.demo.back)}</span>
          </Link>
          <span aria-hidden="true" className="h-5 w-px flex-none bg-accent/20 max-sm:hidden" />
          <p className="min-w-0 truncate font-serif text-[1rem] text-fg sm:text-[1.1rem]">
            {project.title}
            <span className="ml-3 hidden font-sans text-[0.85rem] text-muted md:inline">{t(project.tagline)}</span>
          </p>
          <div className="mr-3 ml-auto flex flex-none items-center gap-2 sm:mr-5">
            <LanguageSwitch />
            <Link to="/" aria-label={t(ui.demo.home)} className="grid h-10 w-10 place-items-center rounded-full hover:bg-ink-3 max-[420px]:hidden">
              <Monogram size={26} />
            </Link>
          </div>
        </div>
      </header>
      <main id="main" tabIndex={-1} className="flex flex-1 flex-col outline-none">
        <ErrorBoundary
          fallback={
            <div className="m-auto max-w-md p-8 text-center">
              <p className="text-fg-2">{t(ui.demo.failed)}</p>
              <button type="button" onClick={() => window.location.reload()} className="btn btn-ghost mt-6">
                {t(ui.demo.reload)}
              </button>
            </div>
          }
        >
          <Suspense
            fallback={
              <div role="status" className="m-auto flex items-center gap-3 p-10 text-muted">
                <LoaderCircle size={20} className="animate-spin" aria-hidden="true" />
                {t(ui.demo.loading)}
              </div>
            }
          >
            <Demo />
          </Suspense>
        </ErrorBoundary>
      </main>
    </div>
  )
}
