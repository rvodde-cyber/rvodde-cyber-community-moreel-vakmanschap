import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { render, screen, act } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { LandingPage } from '../pages/LandingPage'
import { SessieProvider, _resetSessieStoreForTests } from '../context/SessieContext'
import { clearSessie } from '../lib/storage'
import { setTaal, tx, useTaal } from '../lib/taal'
import {
  casus,
  eersteAlinea,
  getDeel,
  getReveal,
  sortedDelen,
  stapLabel,
  validateContent,
} from '../lib/content'
import nl from '../content/tillywood.casus.json'
import en from '../content/tillywood.casus.en.json'
import nlEj from '../content/tillywood.eindejaar.json'
import enEj from '../content/tillywood.eindejaar.en.json'

function Wortel({ children }: { children: React.ReactNode }) {
  const { taal } = useTaal()
  return <div key={taal}>{children}</div>
}

function paden(o: unknown, p = ''): string[] {
  if (Array.isArray(o)) return o.flatMap((v, i) => paden(v, `${p}[${i}]`))
  if (o && typeof o === 'object') {
    return Object.entries(o).flatMap(([k, v]) => paden(v, `${p}.${k}`))
  }
  return [p]
}

describe('tweetalig: Nederlands en Engels', () => {
  beforeEach(() => {
    clearSessie()
    _resetSessieStoreForTests()
  })
  afterEach(() => {
    act(() => setTaal('nl'))
  })

  it('Engelse inhoud heeft exact dezelfde structuur als de Nederlandse', () => {
    expect(paden(en)).toEqual(paden(nl))
    expect(paden(enEj)).toEqual(paden(nlEj))
  })

  it('Engelse teksten zijn echt vertaald (geen Nederlandse kopie)', () => {
    for (const deel of nl.delen) {
      const e = en.delen.find((d) => d.sleutel === deel.sleutel)!
      expect(e.verhaal).not.toBe(deel.verhaal)
      expect(e.titel).not.toBe(deel.titel)
    }
    expect(en.epiloog.tekst).not.toBe(nl.epiloog.tekst)
  })

  it('Engelse inhoud is geldig, ook de onthullingen', () => {
    act(() => setTaal('en'))
    expect(validateContent()).toEqual([])
    for (const d of sortedDelen()) {
      if (d.is_proloog) continue
      expect(d.jaarvergadering?.scene).toBeTruthy()
      expect(getReveal(d.volgnr)?.includes('\n\n') ?? false).toBe(false)
    }
    expect(eersteAlinea(casus.epiloog.tekst).length).toBeGreaterThan(20)
  })

  it('wisselt stapnamen, inhoud en hulpfunctie mee met de taal', () => {
    expect(stapLabel('zien')).toBe('Zien')
    expect(tx('Ja', 'Yes')).toBe('Ja')
    act(() => setTaal('en'))
    expect(stapLabel('volhouden')).toBe('Persevere')
    expect(tx('Ja', 'Yes')).toBe('Yes')
    expect(getDeel(3)?.titel).toBe('The secret under the ground')
    expect(casus.organisatie.kernwaarde).toBe('We are not the fastest. We are the most careful.')
    expect(document.documentElement.lang).toBe('en')
  })

  it('startpagina schakelt met de taalknop naar Engels en terug', async () => {
    const user = userEvent.setup()
    render(
      <SessieProvider>
        <MemoryRouter>
          <Wortel>
            <LandingPage />
          </Wortel>
        </MemoryRouter>
      </SessieProvider>,
    )
    expect(screen.getByRole('link', { name: 'Begin het verhaal' })).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'EN' }))
    expect(await screen.findByRole('link', { name: 'Begin the story' })).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'NL' }))
    expect(await screen.findByRole('link', { name: 'Begin het verhaal' })).toBeInTheDocument()
  })
})
