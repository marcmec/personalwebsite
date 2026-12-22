import type { ReactNode } from 'react'
import Document from '@/components/Document'
import { buildMetadata } from '@/lib/i18n'
import '../globals.css'

export const metadata = buildMetadata('pt')

export default function RootLayout({ children }: { children: ReactNode }) {
  return <Document locale="pt">{children}</Document>
}
