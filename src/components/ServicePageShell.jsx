import Seo from './Seo'
import PageHeader from './PageHeader'
import Button from './Button'
import RelatedLinks from './RelatedLinks'
import CtaBand from './CtaBand'
import Reveal from './Reveal'
import { site } from '../content/site'
import { fontSize } from '../lib/typography'

export default function ServicePageShell({
  seo,
  index,
  title,
  intro,
  meta = [],
  cta,
  workHref = '/work/',
  children,
}) {
  return (
    <>
      <Seo {...seo} />
      <PageHeader index={index} title={title} intro={intro} image={seo.image}>
        <Button href={site.calendly} target="_blank" rel="noreferrer">
          Book a call
        </Button>
        <Button href="/pricing/" variant="outline">
          See pricing
        </Button>
      </PageHeader>

     <div className="px-6 pb-14 pt-12 sm:px-8 sm:pb-16 lg:px-0 lg:pb-20">
       <div className="lg:mx-auto lg:w-full lg:max-w-[90%] 2xl:max-w-[1440px] lg:px-10">
          {meta.length ? (
            <Reveal>
             <dl className="grid gap-6 border-y border-ink/10 py-4 sm:grid-cols-3">
                {meta.map((item) => (
                  <div key={item.label}>
                    <dt className={`font-mono ${fontSize.xs} uppercase tracking-[0.2em] text-ink/35`}>
                      {item.label}
                    </dt>
                   <dd className={`mt-2 ${fontSize.base} text-ink/80`}>{item.value}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          ) : null}

         <div className="mt-8 flex flex-col gap-8 sm:mt-10 sm:gap-10">{children}</div>
        </div>
      </div>

      <RelatedLinks workHref={workHref} />
      <CtaBand {...cta} />
    </>
  )
}

export function ServiceSection({ title, intro, children, aside, reveal = true }) {
  const ContentTag = reveal ? Reveal : 'div'

  return (
   <section className="grid gap-6 lg:grid-cols-12 lg:gap-6">
      <ContentTag className="lg:col-span-4">
        <h2 className={`font-display ${fontSize['2xl']} font-medium leading-tight tracking-[-0.045em] text-ink`}>
          {title}
        </h2>
        {intro ? (
         <p className={`mt-4 max-w-sm ${fontSize.sm} leading-relaxed text-ink/45`}>{intro}</p>
        ) : null}
        {aside}
      </ContentTag>
      <ContentTag className="lg:col-span-8">
        {children}
      </ContentTag>
    </section>
  )
}

export function CheckList({ items }) {
  return (
    <ul className="border-t border-ink/15">
      {items.map((item) => (
        <li
          key={item}
         className={`flex gap-4 border-b border-ink/10 py-3 ${fontSize.sm} leading-relaxed text-ink/70`}
        >
         <span aria-hidden="true" className="mt-2 h-1 w-4 shrink-0 bg-teal/60" />
          {item}
        </li>
      ))}
    </ul>
  )
}
