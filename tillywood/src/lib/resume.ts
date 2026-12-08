import type { SessieState } from '../types/casus'

/** Bepaalt het juiste pad na hervatten (ook na verversen). */
export function getResumePath(sessie: SessieState): string {
  if (sessie.afgerond || sessie.huidigDeelVolgnr < 0) {
    return '/epiloog'
  }

  const volgnr = sessie.huidigDeelVolgnr
  const v = sessie.delen[volgnr]

  if (!v || v.fase === 'intro') {
    return `/deel/${volgnr}`
  }
  if (v.fase === 'werkkaart') {
    return `/deel/${volgnr}/werkkaart`
  }
  if (v.fase === 'tafel') {
    return `/deel/${volgnr}/tafel`
  }
  if (v.fase === 'reveal') {
    return `/deel/${volgnr}/reveal`
  }
  if (v.fase === 'klaar') {
    const next = volgnr + 1
    if (next <= 5) return `/deel/${next}`
    return '/epiloog'
  }

  return `/deel/${volgnr}`
}