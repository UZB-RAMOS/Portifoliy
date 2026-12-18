import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'
import { labEntries } from '../../content/lab'
import { projects } from '../../content/projects'
import type { LabEntry } from '../../content/types'
import { ui } from '../../content/ui'
import { useLang } from '../../i18n/useLang'
import { Slide } from '../../motion/Stage'
import { Link } from '../../router/Link'
import { Icon } from '../ui/icons'
import { markFor } from '../ui/marks'
import { SectionHeader } from '../ui/SectionHeader'
import { StatusMark } from '../ui/StatusMark'

/**
 * AI Lab: chapda tajriba yo'nalishlari ro'yxati, o'ngda tanlangan yo'nalish tafsiloti.
 * Mobil ekranda tafsilot tanlangan yo'nalishning ostida ochiladi.
 */
export function AiLab({ withHeader = true }: { withHeader?: boolean }) {
  const { t } = useLang()
  const [selected, setSelected] = useState(labEntries[0].id)
  const entry = labEntries.find((e) => e.id === selected) ?? labEntries[0]

  return (
    <section
      id="lab"
      aria-labelledby={withHeader ? 'lab-title' : undefined}
      aria-label={withHeader ? undefined : t(ui.lab.listLabel)}
      className={withHeader ? 'section-pad relative border-t border-accent/10' : 'relative pb-24 md:pb-32'}
    >
      <div className="container-site">
        {withHeader && <SectionHeader
          id="lab"
          title={t(ui.lab.title)}
          lede={t(ui.lab.lede)}
          aside={
            <ul className="grid flex-none grid-cols-2 gap-x-6 gap-y-2 text-sm text-fg-2">
              {(['built', 'experiment', 'learning', 'planned'] as const).map((s) => (
                <li key={s} className="inline-flex items-center gap-2">
                  <StatusMark kind={markFor.lab(s)} />
                  {t(ui.status.lab[s])}
                </li>
              ))}
            </ul>
          }
        />}

        <div className="grid gap-8 lg:grid-cols-12">
          <ul className="space-y-2 lg:col-span-5" aria-label={t(ui.lab.listLabel)}>
            {labEntries.map((e) => {
              const active = e.id === entry.id
              return (
                <Slide as="li" key={e.id} from="left">
                  <button
                    type="button"
                    aria-expanded={active}
                    aria-controls={`lab-detail-${e.id}`}
                    onClick={() => setSelected(e.id)}
                    className={`flex w-full items-center gap-4 rounded-2xl border px-4 py-3.5 text-left transition-colors ${
                      active
                        ? 'border-accent/45 bg-accent/[0.07]'
                        : 'border-accent/10 hover:border-accent/30 hover:bg-accent/[0.03]'
                    }`}
                  >
                    <span
                      className={`grid h-10 w-10 flex-none place-items-center rounded-full border ${
                        active ? 'border-accent/60 text-accent' : 'border-accent/20 text-accent-2'
                      }`}
                    >
                      <Icon name={e.icon} size={18} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className={`block font-semibold ${active ? 'text-fg' : 'text-fg-2'}`}>{t(e.title)}</span>
                      <span className="mt-0.5 inline-flex items-center gap-2 text-[0.8rem] text-muted">
                        <StatusMark kind={markFor.lab(e.status)} />
                        {t(ui.status.lab[e.status])}
                      </span>
                    </span>
                  </button>
                  {/* Mobil: tafsilot shu yerda ochiladi */}
                  <AnimatePresence initial={false}>
                    {active && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden lg:hidden"
                      >
                        <LabDetail entry={e} idPrefix="m" />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </Slide>
              )
            })}
          </ul>

          <div className="hidden lg:col-span-7 lg:block">
            <Slide from="right" beat={1} className="sticky top-28">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={entry.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                >
                  <LabDetail entry={entry} idPrefix="d" />
                </motion.div>
              </AnimatePresence>
            </Slide>
          </div>
        </div>
      </div>
    </section>
  )
}

function LabDetail({ entry, idPrefix }: { entry: LabEntry; idPrefix: string }) {
  const { t } = useLang()
  const related = (entry.projects ?? [])
    .map((id) => projects.find((p) => p.id === id))
    .filter((p): p is (typeof projects)[number] => !!p)

  return (
    <div
      id={idPrefix === 'd' ? `lab-detail-${entry.id}` : undefined}
      className="card-surface mt-2 rounded-[1.5rem] p-6 sm:p-9 lg:mt-0"
    >
      <p className="text-[0.82rem] font-semibold text-accent">{t(ui.lab.question)}</p>
      <p className="mt-2 font-serif text-[clamp(1.35rem,2.3vw,1.9rem)] leading-snug text-fg">{t(entry.question)}</p>

      <div className="mt-8 grid gap-6 sm:grid-cols-2">
        <div>
          <p className="text-[0.82rem] font-semibold text-accent">{t(ui.lab.done)}</p>
          <p className="mt-2 leading-relaxed text-fg-2">{t(entry.done)}</p>
        </div>
        <div>
          <p className="text-[0.82rem] font-semibold text-accent">{t(ui.lab.next)}</p>
          <p className="mt-2 leading-relaxed text-muted">{t(entry.next)}</p>
        </div>
      </div>

      {related.length > 0 && (
        <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-accent/10 pt-6">
          <span className="text-[0.82rem] text-muted">{t(ui.lab.related)}:</span>
          {related.map((p) => (
            <Link key={p.id} to={`/projects/${p.id}`} className="btn btn-ghost btn-sm">
              {p.title}
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
