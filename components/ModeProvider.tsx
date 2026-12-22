'use client'
import { createContext, useContext, useState, type ReactNode } from 'react'
import type { Mode } from '@/lib/i18n/types'

interface ModeState {
  mode: Mode
  setMode: (mode: Mode) => void
}

const ModeContext = createContext<ModeState | null>(null)

/**
 * Guarda o modo dev/professor e o expõe em data-mode, de onde o CSS tira a cor de destaque.
 * `children` chega pronto do servidor: estar dentro deste componente não o leva para o bundle do navegador.
 */
export default function ModeProvider({ children }: { children: ReactNode }) {
  const [mode, setMode] = useState<Mode>('dev')
  return (
    <ModeContext value={{ mode, setMode }}>
      <div data-mode={mode}>{children}</div>
    </ModeContext>
  )
}

export function useMode(): ModeState {
  const state = useContext(ModeContext)
  if (!state) throw new Error('useMode precisa estar dentro de <ModeProvider>')
  return state
}
