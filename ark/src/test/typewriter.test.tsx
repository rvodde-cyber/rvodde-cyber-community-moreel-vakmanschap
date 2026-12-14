import { describe, expect, it, vi, beforeEach, afterEach } from 'vitest'
import { render, screen, act } from '@testing-library/react'
import { Typewriter } from '../components/Typewriter'

describe('Typewriter', () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })
  afterEach(() => {
    vi.useRealTimers()
  })

  it('toont volledige tekst na lengte × 18ms', async () => {
    const text = 'ABCDEFGHIJ'
    const onComplete = vi.fn()
    render(<Typewriter text={text} onComplete={onComplete} />)
    await act(async () => {
      vi.advanceTimersByTime(text.length * 18 + 5)
    })
    expect(screen.getByText(text)).toBeTruthy()
    expect(onComplete).toHaveBeenCalledTimes(1)
  })

  it('start opnieuw bij nieuwe tekst', async () => {
    const { rerender } = render(<Typewriter text="AAAA" />)
    await act(async () => {
      vi.advanceTimersByTime(4 * 18)
    })
    rerender(<Typewriter text="BB" />)
    await act(async () => {
      vi.advanceTimersByTime(2 * 18 + 5)
    })
    expect(screen.getByText('BB')).toBeTruthy()
  })
})