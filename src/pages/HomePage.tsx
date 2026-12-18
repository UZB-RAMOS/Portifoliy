import { ArrowRight } from 'lucide-react'
import { DemoShowcase } from '../components/hero/DemoShowcase'
import { Hero } from '../components/hero/Hero'
import { NameBands } from '../components/hero/NameBands'
import { ProjectCard } from '../components/projects/ProjectCard'
import { Contact } from '../components/sections/Contact'
import { SectionHeader } from '../components/ui/SectionHeader'
import { profile } from '../content/profile'
import { otherProjects } from '../content/projectGroups'
import { ui } from '../content/ui'
import { usePageTitle } from '../hooks/usePageTitle'
import { useLang } from '../i18n/useLang'
import { Enter, Slide, Stage, Words, type Side } from '../motion/Stage'
import { Link } from '../router/Link'

/** To'rt ustun: chapdagisi chapdan, o'rtadagilari tepa va pastdan, o'ngdagisi o'ngdan */
const STEP_SIDES: Side[] = ['left', 'top', 'bottom', 'right']

export function HomePage() {
  const { t } = useLang()
  usePageTitle(null)
  const larger = otherProjects.slice(0, 3)

  return (
    <>
      <Hero />
      <NameBands />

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
          <ul className="enter-cols grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {larger.map((p) => (
              <Slide as="li" key={p.id} innerClassName="h-full">
                <ProjectCard project={p} />
              </Slide>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="process-title" className="section-pad border-t border-accent/10">
        <div className="container-site">
          <Stage className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-3xl">
              <h2 id="process-title" className="h-section">
                <Words text={t(ui.home.processTitle)} />
              </h2>
              <p className="lede mt-5">
                <Enter as="span" from="left" beat={2}>
                  {t(profile.headline)}
                </Enter>
              </p>
            </div>
            <Enter from="right" beat={2} className="!flex flex-col md:flex-none">
              <Link to="/about" className="btn btn-ghost flex-none">
                {t(ui.home.aboutLink)}
                <ArrowRight size={17} aria-hidden="true" />
              </Link>
            </Enter>
          </Stage>
          {/* Bu haqiqatan ketma-ketlik — shuning uchun raqamlangan */}
          <ol className="mt-8 grid gap-px sm:mt-12 overflow-hidden rounded-[1.25rem] border border-accent/15 bg-accent/15 sm:grid-cols-2 lg:grid-cols-4">
            {profile.about.process.map((step, i) => (
              <Slide
                as="li"
                key={step.title.en}
                from={STEP_SIDES[i % 4]}
                className="overflow-hidden bg-ink-2 p-5 sm:p-7"
                innerClassName="!flex gap-5 sm:!block"
              >
                <span className="w-5 flex-none font-serif text-[1.7rem] leading-none text-accent/70 sm:text-[2.2rem]">{i + 1}</span>
                <div className="sm:mt-6">
                  <p className="text-[1.05rem] font-semibold text-fg sm:text-[1.1rem]">{t(step.title)}</p>
                  <p className="mt-1.5 text-[0.95rem] leading-relaxed text-muted sm:mt-2">{t(step.text)}</p>
                </div>
              </Slide>
            ))}
          </ol>
        </div>
      </section>

      <Contact title={t(ui.home.contactTitle)} />
    </>
  )
}
