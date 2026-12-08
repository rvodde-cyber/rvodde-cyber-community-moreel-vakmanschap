import casusJson from '../content/tillywood.casus.json'
import casusEnJson from '../content/tillywood.casus.en.json'
import eindejaarJson from '../content/tillywood.eindejaar.json'
import eindejaarEnJson from '../content/tillywood.eindejaar.en.json'
import { getTaal, subscribeTaal, tx } from './taal'
import type {
  Casus,
  Deel,
  EindejaarContent,
  EindejaarDeel,
  StapSleutel,
} from '../types/casus'

const STAP_VOLGORDE: StapSleutel[] = [
  'zien',
  'voelen',
  'wegen',
  'handelen',
  'volhouden',
]

function kiesCasus(): Casus {
  return (getTaal() === 'en' ? casusEnJson : casusJson) as Casus
}
function kiesEindejaar(): EindejaarContent {
  return (getTaal() === 'en' ? eindejaarEnJson : eindejaarJson) as EindejaarContent
}

/** Live bindings: wisselen mee met de gekozen taal (zie taal.ts). */
export let casus: Casus = kiesCasus()
export let eindejaarContent: EindejaarContent = kiesEindejaar()

subscribeTaal(() => {
  casus = kiesCasus()
  eindejaarContent = kiesEindejaar()
})

export function getDeel(volgnr: number): Deel | undefined {
  return casus.delen.find((d) => d.volgnr === volgnr)
}

/** Eerste alinea van een verhaal (tot de eerste lege regel). */
export function eersteAlinea(tekst: string): string {
  const trimmed = tekst.trim()
  const grens = trimmed.indexOf('\n\n')
  return grens === -1 ? trimmed : trimmed.slice(0, grens)
}

/** Verhaal zonder de openingsalinea. */
export function verhaalNaEersteAlinea(tekst: string): string {
  const trimmed = tekst.trim()
  const grens = trimmed.indexOf('\n\n')
  return grens === -1 ? '' : trimmed.slice(grens + 2).trim()
}

/**
 * Reveal voor deel N (1–5): eerste alinea van verhaal deel N+1,
 * voor deel 5 de eerste alinea van de epiloog.
 */
export function getReveal(volgnr: number): string | null {
  if (volgnr < 1 || volgnr > 5) return null
  if (volgnr === 5) {
    return eersteAlinea(casus.epiloog.tekst)
  }
  const volgend = getDeel(volgnr + 1)
  if (!volgend?.verhaal) return null
  return eersteAlinea(volgend.verhaal)
}

export function getEindejaarDeel(sleutel: string): EindejaarDeel | undefined {
  return eindejaarContent.delen.find((d) => d.sleutel === sleutel)
}

export function stapVolgorde(): StapSleutel[] {
  return [...STAP_VOLGORDE]
}

export function stapLabel(sleutel: StapSleutel): string {
  const labels: Record<StapSleutel, string> = {
    zien: tx('Zien', 'See'),
    voelen: tx('Voelen', 'Feel'),
    wegen: tx('Wegen', 'Weigh'),
    handelen: tx('Handelen', 'Act'),
    volhouden: tx('Volhouden', 'Persevere'),
  }
  return labels[sleutel]
}

/** Valideert casus en eindejaar-koppeling; gooit bij fout met Nederlandstalige melding. */
export function validateContent(): string[] {
  const errors: string[] = []

  if (!casus.id) errors.push('Casus mist een id.')
  if (!casus.delen.length) errors.push('Casus heeft geen delen.')

  const proloog = casus.delen.find((d) => d.is_proloog)
  if (!proloog) errors.push('Casus mist een proloog (is_proloog).')

  for (const deel of casus.delen) {
    if (!deel.sleutel) {
      errors.push(`Deel ${deel.volgnr} mist sleutel.`)
      continue
    }
    const ej = getEindejaarDeel(deel.sleutel)
    if (!ej) {
      errors.push(
        `Eindejaarsvariant: geen match voor sleutel "${deel.sleutel}" in tillywood.eindejaar.json.`,
      )
    }
    if (!deel.is_proloog && !deel.jaarvergadering?.scene) {
      errors.push(`Deel "${deel.titel}" mist een jaarvergadering (scène en vraag).`)
    }
    if (deel.is_proloog) {
      if (deel.werkkaart.length > 0) {
        errors.push('Proloog mag geen werkkaart hebben.')
      }
      continue
    }
    const sleutels = deel.werkkaart.map((s) => s.sleutel)
    for (const vereist of STAP_VOLGORDE) {
      if (!sleutels.includes(vereist)) {
        errors.push(
          `Deel "${deel.titel}" mist werkkaartstap "${vereist}".`,
        )
      }
    }
    if (!deel.drukscenario?.trim()) {
      errors.push(`Deel "${deel.titel}" mist drukscenario.`)
    }
    const reveal = getReveal(deel.volgnr)
    if (!reveal?.trim()) {
      errors.push(`Deel "${deel.titel}" mist afleidbare reveal-tekst.`)
    } else if (deel.volgnr < 5) {
      const volgend = getDeel(deel.volgnr + 1)!
      const volledigVolgend = volgend.verhaal.trim()
      if (reveal === volledigVolgend) {
        errors.push(
          `Reveal van "${deel.titel}" mag niet gelijk zijn aan het volledige verhaal van het volgende deel.`,
        )
      }
      if (reveal.includes('\n\n')) {
        errors.push(
          `Reveal van "${deel.titel}" mag maar één alinea bevatten.`,
        )
      }
    }
  }

  for (const ej of eindejaarContent.delen) {
    if (ej.sleutel === 'epiloog') {
      if (!casus.epiloog?.tekst?.trim()) {
        errors.push('Casus mist epiloog-tekst voor eindejaar-koppeling.')
      }
      continue
    }
    if (!casus.delen.some((d) => d.sleutel === ej.sleutel)) {
      errors.push(
        `Eindejaarsbestand bevat sleutel "${ej.sleutel}" zonder bijbehorend deel in de casus.`,
      )
    }
  }

  return errors
}

export function assertValidContent(): void {
  const errors = validateContent()
  if (errors.length > 0) {
    throw new Error(errors.join('\n'))
  }
}

export function sortedDelen(): Deel[] {
  return [...casus.delen].sort((a, b) => a.volgnr - b.volgnr)
}

export function nextDeelVolgnr(volgnr: number): number | null {
  const idx = sortedDelen().findIndex((d) => d.volgnr === volgnr)
  if (idx < 0 || idx >= sortedDelen().length - 1) return null
  return sortedDelen()[idx + 1].volgnr
}