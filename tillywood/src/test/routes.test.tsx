import { describe, expect, it, beforeEach } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { SessieProvider } from '../context/SessieContext'
import { RevealGuard } from '../components/RevealGuard'
import { TafelPage } from '../pages/TafelPage'
import {
  createSessie,
  commitDeel,
  setDeelFase,
  updateStapAntwoord,
} from '../lib/session'
import { stapVolgorde } from '../lib/content'
import { clearSessie } from '../lib/storage'
import {
  _resetSessieStoreForTests,
  setSessieForTests,
} from '../context/SessieContext'

function vul(volgnr: number, variant: 'standaard' | 'eindejaar' = 'eindejaar') {
  let s = createSessie('Test', variant)
  for (const stap of stapVolgorde()) {
    if (stap === 'wegen') {
      s = updateStapAntwoord(s, volgnr, stap, {
        labels: ['x'],
        waarde: 'y',
      })
    } else if (stap === 'handelen') {
      s = updateStapAntwoord(s, volgnr, stap, {
        keuze: 'Rechtstreeks escaleren naar de directie, buiten HR om',
        motivatie: 'm',
      })
    } else {
      s = updateStapAntwoord(s, volgnr, stap, { waarde: 'a' })
    }
  }
  return commitDeel(s, volgnr)
}

describe('RevealGuard', () => {
  beforeEach(() => {
    clearSessie()
    _resetSessieStoreForTests()
  })

  it('redirect zonder commit', () => {
    let s = vul(1, 'standaard')
    s = setDeelFase(s, 0, 'klaar')
    setSessieForTests(s)
    render(
      <SessieProvider>
        <MemoryRouter initialEntries={['/deel/1/tafel']}>
          <Routes>
            <Route path="/deel/:volgnr/tafel" element={<TafelPage />} />
          </Routes>
        </MemoryRouter>
      </SessieProvider>,
    )
    expect(screen.getByRole('heading', { name: /Jaarvergadering/ })).toBeInTheDocument()
  })
})