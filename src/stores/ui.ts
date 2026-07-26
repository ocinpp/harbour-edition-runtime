import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useUiStore = defineStore('ui', () => {
  const isUploadOpen = ref(false)
  const isShareOpen = ref(false)

  function openUpload() {
    isUploadOpen.value = true
  }

  function closeUpload() {
    isUploadOpen.value = false
  }

  function toggleShare() {
    isShareOpen.value = !isShareOpen.value
  }

  return { isUploadOpen, isShareOpen, openUpload, closeUpload, toggleShare }
})
