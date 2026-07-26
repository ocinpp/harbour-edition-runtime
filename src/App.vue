<script setup lang="ts">
import { onMounted } from 'vue'
import { useGalleryStore } from './stores/gallery'
import AppFooter from './components/AppFooter.vue'
import AppHeader from './components/AppHeader.vue'
import ActionRail from './components/ActionRail.vue'
import MosaicWall from './components/MosaicWall.vue'
import SidebarPanel from './components/SidebarPanel.vue'
import UploadDialog from './components/UploadDialog.vue'

const gallery = useGalleryStore()
onMounted(() => gallery.loadGallery())
</script>

<template>
  <main class="poster-shell">
    <AppHeader />
    <div class="poster-layout">
      <section class="poster-stage">
        <div class="feature-panel">
          <div class="feature-art">
            <img src="/photos/feature-harbour-portrait.jpg" alt="Red ferry crossing Victoria Harbour with Hong Kong skyline behind it" />
          </div>
          <div class="feature-copy"><em>Your moments,<br />Our harbour.</em><span>你的時刻，<br />我們的海港。</span></div>
        </div>
        <MosaicWall />
        <ActionRail />
      </section>
      <SidebarPanel />
    </div>
    <AppFooter />
    <UploadDialog />
  </main>
  <div class="rotate-notice" role="alert" aria-live="polite">
    <div class="rotate-notice-inner">
      <div class="rotate-glyph" aria-hidden="true" />
      <strong>Please rotate your device</strong>
      <span>請旋轉您的裝置</span>
      <small>Harbour Edition is best viewed in landscape.<br />海港時刻以橫向模式呈現</small>
    </div>
  </div>
</template>
