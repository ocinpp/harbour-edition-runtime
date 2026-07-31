import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import HarbourLogo from './HarbourLogo.vue'

describe('HarbourLogo', () => {
  it('renders an accessible, scalable vector mark', () => {
    const wrapper = mount(HarbourLogo)
    const logo = wrapper.get('svg')

    expect(logo.attributes('viewBox')).toBe('0 0 96 96')
    expect(logo.attributes('role')).toBe('img')
    expect(logo.attributes('aria-labelledby')).toContain('harbour-logo-title')
    expect(wrapper.get('title').text()).toBe('Harbour Edition')
    expect(wrapper.find('.logo-ring').exists()).toBe(true)
    expect(wrapper.find('.logo-wave').exists()).toBe(true)
    expect(wrapper.findAll('.logo-letter')).toHaveLength(2)
  })
})