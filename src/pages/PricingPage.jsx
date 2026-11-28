import { ArrowUpRight } from 'lucide-react'
import Seo from '../components/Seo'
import PageHeader from '../components/PageHeader'
import Button from '../components/Button'
import CtaBand from '../components/CtaBand'
import Reveal from '../components/Reveal'
import { Link } from '../lib/router'
import { isPlaceholder, site } from '../content/site'
import { fontSize } from '../lib/typography'

const hasPrice = (value) => (isPlaceholder(value) ? 'On request' : value)
const turnaround = isPlaceholder(site.facts.turnaround)
  ? 'Agreed on the first call'
  : `${site.facts.turnaround} working days`

const rows = [
  {
    project: 'AI video ad',
    gets: 'One 15–30 s ad, 3 hooks, 2 endings, 3 formats',
    price: hasPrice(site.facts.adPrice),
    ready: turnaround,
  },
  {
    project: 'Product videos',
    gets: '3 videos of 6–15 s, plus a studio version',
    price: hasPrice(site.facts.productPrice),
    ready: turnaround,
  },
  {
    project: 'Explainer video',
    gets: '60–90 s with script, voiceover and a 15 s cut-down',
    price: hasPrice(site.facts.explainerPrice),
    ready: turnaround,
  },
  {
    project: 'Social reels',
    gets: `${
      isPlaceholder(site.facts.reelsCount) ? 'A batch' : site.facts.reelsCount
    } reels a month, planned and delivered in a batch`,
    price: isPlaceholder(site.facts.reelsPrice)
      ? 'On request'
      : `${site.facts.reelsPrice} a month`,
    ready: 'Delivered monthly',
  },
  {
    project: 'Agency partnership',
    gets: 'Ongoing white-label work at agency rates',
    price: 'On request',
    ready: 'Agreed per client',
  },
]

