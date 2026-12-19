import { ArrowLeft, ArrowRight, Bot, Play } from 'lucide-react'
import type { ReactNode } from 'react'
import { ProjectCover } from '../components/projects/ProjectCover'
import { GithubIcon } from '../components/ui/icons'
import { Img } from '../components/ui/Img'
import { markFor } from '../components/ui/marks'
import { StatusBadge, StatusMark } from '../components/ui/StatusMark'
import { projectById, projectSequence } from '../content/projectGroups'
import type { L } from '../content/types'
import { ui } from '../content/ui'
import { usePageTitle } from '../hooks/usePageTitle'
import { useLang } from '../i18n/useLang'
import { Enter, Slide, Stage, Words } from '../motion/Stage'
import { Link } from '../router/Link'
import { NotFoundPage } from './NotFoundPage'
import { withBase } from '../router/router'

export function ProjectPage({ id }: { id: string }) {
  const project = projectById(id)
  if (!project) return <NotFoundPage message={ui.projects.notFound} />
  return <ProjectView key={project.id} id={project.id} />
}

function ProjectView({ id }: { id: string }) {
  const { t } = useLang()
  const project = projectById(id)!
  const cs = project.caseStudy
  usePageTitle(project.title)

  const index = projectSequence.findIndex((p) => p.id === project.id)
  const next = projectSequence[(index + 1) % projectSequence.length]
  const demo = project.links.demo?.startsWith('/demo/') ? project.links.demo : undefined
  const externalDemo = project.links.demo && !demo ? project.links.demo : undefined

  return (
    <article aria-labelledby="project-title">
      <header className="container-site pt-28 md:pt-36">
        <Slide from="left">
          <Link to="/projects" className="inline-flex min-h-10 items-center gap-2 text-sm font-semibold text-muted hover:text-fg">
            <ArrowLeft size={16} aria-hidden="true" />
            {t(ui.projects.back)}
          </Link>
        </Slide>

        <div className="mt-6 grid gap-8 lg:grid-cols-12 lg:items-end">
          <Stage className="lg:col-span-7">
            <Enter from="top">
              <StatusBadge kind={markFor.project(project.status)} label={t(ui.status.project[project.status])} />
            </Enter>
            <h1
              id="project-title"
              className="mt-4 font-serif text-[clamp(2.4rem,5.5vw,4.2rem)] leading-[1.04] font-normal tracking-[-0.02em] text-fg"
            >
              <Words text={project.title} />
            </h1>
            <p className="mt-2 text-lg text-accent-2">
              <Enter as="span" from="right" beat={2}>
                {t(project.tagline)}
              </Enter>
            </p>
            <p className="mt-6 max-w-[60ch] text-[1.08rem] leading-relaxed text-fg-2">
              <Enter as="span" from="left" beat={3}>
                {t(project.summary)}
              </Enter>
            </p>
          </Stage>
          <Slide from="right" beat={3} className="lg:col-span-5" innerClassName="!flex flex-wrap gap-3 lg:justify-end">
            {demo && (
              <Link to={demo} className="btn btn-primary">
                <Play size={17} aria-hidden="true" />
                {t(ui.projects.demo)}
              </Link>
            )}
            {externalDemo && (
              <a href={externalDemo} target="_blank" rel="noreferrer" className="btn btn-primary">
                <Play size={17} aria-hidden="true" />
                {t(ui.projects.demo)}
              </a>
            )}
            {project.links.github && (
              <a href={project.links.github} target="_blank" rel="noreferrer" className="btn btn-ghost">
                <GithubIcon size={17} />
                {t(ui.projects.github)}
              </a>
            )}
          </Slide>
        </div>

        <Slide from="bottom" beat={3} className="mt-10" innerClassName="overflow-hidden rounded-[1.25rem] border border-accent/15">
          {demo ? (
            <Link to={demo} className="group block" aria-label={`${t(ui.projects.demo)}: ${project.title}`}>
              <ProjectCover project={project} className="aspect-video w-full" />
            </Link>
          ) : (
            <ProjectCover project={project} className={`aspect-video w-full ${project.cover.kind === 'sketch' ? 'md:aspect-[16/7]' : ''}`} />
          )}
        </Slide>
        {project.cover.kind === 'sketch' && <p className="mt-3 text-[0.82rem] text-muted">{t(ui.projects.sketchNote)}</p>}
      </header>

      <div className="container-site grid gap-12 py-14 md:py-20 lg:grid-cols-12">
        <div className="space-y-10 lg:col-span-8">
          <Block title={t(ui.caseStudy.idea)}>{t(cs.idea)}</Block>
          <Block title={t(ui.caseStudy.goal)}>{t(cs.goal)}</Block>
          <Block title={t(ui.caseStudy.approach)}>{t(cs.approach)}</Block>
          {cs.decisions && <ListBlock title={t(ui.caseStudy.decisions)} items={cs.decisions} />}
          {cs.challenges && <ListBlock title={t(ui.caseStudy.challenges)} items={cs.challenges} />}

          {cs.metrics && (
            <Slide as="section" from="left">
              <h2 className="font-serif text-[1.45rem] text-fg">{t(ui.caseStudy.metrics)}</h2>
              <div className="mt-4 overflow-x-auto">
                <table className="w-full min-w-[22rem] text-left text-[0.95rem]">
                  <thead className="text-muted">
                    <tr className="border-b border-accent/15">
                      <th scope="col" className="py-2 pr-4 font-medium" />
                      <th scope="col" className="py-2 pr-4 font-medium">{t(ui.caseStudy.before)}</th>
                      <th scope="col" className="py-2 font-medium">{t(ui.caseStudy.after)}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {cs.metrics.map((m) => (
                      <tr key={m.label.en} className="border-b border-accent/10">
                        <th scope="row" className="py-2.5 pr-4 font-medium text-fg-2">{t(m.label)}</th>
                        <td className="py-2.5 pr-4 text-muted tabular-nums">{m.before}</td>
                        <td className="py-2.5 font-semibold text-accent-2 tabular-nums">{m.after}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Slide>
          )}

          {cs.learned && <ListBlock title={t(ui.caseStudy.learned)} items={cs.learned} />}

          {project.gallery && project.gallery.length > 0 && (
            <Slide as="section" from="left">
              <h2 className="font-serif text-[1.45rem] text-fg">{t(ui.caseStudy.gallery)}</h2>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {project.gallery.map((img) => (
                  <Img
                    key={img.src}
                    src={withBase(img.src)}
                    alt={t(img.alt)}
                    loading="lazy"
                    width={960}
                    height={540}
                    className="aspect-video w-full rounded-xl border border-accent/10 object-cover sm:first:col-span-2"
                  />
                ))}
              </div>
            </Slide>
          )}

          <Slide as="section" from="left" innerClassName="rounded-2xl border border-accent/15 bg-ink-2 p-6">
            <h2 className="flex items-center gap-2 text-[0.95rem] font-semibold text-accent-2">
              <StatusMark kind={markFor.project(project.status)} />
              {t(ui.caseStudy.status)}
            </h2>
            <p className="mt-2 leading-relaxed text-fg-2">{t(cs.status)}</p>
          </Slide>
        </div>

        <aside className="space-y-9 lg:col-span-4 lg:border-l lg:border-accent/10 lg:pl-10">
          <Slide as="section" from="right">
            <h2 className="text-[0.9rem] font-semibold text-accent-2">{t(ui.caseStudy.stack)}</h2>
            <ul className="mt-3 flex flex-wrap gap-1.5">
              {project.stack.map((s) => (
                <li key={s} className="rounded-md bg-ink-3 px-2.5 py-1 text-[0.82rem] text-fg-2">
                  {s}
                </li>
              ))}
            </ul>
          </Slide>
          <Slide as="section" from="right">
            <h2 className="text-[0.9rem] font-semibold text-accent-2">{t(ui.caseStudy.features)}</h2>
            <ul className="mt-3 space-y-3">
              {project.features.map((f) => (
                <li key={f.en} className="flex gap-3 text-[0.94rem] leading-snug text-fg-2">
                  <span aria-hidden="true" className="mt-[0.5rem] h-1 w-1 flex-none rounded-full bg-accent" />
                  {t(f)}
                </li>
              ))}
            </ul>
          </Slide>
          {project.aiAssisted && (
            <p className="flex gap-2.5 text-[0.88rem] leading-snug text-muted">
              <Bot size={16} aria-hidden="true" className="mt-0.5 flex-none text-accent" />
              {t(ui.caseStudy.aiAssisted)}
            </p>
          )}
          {!project.links.github && !project.links.demo && (
            <p className="text-[0.88rem] text-faint">{t(ui.caseStudy.noLinks)}</p>
          )}
        </aside>
      </div>

      {next && next.id !== project.id && (
        <Stage as="nav" aria-label={t(ui.projects.next)} className="border-t border-accent/10">
          <Link
            to={`/projects/${next.id}`}
            className="group container-site flex items-center justify-between gap-6 py-10 md:py-14"
          >
            <Enter as="span" from="left">
              <span className="block text-sm font-semibold text-muted">{t(ui.projects.next)}</span>
              <span className="mt-1 block font-serif text-[clamp(1.6rem,3.4vw,2.6rem)] text-fg transition-colors group-hover:text-accent-2">
                {next.title}
              </span>
            </Enter>
            <Enter as="span" from="right" className="flex-none">
              <span className="grid h-12 w-12 place-items-center rounded-full border border-accent/25 text-fg transition-colors group-hover:border-accent group-hover:bg-accent group-hover:text-ink">
                <ArrowRight size={20} aria-hidden="true" />
              </span>
            </Enter>
          </Link>
        </Stage>
      )}
    </article>
  )
}

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <Slide as="section" from="left">
      <h2 className="font-serif text-[1.45rem] text-fg">{title}</h2>
      <p className="mt-3 max-w-[65ch] text-[1.02rem] leading-relaxed text-muted">{children}</p>
    </Slide>
  )
}

function ListBlock({ title, items }: { title: string; items: L[] }) {
  const { t } = useLang()
  return (
    <Slide as="section" from="left">
      <h2 className="font-serif text-[1.45rem] text-fg">{title}</h2>
      <ul className="mt-4 max-w-[65ch] space-y-3">
        {items.map((item) => (
          <li key={item.en} className="flex gap-3 text-[1.02rem] leading-relaxed text-muted">
            <span aria-hidden="true" className="mt-[0.8rem] h-px w-3 flex-none bg-accent/60" />
            {t(item)}
          </li>
        ))}
      </ul>
    </Slide>
  )
}
