<script setup lang="ts">
import { gsap } from 'gsap'
import { computed, nextTick, onBeforeUnmount, ref, watch } from 'vue'
import type { PhotoTile as PhotoTileModel } from '../types/gallery'
import { tileStyle } from '../utils/tileLayout'

const props = defineProps<{ tile: PhotoTileModel; index: number; selected?: boolean }>()
const emit = defineEmits<{ select: [tile: PhotoTileModel] }>()
const currentImage = ref(props.tile.imageUrl)
const nextImage = ref<string>()
const currentTop = ref<HTMLElement | null>(null)
const currentBottom = ref<HTMLElement | null>(null)
const nextTop = ref<HTMLElement | null>(null)
const nextBottom = ref<HTMLElement | null>(null)
let flipTimeline: gsap.core.Timeline | undefined
let fallbackTimer: number | undefined

const style = computed(() => ({
  ...tileStyle(props.tile.column, props.tile.row, props.tile.size),
}))

const buildingCount = computed(() => Math.max(2, props.tile.size === 'xs' ? 2 : props.tile.size === 'sm' ? 3 : 5))

function halfStyle(image: string, half: 'top' | 'bottom') {
  return { backgroundImage: `url("${image}")`, backgroundPosition: `center ${half}` }
}

watch(() => props.tile.imageUrl, async (image) => {
  if (!image || image === currentImage.value) return
  flipTimeline?.kill()
  if (fallbackTimer) window.clearTimeout(fallbackTimer)

  const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false
  if (reducedMotion) {
    currentImage.value = image
    nextImage.value = undefined
    return
  }

  nextImage.value = image
  await nextTick()
  if (!currentTop.value || !currentBottom.value || !nextTop.value || !nextBottom.value) return
  gsap.set([currentTop.value, currentBottom.value, nextTop.value, nextBottom.value], { clearProps: 'transform' })
  gsap.set(nextTop.value, { rotateX: 90, transformOrigin: 'bottom center' })
  gsap.set(nextBottom.value, { rotateX: -90, transformOrigin: 'top center' })
  let finished = false
  const finish = () => {
    if (finished) return
    finished = true
    gsap.set([currentTop.value, currentBottom.value, nextTop.value, nextBottom.value], { clearProps: 'transform' })
    currentImage.value = image
    nextImage.value = undefined
  }
  flipTimeline = gsap.timeline({
    onComplete: finish,
  })
    .to(currentTop.value, { rotateX: -90, duration: 0.18, ease: 'power2.in' })
    .to(nextTop.value, { rotateX: 0, duration: 0.18, ease: 'power2.out' })
    .to(currentBottom.value, { rotateX: 90, duration: 0.18, ease: 'power2.in' })
    .to(nextBottom.value, { rotateX: 0, duration: 0.18, ease: 'power2.out' })
  fallbackTimer = window.setTimeout(finish, 1000)
})

onBeforeUnmount(() => {
  flipTimeline?.kill()
  if (fallbackTimer) window.clearTimeout(fallbackTimer)
})
</script>

<template>
  <button
    class="photo-tile"
    :class="[`tone-${tile.tone}`, { 'is-selected': selected }]"
    :style="style"
    type="button"
    :aria-label="tile.alt"
    @click="emit('select', tile)"
  >
    <div v-if="currentImage" class="photo-flap">
      <div ref="currentTop" class="flap-half flap-old-top" :style="halfStyle(currentImage, 'top')" />
      <div ref="currentBottom" class="flap-half flap-old-bottom" :style="halfStyle(currentImage, 'bottom')" />
      <template v-if="nextImage">
        <div ref="nextTop" class="flap-half flap-new-top" :style="halfStyle(nextImage, 'top')" />
        <div ref="nextBottom" class="flap-half flap-new-bottom" :style="halfStyle(nextImage, 'bottom')" />
      </template>
      <span class="flap-divider" />
    </div>
    <template v-else>
      <span class="sun" />
      <span class="water" />
      <span
        v-for="building in buildingCount"
        :key="building"
        class="building"
        :style="{ '--building-index': building, '--building-count': buildingCount }"
      >
        <i v-for="window in 3" :key="window" />
      </span>
      <span class="shoreline" />
    </template>
    <span v-if="tile.isLocal" class="local-badge">NEW</span>
  </button>
</template>
