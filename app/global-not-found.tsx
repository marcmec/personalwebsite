import type { Metadata } from 'next'
import Link from 'next/link'
import Document from '@/components/Document'
import './globals.css'

export const metadata: Metadata = { title: '404 | Marcos Vinícius Bento' }

/** Com dois layouts raiz não existe um layout único para o 404, por isso esta página traz o próprio <html>. */
export default function GlobalNotFound() {
  return (
    <Document locale="pt">
      <main className="mx-auto flex min-h-screen max-w-xl flex-col justify-center gap-6 px-6">
        <h1 className="font-display text-5xl font-bold">Página não encontrada</h1>
        <p className="text-lg text-muted">
          Este endereço não existe. <span lang="en">This page does not exist.</span>
        </p>
        <p className="flex flex-wrap gap-6 font-medium text-accent underline underline-offset-4">
          <Link href="/">Ir para o início</Link>
          <Link href="/en" lang="en">
            Go to the home page
          </Link>
        </p>
      </main>
    </Document>
  )
}
