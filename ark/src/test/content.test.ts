import { describe, expect, it } from 'vitest'
import { content } from '../lib/content'
import { SYSTEEM_NAAM, WERKVORM_NAAM } from '../config'

describe('ark content', () => {
  it('vervangt tokens in inhoudswaarschuwing', () => {
    expect(content.inhoudswaarschuwing).toContain(WERKVORM_NAAM)
    expect(content.inhoudswaarschuwing).not.toContain('{{')
  })

  it('heeft vier fasen', () => {
    expect(content.fases).toHaveLength(4)
  })

  it('compact slaat fase 3 over', () => {
    expect(content.varianten.compact.fases).toEqual([1, 2, 4])
  })

  it('systeemnaam in verhaal fase 1', () => {
    const tekst = content.fases[0].verhaal.join(' ')
    expect(tekst).toContain(SYSTEEM_NAAM)
  })
})
describe('veiligheidsafspraken (v5.4)', () => {
  it('heeft rood, oranje en groen plus look-down', () => {
    const v = content.veiligheidsafspraken
    expect(v.stoplicht.map((s) => s.kleur)).toEqual(['rood', 'oranje', 'groen'])
    expect(v.lookDown.tekst.length).toBeGreaterThan(20)
    expect(v.herinnerVoorFase).toEqual([3, 4])
  })
})
