<script setup lang="ts">
import { useGalleryStore } from '../stores/gallery'
import HarbourIcon from './HarbourIcon.vue'

const gallery = useGalleryStore()
</script>

<template>
  <aside class="sidebar" aria-label="Harbour Edition details">
    <section class="side-card theme-card">
      <span class="card-kicker">TODAY'S THEME / 今日主題</span>
      <h2>Harbour<br />Reflections</h2>
      <p>海港倒影</p>
      <HarbourIcon name="arrow" :size="46" />
    </section>
    <section class="side-card community-card">
      <div class="side-icon"><HarbourIcon name="community" :size="36" /></div>
      <div>
        <span class="card-kicker">COMMUNITY WALL / 社區相片牆</span>
        <strong>3,245</strong>
        <small>PHOTOS SHARED<br />已分享相片</small>
      </div>
    </section>
    <section class="members-card">
      <span class="card-kicker">RECENTLY JOINED / 最新加入</span>
      <div class="member-row">
        <span v-for="member in gallery.members" :key="member.id" class="member-avatar" :class="`tone-${member.tone}`">{{ member.initials }}</span>
      </div>
    </section>
    <section class="side-card share-card">
      <span class="card-kicker inverse">JOIN & SHARE / 參與分享</span>
      <div class="share-body">
        <p>Scan the QR code<br />to upload your<br />photo to the wall</p>
        <div class="qr-code" aria-label="QR code placeholder"><i v-for="cell in 49" :key="cell" :class="{ dark: cell % 3 !== 0 && cell % 7 !== 0 }" /></div>
      </div>
      <small>掃描二維碼<br />上載你的相片</small>
    </section>
  </aside>
</template>
