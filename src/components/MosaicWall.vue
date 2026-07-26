<script setup lang="ts">
import { ref } from 'vue'
import { useGalleryStore } from '../stores/gallery'
import { useMosaicMotion } from '../composables/useMosaicMotion'
import { usePhotoRotation } from '../composables/usePhotoRotation'
import QuoteCard from './QuoteCard.vue'
import PhotoTile from './PhotoTile.vue'

const gallery = useGalleryStore()
const wall = ref<HTMLElement | null>(null)
useMosaicMotion(wall)
usePhotoRotation()
</script>

<template>
  <section ref="wall" class="mosaic-wrap" aria-labelledby="wall-title">
    <div class="mosaic-heading">
      <span id="wall-title">COMMUNITY PHOTO WALL</span>
      <small><span class="rotation-dot" /> ONE TILE AT A TIME · 1:1 TILE SYSTEM</small>
    </div>
    <div class="mosaic-wall">
      <PhotoTile
        v-for="(tile, index) in gallery.photos"
        :key="tile.id"
        :tile="tile"
        :index="index"
        :selected="gallery.selectedPhotoId === tile.id"
        @select="gallery.selectPhoto"
      />
      <QuoteCard />
    </div>
  </section>
</template>
