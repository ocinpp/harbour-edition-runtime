<script setup lang="ts">
import HarbourIcon from './HarbourIcon.vue'
</script>

<template>
  <footer class="app-footer">
    <div class="footer-brand"><span>H<br />E</span><b>HARBOUR EDITION<br />海 港 時 刻</b></div>
    <p>A COMMUNITY DIGITAL EXHIBITION BY HARBOUR EDITION<br />社區共創・數碼展覽</p>
    <div class="footer-socials" aria-label="Social links">
      <HarbourIcon name="instagram" :size="19" />
      <HarbourIcon name="facebook" :size="19" />
      <HarbourIcon name="social" :size="19" />
    </div>
  </footer>
</template>
