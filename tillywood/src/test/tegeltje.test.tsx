import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import { axe } from 'vitest-axe'
import { Tegeltje } from '../components/Tegeltje'

describe('Tegeltje', () => {
  it('toont de spreuk als echte tekst, per zin', () => {
    render(
      <Tegeltje
        tekst="Wij zijn niet de snelste. Wij zijn de zorgvuldigste."
        bijschrift="De spreuk bij de receptie"
      />,
    )
    expect(screen.getByText('Wij zijn niet de snelste.')).toBeInTheDocument()
    expect(screen.getByText('Wij zijn de zorgvuldigste.')).toBeInTheDocument()
    expect(screen.getByText('De spreuk bij de receptie')).toBeInTheDocument()
  })

  it('heeft geen axe-violations', async () => {
    const { container } = render(
      <Tegeltje tekst="Wij zijn niet de snelste. Wij zijn de zorgvuldigste." />,
    )
    expect(await axe(container)).toHaveNoViolations()
  })
})
