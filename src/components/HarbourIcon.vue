<script setup lang="ts">
type IconName = 'upload' | 'image' | 'heart' | 'community' | 'instagram' | 'facebook' | 'social' | 'arrow'

interface Props {
  name: IconName
  size?: number
  strokeWidth?: number
}

withDefaults(defineProps<Props>(), { size: 28, strokeWidth: 1.8 })
</script>

<template>
  <svg
    :width="size"
    :height="size"
    viewBox="0 0 40 40"
    fill="none"
    aria-hidden="true"
    class="harbour-icon"
    :style="{ '--icon-stroke': strokeWidth }"
  >
    <template v-if="name === 'upload'">
      <path d="M13 30H10C6.5 30 4 27.2 4 23.8C4 20.4 6.6 17.5 10 17.5C10.7 17.5 11.3 17.6 12 17.8C13.4 14.1 16.8 11.5 21 11.5C25.8 11.5 29.7 14.8 30.5 19.2C33.8 19.6 36 22 36 25C36 27.8 33.7 30 30.5 30H27" />
      <path d="M20 34V15M14 21L20 15L26 21" />
    </template>
    <template v-else-if="name === 'image'">
      <rect x="5" y="7" width="30" height="25" rx="2.5" />
      <circle cx="27" cy="14" r="2.5" />
      <path d="M7 28L15 19L20 24L24 20L33 29" />
    </template>
    <template v-else-if="name === 'heart'">
      <path d="M20 33C19 32 7 24.8 5.5 16.5C4.5 11.4 7.8 7.5 12 7.5C15.1 7.5 18 9.3 20 12C22 9.3 24.9 7.5 28 7.5C32.2 7.5 35.5 11.4 34.5 16.5C33 24.8 21 32 20 33Z" />
    </template>
    <template v-else-if="name === 'community'">
      <circle cx="16" cy="11" r="5" />
      <path d="M6 32C6 25.8 10.2 21.5 16 21.5C21.8 21.5 26 25.8 26 32" />
      <circle cx="31" cy="13" r="4" />
      <path d="M27.5 23.5C29 22.5 30.5 22 32 22C36.2 22 38 25 38 29" />
    </template>
    <template v-else-if="name === 'instagram'">
      <rect x="7" y="7" width="26" height="26" rx="7" />
      <circle cx="20" cy="20" r="5.5" />
      <circle cx="28" cy="12" r="1.2" fill="currentColor" stroke="none" />
    </template>
    <template v-else-if="name === 'facebook'">
      <circle cx="20" cy="20" r="13" />
      <path d="M22 33V21H26L26.5 16H22V13.7C22 12.2 22.5 11.5 24.2 11.5H27V7.5C26.2 7.4 25.2 7.3 24 7.3C20.2 7.3 18 9.7 18 13.7V16H14.5V21H18V33" fill="currentColor" stroke="none" />
    </template>
    <template v-else-if="name === 'social'">
      <circle cx="20" cy="20" r="13" />
      <path d="M14 14L26 26M26 14L14 26" />
    </template>
    <template v-else>
      <path d="M7 20H32M24 12L32 20L24 28" />
    </template>
  </svg>
</template>

<style scoped>
.harbour-icon {
  display: block;
  color: currentColor;
}
.harbour-icon :is(path, rect, circle) {
  stroke: currentColor;
  stroke-width: var(--icon-stroke);
  stroke-linecap: round;
  stroke-linejoin: round;
}
</style>
