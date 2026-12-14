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