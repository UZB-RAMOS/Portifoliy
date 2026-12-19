import { profile } from '../../content/profile'
import { ui } from '../../content/ui'
import { useLang } from '../../i18n/useLang'
import { Enter, Slide, Stage, Words, type Side } from '../../motion/Stage'
import { withBase } from '../../router/router'
import { Img } from '../ui/Img'

const FACT_SIDES: Side[] = ['left', 'bottom', 'right']

export function About() {
  const { t } = useLang()
  const { about } = profile

  return (
    <section id="about" aria-labelledby="about-title" className="section-pad border-t border-accent/10">
      <div className="container-site grid gap-16 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <Stage as="h2" id="about-title" className="h-section max-w-[20ch]">
            <Words text={t(about.heading)} />
          </Stage>
          <div className="mt-10 max-w-[62ch] space-y-5 text-[1.06rem] leading-[1.75] text-fg-2">
            {about.paragraphs.map((p) => (
              <Slide as="p" key={p.en} from="left">
                {t(p)}
              </Slide>
            ))}
          </div>

          <Stage as="dl" className="mt-12 grid max-w-[62ch] gap-x-8 gap-y-6 border-t border-accent/10 pt-8 sm:grid-cols-3">
            {about.facts.map((f, i) => (
              <Enter key={f.label.en} from={FACT_SIDES[i % 3]} beat={i}>
                <dt className="text-[0.8rem] font-semibold text-accent">{t(f.label)}</dt>
                <dd className="mt-1.5 text-[0.95rem] leading-snug text-fg-2">{t(f.value)}</dd>
              </Enter>
            ))}
          </Stage>
        </div>

        <div className="space-y-6 lg:col-span-5 lg:pl-8">
          <Slide from="right">
            <figure className="relative overflow-hidden rounded-[1.5rem] border border-accent/15 bg-ink-2">
              <div
                aria-hidden="true"
                className="absolute inset-0"
                style={{ background: 'radial-gradient(120% 80% at 50% 0%, rgb(143 161 179 / 0.22), transparent 60%)' }}
              />
              <Img
                plain
                src={withBase('/portrait/portrait.webp')}
                alt={t(ui.about.photoAlt)}
                width={606}
                height={1111}
                loading="lazy"
                decoding="async"
                className="relative mx-auto block h-[26rem] w-auto object-contain object-bottom pt-6 sm:h-[30rem]"
              />
            </figure>
          </Slide>
          <Slide from="right" innerClassName="card-surface rounded-[1.5rem] p-7 sm:p-9">
            <h3 className="font-serif text-[1.5rem] text-fg">{t(ui.about.processTitle)}</h3>
            <ol className="relative mt-8 space-y-8">
              <span aria-hidden="true" className="absolute top-2 bottom-2 left-[0.95rem] w-px bg-accent/20" />
              {about.process.map((step, i) => (
                <li key={step.title.en} className="relative flex gap-5">
                  <span className="relative z-10 grid h-8 w-8 flex-none place-items-center rounded-full border border-accent/40 bg-ink-2 font-serif text-[0.95rem] text-accent">
                    {i + 1}
                  </span>
                  <div>
                    <p className="font-semibold text-fg">{t(step.title)}</p>
                    <p className="mt-1 text-[0.95rem] leading-relaxed text-muted">{t(step.text)}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Slide>
        </div>
      </div>
    </section>
  )
}
