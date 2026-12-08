import { tx } from './taal'
import { casus } from './content'
import type { Fase, SessieState, Variant } from '../types/casus'

export const SESSIE_STORAGE_VERSIE = 1

export type ParseResult =
  | { ok: true; sessie: SessieState }
  | { ok: false; reason: string }

function isVariant(v: unknown): v is Variant {
  return v === 'standaard' || v === 'eindejaar'
}

const GELDIGE_FASEN = new Set<Fase>([
  'intro',
  'werkkaart',
  'tafel',
  'reveal',
  'klaar',
])

function isDeelVoortgang(v: unknown): boolean {
  if (v === null || typeof v !== 'object') return false
  const d = v as Record<string, unknown>
  if (typeof d.gecommit !== 'boolean') return false
  if (typeof d.fase !== 'string' || !GELDIGE_FASEN.has(d.fase as Fase)) {
    return false
  }
  if (d.huidigeStap !== null && typeof d.huidigeStap !== 'string') return false
  if (typeof d.stapAntwoorden !== 'object' || d.stapAntwoorden === null) {
    return false
  }
  if (d.tafelnotitie !== undefined && typeof d.tafelnotitie !== 'string') {
    return false
  }
  return true
}

/** Valideert ruwe localStorage-data; crasht nooit. */
export function parseSessieState(raw: unknown): ParseResult {
  if (raw === null || raw === undefined) {
    return { ok: false, reason: tx("Geen opgeslagen gegevens.", "No saved data.") }
  }
  if (typeof raw !== 'object') {
    return { ok: false, reason: tx("Ongeldige opgeslagen gegevens.", "Invalid saved data.") }
  }
  const o = raw as Record<string, unknown>
  if (o.versie !== SESSIE_STORAGE_VERSIE) {
    return {
      ok: false,
      reason:
        tx("Opgeslagen gegevens zijn van een oudere versie en konden niet worden hersteld.", "Saved data is from an older version and could not be restored."),
    }
  }
  if (o.casusId !== casus.id) {
    return { ok: false, reason: tx("Opgeslagen gegevens horen bij een ander verhaal.", "Saved data belongs to a different story.") }
  }
  if (typeof o.teamnaam !== 'string' || o.teamnaam.trim().length < 1) {
    return { ok: false, reason: tx("Opgeslagen gegevens zijn onvolledig.", "Saved data is incomplete.") }
  }
  if (!isVariant(o.variant)) {
    return { ok: false, reason: tx("Ongeldige variant in opgeslagen gegevens.", "Invalid edition in saved data.") }
  }
  if (typeof o.huidigDeelVolgnr !== 'number') {
    return { ok: false, reason: tx("Opgeslagen voortgang is beschadigd.", "Saved progress is damaged.") }
  }
  if (typeof o.delen !== 'object' || o.delen === null) {
    return { ok: false, reason: tx("Opgeslagen antwoorden zijn beschadigd.", "Saved answers are damaged.") }
  }
  if (typeof o.afgerond !== 'boolean') {
    return { ok: false, reason: tx("Opgeslagen gegevens zijn onvolledig.", "Saved data is incomplete.") }
  }
  if (typeof o.gestartOp !== 'string' || typeof o.bijgewerktOp !== 'string') {
    return { ok: false, reason: tx("Opgeslagen gegevens zijn onvolledig.", "Saved data is incomplete.") }
  }
  const delen = o.delen as Record<string, unknown>
  for (const key of Object.keys(delen)) {
    if (!/^\d+$/.test(key)) {
      return { ok: false, reason: tx("Opgeslagen antwoorden zijn beschadigd.", "Saved answers are damaged.") }
    }
    if (!isDeelVoortgang(delen[key])) {
      return { ok: false, reason: tx("Opgeslagen antwoorden zijn beschadigd.", "Saved answers are damaged.") }
    }
  }
  return { ok: true, sessie: o as unknown as SessieState }
}