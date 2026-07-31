import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import QuoteCard from './QuoteCard.vue'

describe('QuoteCard', () => {
  it('occupies the reserved 3-by-3 mosaic slot', () => {
    const wrapper = mount(QuoteCard)
    const card = wrapper.get('article')

    expect(card.attributes('style')).toContain('grid-column: 5 / span 3')
    expect(card.attributes('style')).toContain('grid-row: 4 / span 3')
  })
})