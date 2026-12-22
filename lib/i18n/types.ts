export const locales = ['pt', 'en'] as const
export type Locale = (typeof locales)[number]

/** Português na raiz (endereço que já circula nos currículos), inglês em /en. */
export const localePath: Record<Locale, string> = { pt: '/', en: '/en' }
export const htmlLang: Record<Locale, string> = { pt: 'pt-BR', en: 'en' }

export type Mode = 'dev' | 'professor'

export interface ProductLink {
  label: string
  href: string
}

export interface Product {
  id: 'nosso-chef' | 'divisus'
  name: string
  tagline: string
  description: string
  highlights: string[]
  role: string
  stack: string[]
  links: ProductLink[]
}

export interface SmallProject {
  name: string
  description: string
  href: string
  linkLabel: string
}

export interface Job {
  period: string
  role: string
  company: string
  points: string[]
}

export interface Quest {
  year: string
  text: string
  /** Missão ainda não iniciada: aparece vazada no Quest Log. */
  pending?: boolean
}

export interface SkillGroup {
  name: string
  items: string[]
}

/**
 * Contrato dos dois idiomas. Se um texto existir em `pt` e faltar em `en`,
 * o TypeScript recusa o build em vez de a página publicar um buraco.
 */
export interface Dictionary {
  meta: { title: string; description: string }
  skipToContent: string
  nav: { label: string; products: string; experience: string; quests: string; skills: string }
  otherLanguage: { short: string; label: string }
  hero: {
    modeLabel: string
    modes: Record<Mode, { label: string; headline: string; text: string; sceneLabel: string }>
    sceneError: string
    sceneHint: string
  }
  products: { title: string; intro: string; roleLabel: string; items: Product[]; othersTitle: string; others: SmallProject[] }
  experience: { title: string; jobs: Job[]; educationTitle: string; education: Job[] }
  quests: { title: string; intro: string; pendingLabel: string; items: Quest[] }
  skills: { title: string; groups: SkillGroup[] }
  about: { title: string; text: string; photoAlt: string }
  footer: { title: string; text: string; credits: string; by: string; newTab: string }
}
