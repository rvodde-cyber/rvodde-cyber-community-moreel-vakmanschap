import { describe, expect, it } from 'vitest'
import { buildStepList } from '../lib/flow'

describe('buildStepList verhaal split', () => {
  it('middag heeft drie verhaalschermen per fase', () => {
    const steps = buildStepList('middag')
    const fase1Verhaal = steps.filter(
      (s): s is Extract<(typeof steps)[number], { kind: 'fase' }> =>
        s.kind === 'fase' && s.faseNummer === 1 && s.panel.startsWith('verhaal'),
    )
    expect(fase1Verhaal.map((s) => s.panel)).toEqual(['verhaalBeeld', 'verhaalStem', 'verhaalSlot'])
  })

  it('compact slaat fase 3 panels over', () => {
    const steps = buildStepList('compact')
    expect(steps.some((s) => s.kind === 'fase' && s.faseNummer === 3)).toBe(false)
  })
})