import { ArrowUpRight } from 'lucide-react'
import Seo from '../components/Seo'
import PageHeader from '../components/PageHeader'
import Button from '../components/Button'
import Reveal from '../components/Reveal'
import CtaBand from '../components/CtaBand'
import { Link } from '../lib/router'
import { site } from '../content/site'

const rows = [
  {
    project: 'AI video ad',
    gets: 'One 15–30 s ad, 3 hooks, 2 endings, 3 formats',
    price: site.facts.adPrice,
    ready: `${site.facts.turnaround} working days`,
  },
  {
    project: 'Product videos',
    gets: '3 videos of 6–15 s, plus a studio version',
    price: site.facts.productPrice,
    ready: `${site.facts.turnaround} working days`,
  },
  {
    project: 'Explainer video',
    gets: '60–90 s with script, voiceover and a 15 s cut-down',
    price: site.facts.explainerPrice,
    ready: `${site.facts.turnaround} working days`,
  },
  {
    project: 'Social reels',
    gets: `${site.facts.reelsCount} reels a month, planned and delivered in a batch`,
    price: `${site.facts.reelsPrice} a month`,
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

      <section className="border-t border-ink/10 px-6 pb-16 pt-10 sm:px-8 lg:px-0 lg:pb-24">
        <div className="lg:mx-auto lg:w-full lg:max-w-[90%] lg:px-10">
          <Reveal>
            <div className="hidden border-t border-ink/15 lg:block">
              <div className="grid grid-cols-12 gap-6 border-b border-ink/10 py-4 font-mono text-xs uppercase tracking-[0.2em] text-ink/35">
                <span className="col-span-3">Project</span>
                <span className="col-span-5">What you get</span>
                <span className="col-span-2">From</span>
                <span className="col-span-2">Ready in</span>
              </div>
              {rows.map((row) => (
                <div
                  key={row.project}
                  className="grid grid-cols-12 items-start gap-6 border-b border-ink/10 py-6"
                >
                  <p className="col-span-3 font-display text-xl font-medium tracking-[-0.035em] text-ink">
                    {row.project}
                  </p>
                  <p className="col-span-5 text-sm leading-relaxed text-ink/55">{row.gets}</p>
                  <p className="col-span-2 font-mono text-sm text-ink/80">
                    {row.price === 'On request' ? 'On request' : `₹${row.price}`}
                  </p>
                  <p className="col-span-2 text-sm leading-relaxed text-ink/55">{row.ready}</p>
                </div>
              ))}
            </div>
          </Reveal>

          <div className="grid gap-3 sm:grid-cols-2 lg:hidden">
            {rows.map((row, index) => (
              <Reveal key={row.project} delay={index * 50}>
                <div className="flex h-full flex-col rounded-2xl border border-ink/10 p-5">
                  <h2 className="font-display text-xl font-medium tracking-[-0.035em] text-ink">
                    {row.project}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-ink/55">{row.gets}</p>
                  <div className="mt-auto pt-5">
                    <p className="font-mono text-xs uppercase tracking-[0.18em] text-ink/35">
                      From
                    </p>
                    <p className="mt-1 text-lg text-ink/85">
                      {row.price === 'On request' ? 'On request' : `₹${row.price}`}
                    </p>
                    <p className="mt-2 text-xs text-ink/45">{row.ready}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={100}>
            <p className="mt-6 text-sm leading-relaxed text-ink/45">
              Working outside India? We quote in US dollars too.
            </p>
          </Reveal>

          <div className="mt-16 grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4">
              <Reveal>
                <h2 className="font-display text-[clamp(1.6rem,2.7vw,2.25rem)] font-medium leading-tight tracking-[-0.045em] text-ink">
                  How payment and changes work
                </h2>
              </Reveal>
            </div>

            <div className="lg:col-span-8">
              <div className="border-t border-ink/15">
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
                    `Available for ${site.facts.rushFee}% extra, when our schedule allows.`,
                  ],
                  [
                    'Cancellation',
                    'If you cancel after the script is approved, the first 50% is not refunded, because the work has started.',
                  ],
                ].map(([title, body], index) => (
                  <Reveal key={title} delay={index * 60}>
                    <div className="grid gap-2 border-b border-ink/10 py-5 sm:grid-cols-12 sm:gap-8">
                      <h3 className="text-lg text-ink sm:col-span-4">{title}</h3>
                      <p className="text-sm leading-relaxed text-ink/60 sm:col-span-8">{body}</p>
                    </div>
                  </Reveal>
                ))}
              </div>

              <Reveal delay={120}>
                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <Button href="/contact/">Get a quote for your project</Button>
                  <Link
                    href="/faq/"
                    className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-ink/55 transition-colors hover:text-teal"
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
