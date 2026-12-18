import type { ReactNode } from 'react'
import { Enter, Stage, Words } from '../../motion/Stage'

interface Props {
  id: string
  title: string
  lede?: string
  aside?: ReactNode
}

/** Bo'lim sarlavhasi: serif sarlavha + qisqa izoh. */
export function SectionHeader({ id, title, lede, aside }: Props) {
  return (
    <Stage as="header" className="mb-8 flex flex-col gap-5 sm:mb-12 sm:gap-6 md:mb-16 md:flex-row md:items-end md:justify-between">
      <div className="max-w-3xl">
        <h2 id={`${id}-title`} className="h-section">
          <Words text={title} />
        </h2>
        {lede && (
          <p className="lede mt-4 sm:mt-5">
            <Enter as="span" from="left" beat={2}>
              {lede}
            </Enter>
          </p>
        )}
      </div>
      {aside && (
        <Enter from="right" beat={2} className="!flex flex-col md:flex-none">
          {aside}
        </Enter>
      )}
    </Stage>
  )
}
