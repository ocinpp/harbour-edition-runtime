import { onBeforeUnmount, onMounted } from 'vue'
import { useGalleryStore } from '../stores/gallery'

const CASCADE_SIZE = 2
const CASCADE_STEP_MS = 55

export function usePhotoRotation(intervalMs = 4200) {
  const gallery = useGalleryStore()
  let timer: number | undefined
  let cascadeTimers: number[] = []
  let pendingIndices: number[] = []
  let lastIndex = -1

  function refillQueue() {
    pendingIndices = Array.from({ length: gallery.photos.length }, (_, index) => index)
    for (let index = pendingIndices.length - 1; index > 0; index -= 1) {
      const randomIndex = Math.floor(Math.random() * (index + 1))
      ;[pendingIndices[index], pendingIndices[randomIndex]] = [
        pendingIndices[randomIndex],
        pendingIndices[index],
      ]
    }
    if (pendingIndices.length > 1 && pendingIndices[0] === lastIndex) {
      ;[pendingIndices[0], pendingIndices[1]] = [pendingIndices[1], pendingIndices[0]]
    }
  }

  function takeNeighbours(originIndex: number) {
    const origin = gallery.photos[originIndex]
    if (!origin) return []
    const distance = (index: number) => {
      const candidate = gallery.photos[index]
      if (!candidate) return Number.POSITIVE_INFINITY
      return Math.abs(candidate.column - origin.column) + Math.abs(candidate.row - origin.row)
    }
    const neighbours = [...pendingIndices]
      .sort((left, right) => distance(left) - distance(right))
      .slice(0, CASCADE_SIZE - 1)
    pendingIndices = pendingIndices.filter((index) => !neighbours.includes(index))
    return neighbours
  }

  function rotateNext() {
    if (!gallery.photos.length) return
    if (!pendingIndices.length || pendingIndices.some((index) => index >= gallery.photos.length)) {
      refillQueue()
    }
    const nextIndex = pendingIndices.shift()
    if (nextIndex === undefined) return
    gallery.rotatePhoto(nextIndex)
    lastIndex = nextIndex

    takeNeighbours(nextIndex).forEach((neighbourIndex, step) => {
      const handle = window.setTimeout(() => {
        gallery.rotatePhoto(neighbourIndex)
        lastIndex = neighbourIndex
        cascadeTimers = cascadeTimers.filter((timerId) => timerId !== handle)
      }, (step + 1) * CASCADE_STEP_MS)
      cascadeTimers.push(handle)
    })
  }

  function clearTimers() {
    if (timer) window.clearInterval(timer)
    timer = undefined
    cascadeTimers.forEach((handle) => window.clearTimeout(handle))
    cascadeTimers = []
  }

  function start() {
    if (timer) return
    timer = window.setInterval(rotateNext, intervalMs)
  }

  // A hidden tab throttles timers while rAF stops, so pause rather than queue unplayable flips.
  function onVisibilityChange() {
    if (document.visibilityState === 'hidden') clearTimers()
    else start()
  }

  onMounted(() => {
    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false
    if (reducedMotion) return
    document.addEventListener('visibilitychange', onVisibilityChange)
    if (document.visibilityState !== 'hidden') start()
  })

  onBeforeUnmount(() => {
    document.removeEventListener('visibilitychange', onVisibilityChange)
    clearTimers()
  })
}
