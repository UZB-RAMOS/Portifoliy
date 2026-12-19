import { Play } from 'lucide-react'
import { useState } from 'react'
import { demoProjects } from '../../content/projectGroups'
import { ui } from '../../content/ui'
import { useLang } from '../../i18n/useLang'
import { Slide } from '../../motion/Stage'
import { Link } from '../../router/Link'
import { withBase } from '../../router/router'
import { Img } from '../ui/Img'

const coverSrc = (p: (typeof demoProjects)[number]) => (p.cover.kind === 'image' ? withBase(p.cover.image.src) : '')

/**
 * Bosh sahifadagi "jonli demolar" oynasi: brauzer ramkasida tanlangan demoning haqiqiy skrinshoti,
 * yonida (telefonda — ostida) oltita demo. Ramkani yoki tugmani bossangiz — demo ochiladi.
 */
export function DemoShowcase() {
  const { t } = useLang()
  const [selectedId, setSelectedId] = useState(demoProjects[0]?.id)
  const selected = demoProjects.find((p) => p.id === selectedId) ?? demoProjects[0]
  if (!selected) return null
  const demo = selected.links.demo!

  return (
    <div className="grid grid-cols-1 gap-3 lg:grid-cols-[minmax(0,1fr)_19rem] lg:gap-5">
      <Slide from="left" innerClassName="overflow-hidden rounded-[1.4rem] border border-accent/20 bg-ink-2 shadow-[0_40px_120px_-40px_rgb(0_0_0/0.8)]">
        <div className="flex h-11 items-center gap-3 border-b border-accent/10 px-4" aria-hidden="true">
          <span className="flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-fg/15" />
            <span className="h-2.5 w-2.5 rounded-full bg-fg/15" />
            <span className="h-2.5 w-2.5 rounded-full bg-fg/15" />
          </span>
          <span className="min-w-0 flex-1 truncate rounded-full bg-ink px-3 py-1 text-[0.75rem] text-muted">{demo}</span>
        </div>

        <Link to={demo} className="group relative block aspect-[16/10] overflow-hidden bg-ink" aria-label={`${t(ui.hero.showcaseOpen)}: ${selected.title}`}>
          {demoProjects.map((p) => (
            <Img
              key={p.id}
              src={coverSrc(p)}
              alt=""
              width={1200}
              height={750}
              decoding="async"
              loading={p.id === demoProjects[0].id ? 'eager' : 'lazy'}
              className={`absolute inset-0 h-full w-full object-cover object-top transition-[opacity,transform] duration-500 ease-out group-hover:scale-[1.015] ${
                p.id === selected.id ? 'opacity-100' : 'opacity-0'
              }`}
            />
          ))}
        </Link>

        <div className="flex flex-col gap-4 border-t border-accent/10 p-4 sm:flex-row sm:p-5 sm:items-center sm:justify-between">
          <div className="min-w-0" aria-live="polite">
            <p className="text-[0.8rem] font-semibold text-accent">{t(selected.tagline)}</p>
            <p className="mt-0.5 font-serif text-[1.45rem] leading-tight text-fg">{selected.title}</p>
          </div>
          <div className="flex flex-none gap-2">
            <Link to={`/projects/${selected.id}`} className="btn btn-ghost btn-sm">
              {t(ui.projects.open)}
            </Link>
            <Link to={demo} className="btn btn-primary btn-sm">
              <Play size={15} aria-hidden="true" />
              {t(ui.hero.showcaseOpen)}
            </Link>
          </div>
        </div>
      </Slide>

      <Slide from="right">
        <ul aria-label={t(ui.hero.showcaseList)} className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-1 lg:content-start">
          {demoProjects.map((p) => {
            const active = p.id === selected.id
            return (
              <li key={p.id}>
                <button
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedId(p.id)}
                  onMouseEnter={() => setSelectedId(p.id)}
                  onFocus={() => setSelectedId(p.id)}
                  className={`group flex h-full min-h-11 w-full items-center gap-2.5 rounded-xl border p-2 text-left transition-colors lg:gap-3 ${
                    active ? 'border-accent/70 bg-accent/[0.08]' : 'border-accent/10 hover:border-accent/35'
                  }`}
                >
                  <Img
                    src={coverSrc(p)}
                    alt=""
                    width={240}
                    height={150}
                    loading="lazy"
                    decoding="async"
                    className={`aspect-[16/10] w-14 flex-none rounded-md object-cover object-top transition-opacity max-[359px]:hidden lg:w-24 lg:rounded-lg ${active ? 'opacity-100' : 'opacity-80 group-hover:opacity-100'}`}
                  />
                  <span className="block min-w-0 flex-1">
                    <span
                      className={`block text-[0.8rem] leading-tight font-semibold lg:truncate lg:text-[0.92rem] lg:leading-normal ${active ? 'text-fg' : 'text-muted'}`}
                    >
                      {p.title}
                    </span>
                    <span className="hidden truncate text-[0.8rem] text-muted lg:block">{t(p.tagline)}</span>
                  </span>
                </button>
              </li>
            )
          })}
        </ul>
      </Slide>
    </div>
  )
}
