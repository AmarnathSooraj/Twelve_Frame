import { ArrowUpRight } from 'lucide-react'
import Button from './Button'
import Reveal from './Reveal'
import { Link } from '../lib/router'
import { site, whatsappHref } from '../content/site'

export default function CtaBand({
  title = 'Got a product that needs video?',
  body = "Tell us what you're selling and where the video will run. We'll reply within one working day with an idea, a price and a timeline.",
  primaryLabel = 'Book a call',
  primaryHref = site.calendly,
}) {
  return (
    <section
      id="contact"
      className="scroll-mt-24 border-t border-ink/10 px-6 py-20 sm:px-8 sm:py-24 lg:px-0 lg:py-32"
    >
      <div className="mx-auto w-full lg:max-w-[90%] lg:px-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <Reveal>
              <h2 className="max-w-3xl text-balance font-display text-[clamp(1.875rem,3.2vw,2.75rem)] font-medium leading-[1.04] tracking-[-0.045em] text-ink">
                {title}
              </h2>
              <p className="mt-4 max-w-xl text-pretty text-base leading-relaxed text-ink/60 sm:text-lg">
                {body}
              </p>
            </Reveal>
          </div>

          <div className="flex flex-col justify-end gap-5 lg:col-span-5 lg:items-end">
            <Reveal delay={100} className="flex flex-wrap gap-3 lg:justify-end">
              <Button href={primaryHref} target="_blank" rel="noreferrer">
                {primaryLabel}
              </Button>
              <Button href={whatsappHref} variant="outline">
                WhatsApp us
              </Button>
            </Reveal>
            <Reveal delay={180} className="lg:text-right">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-ink/35">
                Or email
              </p>
              <Link
                href={`mailto:${site.email}`}
                className="group mt-2 inline-flex items-center gap-2 text-lg text-ink/80 transition-colors hover:text-teal"
              >
                <span className="link-draw">{site.displayEmail}</span>
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
