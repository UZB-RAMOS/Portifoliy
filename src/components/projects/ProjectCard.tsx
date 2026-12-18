import { Play } from 'lucide-react'
import type { Project } from '../../content/types'
import { ui } from '../../content/ui'
import { useLang } from '../../i18n/useLang'
import { Link } from '../../router/Link'
import { markFor } from '../ui/marks'
import { StatusBadge } from '../ui/StatusMark'
import { ProjectCover } from './ProjectCover'

interface Props {
  project: Project
  large?: boolean
  headingLevel?: 'h2' | 'h3'
}

/** Loyiha kartasi: butun karta tafsilot sahifasiga olib boradi, demo bo'lsa — alohida "Demoni ochish" tugmasi. */
export function ProjectCard({ project, large = false, headingLevel: H = 'h3' }: Props) {
  const { t } = useLang()
  const shownStack = project.stack.slice(0, large ? 5 : 4)
  const hiddenCount = project.stack.length - shownStack.length
  // Telefonda 3 ta texnologiya, "+N" siz — u yolg'iz o'zi keyingi qatorga tushib qolardi
  const phoneStack = 3
  const demo = project.links.demo?.startsWith('/demo/') ? project.links.demo : undefined

  return (
    <article className="group card-surface relative flex h-full flex-col overflow-hidden rounded-[1.25rem] transition-colors duration-300 hover:border-accent/40">
      <div className="relative border-b border-accent/10">
        <ProjectCover
          project={project}
          className={`${project.cover.kind === 'image' ? 'aspect-[16/10]' : 'aspect-[16/6]'} ${large ? 'sm:aspect-[16/9]' : 'sm:aspect-[16/10]'}`}
        />
        <div className="absolute top-3 left-3 sm:top-4 sm:left-4">
          <StatusBadge kind={markFor.project(project.status)} label={t(ui.status.project[project.status])} />
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-7">
        <p className="text-[0.82rem] font-semibold text-accent">{t(project.tagline)}</p>
        <H className={`mt-1.5 font-serif text-fg sm:mt-2 ${large ? 'text-[1.9rem]' : 'text-[1.5rem]'} leading-tight`}>
          {/* Butun karta bosiladigan bo'lishi uchun havola ::after bilan cho'zilgan */}
          <Link
            to={`/projects/${project.id}`}
            className="after:absolute after:inset-0 after:rounded-[1.25rem] after:content-[''] focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-[-2px] focus-visible:after:outline-accent"
          >
            {project.title}
          </Link>
        </H>
        <p className="mt-2.5 line-clamp-3 text-[0.96rem] leading-relaxed text-muted sm:mt-3 sm:line-clamp-none">{t(project.summary)}</p>

        <ul className="mt-4 flex flex-wrap gap-1.5 sm:mt-5" aria-label={t(ui.caseStudy.stack)}>
          {shownStack.map((s, i) => (
            <li key={s} className={`rounded-md bg-ink-3 px-2 py-1 text-[0.78rem] text-fg-2 ${i >= phoneStack ? 'max-sm:hidden' : ''}`}>
              {s}
            </li>
          ))}
          {hiddenCount > 0 && <li className="rounded-md px-2 py-1 text-[0.78rem] text-faint max-sm:hidden">+{hiddenCount}</li>}
        </ul>

        <div className="mt-auto flex flex-wrap items-center gap-3 pt-5 sm:pt-6">
          {demo ? (
            <Link to={demo} className="btn btn-primary btn-sm relative z-10">
              <Play size={15} aria-hidden="true" />
              {t(ui.projects.demo)}
            </Link>
          ) : null}
          <span aria-hidden="true" className="text-sm font-semibold text-fg-2 transition-colors group-hover:text-fg">
            {t(ui.projects.open)} →
          </span>
        </div>
      </div>
    </article>
  )
}
