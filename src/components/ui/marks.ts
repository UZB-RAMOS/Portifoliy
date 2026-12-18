import type { JourneyState, LabStatus, ProjectStatus, SkillState } from '../../content/types'

/**
 * Saytdagi yagona holat tili:
 *   solid  (to'liq doira) — bilaman / tayyor
 *   half   (yarim doira)  — jarayonda / hozir
 *   ring   (halqa)        — o'rganyapman / tajriba
 *   dotted (uzuq chiziq)  — reja / g'oya
 */
export type MarkKind = 'solid' | 'half' | 'ring' | 'dotted'

const projectMark: Record<ProjectStatus, MarkKind> = {
  demo: 'solid',
  mvp: 'solid',
  'in-progress': 'half',
  learning: 'ring',
  experiment: 'ring',
  concept: 'dotted',
  planned: 'dotted',
}
const skillMark: Record<SkillState, MarkKind> = { know: 'solid', learning: 'ring' }
const labMark: Record<LabStatus, MarkKind> = { built: 'solid', experiment: 'half', learning: 'ring', planned: 'dotted' }
const journeyMark: Record<JourneyState, MarkKind> = { done: 'solid', now: 'half', next: 'dotted' }

export const markFor = {
  project: (s: ProjectStatus) => projectMark[s],
  skill: (s: SkillState) => skillMark[s],
  lab: (s: LabStatus) => labMark[s],
  journey: (s: JourneyState) => journeyMark[s],
}
