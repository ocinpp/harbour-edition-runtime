import { onBeforeUnmount, onMounted } from 'vue'
import { useGalleryStore } from '../stores/gallery'

export function usePhotoRotation(intervalMs = 4200) {
  const gallery = useGalleryStore()
  let timer: number | undefined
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

  function rotateNext() {
    if (!gallery.photos.length) return
    if (!pendingIndices.length || pendingIndices.some((index) => index >= gallery.photos.length)) {
      refillQueue()
    }
    const nextIndex = pendingIndices.shift()
    if (nextIndex === undefined) return
    gallery.rotatePhoto(nextIndex)
    lastIndex = nextIndex
  }

  onMounted(() => {
    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false
    if (reducedMotion) return
    timer = window.setInterval(rotateNext, intervalMs)
  })

  onBeforeUnmount(() => {
    if (timer) window.clearInterval(timer)
  })
}
