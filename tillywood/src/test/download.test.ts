import { describe, expect, it } from 'vitest'
import {
  buildAntwoordenMarkdown,
  sanitizeDownloadSlug,
} from '../lib/download'
import {
  commitDeel,
  createSessie,
  setTafelnotitie,
  updateStapAntwoord,
} from '../lib/session'
import { stapVolgorde } from '../lib/content'

describe('sanitizeDownloadSlug', () => {
  it('verwijdert padtekens en beperkt lengte', () => {
    expect(sanitizeDownloadSlug('Team A')).toBe('team-a')
    expect(sanitizeDownloadSlug('../../etc')).toBe('etc')
    expect(sanitizeDownloadSlug('   ')).toBe('team')
    expect(sanitizeDownloadSlug('a'.repeat(120)).length).toBeLessThanOrEqual(80)
  })
})

describe('download markdown', () => {
  it('bevat tafelgesprek-sectie per deel bij eindejaar', () => {
    let s = createSessie('Team', 'eindejaar')
    for (const stap of stapVolgorde()) {
      if (stap === 'handelen') {
        s = updateStapAntwoord(s, 1, stap, {
          keuze: 'Een eigen voorstel (formuleer zelf)',
          motivatie: 'M',
        })
      } else if (stap === 'wegen') {
        s = updateStapAntwoord(s, 1, stap, {
          labels: ['Juridisch risico'],
          waarde: 'W',
        })
      } else {
        s = updateStapAntwoord(s, 1, stap, { waarde: 'A' })
      }
    }
    s = commitDeel(s, 1)
    s = setTafelnotitie(s, 1, 'Ons gesprek aan tafel.')
    const md = buildAntwoordenMarkdown(s)
    expect(md).toContain('### Tafelgesprek')
    expect(md).toContain('Ons gesprek aan tafel.')
    expect(md).toContain('### Zien')
  })
})