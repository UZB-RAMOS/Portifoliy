import { useEffect, useRef, useState } from 'react'
import { profile } from '../../content/profile'
import { ui } from '../../content/ui'
import { useLang } from '../../i18n/useLang'
import { Enter, Stage, Words, type Side } from '../../motion/Stage'
import { useScrollVar } from '../../motion/useScrollVar'
import { Link } from '../../router/Link'
import { withBase } from '../../router/router'
import { Img } from '../ui/Img'

/**
 * Bosh sahifa boshi.
 * Telefonda: tepada belgacha portret, ostida yozuv — ustma-ust tushmaydi.
 * 640px dan: yozuv chapda, portret o'ngda (planshet, yotiq telefon, "kompyuter versiyasi" rejimi va kompyuter).
 * Portret o'lchami va pastga singishi — index.css dagi .hero-portrait.
 *
 * Kirish: ism chap chetdan, portret o'ng chetdan bir zarbda chiqib, o'rtada uchrashadi; rollar, shior va
 * tugmalar ularning ortidan o'z tomonidan keladi. Aylantirganda ism va portret kelgan tomoniga qaytadi.
 */
const ROLE_SIDES: Side[] = ['top', 'top', 'right']

/** Portret va shriftlar tayyor bo'lguncha kutadi (ko'pi bilan 0,9 s) — aks holda bo'sh joy "uchib" kelardi. */
function usePortraitReady() {
  const img = useRef<HTMLImageElement>(null)
  const [ready, setReady] = useState(false)
  useEffect(() => {
    let alive = true
    const done = () => alive && setReady(true)
    const timer = setTimeout(done, 900)
    Promise.all([img.current?.decode(), document.fonts?.ready]).then(done, done)
    return () => {
      alive = false
      clearTimeout(timer)
    }
  }, [])
  return { img, ready }
}

export function Hero() {
  const { t } = useLang()
  const [first, ...rest] = profile.name.split(' ')
  const { img, ready } = usePortraitReady()
  const figure = useRef<HTMLElement>(null)
  const name = useRef<HTMLHeadingElement>(null)
  useScrollVar(figure, 'leave')
  useScrollVar(name, 'leave')

  return (
    <Stage as="section" hold={!ready} aria-labelledby="home-title" className="relative isolate overflow-hidden">
      <div className="container-site hero-grid grid grid-cols-1 pt-[4.5rem] pb-14 sm:grid-cols-12 sm:gap-x-4 sm:pt-0 sm:pb-0 lg:gap-x-10">
        <figure ref={figure} className="hero-figure drift-right relative sm:order-last sm:col-span-5 sm:self-end">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-[6%] left-1/2 -z-10 aspect-square w-[130%] -translate-x-1/2 rounded-full sm:w-[150%]"
            style={{ background: 'radial-gradient(circle, rgb(143 161 179 / 0.22), rgb(143 161 179 / 0.06) 42%, transparent 66%)' }}
          />
          <Enter from="right" far className="hero-portrait !flex items-start justify-center">
            <Img
              ref={img}
              plain
              src={withBase('/portrait/portrait.webp')}
              alt={t(ui.about.photoAlt)}
              width={606}
              height={1111}
              fetchPriority="high"
              decoding="async"
              className="h-[160%] w-auto max-w-none select-none sm:h-full"
              draggable={false}
            />
          </Enter>
        </figure>

        <div className="relative mt-5 sm:col-span-7 sm:mt-0 sm:self-center sm:pt-24 sm:pb-12 lg:py-28 [@media(max-height:30rem)]:pt-20">
          {/* Har bir rol oldida ajratkich bor; qator boshidagisi chap chetdan tashqarida qolib kesiladi */}
          <div className="overflow-x-clip">
            <ul className="-ml-[13px] flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.9rem] font-medium text-fg-2">
              {profile.roles.map((role, i) => (
                <Enter as="li" key={role.en} from={ROLE_SIDES[i % 3]} beat={4 + i} className="!flex items-center gap-3">
                  <span aria-hidden="true" className="h-3.5 w-px bg-accent/40" />
                  {t(role)}
                </Enter>
              ))}
            </ul>
          </div>

          <h1
            ref={name}
            id="home-title"
            className="drift-left mt-5 font-serif text-[clamp(2.75rem,7vw,6.2rem)] [@media(max-height:30rem)]:mt-3 [@media(max-height:30rem)]:text-[2.75rem] leading-[0.98] font-normal tracking-[-0.025em] text-fg"
          >
            <Enter as="span" from="left" far>
              {first}
            </Enter>
            <Enter as="span" from="left" far beat={2}>
              {rest.join(' ')}
            </Enter>
          </h1>

          <p className="mt-5 max-w-[32rem] sm:mt-7 text-[clamp(1.15rem,1.7vw,1.4rem)] leading-snug font-medium text-fg">
            <Words text={t(profile.headline)} beat={6} />
          </p>
          <p className="mt-4 max-w-[34rem] text-[1.02rem] sm:mt-5 leading-relaxed text-muted">
            <Enter as="span" from="bottom" beat={10}>
              {t(profile.intro)}
            </Enter>
          </p>

          <div className="mt-7 flex flex-wrap gap-3 sm:mt-9">
            <Enter from="left" beat={11}>
              <Link to="/projects" className="btn btn-primary">
                {t(ui.hero.primaryCta)}
              </Link>
            </Enter>
            <Enter from="bottom" beat={12}>
              <Link to="/contact" className="btn btn-ghost">
                {t(ui.hero.secondaryCta)}
              </Link>
            </Enter>
          </div>
        </div>
      </div>
    </Stage>
  )
}
