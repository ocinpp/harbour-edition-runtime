import { computed, onBeforeUnmount, onMounted, ref } from 'vue'

const HONG_KONG_TIME_ZONE = 'Asia/Hong_Kong'

export function useLiveClock() {
  const now = ref(new Date())
  let timer: number | undefined

  const time = computed(() =>
    now.value.toLocaleTimeString('en-GB', {
      hour: '2-digit',
      minute: '2-digit',
      timeZone: HONG_KONG_TIME_ZONE,
    }),
  )
  const date = computed(() =>
    now.value
      .toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        timeZone: HONG_KONG_TIME_ZONE,
      })
      .toUpperCase(),
  )
  const weekday = computed(() => {
    const options = { weekday: 'long', timeZone: HONG_KONG_TIME_ZONE } as const
    const en = now.value.toLocaleDateString('en-GB', { ...options, weekday: 'short' }).toUpperCase()
    const zh = now.value.toLocaleDateString('zh-HK', options)
    return `${en} ${zh}`
  })

  onMounted(() => {
    timer = window.setInterval(() => {
      now.value = new Date()
    }, 1000)
  })

  onBeforeUnmount(() => {
    if (timer) window.clearInterval(timer)
  })

  return { now, time, date, weekday }
}
