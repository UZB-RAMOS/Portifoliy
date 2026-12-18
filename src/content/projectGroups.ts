import { projects } from './projects'
import type { Project } from './types'

/** Shu saytning ichida ishlaydigan demolar — ko'rsatish tartibi. */
export const DEMO_ORDER = ['task-manager', 'lotin-kirill', 'jovo-lite', 'tarkib', 'algoritmlar', 'token-lab'] as const
export type DemoId = (typeof DEMO_ORDER)[number]

export const isLocalDemo = (p: Project) => !!p.links.demo?.startsWith('/demo/')

export const demoProjects: Project[] = DEMO_ORDER.map((id) => projects.find((p) => p.id === id)).filter(
  (p): p is Project => !!p && isLocalDemo(p),
)

/** Sayt tashqarisidagi loyihalar: avval asosiylari (featured). */
export const otherProjects: Project[] = projects
  .filter((p) => !isLocalDemo(p))
  .sort((a, b) => Number(!!b.featured) - Number(!!a.featured))

export const projectById = (id: string) => projects.find((p) => p.id === id)

/** Loyiha sahifasidagi "Keyingi loyiha" tartibi: avval demolar, keyin qolganlari. */
export const projectSequence: Project[] = [...demoProjects, ...otherProjects]
