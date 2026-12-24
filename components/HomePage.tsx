import Image from 'next/image'
import { dictionaries, htmlLang, localePath, type Job, type Locale } from '@/lib/i18n'
import { links, modelCredits } from '@/lib/site'
import ExternalLink from './ExternalLink'
import Hero from './Hero'
import ModeProvider from './ModeProvider'
import Products from './Products'

const container = 'mx-auto max-w-6xl px-5 sm:px-8'
const sectionTitle = 'font-display text-3xl font-bold tracking-tight sm:text-4xl'
const sections = ['products', 'experience', 'quests', 'skills'] as const
const contacts = [
  ['LinkedIn', links.linkedin],
  ['GitHub', links.github],
  ['Lattes', links.lattes],
  ['Instagram', links.instagram],
] as const

function JobList({ jobs }: { jobs: Job[] }) {
  return (
    <ol className="divide-y divide-line border-y border-line">
      {jobs.map((job) => (
        <li key={`${job.company}-${job.period}`} className="grid gap-x-8 gap-y-2 py-7 md:grid-cols-[12rem_1fr]">
          <p className="text-muted">{job.period}</p>
          <div>
            <h3 className="text-xl font-semibold">{job.role}</h3>
            <p className="font-medium text-accent">{job.company}</p>
            <ul className="mt-3 flex max-w-[68ch] flex-col gap-2 leading-relaxed text-muted">
              {job.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </div>
        </li>
      ))}
    </ol>
  )
}

export default function HomePage({ locale }: { locale: Locale }) {
  const t = dictionaries[locale]
  const other: Locale = locale === 'pt' ? 'en' : 'pt'

  return (
    <ModeProvider>
      <a
        href="#content"
        className="sr-only z-20 rounded-md bg-accent px-4 py-2 text-on-accent focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        {t.skipToContent}
      </a>

      <header className="sticky top-0 z-10 border-b border-line bg-paper">
        <div className={`${container} flex h-16 items-center justify-between gap-6`}>
          <a href="#content" className="font-display text-lg font-bold whitespace-nowrap">
            Marcos Vinícius
          </a>
          <nav aria-label={t.nav.label} className="hidden gap-7 md:flex">
            {sections.map((id) => (
              <a key={id} href={`#${id}`} className="text-muted hover:text-accent">
                {t.nav[id]}
              </a>
            ))}
          </nav>
          <a
            href={localePath[other]}
            hrefLang={htmlLang[other]}
            lang={htmlLang[other]}
            aria-label={`${t.otherLanguage.short}: ${t.otherLanguage.label}`}
            className="rounded-full border border-ink/40 px-4 py-1.5 font-medium hover:border-accent hover:text-accent"
          >
            {t.otherLanguage.short}
          </a>
        </div>
      </header>

      <main id="content">
        <Hero text={t.hero} newTab={t.footer.newTab} />

        <section id="products" className="border-t border-line py-20">
          <div className={container}>
            <h2 className={sectionTitle}>{t.products.title}</h2>
            <p className="mt-3 mb-12 text-lg text-muted">{t.products.intro}</p>
            <Products text={t.products} newTab={t.footer.newTab} />
          </div>
        </section>

        <section id="experience" className="border-t border-line py-20">
          <div className={container}>
            <h2 className={`${sectionTitle} mb-10`}>{t.experience.title}</h2>
            <JobList jobs={t.experience.jobs} />
            <h2 className={`${sectionTitle} mt-16 mb-10`}>{t.experience.educationTitle}</h2>
            <JobList jobs={t.experience.education} />
          </div>
        </section>

        <section id="quests" className="bg-panel py-20">
          <div className={`${container} grid gap-10 lg:grid-cols-[1fr_1.6fr]`}>
            <div>
              <h2 className={sectionTitle}>{t.quests.title}</h2>
              <p className="mt-3 text-lg text-muted">{t.quests.intro}</p>
            </div>
            <ol className="ml-2 border-l-2 border-accent">
              {t.quests.items.map((quest) => (
                <li key={quest.text} className="relative flex flex-col gap-x-6 pb-7 pl-8 last:pb-0 sm:flex-row">
                  <span
                    aria-hidden
                    className={`absolute top-1.5 -left-[9px] size-4 rotate-45 border-2 border-accent ${
                      quest.inProgress ? 'bg-panel' : 'bg-accent'
                    }`}
                  />
                  <span className="w-14 shrink-0 font-mono text-lg font-medium text-accent">{quest.year}</span>
                  <span className="text-lg">
                    {quest.text}
                    {quest.inProgress && <span className="text-muted"> ({t.quests.inProgressLabel})</span>}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="skills" className="py-20">
          <div className={container}>
            <h2 className={`${sectionTitle} mb-10`}>{t.skills.title}</h2>
            <dl className="grid gap-5">
              {t.skills.groups.map((group) => (
                <div key={group.name} className="grid gap-x-8 text-lg md:grid-cols-[12rem_1fr]">
                  <dt className="font-semibold">{group.name}</dt>
                  <dd className="text-muted">{group.items.join(', ')}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="border-t border-line py-20">
          <div className={`${container} flex flex-col items-start gap-8 sm:flex-row sm:items-center`}>
            <Image
              src="/images/marcos.webp"
              alt={t.about.photoAlt}
              width={635}
              height={635}
              sizes="176px"
              className="size-44 rounded-2xl object-cover"
            />
            <div>
              <h2 className={sectionTitle}>{t.about.title}</h2>
              <p className="mt-3 max-w-[56ch] text-lg leading-relaxed text-muted">{t.about.text}</p>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-panel py-16">
        <div className={container}>
          <h2 className={sectionTitle}>{t.footer.title}</h2>
          <p className="mt-3 text-lg text-muted">{t.footer.text}</p>
          <ul className="mt-6 flex flex-wrap gap-x-7 gap-y-3">
            {contacts.map(([name, href]) => (
              <li key={name}>
                <ExternalLink href={href} newTab={t.footer.newTab}>
                  {name}
                </ExternalLink>
              </li>
            ))}
          </ul>
          <p className="mt-12 text-sm text-muted">
            {t.footer.credits}:{' '}
            {modelCredits.map((model, i) => (
              <span key={model.url}>
                {i > 0 && ', '}
                <a href={model.url} className="underline underline-offset-2 hover:text-accent">
                  {model.title}
                </a>{' '}
                {t.footer.by} {model.author}
              </span>
            ))}
            .{' '}
            <a
              href="https://creativecommons.org/licenses/by/4.0/"
              className="underline underline-offset-2 hover:text-accent"
            >
              CC BY 4.0
            </a>
          </p>
        </div>
      </footer>
    </ModeProvider>
  )
}
