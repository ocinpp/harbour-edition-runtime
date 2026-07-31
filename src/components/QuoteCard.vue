<script setup lang="ts">
import { QUOTE_SLOT, tileStyle } from '../utils/tileLayout'

const quoteStyle = tileStyle(QUOTE_SLOT.column, QUOTE_SLOT.row, QUOTE_SLOT.size)
</script>

<template>
  <article class="quote-card" :style="quoteStyle">
    <span class="tape tape-top" />
    <p class="quote-main">Every photo<br />holds a story<br />worth keeping.</p>
    <p class="quote-zh">每一張相片<br />都承載著故事。</p>
    <span class="quote-heart">♡</span>
    <span class="tape tape-bottom" />
  </article>
</template>
