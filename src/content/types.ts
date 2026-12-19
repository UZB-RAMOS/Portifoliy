/**
 * Kontent turlari. Saytdagi barcha matnlar ikki tilda saqlanadi: o'zbekcha (asosiy) va inglizcha.
 */
export type Lang = 'uz' | 'en'

/** Ikki tilli matn */
export type L = Record<Lang, string>

/** Ikonka nomlari — src/components/ui/icons.tsx dagi ro'yxatga mos */
export type IconName =
  | 'message'
  | 'bot'
  | 'graduation'
  | 'gamepad'
  | 'shopping'
  | 'list'
  | 'plane'
  | 'clapperboard'
  | 'brain'
  | 'wrench'
  | 'database'
  | 'file-text'
  | 'search'
  | 'plug'
  | 'network'
  | 'code'
  | 'layers'
  | 'server'
  | 'sparkles'
  | 'palette'

/* ---------------- Profil ---------------- */

export interface ContactInfo {
  /** Masalan: "ism@gmail.com". Bo'sh qolsa — saytda ko'rsatilmaydi. */
  email: string
  /** Telegram username, @ belgisisiz. Masalan: "javohirbek_dev" */
  telegram: string
  /** To'liq havola: "https://github.com/username" */
  github: string
  /** To'liq havola: "https://www.linkedin.com/in/username" */
  linkedin: string
  /** Boshqa ijtimoiy tarmoqlar (ixtiyoriy) */
  other: { label: string; url: string }[]
}

export interface Profile {
  name: string
  shortName: string
  roles: L[]
  headline: L
  intro: L
  location: L
  /** Masalan: "Amaliyot takliflariga ochiqman". null bo'lsa — ko'rsatilmaydi. */
  availability: L | null
  about: {
    heading: L
    paragraphs: L[]
    process: { title: L; text: L }[]
    facts: { label: L; value: L }[]
  }
  contact: ContactInfo
  /** Sayt joylangandan keyingi to'liq manzil, masalan "https://javohirbek.uz". Bo'sh bo'lsa ishlatilmaydi. */
  siteUrl: string
}

/* ---------------- Ko'nikmalar ---------------- */

/** know = bilaman (amalda ishlatganman), learning = hozir o'rganyapman */
export type SkillState = 'know' | 'learning'

export interface SkillItem {
  name: string
  state: SkillState
  note: L
}

export interface SkillGroup {
  id: string
  title: L
  summary: L
  icon: IconName
  items: SkillItem[]
}

/* ---------------- Loyihalar ---------------- */

export type ProjectStatus = 'demo' | 'mvp' | 'in-progress' | 'learning' | 'concept' | 'planned' | 'experiment'
export type ProjectCategory = 'web' | 'ai' | 'creative'

/** Chizma muqovalar — src/components/ui/SketchCover.tsx */
export type SketchName = 'approval' | 'lesson' | 'store' | 'travel' | 'video'

export interface ProjectImage {
  src: string
  alt: L
}

export type ProjectCover =
  | { kind: 'image'; image: ProjectImage }
  | { kind: 'sketch'; sketch: SketchName; alt: L }

export interface Project {
  id: string
  title: string
  tagline: L
  category: ProjectCategory
  status: ProjectStatus
  summary: L
  stack: string[]
  features: L[]
  cover: ProjectCover
  gallery?: ProjectImage[]
  links: {
    /** Faqat haqiqiy ochiq repozitoriy bo'lsa */
    github?: string
    /** Faqat haqiqiy ishlayotgan demo bo'lsa. "/demo/..." — shu saytning ichidagi demo */
    demo?: string
  }
  /** AI dasturlash agentlari yordamida qurilganini ochiq aytish */
  aiAssisted?: boolean
  featured?: boolean
  caseStudy: {
    idea: L
    goal: L
    approach: L
    decisions?: L[]
    challenges?: L[]
    learned?: L[]
    metrics?: { label: L; before: string; after: string }[]
    status: L
  }
}

/* ---------------- AI Lab ---------------- */

/** built = kodda qurilgan, experiment = tajriba, learning = o'rganilmoqda, planned = reja */
export type LabStatus = 'built' | 'experiment' | 'learning' | 'planned'

export interface LabEntry {
  id: string
  title: L
  status: LabStatus
  icon: IconName
  question: L
  done: L
  next: L
  /** Bog'liq loyihalar id'lari */
  projects?: string[]
}

/* ---------------- O'rganish yo'li ---------------- */

/** done = o'rganilgan, now = hozir o'rganilmoqda, next = rejada */
export type JourneyState = 'done' | 'now' | 'next'

export interface JourneyStep {
  id: string
  title: L
  state: JourneyState
  detail: L
  topics?: string[]
}
