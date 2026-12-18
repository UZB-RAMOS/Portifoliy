import { ArrowRight } from 'lucide-react'
import { DemoShowcase } from '../components/hero/DemoShowcase'
import { Hero } from '../components/hero/Hero'
import { ProjectCard } from '../components/projects/ProjectCard'
import { Contact } from '../components/sections/Contact'
import { SectionHeader } from '../components/ui/SectionHeader'
import { profile } from '../content/profile'
import { otherProjects } from '../content/projectGroups'
import { ui } from '../content/ui'
import { usePageTitle } from '../hooks/usePageTitle'
import { useLang } from '../i18n/useLang'
import { Link } from '../router/Link'

export function HomePage() {
  const { t } = useLang()
  usePageTitle(null)
  const larger = otherProjects.slice(0, 3)

  return (
    <>
      <Hero />

      <section aria-labelledby="demos-title" className="section-pad border-t border-accent/10">
        <div className="container-site">
          <SectionHeader
            id="demos"
            title={t(ui.hero.showcaseTitle)}
            lede={t(ui.hero.showcaseHint)}
          />
          <DemoShowcase />
        </div>
      </section>

      <section aria-labelledby="larger-title" className="section-pad border-t border-accent/10">
        <div className="container-site">
          <SectionHeader
            id="larger"
            title={t(ui.home.selectedTitle)}
            lede={t(ui.home.selectedLede)}
            aside={
              <Link to="/projects" className="btn btn-ghost flex-none">
                {t(ui.home.allProjects)}
                <ArrowRight size={17} aria-hidden="true" />
              </Link>
            }
          />
          <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {larger.map((p) => (
              <li key={p.id}>
                <ProjectCard project={p} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="process-title" className="section-pad border-t border-accent/10">
        <div className="container-site">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-3xl">
              <h2 id="process-title" className="h-section">
                {t(ui.home.processTitle)}
              </h2>
              <p className="lede mt-5">{t(profile.headline)}</p>
            </div>
            <Link to="/about" className="btn btn-ghost flex-none">
              {t(ui.home.aboutLink)}
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>
          {/* Bu haqiqatan ketma-ketlik — shuning uchun raqamlangan */}
          <ol className="mt-12 grid gap-px overflow-hidden rounded-[1.25rem] border border-accent/15 bg-accent/15 sm:grid-cols-2 lg:grid-cols-4">
            {profile.about.process.map((step, i) => (
              <li key={step.title.en} className="bg-ink-2 p-7">
                <span className="font-serif text-[2.2rem] leading-none text-accent/70">{i + 1}</span>
                <p className="mt-6 text-[1.1rem] font-semibold text-fg">{t(step.title)}</p>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-muted">{t(step.text)}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <Contact title={t(ui.home.contactTitle)} />
    </>
  )
}
