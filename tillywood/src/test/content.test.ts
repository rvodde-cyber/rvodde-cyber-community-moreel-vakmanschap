import { describe, expect, it } from 'vitest'
import {
  validateContent,
  getDeel,
  getReveal,
  eersteAlinea,
  getEindejaarDeel,
  casus,
} from '../lib/content'
import { beeldForDeel } from '../lib/images'

describe('content validatie', () => {
  it('casus en eindejaar hebben geen sleutel-fouten', () => {
    const errors = validateContent()
    expect(errors).toEqual([])
  })
})

describe('reveal uit eerste alinea', () => {
  it('reveal bevat precies één alinea', () => {
    for (let volgnr = 1; volgnr <= 5; volgnr++) {
      const reveal = getReveal(volgnr)
      expect(reveal).toBeTruthy()
      expect(reveal!.includes('\n\n')).toBe(false)
    }
  })

  it('reveal is nooit het volledige verhaal van het volgende deel', () => {
    for (let volgnr = 1; volgnr <= 4; volgnr++) {
      const reveal = getReveal(volgnr)!
      const volgend = getDeel(volgnr + 1)!.verhaal.trim()
      expect(reveal).not.toBe(volgend)
      expect(reveal).toBe(eersteAlinea(volgend))
    }
  })

  it('deel 5 reveal is eerste alinea epiloog', () => {
    expect(getReveal(5)).toBe(eersteAlinea(casus.epiloog.tekst))
  })
})

describe('eindejaar beelden', () => {
  it('valt terug op standaardbeeld-url bij eindejaar zonder bestand', () => {
    const standaard = { alt: 'Standaard', firefly_prompt: 'prompt' }
    const ej = getEindejaarDeel('jaar-1')!.eindejaar.beeld
    const resolved = beeldForDeel('jaar-1', 'eindejaar', standaard, ej)
    expect(resolved.src).toContain('tillywood-eindejaar-jaar-1.webp')
    expect(resolved.usesEindejaar).toBe(true)
  })

  it('standaardvariant gebruikt standaard pad', () => {
    const standaard = { alt: 'Standaard', firefly_prompt: 'prompt' }
    const resolved = beeldForDeel('jaar-1', 'standaard', standaard)
    expect(resolved.src).toBe('/images/tillywood-jaar-1.webp')
    expect(resolved.usesEindejaar).toBe(false)
  })
})