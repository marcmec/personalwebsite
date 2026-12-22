'use client'
import dynamic from 'next/dynamic'
import type { Dictionary, Mode } from '@/lib/i18n/types'
import { links } from '@/lib/site'
import ExternalLink from './ExternalLink'
import { useMode } from './ModeProvider'
import type { SceneModel } from './Scene'

// O Three.js só existe no navegador e é pesado: carregado à parte, não atrasa o texto.
const Scene = dynamic(() => import('./Scene'), {
  ssr: false,
  loading: () => <div className="h-80 sm:h-112" />,
})

const modes: Mode[] = ['dev', 'professor']
const models: Record<Mode, SceneModel> = {
  dev: { path: '/models/computer.glb', view: [1, 0.6, 1.2] },
  professor: { path: '/models/classroom.glb', view: [1, 1.3, 1.2], cutAt: 0.6 },
}

export default function Hero({ text, newTab }: { text: Dictionary['hero']; newTab: string }) {
  const { mode, setMode } = useMode()
  const current = text.modes[mode]

  return (
    <section className="mx-auto grid max-w-6xl items-center gap-10 px-5 pt-10 pb-20 sm:px-8 lg:grid-cols-[1.1fr_1fr] lg:pt-16">
      <div className="flex flex-col items-start gap-7">
        <div role="group" aria-label={text.modeLabel} className="flex rounded-full border border-line bg-panel p-1">
          {modes.map((m) => (
            <button
              key={m}
              type="button"
              aria-pressed={mode === m}
              onClick={() => setMode(m)}
              className="cursor-pointer rounded-full px-5 py-2 font-medium text-muted transition-colors hover:text-ink aria-pressed:bg-accent aria-pressed:text-on-accent"
            >
              {text.modes[m].label}
            </button>
          ))}
        </div>

        {/* A altura mínima segura o layout quando o texto muda de tamanho entre os modos. */}
        <div aria-live="polite" className="flex flex-col gap-5 lg:min-h-96">
          <h1 className="font-display text-4xl leading-[1.05] font-bold tracking-tight sm:text-5xl lg:text-6xl">
            <span className="mb-4 block font-sans text-xl font-medium tracking-normal text-accent">
              Marcos Vinícius Bento
            </span>{' '}
            {current.headline}
          </h1>
          <p className="max-w-[56ch] text-lg leading-relaxed text-muted">{current.text}</p>
        </div>

        <div className="flex flex-wrap gap-3">
          <ExternalLink variant="solid" href={links.linkedin} newTab={newTab}>
            LinkedIn
          </ExternalLink>
          <ExternalLink variant="outline" href={links.github} newTab={newTab}>
            GitHub
          </ExternalLink>
        </div>
      </div>

      <Scene
        key={mode}
        model={models[mode]}
        label={current.sceneLabel}
        hint={text.sceneHint}
        errorText={text.sceneError}
      />
    </section>
  )
}
