import { useRef } from 'react'
import { demoProjects, otherProjects } from '../../content/projectGroups'
import type { Project } from '../../content/types'
import { useScrollVar } from '../../motion/useScrollVar'
import { markFor } from '../ui/marks'
import { StatusMark } from '../ui/StatusMark'

/**
 * Loyiha nomlari ikki tomondan: yuqori qator (demolar) chapdan, pastki qator (katta loyihalar) o'ngdan keladi
 * va sahifa aylantirilganda qarama-qarshi yuradi. Faqat bezak: ro'yxatning o'zi pastda, havolalari bilan.
 */
export function NameBands() {
  const ref = useRef<HTMLDivElement>(null)
  useScrollVar(ref, 'pass')
  return (
    <div ref={ref} aria-hidden="true" className="bands border-t border-accent/10 py-10 select-none sm:py-16">
      <Row projects={demoProjects} className="band-right text-fg" />
      <Row projects={otherProjects} className="band-left mt-2 text-accent-3 sm:mt-4" />
    </div>
  )
}

function Row({ projects, className }: { projects: Project[]; className: string }) {
  // Keng ekranda ham qator uzilib qolmasligi uchun nomlar ikki marta yoziladi
  return (
    <p className={`band font-serif text-[clamp(1.9rem,6vw,5rem)] leading-[1.2] tracking-[-0.02em] ${className}`}>
      {[...projects, ...projects].map((p, i) => (
        <span key={i} className="inline-flex items-center gap-[0.35em] pr-[0.55em]">
          <StatusMark kind={markFor.project(p.status)} />
          {p.title}
        </span>
      ))}
    </p>
  )
}
