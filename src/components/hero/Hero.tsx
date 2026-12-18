import { motion } from 'motion/react'
import { profile } from '../../content/profile'
import { ui } from '../../content/ui'
import { useLang } from '../../i18n/useLang'
import { Link } from '../../router/Link'
import { withBase } from '../../router/router'

/** Portretning pastki qismi fonga singib ketadi (oyoqlar kadrda kesilgan). */
const fadeMask = 'linear-gradient(to bottom, #000 62%, transparent 97%)'

export function Hero() {
  const { t } = useLang()
  const [first, ...rest] = profile.name.split(' ')

  return (
    <section aria-labelledby="home-title" className="relative isolate overflow-hidden">
      <div className="container-site grid pt-20 pb-16 md:pt-24 lg:min-h-[100svh] lg:grid-cols-12 lg:gap-10 lg:pt-0 lg:pb-0">
        {/* Portret: telefonda eng tepada, kompyuterda o'ngda, pastki chetga tayangan */}
        <figure className="relative -mb-14 flex h-[min(60svh,32rem)] justify-center sm:-mb-20 sm:h-[min(64svh,38rem)] lg:order-last lg:col-span-5 lg:mb-0 lg:h-[min(90svh,58rem)] lg:self-end">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-[6%] left-1/2 -z-10 aspect-square w-[150%] -translate-x-1/2 rounded-full"
            style={{ background: 'radial-gradient(circle, rgb(143 161 179 / 0.22), rgb(143 161 179 / 0.06) 42%, transparent 66%)' }}
          />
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
            className="h-full w-auto max-w-none object-contain object-bottom select-none"
            style={{ maskImage: fadeMask, WebkitMaskImage: fadeMask }}
            draggable={false}
          />
        </figure>

        <div className="relative lg:col-span-7 lg:self-center lg:py-28">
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
            className="mt-5 font-serif text-[clamp(3rem,7vw,6.2rem)] leading-[0.98] font-normal tracking-[-0.025em] text-fg"
          >
            <span className="block">{first}</span>
            <span className="block">{rest.join(' ')}</span>
          </h1>

          <p className="mt-7 max-w-[32rem] text-[clamp(1.15rem,1.7vw,1.4rem)] leading-snug font-medium text-fg">
            {t(profile.headline)}
          </p>
          <p className="mt-5 max-w-[34rem] text-[1.02rem] leading-relaxed text-muted">{t(profile.intro)}</p>

          <div className="mt-9 flex flex-wrap gap-3">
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
