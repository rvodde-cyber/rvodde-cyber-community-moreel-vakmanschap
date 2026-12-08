import { describe, expect, it, beforeEach } from 'vitest'
import { render } from '@testing-library/react'
import { axe } from 'vitest-axe'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import type { ReactNode } from 'react'
import {
  SessieProvider,
  setSessieForTests,
  _resetSessieStoreForTests,
} from '../context/SessieContext'
import { clearSessie } from '../lib/storage'
import {
  commitDeel,
  createSessie,
  setDeelFase,
  updateStapAntwoord,
} from '../lib/session'
import { stapVolgorde } from '../lib/content'
import type { Variant } from '../types/casus'
import { LandingPage } from '../pages/LandingPage'
import { StartPage } from '../pages/StartPage'
import { DeelIntroPage } from '../pages/DeelIntroPage'
import { WerkkaartPage } from '../pages/WerkkaartPage'
import { TafelPage } from '../pages/TafelPage'
import { RevealPage } from '../pages/RevealPage'
import { EpiloogPage } from '../pages/EpiloogPage'

function vulWerkkaart(sessie: ReturnType<typeof createSessie>, volgnr: number) {
  let s = sessie
  for (const stap of stapVolgorde()) {
    if (stap === 'wegen') {
      s = updateStapAntwoord(s, volgnr, stap, {
        labels: ['Juridisch risico'],
        waarde: 'Jullie toelichting',
      })
    } else if (stap === 'handelen') {
      s = updateStapAntwoord(s, volgnr, stap, {
        keuze:
          'Eerst het volledige risicokader afronden en daarna pas besluiten',
        motivatie: 'Waarom kiezen jullie dit?',
      })
    } else {
      s = updateStapAntwoord(s, volgnr, stap, { waarde: 'Antwoord' })
    }
  }
  return s
}

function Shell({
  variant,
  themeDark,
  wrapMain = true,
  children,
}: {
  variant: Variant
  themeDark?: boolean
  wrapMain?: boolean
  children: ReactNode
}) {
  return (
    <div
      className={`app-shell${themeDark ? ' theme-dark' : ''}`}
      data-variant={variant === 'eindejaar' ? 'eindejaar' : undefined}
    >
      {wrapMain ? (
        <main className="app-main">{children}</main>
      ) : (
        children
      )}
    </div>
  )
}

async function expectGeenAxeFouten(
  ui: ReactNode,
  variant: Variant,
  themeDark = false,
  wrapMain = true,
) {
  const { container } = render(
    <SessieProvider>
      <Shell variant={variant} themeDark={themeDark} wrapMain={wrapMain}>
        {ui}
      </Shell>
    </SessieProvider>,
  )
  const results = await axe(container)
  expect(results).toHaveNoViolations()
}

async function expectLandingAxe(variant: Variant, themeDark = false) {
  const { container } = render(
    <SessieProvider>
      <div
        className={`landing-page${themeDark ? ' theme-dark' : ''}`}
        data-variant={variant === 'eindejaar' ? 'eindejaar' : undefined}
      >
        <MemoryRouter>
          <LandingPage />
        </MemoryRouter>
      </div>
    </SessieProvider>,
  )
  const results = await axe(container)
  expect(results).toHaveNoViolations()
}

