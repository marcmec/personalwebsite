import type { ReactNode } from 'react'
import Document from '@/components/Document'
import { buildMetadata } from '@/lib/i18n'
import '../globals.css'

export const metadata = buildMetadata('en')

export default function RootLayout({ children }: { children: ReactNode }) {
  return <Document locale="en">{children}</Document>
}
