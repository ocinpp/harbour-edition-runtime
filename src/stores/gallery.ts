import { defineStore } from 'pinia'
import { computed, onScopeDispose, ref } from 'vue'
import { pexelsPhotoPool } from '../data/mockPhotos'
import { galleryRepository } from '../services/galleryRepository'
import type { CommunityMember, PhotoTile } from '../types/gallery'

// Uploads stay featured (badge shown, exempt from rotation) for this long, then rejoin the pool.
export const FEATURED_DURATION_MS = 30_000

export const useGalleryStore = defineStore('gallery', () => {
  const photos = ref<PhotoTile[]>([])
  const members = ref<CommunityMember[]>([])
  const selectedPhotoId = ref<string | null>(null)
  const isLoading = ref(true)
  const localObjectUrls = new Set<string>()
  let nextUploadSlot = 0

  const selectedPhoto = computed(() =>
    photos.value.find((photo) => photo.id === selectedPhotoId.value),
  )

  async function loadGallery() {
    isLoading.value = true
    const [loadedPhotos, loadedMembers] = await Promise.all([
      galleryRepository.listPhotos(),
      galleryRepository.listMembers(),
    ])
    revokeLocalObjectUrls()
    photos.value = loadedPhotos
    members.value = loadedMembers
    nextUploadSlot = 0
    isLoading.value = false
  }

  function selectPhoto(photo: PhotoTile) {
    selectedPhotoId.value = selectedPhotoId.value === photo.id ? null : photo.id
  }

  function rotatePhoto(index: number) {
    const photo = photos.value[index]
    if (!photo) return
    // A freshly uploaded photo stays put until its featured window elapses.
    if (photo.featuredUntil && photo.featuredUntil > Date.now()) return
    const currentIndex = photo.imageUrl ? pexelsPhotoPool.indexOf(photo.imageUrl) : -1
    const usedByOtherTiles = new Set(
      photos.value.filter((_, candidateIndex) => candidateIndex !== index).map((candidate) => candidate.imageUrl),
    )
    const nextImage = Array.from({ length: pexelsPhotoPool.length }, (_, offset) =>
      pexelsPhotoPool[(currentIndex + offset + 1) % pexelsPhotoPool.length],
    ).find((candidate) => !usedByOtherTiles.has(candidate))
    if (!nextImage) return
    // A released upload rejoins the pool, so drop its blob URL and local markers.
    if (photo.isLocal) revokeLocalObjectUrl(photo.imageUrl)
    photos.value[index] = { ...photo, imageUrl: nextImage, isLocal: false, featuredUntil: undefined }
  }

  function revokeLocalObjectUrl(imageUrl?: string) {
    if (!imageUrl || !localObjectUrls.delete(imageUrl)) return
    URL.revokeObjectURL(imageUrl)
  }

  function revokeLocalObjectUrls() {
    localObjectUrls.forEach((imageUrl) => URL.revokeObjectURL(imageUrl))
    localObjectUrls.clear()
  }

  function addLocalPhoto(file: File) {
    const uploadSlots = photos.value
      .map((photo, index) => ({ photo, index }))
      .filter(({ photo }) => photo.size === 'xs')
      .sort(({ photo: left }, { photo: right }) => right.column - left.column || left.row - right.row)
    const slot = uploadSlots[nextUploadSlot % uploadSlots.length]
    if (!slot) return

    nextUploadSlot += 1
    revokeLocalObjectUrl(slot.photo.imageUrl)
    const imageUrl = URL.createObjectURL(file)
    localObjectUrls.add(imageUrl)
    if (selectedPhotoId.value === slot.photo.id) selectedPhotoId.value = null
    photos.value[slot.index] = {
      ...slot.photo,
      id: `local-${Date.now()}-${nextUploadSlot}`,
      alt: file.name,
      imageUrl,
      isLocal: true,
      featuredUntil: Date.now() + FEATURED_DURATION_MS,
    }
  }

  onScopeDispose(revokeLocalObjectUrls)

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
