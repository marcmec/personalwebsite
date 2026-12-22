import type { ReactNode } from 'react'
import { fontVariables } from '@/lib/fonts'
import { htmlLang, type Locale } from '@/lib/i18n'

/** Casca <html> comum aos dois layouts raiz: só o atributo `lang` muda. */
export default function Document({ locale, children }: { locale: Locale; children: ReactNode }) {
  return (
    <html lang={htmlLang[locale]} className={`${fontVariables} antialiased`}>
      <body className="font-sans">{children}</body>
    </html>
  )
}
