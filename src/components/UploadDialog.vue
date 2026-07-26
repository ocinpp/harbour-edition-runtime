<script setup lang="ts">
import { ref } from 'vue'
import { useGalleryStore } from '../stores/gallery'
import { useUiStore } from '../stores/ui'

const ui = useUiStore()
const gallery = useGalleryStore()
const file = ref<File | null>(null)

function chooseFile(event: Event) {
  const input = event.target as HTMLInputElement
  file.value = input.files?.[0] ?? null
}

function publish() {
  if (file.value) gallery.addLocalPhoto(file.value)
  file.value = null
  ui.closeUpload()
}
</script>

<template>
  <Teleport to="body">
    <div v-if="ui.isUploadOpen" class="dialog-backdrop" @click.self="ui.closeUpload">
      <section class="upload-dialog" role="dialog" aria-modal="true" aria-labelledby="upload-title">
        <button class="dialog-close" type="button" aria-label="Close upload dialog" @click="ui.closeUpload">×</button>
        <span class="card-kicker">COMMUNITY WALL / 社區相片牆</span>
        <h2 id="upload-title">Add your harbour moment.</h2>
        <p>Choose an image for the local prototype. The repository boundary is ready for a real upload API later.</p>
        <label class="file-drop">
          <input type="file" accept="image/*" @change="chooseFile" />
          <strong>{{ file ? file.name : 'Choose a photo' }}</strong>
          <small>1:1 square crop applied in the wall</small>
        </label>
        <button class="primary-button" type="button" :disabled="!file" @click="publish">Publish to wall</button>
      </section>
    </div>
  </Teleport>
</template>
