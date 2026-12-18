import { motion } from 'motion/react'
import { profile } from '../../content/profile'
import { ui } from '../../content/ui'
import { useLang } from '../../i18n/useLang'
import { Link } from '../../router/Link'
import { withBase } from '../../router/router'

/**
 * Bosh sahifa boshi.
 * Telefonda: tepada belgacha portret, ostida yozuv — ustma-ust tushmaydi.
 * 640px dan: yozuv chapda, portret o'ngda (planshet, yotiq telefon, "kompyuter versiyasi" rejimi va kompyuter).
 * Portret o'lchami va pastga singishi — index.css dagi .hero-portrait.
 */
export function Hero() {
  const { t } = useLang()
  const [first, ...rest] = profile.name.split(' ')

  return (
    <section aria-labelledby="home-title" className="relative isolate overflow-hidden">
      <div className="container-site hero-grid grid grid-cols-1 pt-[4.5rem] pb-14 sm:grid-cols-12 sm:gap-x-4 sm:pt-0 sm:pb-0 lg:gap-x-10">
        <figure className="hero-figure relative sm:order-last sm:col-span-5 sm:self-end">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-[6%] left-1/2 -z-10 aspect-square w-[130%] -translate-x-1/2 rounded-full sm:w-[150%]"
            style={{ background: 'radial-gradient(circle, rgb(143 161 179 / 0.22), rgb(143 161 179 / 0.06) 42%, transparent 66%)' }}
          />
          <div className="hero-portrait flex items-start justify-center">
            <motion.img
              src={withBase('/portrait/portrait.webp')}
              alt={t(ui.about.photoAlt)}
              width={606}
              height={1111}
              fetchPriority="high"
              decoding="async"
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
              className="h-[160%] w-auto max-w-none select-none sm:h-full"
              draggable={false}
            />
          </div>
        </figure>

        <div className="relative mt-5 sm:col-span-7 sm:mt-0 sm:self-center sm:pt-24 sm:pb-12 lg:py-28 [@media(max-height:30rem)]:pt-20">
          {/* Har bir rol oldida ajratkich bor; qator boshidagisi chap chetdan tashqarida qolib kesiladi */}
          <div className="overflow-x-clip">
            <ul className="-ml-[13px] flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.9rem] font-medium text-fg-2">
              {profile.roles.map((role) => (
                <li key={role.en} className="flex items-center gap-3">
                  <span aria-hidden="true" className="h-3.5 w-px bg-accent/40" />
                  {t(role)}
                </li>
              ))}
            </ul>
          </div>

          <h1
            id="home-title"
            className="mt-5 font-serif text-[clamp(2.75rem,7vw,6.2rem)] [@media(max-height:30rem)]:mt-3 [@media(max-height:30rem)]:text-[2.75rem] leading-[0.98] font-normal tracking-[-0.025em] text-fg"
          >
            <span className="block">{first}</span>
            <span className="block">{rest.join(' ')}</span>
          </h1>

          <p className="mt-5 max-w-[32rem] sm:mt-7 text-[clamp(1.15rem,1.7vw,1.4rem)] leading-snug font-medium text-fg">
            {t(profile.headline)}
          </p>
          <p className="mt-4 max-w-[34rem] text-[1.02rem] sm:mt-5 leading-relaxed text-muted">{t(profile.intro)}</p>

          <div className="mt-7 flex flex-wrap gap-3 sm:mt-9">
            <Link to="/projects" className="btn btn-primary">
              {t(ui.hero.primaryCta)}
            </Link>
            <Link to="/contact" className="btn btn-ghost">
              {t(ui.hero.secondaryCta)}
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
