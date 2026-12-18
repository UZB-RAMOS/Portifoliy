import { journey } from '../../content/journey'
import type { JourneyState } from '../../content/types'
import { ui } from '../../content/ui'
import { useLang } from '../../i18n/useLang'
import { Enter, Slide, Stage, type Side } from '../../motion/Stage'
import { markFor } from '../ui/marks'
import { SectionHeader } from '../ui/SectionHeader'
import { StatusMark } from '../ui/StatusMark'

const STATES: JourneyState[] = ['done', 'now', 'next']

/** Chiziq uslubi holatga qarab: o'tilgan yo'l — to'liq, hozirgi — yarim shaffof, reja — uzuq. */
const lineClass: Record<JourneyState, string> = {
  done: 'bg-accent',
  now: 'bg-accent/35',
  next: 'border-l border-dashed border-faint bg-transparent',
}

const COUNT_SIDES: Side[] = ['left', 'bottom', 'right']

export function Journey() {
  const { t } = useLang()
  const counts = STATES.map((s) => ({ state: s, count: journey.filter((j) => j.state === s).length }))

  return (
    <section id="journey" aria-labelledby="journey-title" className="section-pad border-t border-accent/10">
      <div className="container-site grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <SectionHeader id="journey" title={t(ui.journey.title)} lede={t(ui.journey.lede)} />
            <Stage as="dl" className="-mt-4 grid grid-cols-3 gap-4 lg:grid-cols-1">
              {counts.map(({ state, count }, i) => (
                <Enter key={state} from={COUNT_SIDES[i]} beat={i} className="!flex flex-col gap-1 border-t border-accent/10 pt-4 lg:flex-row lg:items-baseline lg:gap-4">
                  <dd className="order-first font-serif text-[2.2rem] leading-none text-fg tabular-nums">{count}</dd>
                  <dt className="inline-flex items-center gap-2 text-[0.85rem] text-muted">
                    <StatusMark kind={markFor.journey(state)} />
                    {t(ui.status.journey[state])}
                  </dt>
                </Enter>
              ))}
            </Stage>
          </div>
        </div>

        <ol className="relative lg:col-span-8 lg:pl-6">
          {journey.map((step, i) => {
            const isLast = i === journey.length - 1
            const isNowStart = step.state === 'now' && journey[i - 1]?.state === 'done'
            return (
              <li key={step.id} className="relative grid grid-cols-[2rem_1fr] gap-x-5 pb-10 last:pb-0">
                {/* Vertikal chiziq */}
                {!isLast && (
                  <span
                    aria-hidden="true"
                    className={`absolute top-6 bottom-0 left-[0.97rem] w-px ${lineClass[journey[i + 1].state === 'next' ? 'next' : step.state]}`}
                  />
                )}
                <span className="relative z-10 mt-1 grid h-8 w-8 place-items-center rounded-full border border-accent/25 bg-ink">
                  <StatusMark kind={markFor.journey(step.state)} className="!h-3 !w-3" />
                </span>
                {/* Yo'l chizig'i joyida turadi, bekatlar matni o'ngdan keladi */}
                <Slide from="right">
                  {isNowStart && (
                    <p className="mb-3 inline-flex rounded-full bg-accent px-3 py-1 text-[0.75rem] font-bold text-ink">
                      {t(ui.status.journey.now)}
                    </p>
                  )}
                  <h3 className={`font-serif text-[1.35rem] ${step.state === 'next' ? 'text-fg-2' : 'text-fg'}`}>
                    {t(step.title)}
                    <span className="sr-only"> ({t(ui.status.journey[step.state])})</span>
                  </h3>
                  <p className="mt-1.5 max-w-[56ch] leading-relaxed text-muted">{t(step.detail)}</p>
                  {step.topics && (
                    <ul className="mt-3 flex flex-wrap gap-1.5">
                      {step.topics.map((topic) => (
                        <li key={topic} className="rounded-md bg-ink-3 px-2 py-1 text-[0.78rem] text-fg-2">
                          {topic}
                        </li>
                      ))}
                    </ul>
                  )}
                </Slide>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
