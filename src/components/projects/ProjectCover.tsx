import type { Project } from '../../content/types'
import { useLang } from '../../i18n/useLang'
import { withBase } from '../../router/router'
import { ContourCover } from '../ui/ContourCover'

/** Loyiha muqovasi: haqiqiy skrinshot bo'lsa — rasm, bo'lmasa — kontur bezagi. */
export function ProjectCover({ project, className = '' }: { project: Project; className?: string }) {
  const { t } = useLang()
  const { cover } = project
  return (
    <div className={`relative overflow-hidden ${className}`}>
      {cover.kind === 'image' ? (
        <img
          src={withBase(cover.image.src)}
          alt={t(cover.image.alt)}
          loading="lazy"
          decoding="async"
          width={960}
          height={540}
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
      ) : (
        <div className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.03]">
          <ContourCover seed={cover.seed} icon={cover.icon} />
        </div>
      )}
    </div>
  )
}
