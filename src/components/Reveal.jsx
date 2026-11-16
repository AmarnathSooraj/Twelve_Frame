import { useRef } from 'react'
import { gsap, useGSAP, prefersReducedMotion } from '../lib/gsap'

const presets = {
  up: { y: 32 },
  fade: {},
  left: { x: -40 },
  right: { x: 40 },
  scale: { scale: 0.94 },
  clip: { y: 16, clipPath: 'inset(0 0 100% 0)' },
}

export default function Reveal({
  children,
  className = '',
  delay = 0,
  as: Tag = 'div',
  variant = 'up',
  threshold = 0.15,
  once = true,
}) {
  const ref = useRef(null)

  useGSAP(
    () => {
      const node = ref.current
      if (!node) return

      if (prefersReducedMotion()) {
        gsap.set(node, { clearProps: 'all' })
        return
      }

      const preset = presets[variant] || presets.up
      const start = `${Math.round(100 - Math.max(0, Math.min(1, threshold)) * 100)}%`

      gsap.from(node, {
        ...preset,
        opacity: 0,
        duration: 0.9,
        delay: delay / 1000,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: node,
          start: `top ${start}`,
          toggleActions: once ? 'play none none none' : 'play reverse play reverse',
        },
      })
    },
    { scope: ref, dependencies: [variant, delay, threshold, once] },
  )

  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  )
}
