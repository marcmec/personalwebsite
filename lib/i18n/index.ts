import type { Metadata } from 'next'
import { SITE_URL } from '@/lib/site'
import { en } from './en'
import { pt } from './pt'
import { htmlLang, localePath, type Dictionary, type Locale } from './types'

export * from './types'

export const dictionaries: Record<Locale, Dictionary> = { pt, en }

/** Metadados por idioma. `languages` vira <link hreflang>, que liga uma versão à outra para os buscadores. */
export function buildMetadata(locale: Locale): Metadata {
  const { title, description } = dictionaries[locale].meta
  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    alternates: {
      canonical: localePath[locale],
      languages: { [htmlLang.pt]: localePath.pt, [htmlLang.en]: localePath.en, 'x-default': localePath.pt },
    },
    openGraph: {
      title,
      description,
      url: localePath[locale],
      type: 'website',
      locale: locale === 'pt' ? 'pt_BR' : 'en_US',
    },
  }
}
