import Image from 'next/image'
import type { Dictionary, Product } from '@/lib/i18n'
import ExternalLink from './ExternalLink'

/** Fundo igual ao do ícone, para a arte preencher o painel sem borda aparente. */
const art: Record<Product['id'], { src: string; background: string }> = {
  'nosso-chef': { src: '/images/nosso-chef.webp', background: '#feeecb' },
  divisus: { src: '/images/divisus.svg', background: '#c4622d' },
}

export default function Products({ text, newTab }: { text: Dictionary['products']; newTab: string }) {
  return (
    <>
      <div className="flex flex-col gap-16">
        {text.items.map((product) => (
          <article key={product.id} className="grid gap-8 lg:grid-cols-[22rem_1fr] lg:gap-12">
            <div
              className="flex h-64 items-center justify-center overflow-hidden rounded-2xl lg:h-88"
              style={{ background: art[product.id].background }}
            >
              <Image src={art[product.id].src} alt="" width={640} height={640} sizes="352px" className="h-full w-auto" />
            </div>
            <div>
              <h3 className="font-display text-3xl font-bold">{product.name}</h3>
              <p className="mt-1 text-xl text-accent">{product.tagline}</p>
              <p className="mt-4 max-w-[64ch] text-lg leading-relaxed">{product.description}</p>
              <ul className="mt-4 flex max-w-[68ch] list-disc flex-col gap-2 pl-5 leading-relaxed text-muted marker:text-accent">
                {product.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
              <p className="mt-5">
                <span className="font-semibold">{text.roleLabel}:</span> {product.role}
              </p>
              <p className="mt-1 text-muted">{product.stack.join(', ')}</p>
              <div className="mt-6 flex flex-wrap gap-3">
                {product.links.map((link, i) => (
                  <ExternalLink key={link.href} href={link.href} newTab={newTab} variant={i === 0 ? 'solid' : 'outline'}>
                    {link.label}
                  </ExternalLink>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>

      <h3 className="mt-20 mb-6 font-display text-2xl font-bold">{text.othersTitle}</h3>
      <ul className="grid gap-8 md:grid-cols-2">
        {text.others.map((project) => (
          <li key={project.name}>
            <h4 className="text-lg font-semibold">{project.name}</h4>
            <p className="mt-1 mb-2 leading-relaxed text-muted">{project.description}</p>
            <ExternalLink href={project.href} newTab={newTab}>
              {project.linkLabel}
              <span className="sr-only"> {project.name}</span>
            </ExternalLink>
          </li>
        ))}
      </ul>
    </>
  )
}
