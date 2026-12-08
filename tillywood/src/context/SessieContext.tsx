import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useSyncExternalStore,
} from 'react'
import type { ReactNode } from 'react'
import type { Fase, SessieState, StapSleutel, Variant } from '../types/casus'
import {
  clearSessie,
  loadSessie,
  saveSessie,
} from '../lib/storage'
import {
  commitDeel,
  createSessie,
  ensureDeel,
  finishReveal,
  finishTafelNaarReveal,
  setDeelFase,
  setHuidigeStap,
  setTafelnotitie,
  skipTafelNaarReveal,
  updateStapAntwoord,
} from '../lib/session'
import { tx } from '../lib/taal'

type Listener = () => void

const initialLoad = loadSessie()
let snapshot: SessieState | null = initialLoad.sessie
let storageFoutMelding: string | null = initialLoad.fout
const listeners = new Set<Listener>()

function setSnapshot(next: SessieState | null): void {
  snapshot = next
  storageFoutMelding = null
  if (next) {
    const opgeslagen = saveSessie(next)
    if (!opgeslagen) {
      storageFoutMelding =
        tx(
          'Je antwoorden konden niet worden opgeslagen. Controleer of de browser geen privémodus gebruikt of dat er voldoende opslagruimte is.',
          'Your answers could not be saved. Check that the browser is not in private mode and that there is enough storage space.',
        )
    }
  } else clearSessie()
  listeners.forEach((l) => l())
}

function subscribe(listener: Listener): () => void {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

function getSnapshot(): SessieState | null {
  return snapshot
}

function getStorageFoutSnapshot(): string | null {
  return storageFoutMelding
}

interface SessieContextValue {
  sessie: SessieState | null
  storageFout: string | null
  clearStorageFout: () => void
  startSessie: (teamnaam: string, variant: Variant) => void
  hervat: () => SessieState | null
  wisGegevens: () => void
  gaNaarDeel: (volgnr: number, fase?: Fase) => void
  startWerkkaart: (volgnr: number) => void
  setStap: (volgnr: number, stap: StapSleutel) => void
  saveAntwoord: (
    volgnr: number,
    stap: StapSleutel,
    partial: Parameters<typeof updateStapAntwoord>[3],
  ) => void
  commit: (volgnr: number) => void
  saveTafel: (volgnr: number, notitie: string) => void
  naarReveal: (volgnr: number) => void
  skipTafel: (volgnr: number) => void
  afrondenReveal: (volgnr: number, next: number | 'epiloog') => void
}

const SessieContext = createContext<SessieContextValue | null>(null)

export function SessieProvider({ children }: { children: ReactNode }) {
  const sessie = useSyncExternalStore(subscribe, getSnapshot, getSnapshot)
  const storageFout = useSyncExternalStore(
    subscribe,
    getStorageFoutSnapshot,
    getStorageFoutSnapshot,
  )

  const clearStorageFout = useCallback(() => {
    storageFoutMelding = null
    listeners.forEach((l) => l())
  }, [])

  const startSessie = useCallback((teamnaam: string, variant: Variant) => {
    const s = createSessie(teamnaam, variant)
    setSnapshot(s)
  }, [])

  const wisGegevens = useCallback(() => {
    setSnapshot(null)
  }, [])

  const mutate = useCallback((fn: (s: SessieState) => SessieState) => {
    if (!snapshot) return
    setSnapshot(fn(snapshot))
  }, [])

  const value = useMemo<SessieContextValue>(
    () => ({
      sessie,
      storageFout,
      clearStorageFout,
      startSessie,
      hervat: () => snapshot,
      wisGegevens,
      gaNaarDeel: (volgnr, fase = 'intro') =>
        mutate((s) => ensureDeel(setDeelFase(s, volgnr, fase), volgnr)),
      startWerkkaart: (volgnr) =>
        mutate((s) =>
          setHuidigeStap(ensureDeel(s, volgnr), volgnr, 'zien'),
        ),
      setStap: (volgnr, stap) => mutate((s) => setHuidigeStap(s, volgnr, stap)),
      saveAntwoord: (volgnr, stap, partial) =>
        mutate((s) => updateStapAntwoord(s, volgnr, stap, partial)),
      commit: (volgnr) => mutate((s) => commitDeel(s, volgnr)),
      saveTafel: (volgnr, notitie) =>
        mutate((s) => setTafelnotitie(s, volgnr, notitie)),
      naarReveal: (volgnr) =>
        mutate((s) => finishTafelNaarReveal(s, volgnr)),
      skipTafel: (volgnr) => mutate((s) => skipTafelNaarReveal(s, volgnr)),
      afrondenReveal: (volgnr, next) =>
        mutate((s) => finishReveal(s, volgnr, next)),
    }),
    [clearStorageFout, mutate, sessie, storageFout, startSessie, wisGegevens],
  )

  return (
    <SessieContext.Provider value={value}>{children}</SessieContext.Provider>
  )
}

export function useSessie(): SessieContextValue {
  const ctx = useContext(SessieContext)
  if (!ctx) throw new Error('useSessie buiten SessieProvider')
  return ctx
}

export function _resetSessieStoreForTests(): void {
  snapshot = null
  storageFoutMelding = null
  clearSessie()
  listeners.forEach((l) => l())
}

export function setSessieForTests(state: SessieState | null): void {
  setSnapshot(state)
}