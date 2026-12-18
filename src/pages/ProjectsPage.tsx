import { useMemo, useState } from 'react'
import { ProjectCard } from '../components/projects/ProjectCard'
import { PageHeader } from '../components/ui/PageHeader'
import { SectionHeader } from '../components/ui/SectionHeader'
import { demoProjects, otherProjects } from '../content/projectGroups'
import type { ProjectCategory } from '../content/types'
import { ui } from '../content/ui'
import { usePageTitle } from '../hooks/usePageTitle'
import { useLang } from '../i18n/useLang'
import { Slide } from '../motion/Stage'

type Filter = 'all' | ProjectCategory
const FILTERS: Filter[] = ['all', 'web', 'ai', 'creative']

export function ProjectsPage() {
  const { t } = useLang()
  usePageTitle(ui.projects.pageTitle)
  const [filter, setFilter] = useState<Filter>('all')
  const others = useMemo(() => otherProjects.filter((p) => filter === 'all' || p.category === filter), [filter])

  return (
    <>
      <PageHeader title={t(ui.projects.title)} lede={t(ui.projects.lede)} />

      <section aria-labelledby="demos-title" className="pb-20 md:pb-28">
        <div className="container-site">
          <SectionHeader id="demos" title={t(ui.projects.demosTitle)} lede={t(ui.projects.demosLede)} />
          <ul className="enter-cols grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {demoProjects.map((p) => (
              <Slide as="li" key={p.id} innerClassName="h-full">
                <ProjectCard project={p} />
              </Slide>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="others-title" className="section-pad border-t border-accent/10">
        <div className="container-site">
          <SectionHeader id="others" title={t(ui.projects.otherTitle)} lede={t(ui.projects.otherLede)} />

          <Slide from="left" role="group" aria-label={t(ui.projects.filterLabel)} className="mb-10" innerClassName="!flex flex-wrap gap-2">
            {FILTERS.map((f) => {
              const count = f === 'all' ? otherProjects.length : otherProjects.filter((p) => p.category === f).length
              const active = filter === f
              return (
                <button
                  key={f}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFilter(f)}
                  className={`inline-flex min-h-10 items-center gap-2 rounded-full border px-4 text-sm font-semibold transition-colors ${
                    active ? 'border-accent bg-accent text-ink' : 'border-accent/20 text-fg-2 hover:border-accent/50 hover:text-fg'
                  }`}
                >
                  {t(ui.projects.filters[f])}
                  <span className={`text-xs tabular-nums ${active ? 'text-ink/70' : 'text-faint'}`}>{count}</span>
                </button>
              )
            })}
          </Slide>

          <ul className="enter-cols grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {others.map((p) => (
              <Slide as="li" key={p.id} innerClassName="h-full">
                <ProjectCard project={p} />
              </Slide>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}
