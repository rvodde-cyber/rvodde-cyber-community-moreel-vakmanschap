import { describe, expect, it, beforeEach } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { SessieProvider } from '../context/SessieContext'
import { EpiloogPage } from '../pages/EpiloogPage'
import { createSessie, updateStapAntwoord } from '../lib/session'
import { stapVolgorde } from '../lib/content'
import { clearSessie } from '../lib/storage'
import {
  _resetSessieStoreForTests,
  setSessieForTests,
} from '../context/SessieContext'

describe('epiloog playback', () => {
  beforeEach(() => {
    clearSessie()
    _resetSessieStoreForTests()
  })

  it('toont jaar 1 en jaar 5 naast elkaar', () => {
    let s = createSessie('Playback', 'standaard')
    for (const volgnr of [1, 5]) {
      for (const stap of stapVolgorde()) {
        if (stap === 'wegen') {
          s = updateStapAntwoord(s, volgnr, stap, { labels: ['L1'], waarde: 'W' })
        } else if (stap === 'handelen') {
          const keuze =
            volgnr === 1
              ? 'Eerst het volledige risicokader afronden en daarna pas besluiten'
              : 'Verankeren: investeren in verduurzaming en vakmanschap thuis'
          s = updateStapAntwoord(s, volgnr, stap, {
            keuze,
            motivatie: 'M',
          })
        } else {
          s = updateStapAntwoord(s, volgnr, stap, { waarde: `Antwoord ${volgnr}` })
        }
      }
    }
    s = { ...s, afgerond: true }
    setSessieForTests(s)

    render(
      <SessieProvider>
        <MemoryRouter>
          <EpiloogPage />
        </MemoryRouter>
      </SessieProvider>,
    )
    expect(screen.getByText('Jaar 1 — AI en beleid')).toBeInTheDocument()
    expect(screen.getByText('Jaar 5 — De prijs van succes')).toBeInTheDocument()
    expect(screen.getAllByText('Antwoord 1').length).toBeGreaterThan(0)
    expect(screen.getAllByText('Antwoord 5').length).toBeGreaterThan(0)
  })
})