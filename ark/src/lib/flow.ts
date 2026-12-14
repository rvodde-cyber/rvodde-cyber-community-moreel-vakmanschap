import type { FasePanel, Step, VariantKey } from '../types/ark'
import { getVariant } from './content'

function fasePanels(faseNummer: number): FasePanel[] {
  const base: FasePanel[] = ['verhaal']
  if (faseNummer === 1) {
    base.push('kandidaten', 'opdracht', 'configuratie', 'ethischeKern', 'reflectie')
    return base
  }
  if (faseNummer === 2) {
    base.push('teruglees', 'opdracht', 'ethischeKern', 'reflectie')
    return base
  }
  if (faseNummer === 3) {
    base.push('stilte', 'opdracht', 'ethischeKern', 'reflectie')
    return base
  }
  if (faseNummer === 4) {
    base.push('opdracht', 'ethischeKern', 'reflectie', 'epiloog')
    return base
  }
  return [...base, 'opdracht', 'ethischeKern', 'reflectie']
}

export function buildStepList(variant: VariantKey): Step[] {
  const v = getVariant(variant)
  const steps: Step[] = [{ kind: 'setup' }, { kind: 'warning' }]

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
  if (step.kind === 'pauze') return 'Pauze'
  if (step.kind === 'eindeLes1') return 'Einde les 1'
  if (step.kind === 'debrief') return 'Nabespreking'
  return `Fase ${step.faseNummer} · ${step.panel}`
}