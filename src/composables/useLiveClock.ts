import { computed, onBeforeUnmount, onMounted, ref } from 'vue'

export function useLiveClock() {
  const now = ref(new Date())
  let timer: number | undefined

  const time = computed(() =>
    now.value.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' }),
  )
  const date = computed(() =>
    now.value
      .toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })
      .toUpperCase(),
  )
  const weekday = computed(() => {
    const en = now.value.toLocaleDateString('en-GB', { weekday: 'short' }).toUpperCase()
    const zh = now.value.toLocaleDateString('zh-HK', { weekday: 'long' })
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
