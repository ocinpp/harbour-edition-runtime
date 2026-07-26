import { describe, expect, it } from 'vitest'
import { isSquare, spanForSize, tileStyle } from './tileLayout'

 describe('tile layout', () => {
  it('maps design tokens to the expected grid spans', () => {
    expect(spanForSize('xs')).toBe(1)
    expect(spanForSize('sm')).toBe(2)
    expect(spanForSize('md')).toBe(3)
    expect(spanForSize('lg')).toBe(4)
    expect(spanForSize('hero')).toBe(6)
  })

  it('creates square grid placement styles', () => {
    expect(tileStyle(5, 4, 'md')).toEqual({ gridColumn: '5 / span 3', gridRow: '4 / span 3' })
    expect(isSquare(240, 240)).toBe(true)
    expect(isSquare(240, 160)).toBe(false)
  })
})
