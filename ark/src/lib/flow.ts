import type { FasePanel, Step, VariantKey } from '../types/ark'
import { getVariant } from './content'

function fasePanels(faseNummer: number): FasePanel[] {
  const verhaal: FasePanel[] = ['verhaalBeeld', 'verhaalStem', 'verhaalSlot']
  if (faseNummer === 1) {
    return [...verhaal, 'kandidaten', 'opdracht', 'configuratie', 'ethischeKern', 'reflectie']
  }
  if (faseNummer === 2) {
    return [...verhaal, 'teruglees', 'opdracht', 'ethischeKern', 'reflectie']
  }
  if (faseNummer === 3) {
    return [...verhaal, 'stilte', 'opdracht', 'ethischeKern', 'reflectie']
  }
  if (faseNummer === 4) {
    return [...verhaal, 'opdracht', 'ethischeKern', 'reflectie', 'epiloog']
  }
  return [...verhaal, 'opdracht', 'ethischeKern', 'reflectie']
}

export function buildStepList(variant: VariantKey): Step[] {
  const v = getVariant(variant)
  const steps: Step[] = [{ kind: 'setup' }, { kind: 'warning' }, { kind: 'veiligheid' }]

  for (const faseNummer of v.fases) {
    for (const panel of fasePanels(faseNummer)) {
      steps.push({ kind: 'fase', faseNummer, panel })
    }
    if ('pauzeNaFase' in v && v.pauzeNaFase === faseNummer) {
      steps.push({ kind: 'pauze' })
    }
    if ('lesgrensNaFase' in v && v.lesgrensNaFase === faseNummer) {
      steps.push({ kind: 'eindeLes1' })
    }
  }

  steps.push({ kind: 'debrief' })
  return steps
}

export function stepLabel(step: Step): string {
  if (step.kind === 'setup') return 'Start'
  if (step.kind === 'warning') return 'Inhoudswaarschuwing'
  if (step.kind === 'veiligheid') return 'Stoplicht en look-down'
  if (step.kind === 'pauze') return 'Pauze'
  if (step.kind === 'eindeLes1') return 'Einde les 1'
  if (step.kind === 'debrief') return 'Nabespreking'
  if (step.kind === 'fase') {
    const panelLabels: Partial<Record<FasePanel, string>> = {
      verhaalBeeld: 'Verhaal',
      verhaalStem: 'Systeemstem',
      verhaalSlot: 'Verhaal (slot)',
    }
    const p = panelLabels[step.panel] ?? step.panel
    return `Fase ${step.faseNummer} · ${p}`
  }
  return '—'
}

export function variantDetails(variant: VariantKey): string {
  const v = getVariant(variant)
  const f = v.fases.join(', ')
  const extra: string[] = []
  if ('pauzeNaFase' in v && v.pauzeNaFase) {
    extra.push(`pauze na fase ${v.pauzeNaFase}`)
  }
  if ('lesgrensNaFase' in v && v.lesgrensNaFase) {
    extra.push(`einde les 1 na fase ${v.lesgrensNaFase}`)
  }
  const suffix = extra.length ? ` · ${extra.join(' · ')}` : ''
  return `Fasen: ${f}${suffix}`
}