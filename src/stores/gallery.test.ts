import { beforeEach, describe, expect, it } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'
import { useGalleryStore } from './gallery'

beforeEach(() => setActivePinia(createPinia()))

describe('gallery store', () => {
  it('loads typed mock gallery data through the repository boundary', async () => {
    const gallery = useGalleryStore()
    await gallery.loadGallery()

    expect(gallery.isLoading).toBe(false)
    expect(gallery.photos.length).toBeGreaterThan(10)
    expect(gallery.photos.every((photo) => photo.column > 0 && photo.row > 0)).toBe(true)
    expect(gallery.photos.every((photo) => photo.imageUrl?.startsWith('/photos/'))).toBe(true)
    expect(new Set(gallery.photos.map((photo) => photo.imageUrl)).size).toBe(gallery.photos.length)
  })

  it('toggles photo selection without mutating the photo collection', async () => {
    const gallery = useGalleryStore()
    await gallery.loadGallery()
    const [firstPhoto] = gallery.photos
    const count = gallery.photos.length

    gallery.selectPhoto(firstPhoto)
    expect(gallery.selectedPhotoId).toBe(firstPhoto.id)
    expect(gallery.selectedPhoto?.id).toBe(firstPhoto.id)

    gallery.selectPhoto(firstPhoto)
    expect(gallery.selectedPhotoId).toBeNull()
    expect(gallery.photos).toHaveLength(count)
  })

  it('rotates exactly one tile through the local photo pool', async () => {
    const gallery = useGalleryStore()
    await gallery.loadGallery()
    const before = gallery.photos.map((photo) => photo.imageUrl)

    gallery.rotatePhoto(0)

    expect(gallery.photos[0].imageUrl).not.toBe(before[0])
    expect(gallery.photos.slice(1).map((photo) => photo.imageUrl)).toEqual(before.slice(1))
    expect(new Set(gallery.photos.map((photo) => photo.imageUrl)).size).toBe(gallery.photos.length)
  })
})
