import { describe, expect, it, vi } from 'vitest'
import { intercomRuis, setSfeerEnabled } from '../lib/audio'

describe('audio sfeerlaag', () => {
  it('roept intercom niet aan als sfeer uit staat', () => {
    const AC = vi.fn()
    vi.stubGlobal('AudioContext', AC)
    setSfeerEnabled(false)
    intercomRuis()
    expect(AC).not.toHaveBeenCalled()
    vi.unstubAllGlobals()
  })
})