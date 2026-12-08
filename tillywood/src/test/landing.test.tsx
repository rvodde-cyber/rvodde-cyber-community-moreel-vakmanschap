import { describe, expect, it, beforeEach, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { LandingPage } from '../pages/LandingPage'
import {
  SessieProvider,
  setSessieForTests,
  _resetSessieStoreForTests,
} from '../context/SessieContext'
import { clearSessie } from '../lib/storage'
import { createSessie, setDeelFase } from '../lib/session'

describe('landingspagina', () => {
  beforeEach(() => {
    clearSessie()
    _resetSessieStoreForTests()
    vi.useRealTimers()
  })

  it('toont titel en knop naar start', () => {
    render(
      <SessieProvider>
        <MemoryRouter>
          <LandingPage />
        </MemoryRouter>
      </SessieProvider>,
    )
    expect(
      screen.getByRole('heading', { level: 1, name: 'Tillywood' }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('link', { name: 'Begin het verhaal' }),
    ).toHaveAttribute('href', '/start')
  })

  it('toont hervat-knop bij lopende sessie', async () => {
    setSessieForTests(setDeelFase(createSessie('Team Test', 'standaard'), 1, 'intro'))
    const user = userEvent.setup()
    render(
      <SessieProvider>
        <MemoryRouter initialEntries={['/']}>
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/deel/:volgnr" element={<p>Hervat deel</p>} />
          </Routes>
        </MemoryRouter>
      </SessieProvider>,
    )
    const knop = screen.getByRole('button', { name: 'Ga verder waar jullie waren' })
    expect(knop).toBeInTheDocument()
    await user.click(knop)
    expect(screen.getByText('Hervat deel')).toBeInTheDocument()
  })

  it('toont eindejaarslint in december', () => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date('2026-12-07T10:00:00+01:00'))
    render(
      <SessieProvider>
        <MemoryRouter>
          <LandingPage />
        </MemoryRouter>
      </SessieProvider>,
    )
    expect(screen.getByText(/Het is december/i)).toBeInTheDocument()
    vi.useRealTimers()
  })
})