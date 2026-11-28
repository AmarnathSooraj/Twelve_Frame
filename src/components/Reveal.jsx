import { useRef } from 'react'
import { gsap, useGSAP, prefersReducedMotion } from '../lib/gsap'

/**
 * Scroll-reveal wrapper. Animates content upward and fades it in when it enters
 * the viewport. When `stagger` is set, direct children are animated as a group.
 */
export default function Reveal({
  children,
  className = '',
  as: Tag = 'div',
  delay = 0,
  stagger = 0,
  once = true,
}) {
  const ref = useRef(null)

  useGSAP(
    () => {
      const node = ref.current
      if (!node || prefersReducedMotion()) return

      const targets = stagger > 0 ? Array.from(node.children) : node
      if (stagger > 0 && targets.length === 0) return

      try {
        const tween = gsap.from(targets, {
          opacity: 0,
          y: 24,
          duration: 0.7,
          delay,
          stagger: stagger > 0 ? stagger : 0,
          ease: 'power2.out',
          clearProps: 'opacity,transform',
          scrollTrigger: {
            trigger: node,
            start: 'top 90%',
            once,
            invalidateOnRefresh: true,
          },
        })

        return () => {
          tween.scrollTrigger?.kill()
          tween.kill()
        }
      } catch {
        // Leave content visible if animation initialization fails.
        gsap.set(targets, { clearProps: 'opacity,transform' })
      }
    },
    { scope: ref, dependencies: [delay, stagger, once] },
  )

  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  )
}
