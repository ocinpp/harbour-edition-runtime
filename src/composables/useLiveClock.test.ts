import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import { defineComponent, h } from 'vue'
import { useLiveClock } from './useLiveClock'

const Harness = defineComponent({
  setup() {
    const { time, date, weekday } = useLiveClock()
    return () => h('div', `${time.value}|${date.value}|${weekday.value}`)
  },
})

beforeEach(() => {
  vi.useFakeTimers()
})

afterEach(() => {
  vi.useRealTimers()
})

describe('useLiveClock', () => {
  it('formats the live time and date in the Hong Kong timezone', () => {
    vi.setSystemTime(new Date('2024-01-03T18:30:00Z'))
    const wrapper = mount(Harness)

    expect(wrapper.text()).toBe('02:30|04 JAN 2024|THU 星期四')

    wrapper.unmount()
  })
})
