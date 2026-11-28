import { ArrowUpRight } from 'lucide-react'
import AmbientVideo from '../../components/AmbientVideo'
import Button from '../../components/Button'
import Reveal from '../../components/Reveal'
import { Link } from '../../lib/router'
import { isPlaceholder, site } from '../../content/site'
import { fontSize } from '../../lib/typography'

export default function Hero() {
  return (
    <section id="top" className="relative">
      <AmbientVideo
        src="/media/Mars%20Opposition_V5.mp4"
        poster="/media/mars-opposition.jpg"
        label="Showreel"
        variant="background"
        priority
        controls={false}
        className="-mt-16 flex min-h-[100svh] flex-col lg:-mt-[72px]"
        videoClassName="absolute inset-0 h-full w-full object-cover"
      >
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-ground/10" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-ground/40 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ground/75 via-ground/25 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-ground/55 via-ground/10 to-transparent"
        />

        <div className="relative mx-auto flex w-full flex-1 flex-col justify-end gap-4 px-6 pb-8 pt-24 sm:gap-8 sm:px-10 sm:pb-8 sm:pt-24 lg:max-w-[90%] lg:gap-10 lg:px-10 lg:pb-10 lg:pt-28 2xl:max-w-[1440px] landscape:pt-14">
          <Reveal className="max-w-5xl">
            <h1
              className={`font-display ${fontSize['3xl']} ${fontSize['sm:4xl']} ${fontSize['lg:5xl']} font-medium leading-[1.06] tracking-[-0.035em] text-ink sm:leading-[0.96] sm:tracking-[-0.055em]`}
              aria-label="AI video production for marketing teams"
            >
              <span className="block overflow-hidden pb-[0.05em]">
                <span>AI video production for</span>
              </span>
              <span className="block overflow-hidden pb-[0.05em]">
                <span>marketing teams</span>
              </span>
            </h1>

            <div className="mt-4 flex flex-col gap-4 sm:mt-4 sm:gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-8">
              <div className="max-w-3xl">
                <p className={`${fontSize.sm} ${fontSize['md:md']} ${fontSize['lg:lg']} text-ink/70`}>
                  We make video ads, product videos and reels with AI, for brands and agencies in
                  India and abroad.
                  {!isPlaceholder(site.facts.turnaround) && !isPlaceholder(site.facts.adPrice)
                    ? ` Most projects are ready in ${site.facts.turnaround} working days and start at ₹${site.facts.adPrice}.`
                    : ''}
                </p>

                <div className="mt-2.5 flex flex-wrap items-center gap-x-5 gap-y-3 sm:mt-4 sm:gap-x-8 sm:gap-y-4">
                  <Button href={site.calendly} target="_blank" rel="noreferrer">
                    Book a call
                  </Button>
                  <Link
                    href="/work/"
                    className={`group inline-flex items-center gap-2 font-mono ${fontSize.xs} uppercase tracking-[0.16em] text-ink/70 transition-colors duration-300 hover:text-ink sm:gap-3`}
                  >
                    <span className="link-draw">See the works</span>
                    <ArrowUpRight className="h-3 w-3 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 sm:h-3.5 sm:w-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </AmbientVideo>
    </section>
  )
}
