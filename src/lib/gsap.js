import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

let registered = false

export function ensureGsapRegistered() {
  if (registered || typeof window === 'undefined') return
  gsap.registerPlugin(ScrollTrigger, useGSAP)
  registered = true
}

ensureGsapRegistered()

// The remote font swaps in after first layout, which shifts reveal trigger
// positions. Refresh once it is ready so animations fire at the right place.
if (typeof document !== 'undefined' && document.fonts?.ready) {
  document.fonts.ready.then(() => ScrollTrigger.refresh())
}

export function prefersReducedMotion() {
  if (typeof window === 'undefined') return false
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export { gsap, ScrollTrigger, useGSAP }
