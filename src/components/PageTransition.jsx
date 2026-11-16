import { useEffect, useRef, useState } from 'react'
import { gsap, ScrollTrigger, prefersReducedMotion } from '../lib/gsap'
import { useRouter } from '../lib/router'

/**
 * Smooth page transition: fade and gently slide the current page out, swap the
 * route, then ease the new page in. The router, navbar and footer stay mounted
 * so navigation never flashes.
 */
export default function PageTransition({ children }) {
  const { path } = useRouter()
  const [displayPath, setDisplayPath] = useState(path)
  const displayedRef = useRef(path)
  const incomingRef = useRef(false)
  const contentRef = useRef(null)
  const timelineRef = useRef(null)

  // Animate the old page out, then swap the route.
  useEffect(() => {
    if (path === displayedRef.current) return undefined

    const next = path
    const content = contentRef.current

    timelineRef.current?.kill()

    const commit = () => {
      displayedRef.current = next
      setDisplayPath(next)
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
    }

    if (prefersReducedMotion() || !content) {
      commit()
      return undefined
    }

    const tl = gsap.timeline({ defaults: { overwrite: 'auto' } })
    timelineRef.current = tl

    tl.to(content, {
      autoAlpha: 0,
      y: -10,
      filter: 'blur(4px)',
      duration: 0.28,
      ease: 'sine.inOut',
      force3D: true,
    }).add(() => {
      incomingRef.current = true
      commit()
    })

    return () => {
      tl.kill()
    }
  }, [path])

  // Ease the freshly mounted page in.
  useEffect(() => {
    if (!incomingRef.current) return
    incomingRef.current = false

    const content = contentRef.current
    if (!content) return

    ScrollTrigger.refresh()

    gsap.fromTo(
      content,
      { autoAlpha: 0, y: 20, filter: 'blur(4px)' },
      {
        autoAlpha: 1,
        y: 0,
        filter: 'blur(0px)',
        duration: 1.15,
        ease: 'expo.out',
        clearProps: 'filter,transform',
        overwrite: 'auto',
        force3D: true,
      },
    )
  }, [displayPath])

  useEffect(
    () => () => {
      timelineRef.current?.kill()
    },
    [],
  )

  return (
    <main id="main">
      <div ref={contentRef}>{children(displayPath)}</div>
    </main>
  )
}
