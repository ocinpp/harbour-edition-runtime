import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import PhotoTile from './PhotoTile.vue'

const tile = { id: 'test', size: 'md' as const, tone: 'sky' as const, column: 5, row: 4, alt: 'Test harbour tile' }

describe('PhotoTile', () => {
  it('renders a 1:1 tile with the correct variable-size placement', () => {
    const wrapper = mount(PhotoTile, { props: { tile, index: 0 } })
    const button = wrapper.get('button')

    expect(button.classes()).toContain('photo-tile')
    expect(button.attributes('style')).toContain('grid-column: 5 / span 3')
    expect(button.attributes('style')).toContain('grid-row: 4 / span 3')
    expect(button.attributes('aria-label')).toBe('Test harbour tile')
  })
})