describe.each(['standaard', 'eindejaar'] as Variant[])(
  'axe — variant %s',
  (variant) => {
    beforeEach(() => {
      clearSessie()
      _resetSessieStoreForTests()
    })

    it('landingspagina', async () => {
      await expectLandingAxe(variant)
    })

    it('startpagina', async () => {
      await expectGeenAxeFouten(
        <MemoryRouter>
          <StartPage />
        </MemoryRouter>,
        variant,
        false,
        false,
      )
    })

    it('intro deel 1', async () => {
      setSessieForTests(
        setDeelFase(createSessie('Team', variant), 1, 'intro'),
      )
      await expectGeenAxeFouten(
        <MemoryRouter initialEntries={['/deel/1']}>
          <Routes>
            <Route path="/deel/:volgnr" element={<DeelIntroPage />} />
          </Routes>
        </MemoryRouter>,
        variant,
      )
    })

    it('werkkaart', async () => {
      let s = setDeelFase(createSessie('Team', variant), 1, 'werkkaart')
      s = updateStapAntwoord(s, 1, 'zien', { waarde: 'x' })
      setSessieForTests(s)
      await expectGeenAxeFouten(
        <MemoryRouter initialEntries={['/deel/1/werkkaart']}>
          <Routes>
            <Route path="/deel/:volgnr/werkkaart" element={<WerkkaartPage />} />
          </Routes>
        </MemoryRouter>,
        variant,
      )
    })

    it('reveal', async () => {
      let s = vulWerkkaart(createSessie('Team', variant), 1)
      s = commitDeel(s, 1)
      if (variant === 'eindejaar') {
        s = setDeelFase(s, 1, 'reveal')
      }
      setSessieForTests(s)
      await expectGeenAxeFouten(
        <MemoryRouter initialEntries={['/deel/1/reveal']}>
          <Routes>
            <Route path="/deel/:volgnr/reveal" element={<RevealPage />} />
          </Routes>
        </MemoryRouter>,
        variant,
      )
    })

    it('epiloog', async () => {
      setSessieForTests({
        ...createSessie('Team', variant),
        afgerond: true,
        huidigDeelVolgnr: -1,
      })
      await expectGeenAxeFouten(
        <MemoryRouter>
          <EpiloogPage />
        </MemoryRouter>,
        variant,
      )
    })

    it('tafel / jaarvergadering', async () => {
      let s = vulWerkkaart(createSessie('Team', variant), 2)
      s = commitDeel(s, 2)
      setSessieForTests(s)
      await expectGeenAxeFouten(
        <MemoryRouter initialEntries={['/deel/2/tafel']}>
          <Routes>
            <Route path="/deel/:volgnr/tafel" element={<TafelPage />} />
          </Routes>
        </MemoryRouter>,
        variant,
      )
    })
  },
)

describe.each(['standaard', 'eindejaar'] as Variant[])(
  'axe donker — variant %s',
  (variant) => {
    beforeEach(() => {
      clearSessie()
      _resetSessieStoreForTests()
    })

    it('landingspagina', async () => {
      await expectLandingAxe(variant, true)
    })

    it('startpagina', async () => {
      await expectGeenAxeFouten(
        <MemoryRouter>
          <StartPage />
        </MemoryRouter>,
        variant,
        true,
        false,
      )
    })

    it('intro deel 1', async () => {
      setSessieForTests(
        setDeelFase(createSessie('Team', variant), 1, 'intro'),
      )
      await expectGeenAxeFouten(
        <MemoryRouter initialEntries={['/deel/1']}>
          <Routes>
            <Route path="/deel/:volgnr" element={<DeelIntroPage />} />
          </Routes>
        </MemoryRouter>,
        variant,
        true,
      )
    })

    it('werkkaart', async () => {
      let s = setDeelFase(createSessie('Team', variant), 1, 'werkkaart')
      s = updateStapAntwoord(s, 1, 'zien', { waarde: 'x' })
      setSessieForTests(s)
      await expectGeenAxeFouten(
        <MemoryRouter initialEntries={['/deel/1/werkkaart']}>
          <Routes>
            <Route path="/deel/:volgnr/werkkaart" element={<WerkkaartPage />} />
          </Routes>
        </MemoryRouter>,
        variant,
        true,
      )
    })

    it('reveal', async () => {
      let s = vulWerkkaart(createSessie('Team', variant), 1)
      s = commitDeel(s, 1)
      if (variant === 'eindejaar') {
        s = setDeelFase(s, 1, 'reveal')
      }
      setSessieForTests(s)
      await expectGeenAxeFouten(
        <MemoryRouter initialEntries={['/deel/1/reveal']}>
          <Routes>
            <Route path="/deel/:volgnr/reveal" element={<RevealPage />} />
          </Routes>
        </MemoryRouter>,
        variant,
        true,
      )
    })

    it('epiloog', async () => {
      setSessieForTests({
        ...createSessie('Team', variant),
        afgerond: true,
        huidigDeelVolgnr: -1,
      })
      await expectGeenAxeFouten(
        <MemoryRouter>
          <EpiloogPage />
        </MemoryRouter>,
        variant,
        true,
      )
    })

    it('tafel / jaarvergadering', async () => {
      let s = vulWerkkaart(createSessie('Team', variant), 2)
      s = commitDeel(s, 2)
      setSessieForTests(s)
      await expectGeenAxeFouten(
        <MemoryRouter initialEntries={['/deel/2/tafel']}>
          <Routes>
            <Route path="/deel/:volgnr/tafel" element={<TafelPage />} />
          </Routes>
        </MemoryRouter>,
        variant,
      )
    })
  },
)