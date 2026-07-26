<template>
  <svg viewBox="0 0 82 82" fill="none" aria-label="Harbour Edition logo" role="img" class="harbour-logo">
    <circle cx="41" cy="41" r="39.5" />
    <path d="M20 44.5C25.5 46.8 29 45.5 33.5 43.1C38.4 40.5 41.5 40.9 46 43.7C50.2 46.3 54.6 46.4 61.8 43.4" />
    <path d="M24 16V34M35 16V34M24 25H35" />
    <path d="M45 47V64M45 47H58M45 55.5H56M45 64H58" />
  </svg>
</template>

<style scoped>
.harbour-logo {
  width: 82px;
  height: 82px;
  color: var(--ink);
}
.harbour-logo :is(circle, path) {
  stroke: currentColor;
  stroke-width: 1.8;
  stroke-linecap: round;
  stroke-linejoin: round;
}
</style>
