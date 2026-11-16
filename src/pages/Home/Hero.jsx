import { useRef } from 'react'
import { ArrowUpRight } from 'lucide-react'
import AmbientVideo from '../../components/AmbientVideo'
import Button from '../../components/Button'
import { Link } from '../../lib/router'
import { site, whatsappHref } from '../../content/site'
import { gsap, useGSAP, prefersReducedMotion } from '../../lib/gsap'

export default function Hero() {
  const root = useRef(null)

  useGSAP(
    () => {
      if (prefersReducedMotion()) return

      const tl = gsap.timeline({ defaults: { ease: 'power4.out' }, delay: 0.1 })
      tl.from('.hero-line', {
        yPercent: 115,
        duration: 1.15,
        stagger: 0.12,
      }).from(
        '.hero-fade',
        { autoAlpha: 0, y: 22, duration: 0.9 },
        '-=0.55',
      )
    },
    { scope: root },
  )

  return (
    <section id="top" ref={root} className="relative">
      <AmbientVideo
        src="/media/Mars%20Opposition_V5.mp4"
        poster="/media/mars-opposition.jpg"
        label="Showreel"
        variant="background"
        priority
        controls={false}
        className="-mt-20 flex min-h-[100svh] flex-col lg:-mt-24"
        videoClassName="absolute inset-0 h-full w-full object-cover"
      >
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-black/10" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-black/40 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/60 via-black/10 to-transparent"
        />

        <div className="relative flex flex-1 flex-col justify-end gap-10 px-6 pb-10 pt-28 sm:gap-14 sm:px-10 sm:pb-12 sm:pt-32 lg:gap-16 lg:px-0 lg:pb-16 lg:pt-36">
          <div className="w-full lg:mx-auto lg:max-w-[90%] lg:px-14">
            <div className="max-w-5xl">
              <h1
                className="mt-6 font-display text-[clamp(2rem,5vw,4.5rem)] font-medium leading-[0.96] tracking-[-0.055em] text-ink"
                aria-label="AI video production for marketing teams"
              >
                <span className="block overflow-hidden pb-[0.05em]">
                  <span className="hero-line">
                    AI video
                  </span>
                </span>
                <span className="block overflow-hidden pb-[0.05em]">
                  <span className="hero-line">
                    production for
                  </span>
                </span>
                <span className="block overflow-hidden pb-[0.05em]">
                  <span className="hero-line">
                    marketing teams
                  </span>
                </span>
              </h1>

              <div className="mt-4 flex flex-col gap-8 sm:mt-4 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
                <div className="hero-fade max-w-3xl">
                  <p className="text-sm md:text-md lg:text-lg text-ink/70 ">
                    We make video ads, product videos and reels with AI, for brands and agencies in
                    India and abroad. Most projects are ready in {site.facts.turnaround} working days
                    and start at ₹{site.facts.adPrice}.
                  </p>

                  <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-3 sm:gap-x-8 sm:gap-y-4">
                    <Button href={site.calendly} target="_blank" rel="noreferrer">
                      Book a call
                    </Button>
                    <Link
                      href="/work/"
                      className="group inline-flex items-center gap-2 font-mono text-[0.65rem] uppercase tracking-[0.16em] text-ink/70 transition-colors duration-300 hover:text-ink sm:gap-3 sm:text-xs"
                    >
                      <span className="link-draw">See the works</span>
                      <ArrowUpRight className="h-3 w-3 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 sm:h-3.5 sm:w-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </AmbientVideo>
    </section>
  )
}
