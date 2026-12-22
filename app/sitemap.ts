import type { MetadataRoute } from 'next'
import { htmlLang, localePath, locales } from '@/lib/i18n'
import { SITE_URL } from '@/lib/site'

export default function sitemap(): MetadataRoute.Sitemap {
  const url = (path: string) => new URL(path, SITE_URL).toString()
  const languages = Object.fromEntries(locales.map((l) => [htmlLang[l], url(localePath[l])]))
  return locales.map((l) => ({ url: url(localePath[l]), alternates: { languages } }))
}
