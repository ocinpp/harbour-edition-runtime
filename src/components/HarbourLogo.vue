<template>
  <svg
    viewBox="0 0 96 96"
    fill="none"
    role="img"
    aria-labelledby="harbour-logo-title harbour-logo-description"
    focusable="false"
    class="harbour-logo"
  >
    <title id="harbour-logo-title">Harbour Edition</title>
    <desc id="harbour-logo-description">The letters H and E divided by a harbour wave inside a circle</desc>
    <circle class="logo-ring" cx="48" cy="48" r="43.25" />
    <path class="logo-wave" d="M24 48C30 51.5 36 51.5 42 48C46 45.5 50 45.5 54 48C60 51.5 66 51.5 72 48" />
    <path class="logo-letter" d="M30 23V41M43 23V41M30 32H43" />
    <path class="logo-letter" d="M53 55V73M53 55H67M53 64H65M53 73H67" />
  </svg>
</template>

<style scoped>
.harbour-logo {
  display: block;
  flex: 0 0 auto;
  width: clamp(4rem, 5.25vw, 5.5rem);
  height: auto;
  aspect-ratio: 1;
  color: var(--ink);
  shape-rendering: geometricPrecision;
}

.harbour-logo :is(.logo-ring, .logo-wave, .logo-letter) {
  stroke: currentColor;
  stroke-width: 2.15;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.logo-ring {
  stroke-width: 2.3;
}
</style>
