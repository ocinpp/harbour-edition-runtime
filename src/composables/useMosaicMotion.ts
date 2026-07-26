import { gsap } from 'gsap'
import { onBeforeUnmount, onMounted, type Ref } from 'vue'

export function useMosaicMotion(root: Ref<HTMLElement | null>) {
  let context: gsap.Context | undefined

  onMounted(() => {
    if (!root.value || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    context = gsap.context(() => {
      gsap.from(root.value?.querySelectorAll('.photo-tile') ?? [], {
        opacity: 0,
        y: 18,
        scale: 0.96,
        duration: 0.65,
        stagger: 0.035,
        ease: 'power2.out',
      })
      gsap.from(root.value?.querySelector('.quote-card') ?? [], {
        opacity: 0,
        rotate: -5,
        duration: 0.8,
        delay: 0.35,
        ease: 'back.out(1.5)',
      })
    }, root)
  })

  onBeforeUnmount(() => context?.revert())
}
