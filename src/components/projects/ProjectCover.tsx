import type { Project } from '../../content/types'
import { useLang } from '../../i18n/useLang'
import { withBase } from '../../router/router'
import { Img } from '../ui/Img'
import { SketchCover } from '../ui/SketchCover'

/** Loyiha muqovasi: haqiqiy skrinshot bo'lsa — rasm, bo'lmasa — loyiha nima qilishini ko'rsatadigan chizma. */
export function ProjectCover({ project, className = '' }: { project: Project; className?: string }) {
  const { t } = useLang()
  const { cover } = project
  return (
    <div className={`relative overflow-hidden ${className}`}>
      {cover.kind === 'image' ? (
        <Img
          src={withBase(cover.image.src)}
          alt={t(cover.image.alt)}
          loading="lazy"
          decoding="async"
          width={1280}
          height={800}
          className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
      ) : (
        <div className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.03]">
          <SketchCover name={cover.sketch} label={t(cover.alt)} />
        </div>
      )}
    </div>
  )
}
