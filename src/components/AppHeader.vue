<script setup lang="ts">
import { useLiveClock } from '../composables/useLiveClock'
import HarbourLogo from './HarbourLogo.vue'
import HarbourIcon from './HarbourIcon.vue'

const { time, date, weekday } = useLiveClock()
</script>

<template>
  <header class="app-header">
    <div class="brand-lockup">
      <HarbourLogo />
      <div class="brand-copy">
        <h1>HARBOUR EDITION</h1>
        <p>海 港 時 刻</p>
      </div>
    </div>
    <div class="header-note">
      <strong>STORIES PINNED.<br />MEMORIES STAY.</strong>
      <span>故事留下<br />回憶常在</span>
    </div>
    <div class="header-story">
      <em>Stories from<br />our community</em>
      <span>來自我們的社區</span>
      <HarbourIcon name="arrow" :size="38" />
    </div>
    <div class="live-card">
      <strong>• LIVE / 即時更新</strong>
      <time>{{ time }}</time>
      <span>{{ date }}<br />{{ weekday }}</span>
    </div>
  </header>
</template>
