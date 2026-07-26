import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import { pexelsPhotoPool } from '../data/mockPhotos'
import { galleryRepository } from '../services/galleryRepository'
import type { CommunityMember, PhotoTile } from '../types/gallery'

export const useGalleryStore = defineStore('gallery', () => {
  const photos = ref<PhotoTile[]>([])
  const members = ref<CommunityMember[]>([])
  const selectedPhotoId = ref<string | null>(null)
  const isLoading = ref(true)

  const selectedPhoto = computed(() =>
    photos.value.find((photo) => photo.id === selectedPhotoId.value),
  )

  async function loadGallery() {
    isLoading.value = true
    const [loadedPhotos, loadedMembers] = await Promise.all([
      galleryRepository.listPhotos(),
      galleryRepository.listMembers(),
    ])
    photos.value = loadedPhotos
    members.value = loadedMembers
    isLoading.value = false
  }

  function selectPhoto(photo: PhotoTile) {
    selectedPhotoId.value = selectedPhotoId.value === photo.id ? null : photo.id
  }

  function rotatePhoto(index: number) {
    const photo = photos.value[index]
    if (!photo || photo.isLocal) return
    const currentIndex = photo.imageUrl ? pexelsPhotoPool.indexOf(photo.imageUrl) : -1
    const usedByOtherTiles = new Set(
      photos.value.filter((_, candidateIndex) => candidateIndex !== index).map((candidate) => candidate.imageUrl),
    )
    const nextImage = Array.from({ length: pexelsPhotoPool.length }, (_, offset) =>
      pexelsPhotoPool[(currentIndex + offset + 1) % pexelsPhotoPool.length],
    ).find((candidate) => !usedByOtherTiles.has(candidate))
    if (!nextImage) return
    photos.value[index] = { ...photo, imageUrl: nextImage }
  }

  function addLocalPhoto(file: File) {
    const id = `local-${Date.now()}`
    photos.value.push({
      id,
      size: 'xs',
      tone: 'sky',
      column: 14,
      row: 1,
      alt: file.name,
      imageUrl: URL.createObjectURL(file),
      isLocal: true,
    })
  }

  return {
    photos,
    members,
    selectedPhoto,
    selectedPhotoId,
    isLoading,
    loadGallery,
    selectPhoto,
    rotatePhoto,
    addLocalPhoto,
  }
})
