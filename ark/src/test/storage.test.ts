import { describe, expect, it } from 'vitest'
import { defaultSessie, resetVoortgang } from '../lib/storage'

describe('resetVoortgang', () => {
  it('behoudt variant en teamnamen', () => {
    const base = defaultSessie()
    const sessie = {
      ...base,
      variant: 'compact' as const,
      teamNames: ['Alfa', 'Bravo'],
      stepIndex: 42,
      teamConfigs: { 0: { waarden: [{ tekst: 'x', waarom: 'y' }, { tekst: '', waarom: '' }, { tekst: '', waarom: '' }] } },
    }
    const next = resetVoortgang(sessie)
    expect(next.variant).toBe('compact')
    expect(next.teamNames).toEqual(['Alfa', 'Bravo'])
    expect(next.stepIndex).toBe(1)
    expect(next.teamConfigs).toEqual({})
  })
})