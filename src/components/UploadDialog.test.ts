import { beforeEach, describe, expect, it, vi } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'
import { mount } from '@vue/test-utils'
import { nextTick } from 'vue'
import { useGalleryStore } from '../stores/gallery'
import { useUiStore } from '../stores/ui'
import UploadDialog from './UploadDialog.vue'

let pinia: ReturnType<typeof createPinia>

function mountDialog() {
  return mount(UploadDialog, {
    global: { plugins: [pinia], stubs: { Teleport: true } },
  })
}

beforeEach(() => {
  pinia = createPinia()
  setActivePinia(pinia)
})

describe('UploadDialog', () => {
  it('closes from the close button', async () => {
    const ui = useUiStore()
    ui.openUpload()
    const wrapper = mountDialog()

    await wrapper.get('.dialog-close').trigger('click')

    expect(ui.isUploadOpen).toBe(false)
    wrapper.unmount()
  })

  it('selects a file and publishes it to the gallery', async () => {
    const ui = useUiStore()
    const gallery = useGalleryStore()
    const addLocalPhoto = vi.spyOn(gallery, 'addLocalPhoto').mockImplementation(() => undefined)
    ui.openUpload()
    const wrapper = mountDialog()
    const file = new File(['harbour'], 'harbour.jpg', { type: 'image/jpeg' })
    const input = wrapper.get('input[type="file"]')
    Object.defineProperty(input.element, 'files', { configurable: true, value: [file] })

    await input.trigger('change')
    await nextTick()

    expect(wrapper.text()).toContain('harbour.jpg')
    expect(wrapper.get('.primary-button').attributes('disabled')).toBeUndefined()
    await wrapper.get('.primary-button').trigger('click')
    expect(addLocalPhoto).toHaveBeenCalledWith(file)
    expect(ui.isUploadOpen).toBe(false)
    wrapper.unmount()
  })
})