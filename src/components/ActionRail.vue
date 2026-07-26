<script setup lang="ts">
import { useUiStore } from '../stores/ui'
import HarbourIcon from './HarbourIcon.vue'

const ui = useUiStore()
const actions = [
  { icon: 'upload' as const, title: 'UPLOAD', zh: '上載相片', body: 'Be part of\nour story\n成為故事的一部分', action: ui.openUpload },
  { icon: 'image' as const, title: 'SEE YOUR PHOTO', zh: '出現在牆上', body: 'Photos appear\nin real time\n即時展示' },
  { icon: 'heart' as const, title: 'SHARE MEMORIES', zh: '分享回憶', body: 'Together we\nremember\n一起珍藏' },
  { icon: 'community' as const, title: 'CONNECT COMMUNITY', zh: '連結社區', body: 'Uniting stories\nfrom everywhere\n連結每一個故事' },
]
</script>

<template>
  <section class="action-rail" aria-label="Community actions">
    <div class="explore-block">
      <p>Explore<br />Hong Kong</p>
      <strong>探索香港</strong>
      <div class="skyline" aria-hidden="true"><i v-for="building in 15" :key="building" /></div>
    </div>
    <button v-for="action in actions" :key="action.title" class="action-item" type="button" @click="action.action?.()">
      <HarbourIcon :name="action.icon" :size="32" />
      <span><b>{{ action.title }}</b><small>{{ action.zh }}</small></span>
      <p>{{ action.body }}</p>
    </button>
    <article class="thank-card">
      <span class="tape tape-top" />
      <h2>THANK YOU<br />多謝分享</h2>
      <p>for being part<br />of our story.<br />感謝參與我們的故事。</p>
    </article>
  </section>
</template>
