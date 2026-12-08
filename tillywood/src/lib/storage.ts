import { tx } from './taal'
import type { SessieState } from '../types/casus'
import { parseSessieState } from './sessieStorage'

const STORAGE_KEY = 'tillywood-sessie'

export type LoadResult =
  | { sessie: SessieState | null; fout: null }
  | { sessie: null; fout: string }

/** Opslaglaag — nu localStorage; later vervangbaar door Supabase zonder UI-herbouw. */
export interface StorageAdapter {
  loadSessie(): LoadResult
  saveSessie(state: SessieState): boolean
  clearSessie(): void
}

function read(): LoadResult {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return { sessie: null, fout: null }
    const parsed: unknown = JSON.parse(raw)
    const result = parseSessieState(parsed)
    if (!result.ok) {
      localStorage.removeItem(STORAGE_KEY)
      return { sessie: null, fout: result.reason }
    }
    return { sessie: result.sessie, fout: null }
  } catch {
    localStorage.removeItem(STORAGE_KEY)
    return {
      sessie: null,
      fout: tx(
        'Opgeslagen gegevens konden niet worden gelezen en zijn gewist.',
        'Saved data could not be read and has been erased.',
      ),
    }
  }
}

function write(state: SessieState): boolean {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    return true
  } catch {
    return false
  }
}

const localStorageAdapter: StorageAdapter = {
  loadSessie: read,
  saveSessie: write,
  clearSessie: () => localStorage.removeItem(STORAGE_KEY),
}

let adapter: StorageAdapter = localStorageAdapter

export function setStorageAdapter(next: StorageAdapter): void {
  adapter = next
}

export function loadSessie(): LoadResult {
  return adapter.loadSessie()
}

export function loadSessieOrNull(): SessieState | null {
  return loadSessie().sessie
}

export function saveSessie(state: SessieState): boolean {
  const bijgewerkt = { ...state, bijgewerktOp: new Date().toISOString() }
  return adapter.saveSessie(bijgewerkt)
}

export function clearSessie(): void {
  adapter.clearSessie()
}

export { STORAGE_KEY, localStorageAdapter }