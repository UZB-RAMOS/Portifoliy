import { ChevronDown } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useId, useState } from 'react'
import { skillGroups } from '../../content/skills'
import type { SkillGroup } from '../../content/types'
import { ui } from '../../content/ui'
import { useLang } from '../../i18n/useLang'
import { Slide } from '../../motion/Stage'
import { Icon } from '../ui/icons'
import { markFor } from '../ui/marks'
import { SectionHeader } from '../ui/SectionHeader'
import { StatusMark } from '../ui/StatusMark'

export function Skills() {
  const { t } = useLang()
  return (
    <section id="skills" aria-labelledby="skills-title" className="section-pad border-t border-accent/10">
      <div className="container-site">
        <SectionHeader
          id="skills"
          title={t(ui.skills.title)}
          lede={t(ui.skills.lede)}
          aside={
            <ul className="flex flex-none gap-5 text-sm text-fg-2" aria-label={t(ui.skills.title)}>
              <li className="inline-flex items-center gap-2">
                <StatusMark kind="solid" />
                {t(ui.status.skill.know)}
              </li>
              <li className="inline-flex items-center gap-2">
                <StatusMark kind="ring" />
                {t(ui.status.skill.learning)}
              </li>
            </ul>
          }
        />
        <div className="enter-cols grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group) => (
            <Slide key={group.id} innerClassName="h-full">
              <SkillCard group={group} />
            </Slide>
          ))}
        </div>
      </div>
    </section>
  )
}

function SkillCard({ group }: { group: SkillGroup }) {
  const { t } = useLang()
  const [open, setOpen] = useState(false)
  const notesId = useId()
  const learningOnly = group.items.every((i) => i.state === 'learning')

  return (
    <article
      className={`flex h-full flex-col rounded-[1.25rem] p-6 sm:p-7 transition-colors ${
        learningOnly
          ? 'border border-dashed border-accent/25 bg-transparent hover:border-accent/45'
          : 'card-surface hover:border-accent/30'
      }`}
    >
      <div className="flex items-center gap-3">
        <span className="grid h-10 w-10 place-items-center rounded-full border border-accent/25 text-accent">
          <Icon name={group.icon} size={19} />
        </span>
        <h3 className="font-serif text-[1.3rem] text-fg">{t(group.title)}</h3>
      </div>
      <p className="mt-4 text-[0.95rem] leading-relaxed text-muted">{t(group.summary)}</p>

      <ul className="mt-5 flex flex-wrap gap-2">
        {group.items.map((item) => (
          <li
            key={item.name}
            className="inline-flex items-center gap-2 rounded-full border border-accent/15 bg-ink/40 px-3 py-1.5 text-[0.85rem] text-fg-2"
          >
            <StatusMark kind={markFor.skill(item.state)} />
            {item.name}
            <span className="sr-only">({t(ui.status.skill[item.state])})</span>
          </li>
        ))}
      </ul>

      <div className="mt-auto pt-5">
        <button
          type="button"
          aria-expanded={open}
          aria-controls={notesId}
          onClick={() => setOpen((v) => !v)}
          className="inline-flex min-h-9 items-center gap-1.5 text-sm pointer-coarse:min-h-11 font-semibold text-accent hover:text-fg"
        >
          {open ? t(ui.skills.hideNotes) : t(ui.skills.showNotes)}
          <ChevronDown size={16} aria-hidden="true" className={`transition-transform duration-300 ${open ? 'rotate-180' : ''}`} />
        </button>
        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              id={notesId}
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
            >
              <dl className="mt-4 space-y-3 border-t border-accent/10 pt-4">
                {group.items.map((item) => (
                  <div key={item.name}>
                    <dt className="flex items-center gap-2 text-[0.88rem] font-semibold text-fg">
                      <StatusMark kind={markFor.skill(item.state)} />
                      {item.name}
                    </dt>
                    <dd className="mt-0.5 pl-[1.15rem] text-[0.88rem] leading-relaxed text-muted">{t(item.note)}</dd>
                  </div>
                ))}
              </dl>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </article>
  )
}
