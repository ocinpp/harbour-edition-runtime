import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import { defineComponent, h } from 'vue'
import { useLiveClock } from './useLiveClock'

const Harness = defineComponent({
  setup() {
    const { weekday } = useLiveClock()
    return () => h('div', weekday.value)
  },
})

beforeEach(() => {
  vi.useFakeTimers()
})

afterEach(() => {
  vi.useRealTimers()
})

describe('useLiveClock weekday', () => {
  it('formats a Wednesday as English abbreviation plus zh-HK long weekday', () => {
    vi.setSystemTime(new Date(2024, 0, 3, 12, 0, 0))
    const wrapper = mount(Harness)

    expect(wrapper.text()).toBe('WED 星期三')

    wrapper.unmount()
  })
})
