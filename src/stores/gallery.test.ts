import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'
import { FEATURED_DURATION_MS, useGalleryStore } from './gallery'
import { QUOTE_SLOT, spanForSize } from '../utils/tileLayout'

beforeEach(() => {
  setActivePinia(createPinia())
  vi.spyOn(URL, 'createObjectURL').mockImplementation((file) => `blob:${(file as File).name}`)
  vi.spyOn(URL, 'revokeObjectURL').mockImplementation(() => undefined)
})

afterEach(() => {
  vi.useRealTimers()
  vi.restoreAllMocks()
})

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

  it('reserves the quote-card grid slot instead of placing a photo beneath it', async () => {
    const gallery = useGalleryStore()
    await gallery.loadGallery()
    const quoteSpan = spanForSize(QUOTE_SLOT.size)
    const quoteRight = QUOTE_SLOT.column + quoteSpan - 1
    const quoteBottom = QUOTE_SLOT.row + quoteSpan - 1

    const overlappingPhotos = gallery.photos.filter((photo) => {
      const photoSpan = spanForSize(photo.size)
      const photoRight = photo.column + photoSpan - 1
      const photoBottom = photo.row + photoSpan - 1
      return photo.column <= quoteRight && photoRight >= QUOTE_SLOT.column
        && photo.row <= quoteBottom && photoBottom >= QUOTE_SLOT.row
    })

    expect(overlappingPhotos).toEqual([])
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

  it('places uploads into distinct existing square slots without growing the grid', async () => {
    const gallery = useGalleryStore()
    await gallery.loadGallery()
    const count = gallery.photos.length

    gallery.addLocalPhoto(new File(['first'], 'first.jpg', { type: 'image/jpeg' }))
    gallery.addLocalPhoto(new File(['second'], 'second.jpg', { type: 'image/jpeg' }))

    expect(gallery.photos).toHaveLength(count)
    expect(gallery.photos.filter((photo) => photo.isLocal)).toEqual([
      expect.objectContaining({ column: 14, row: 1, imageUrl: 'blob:first.jpg' }),
      expect.objectContaining({ column: 14, row: 2, imageUrl: 'blob:second.jpg' }),
    ])
  })

  it('revokes replaced and active local object URLs', async () => {
    const gallery = useGalleryStore()
    await gallery.loadGallery()

    for (let index = 0; index <= 10; index += 1) {
      gallery.addLocalPhoto(new File([`${index}`], `photo-${index}.jpg`, { type: 'image/jpeg' }))
    }

    expect(URL.revokeObjectURL).toHaveBeenCalledWith('blob:photo-0.jpg')
    gallery.$dispose()
    expect(URL.revokeObjectURL).toHaveBeenCalledWith('blob:photo-10.jpg')
  })

  it('keeps a freshly uploaded photo exempt from rotation while featured', async () => {
    vi.useFakeTimers()
    const gallery = useGalleryStore()
    await gallery.loadGallery()

    gallery.addLocalPhoto(new File(['fresh'], 'fresh.jpg', { type: 'image/jpeg' }))
    const index = gallery.photos.findIndex((photo) => photo.imageUrl === 'blob:fresh.jpg')

    vi.advanceTimersByTime(FEATURED_DURATION_MS - 1)
    gallery.rotatePhoto(index)

    expect(gallery.photos[index].imageUrl).toBe('blob:fresh.jpg')
    expect(gallery.photos[index].isLocal).toBe(true)
  })

  it('releases an expired upload back into the rotation pool and revokes its blob URL', async () => {
    vi.useFakeTimers()
    const gallery = useGalleryStore()
    await gallery.loadGallery()

    gallery.addLocalPhoto(new File(['fresh'], 'fresh.jpg', { type: 'image/jpeg' }))
    const index = gallery.photos.findIndex((photo) => photo.imageUrl === 'blob:fresh.jpg')

    vi.advanceTimersByTime(FEATURED_DURATION_MS)
    gallery.rotatePhoto(index)

    expect(gallery.photos[index].imageUrl).not.toBe('blob:fresh.jpg')
    expect(gallery.photos[index].imageUrl?.startsWith('/photos/')).toBe(true)
    expect(gallery.photos[index].isLocal).toBe(false)
    expect(gallery.photos[index].featuredUntil).toBeUndefined()
    expect(URL.revokeObjectURL).toHaveBeenCalledWith('blob:fresh.jpg')
  })
})
