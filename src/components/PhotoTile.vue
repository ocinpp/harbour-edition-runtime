<script setup lang="ts">
import { gsap } from 'gsap'
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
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
const currentTopShade = ref<HTMLElement | null>(null)
const nextTopShade = ref<HTMLElement | null>(null)
const nextBottomShade = ref<HTMLElement | null>(null)
const divider = ref<HTMLElement | null>(null)
let flipTimeline: gsap.core.Timeline | undefined
let fallbackTimer: number | undefined
let flipToken = 0
let settlePending: (() => void) | undefined

// The "NEW" badge self-clears when its featured window elapses, before rotation replaces the tile.
const now = ref(Date.now())
let badgeTimer: number | undefined
const isFeatured = computed(() => !!props.tile.featuredUntil && props.tile.featuredUntil > now.value)

function scheduleBadgeExpiry(featuredUntil?: number) {
  if (badgeTimer) window.clearTimeout(badgeTimer)
  badgeTimer = undefined
  if (!featuredUntil) return
  const remaining = featuredUntil - Date.now()
  if (remaining <= 0) {
    now.value = Date.now()
    return
  }
  badgeTimer = window.setTimeout(() => {
    now.value = Date.now()
    badgeTimer = undefined
  }, remaining)
}

watch(() => props.tile.featuredUntil, scheduleBadgeExpiry, { immediate: true })

// Snap any in-flight flip to its finished state so a flap is never left edge-on.
function settlePreviousFlip() {
  settlePending?.()
  settlePending = undefined
  flipTimeline?.kill()
  flipTimeline = undefined
  if (fallbackTimer) window.clearTimeout(fallbackTimer)
  fallbackTimer = undefined
}

const style = computed(() => ({
  ...tileStyle(props.tile.column, props.tile.row, props.tile.size),
}))

const buildingCount = computed(() => Math.max(2, props.tile.size === 'xs' ? 2 : props.tile.size === 'sm' ? 3 : 5))

function halfStyle(image: string, half: 'top' | 'bottom') {
  return { backgroundImage: `url("${image}")`, backgroundPosition: `center ${half}` }
}

function isHidden() {
  return document.visibilityState === 'hidden'
}

async function decodeImage(source: string) {
  const image = new Image()
  image.src = source
  try {
    await image.decode()
  } catch {
    // A decode rejection still leaves the flap usable, so fall through to the flip.
  }
}

watch(() => props.tile.imageUrl, async (image) => {
  if (!image || image === currentImage.value) return

  const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false
  const swapWithoutFlip = () => {
    settlePreviousFlip()
    currentImage.value = image
    nextImage.value = undefined
  }
  if (reducedMotion || isHidden()) {
    swapWithoutFlip()
    return
  }

  // Decode before disturbing the running flip so the flap is never parked edge-on while waiting.
  flipToken += 1
  const token = flipToken
  await decodeImage(image)
  if (token !== flipToken) return
  if (isHidden()) {
    swapWithoutFlip()
    return
  }

  settlePreviousFlip()
  nextImage.value = image
  await nextTick()
  if (!currentTop.value || !currentBottom.value || !nextTop.value || !nextBottom.value) {
    currentImage.value = image
    nextImage.value = undefined
    return
  }
  const halves = [currentTop.value, currentBottom.value, nextTop.value, nextBottom.value]
  const shades = [currentTopShade.value, nextTopShade.value, nextBottomShade.value]
  gsap.set(halves, { clearProps: 'transform' })
  // Only the top leaf falls; the incoming bottom half sits revealed beneath it.
  gsap.set(nextBottom.value, { rotateX: 0 })
  gsap.set(nextTop.value, { rotateX: 90 })
  gsap.set(currentTopShade.value, { opacity: 0 })
  gsap.set(nextTopShade.value, { opacity: 0.55 })
  gsap.set(nextBottomShade.value, { opacity: 0.45 })
  let finished = false
  const finish = () => {
    if (finished) return
    finished = true
    settlePending = undefined
    gsap.set(halves, { clearProps: 'transform' })
    gsap.set([...shades, divider.value], { clearProps: 'opacity' })
    currentImage.value = image
    nextImage.value = undefined
  }
  settlePending = finish
  flipTimeline = gsap.timeline({ defaults: { force3D: true }, onComplete: finish })
    .to(currentTop.value, { rotateX: -90, duration: 0.11, ease: 'power2.in' })
    .to(currentTopShade.value, { opacity: 0.55, duration: 0.11, ease: 'power2.in' }, '<')
    .fromTo(divider.value, { opacity: 0.55 }, { opacity: 1, duration: 0.08 }, '<')
    .to(nextTop.value, { rotateX: 0, duration: 0.13, ease: 'back.out(2.2)' }, '-=0.03')
    .to(nextTopShade.value, { opacity: 0, duration: 0.13, ease: 'power2.out' }, '<')
    .to(nextBottomShade.value, { opacity: 0, duration: 0.16, ease: 'power2.out' }, '<')
  fallbackTimer = window.setTimeout(finish, 800)
})

// A hidden tab pauses requestAnimationFrame, so an in-flight flip would freeze edge-on.
function onVisibilityChange() {
  if (isHidden()) settlePreviousFlip()
}

onMounted(() => document.addEventListener('visibilitychange', onVisibilityChange))

onBeforeUnmount(() => {
  document.removeEventListener('visibilitychange', onVisibilityChange)
  flipToken += 1
  settlePending = undefined
  flipTimeline?.kill()
  if (fallbackTimer) window.clearTimeout(fallbackTimer)
  if (badgeTimer) window.clearTimeout(badgeTimer)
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
      <div ref="currentTop" class="flap-half flap-old-top" :style="halfStyle(currentImage, 'top')">
        <span ref="currentTopShade" class="flap-shade shade-down" />
      </div>
      <div ref="currentBottom" class="flap-half flap-old-bottom" :style="halfStyle(currentImage, 'bottom')" />
      <template v-if="nextImage">
        <div ref="nextTop" class="flap-half flap-new-top" :style="halfStyle(nextImage, 'top')">
          <span ref="nextTopShade" class="flap-shade shade-down" />
        </div>
        <div ref="nextBottom" class="flap-half flap-new-bottom" :style="halfStyle(nextImage, 'bottom')">
          <span ref="nextBottomShade" class="flap-shade shade-up" />
        </div>
      </template>
      <span ref="divider" class="flap-divider" />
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
    <span v-if="isFeatured" class="local-badge">NEW</span>
  </button>
</template>
