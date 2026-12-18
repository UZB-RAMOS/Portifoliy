import type { ReactNode } from 'react'
import { Enter, Stage, Words } from '../../motion/Stage'

interface Props {
  title: string
  lede?: string
  children?: ReactNode
}

/** Sahifa boshi: yagona h1 va qisqa izoh. Header balandligi uchun yuqoridan joy qoldiradi. */
export function PageHeader({ title, lede, children }: Props) {
  return (
    <Stage as="header" className="container-site pt-28 pb-10 sm:pt-32 sm:pb-12 md:pt-40 md:pb-16">
      <h1 className="max-w-[18ch] font-serif text-[clamp(2rem,6vw,4.6rem)] leading-[1.02] font-normal tracking-[-0.02em] text-fg">
        <Words text={title} />
      </h1>
      {lede && (
        <p className="lede mt-4 sm:mt-6">
          <Enter as="span" from="left" beat={3}>
            {lede}
          </Enter>
        </p>
      )}
      {children && (
        <Enter from="right" beat={4}>
          {children}
        </Enter>
      )}
    </Stage>
  )
}
