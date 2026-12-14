import { describe, expect, it } from 'vitest'
import { isFormFieldFocused } from '../lib/keyboard'

describe('isFormFieldFocused', () => {
  it('is true op input', () => {
    const input = document.createElement('input')
    document.body.appendChild(input)
    input.focus()
    expect(isFormFieldFocused()).toBe(true)
    input.remove()
  })

  it('is false op body', () => {
    document.body.focus()
    expect(isFormFieldFocused()).toBe(false)
  })
})