export default function PricingPage() {
  return (
    <>
      <Seo
        title="AI video pricing and costs in India | Twelve Frame"
        description="Starting prices for AI video ads, product videos, reels and explainers, with what's included and how long each takes. Based in Pune, working worldwide."
        path="/pricing/"
      />

      <PageHeader
title="AI video pricing"
        intro="Starting prices for our most common projects. Your quote depends on length, number of versions and how fast you need it, but most projects land close to these numbers. Prices exclude GST."
        image="/media/mars-opposition.jpg"
      >
        <Button href={site.calendly} target="_blank" rel="noreferrer">
          Get a quote
        </Button>
        <Button href="/work/" variant="outline">
          See the works
        </Button>
      </PageHeader>

     <section className="glass-section px-6 pb-14 pt-12 sm:px-8 sm:pb-16 lg:px-0 lg:pb-20">
       <div className="lg:mx-auto lg:w-full lg:max-w-[90%] 2xl:max-w-[1440px] lg:px-10">
          <Reveal>
            <div className="glass-soft hidden rounded-2xl px-5 py-2 lg:block">
             <div className={`grid grid-cols-12 gap-4 sm:gap-6 border-b border-ink/10 py-3 font-mono ${fontSize.xs} uppercase tracking-[0.2em] text-ink/35`}>
                <span className="col-span-3">Project</span>
                <span className="col-span-5">What you get</span>
                <span className="col-span-2">From</span>
                <span className="col-span-2">Ready in</span>
              </div>
              {rows.map((row) => (
                <div
                  key={row.project}
                 className="grid grid-cols-12 items-start gap-4 sm:gap-6 border-b border-ink/10 py-4"
                >
                  <p className={`col-span-3 font-display ${fontSize.xl} font-medium tracking-[-0.035em] text-ink`}>
                    {row.project}
                  </p>
                  <p className={`col-span-5 ${fontSize.sm} leading-relaxed text-ink/55`}>{row.gets}</p>
                  <p className={`col-span-2 font-mono ${fontSize.sm} text-ink/80`}>
                    {row.price === 'On request' ? 'On request' : `₹${row.price}`}
                  </p>
                  <p className={`col-span-2 ${fontSize.sm} leading-relaxed text-ink/55`}>{row.ready}</p>
                </div>
              ))}
            </div>
          </Reveal>

         <Reveal className="grid gap-3 sm:grid-cols-2 lg:hidden" stagger={0.08}>
            {rows.map((row) => (
              <div key={row.project}>
               <div className="glass-soft glass-hover flex h-full flex-col rounded-2xl p-4">
                  <h2 className={`font-display ${fontSize.xl} font-medium tracking-[-0.035em] text-ink`}>
                    {row.project}
                  </h2>
                 <p className={`mt-2 ${fontSize.sm} leading-relaxed text-ink/55`}>{row.gets}</p>
                 <div className="mt-auto pt-4">
                    <p className={`font-mono ${fontSize.xs} uppercase tracking-[0.18em] text-ink/35`}>
                      From
                    </p>
                   <p className={`mt-1 ${fontSize.lg} text-ink/85`}>
                      {row.price === 'On request' ? 'On request' : `₹${row.price}`}
                    </p>
                   <p className={`mt-2 ${fontSize.xs} text-ink/45`}>{row.ready}</p>
                  </div>
                </div>
              </div>
            ))}
          </Reveal>

          <Reveal>
           <p className={`mt-2.5 sm:mt-4 ${fontSize.sm} leading-relaxed text-ink/45`}>
              Working outside India? We quote in US dollars too.
            </p>
          </Reveal>

         <div className="mt-8 grid gap-4 sm:gap-6 lg:grid-cols-12 lg:gap-10">
            <Reveal className="lg:col-span-4">
              <h2 className={`font-display ${fontSize['2xl']} font-medium leading-tight tracking-[-0.045em] text-ink`}>
                How payment and changes work
              </h2>
            </Reveal>

            <div className="lg:col-span-8">
              <Reveal className="glass-soft rounded-2xl px-5 py-2">
                {[
                  [
                    'Payment',
                    'You pay 50% to start and 50% when you approve the final cut.',
                  ],
                  [
                    'Changes',
                    'Every project includes two rounds of changes. A change means adjusting what we agreed: a line of text, a colour, the timing of a shot, a different ending. A new idea after the script is approved is a new piece of work, and we will quote it before starting.',
                  ],
                  [
                    'Rush delivery',
                    isPlaceholder(site.facts.rushFee)
                      ? 'Available on request, when our schedule allows.'
                      : `Available for ${site.facts.rushFee}% extra, when our schedule allows.`,
                  ],
                  [
                    'Cancellation',
                    'If you cancel after the script is approved, the first 50% is not refunded, because the work has started.',
                  ],
                ].map(([title, body]) => (
                  <div key={title}>
                   <div className="grid gap-2 border-b border-ink/10 py-4 sm:grid-cols-12 sm:gap-6">
                      <h3 className={`${fontSize.lg} text-ink sm:col-span-4`}>{title}</h3>
                      <p className={`${fontSize.sm} leading-relaxed text-ink/60 sm:col-span-8`}>{body}</p>
                    </div>
                  </div>
                ))}
              </Reveal>

              <Reveal>
               <div className="mt-3 sm:mt-5 flex flex-wrap items-center gap-4">
                  <Button href="/contact/">Get a quote for your project</Button>
                  <Link
                    href="/faq/"
                   className={`group inline-flex items-center gap-2 font-mono ${fontSize.xs} uppercase tracking-[0.16em] text-ink/55 transition-colors hover:text-teal`}
                  >
                    <span className="link-draw">Read the FAQ</span>
                   <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <CtaBand
title="Tell us the length and the deadline."
        body="Send the project, the platforms and the date you need it. We will send a firm quote and a delivery date, not a range."
      />
    </>
  )
}
