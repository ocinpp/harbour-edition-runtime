import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import { createPinia, setActivePinia } from 'pinia'
import { defineComponent, h } from 'vue'
import { useGalleryStore } from '../stores/gallery'
import { usePhotoRotation } from './usePhotoRotation'

const INTERVAL_MS = 1000
const CASCADE_STEP_MS = 55

const Harness = defineComponent({
  setup() {
    usePhotoRotation(INTERVAL_MS)
    return () => h('div')
  },
})

function changedIndices(before: (string | undefined)[], after: (string | undefined)[]) {
  return before.reduce<number[]>((indices, image, index) => {
    if (image !== after[index]) indices.push(index)
    return indices
  }, [])
}

function setVisibility(state: DocumentVisibilityState) {
  Object.defineProperty(document, 'visibilityState', { value: state, configurable: true })
  document.dispatchEvent(new Event('visibilitychange'))
}

beforeEach(() => {
  setActivePinia(createPinia())
  vi.useFakeTimers()
})

afterEach(() => {
  setVisibility('visible')
  vi.useRealTimers()
})

describe('usePhotoRotation cascade', () => {
  it('flips a tile and staggers its nearest neighbour', async () => {
    const gallery = useGalleryStore()
    await gallery.loadGallery()
    const wrapper = mount(Harness)
    const before = gallery.photos.map((photo) => photo.imageUrl)

    vi.advanceTimersByTime(INTERVAL_MS)
    expect(changedIndices(before, gallery.photos.map((photo) => photo.imageUrl))).toHaveLength(1)

    vi.advanceTimersByTime(CASCADE_STEP_MS)
    expect(changedIndices(before, gallery.photos.map((photo) => photo.imageUrl))).toHaveLength(2)

    vi.advanceTimersByTime(CASCADE_STEP_MS * 2)
    expect(changedIndices(before, gallery.photos.map((photo) => photo.imageUrl))).toHaveLength(2)
    expect(new Set(gallery.photos.map((photo) => photo.imageUrl)).size).toBe(gallery.photos.length)

    wrapper.unmount()
  })

  it('cascades to a tile adjacent to the origin on the grid', async () => {
    const gallery = useGalleryStore()
    await gallery.loadGallery()
    const wrapper = mount(Harness)
    const before = gallery.photos.map((photo) => photo.imageUrl)

    vi.advanceTimersByTime(INTERVAL_MS)
    const [originIndex] = changedIndices(before, gallery.photos.map((photo) => photo.imageUrl))
    const origin = gallery.photos[originIndex]

    vi.advanceTimersByTime(CASCADE_STEP_MS)
    const neighbours = changedIndices(before, gallery.photos.map((photo) => photo.imageUrl))
      .filter((index) => index !== originIndex)
      .map((index) => gallery.photos[index])

    const distanceOf = (tile: (typeof gallery.photos)[number]) =>
      Math.abs(tile.column - origin.column) + Math.abs(tile.row - origin.row)
    const nearestDistance = Math.min(
      ...gallery.photos.filter((_, index) => index !== originIndex).map(distanceOf),
    )

    expect(neighbours).toHaveLength(1)
    expect(distanceOf(neighbours[0])).toBe(nearestDistance)

    wrapper.unmount()
  })

  it('pauses while the tab is hidden and resumes when it becomes visible', async () => {
    const gallery = useGalleryStore()
    await gallery.loadGallery()
    const wrapper = mount(Harness)

    setVisibility('hidden')
    const whileHidden = gallery.photos.map((photo) => photo.imageUrl)
    vi.advanceTimersByTime(INTERVAL_MS * 5)
    expect(gallery.photos.map((photo) => photo.imageUrl)).toEqual(whileHidden)

    setVisibility('visible')
    vi.advanceTimersByTime(INTERVAL_MS + CASCADE_STEP_MS)
    expect(changedIndices(whileHidden, gallery.photos.map((photo) => photo.imageUrl))).toHaveLength(2)

    wrapper.unmount()
  })

  it('does not rotate after unmount clears pending cascade timers', async () => {
    const gallery = useGalleryStore()
    await gallery.loadGallery()
    const wrapper = mount(Harness)
    const before = gallery.photos.map((photo) => photo.imageUrl)

    vi.advanceTimersByTime(INTERVAL_MS)
    wrapper.unmount()
    const afterUnmount = gallery.photos.map((photo) => photo.imageUrl)

    vi.advanceTimersByTime(INTERVAL_MS * 3)

    expect(gallery.photos.map((photo) => photo.imageUrl)).toEqual(afterUnmount)
    expect(changedIndices(before, afterUnmount)).toHaveLength(1)
  })
})
