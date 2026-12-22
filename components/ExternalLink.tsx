import type { ReactNode } from 'react'

const variants = {
  solid: 'rounded-full border border-transparent bg-accent px-5 py-2.5 font-medium text-on-accent hover:opacity-90',
  outline: 'rounded-full border border-ink/40 px-5 py-2.5 font-medium hover:border-accent hover:text-accent',
  text: 'font-medium text-accent underline underline-offset-4 hover:decoration-2',
} as const

interface Props {
  href: string
  newTab: string
  variant?: keyof typeof variants
  children: ReactNode
}

export default function ExternalLink({ href, newTab, variant = 'text', children }: Props) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={variants[variant]}>
      {children}
      <span className="sr-only"> ({newTab})</span>
    </a>
  )
}
