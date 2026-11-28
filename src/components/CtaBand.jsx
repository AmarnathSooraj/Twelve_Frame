import { ArrowUpRight } from 'lucide-react'
import Button from './Button'
import Reveal from './Reveal'
import { Link } from '../lib/router'
import { site, whatsappHref } from '../content/site'
import { fontSize } from '../lib/typography'

export default function CtaBand({
  title = 'Got a product that needs video?',
  body = "Tell us what you're selling and where the video will run. We'll reply within one working day with an idea, a price and a timeline.",
  primaryLabel = 'Book a call',
  primaryHref = site.calendly,
  reveal = true,
}) {
  const ContentTag = reveal ? Reveal : 'div'

  return (
    <section
      id="contact"
     className="glass-section scroll-mt-24 px-6 py-12 sm:px-8 sm:py-[60px] lg:px-0 lg:py-[72px]"
    >
     <div className="mx-auto w-full lg:max-w-[90%] 2xl:max-w-[1440px] lg:px-10">
       <ContentTag className="glass-soft grid gap-5 sm:gap-8 rounded-2xl p-5 sm:p-7 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <div>
              <h2 className={`max-w-3xl text-balance font-display ${fontSize['3xl']} font-medium leading-[1.12] tracking-[-0.03em] text-ink sm:leading-[1.04] sm:tracking-[-0.045em]`}>
                {title}
              </h2>
             <p className={`mt-4 max-w-xl text-pretty ${fontSize.base} leading-relaxed text-ink/60 sm:mt-5 ${fontSize['sm:lg']}`}>
                {body}
              </p>
            </div>
          </div>

         <div className="flex flex-col justify-end gap-4 sm:gap-5 lg:col-span-5 lg:items-end">
           <div className="flex flex-wrap gap-3 lg:justify-end">
              <Button href={primaryHref} target="_blank" rel="noreferrer">
                {primaryLabel}
              </Button>
              <Button href={whatsappHref} variant="outline">
                WhatsApp us
              </Button>
            </div>
            <div className="lg:text-right">
              <p className={`font-mono ${fontSize.xs} uppercase tracking-[0.18em] text-ink/35`}>
                Or email
              </p>
              <Link
                href={`mailto:${site.email}`}
               className={`group mt-2 inline-flex items-center gap-2 ${fontSize.lg} text-ink/80 transition-colors hover:text-teal`}
              >
                <span className="link-draw">{site.displayEmail}</span>
               <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>
        </ContentTag>
      </div>
    </section>
  )
}
