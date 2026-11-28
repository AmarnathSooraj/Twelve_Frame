import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import Seo from '../components/Seo'
import PageHeader from '../components/PageHeader'
import Button from '../components/Button'
import Reveal from '../components/Reveal'
import { Link } from '../lib/router'
import { isPlaceholder, site } from '../content/site'
import { fontSize } from '../lib/typography'

const needs = [
  'AI video ad',
  'Product videos',
  'Social reels',
  'Explainer video',
  'Agency partnership',
  'Not sure yet',
]

const fieldClass =
  `mt-2 w-full rounded-lg border border-ink/10 bg-ink/[0.03] px-4 py-3 ${fontSize.base} text-ink outline-none backdrop-blur-md transition-colors placeholder:text-ink/25 hover:border-ink/20 focus:border-teal/50 focus:bg-teal/[0.04]`

export default function ContactPage() {
  const [sent, setSent] = useState(false)

  const handleSubmit = (event) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const subject = `Project enquiry: ${data.get('need') || 'AI video'}`
    const body = [
      `Name: ${data.get('name')}`,
      `Work email: ${data.get('email')}`,
      `Company or brand: ${data.get('company') || '-'}`,
      `What they need: ${data.get('need')}`,
      '',
      'Brief:',
      data.get('brief') || '-',
    ].join('\n')

    // TODO: replace this mailto handoff with a form endpoint (Formspree, Netlify
    // Forms or a serverless function) when the site is deployed.
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setSent(true)
  }

  return (
    <>
      <Seo
        title="Contact Twelve Frame Studio | Book a call"
        description="Tell us about your project. We reply within one working day with an idea, a price and a timeline. WhatsApp and calls welcome."
        path="/contact/"
        jsonLd={[
          {
            '@type': 'ContactPage',
            name: 'Contact Twelve Frame Studio',
            description:
              'Contact an AI video production studio in Pune, India for ads, product videos, reels and explainers.',
          },
        ]}
      />

      <PageHeader
title="Tell us about your project"
        intro="A few lines is enough. We reply within one working day with an idea, a rough price and a timeline."
        image="/media/zeropath.jpg"
      />

     <section className="glass-section px-6 pb-14 pt-12 sm:px-8 sm:pb-16 lg:px-0 lg:pb-20">
       <div className="grid gap-5 sm:gap-8 lg:mx-auto lg:w-full lg:max-w-[90%] 2xl:max-w-[1440px] lg:grid-cols-12 lg:gap-10 lg:px-10">
          <Reveal className="lg:col-span-7">
            {sent ? (
              <div>
               <div className="glass-soft rounded-2xl p-5 sm:p-6">
                  <p className={`font-mono ${fontSize.xs} uppercase tracking-[0.2em] text-teal/70`}>
                    Message ready
                  </p>
                 <h2 className={`mt-3 font-display ${fontSize['2xl']} font-medium tracking-[-0.04em] text-ink ${fontSize['sm:3xl']}`}>
                    Thanks, we&rsquo;ve got it.
                  </h2>
                 <p className={`mt-3 max-w-lg ${fontSize.sm} leading-relaxed text-ink/65`}>
                    You&rsquo;ll hear from Bijesh by the end of the next working day. Your email
                    app should have opened with the details; if it didn&rsquo;t, send the same
                    message to{' '}
                    <a
                      href={`mailto:${site.email}`}
                     className="inline-flex min-h-11 items-center text-ink underline decoration-ink/25 underline-offset-4 hover:text-teal"
                    >
                      {site.displayEmail}
                    </a>
                    .
                  </p>
                  <button
                    type="button"
                    onClick={() => setSent(false)}
                   className={`mt-2.5 sm:mt-4 font-mono ${fontSize.xs} uppercase tracking-[0.16em] text-ink/50 transition-colors hover:text-teal`}
                  >
                    Send another message
                  </button>
                </div>
              </div>
            ) : (
              <div>
               <form onSubmit={handleSubmit} className="grid gap-4 sm:gap-5 sm:grid-cols-2">
                  <label className={`block ${fontSize.sm} text-ink/70`}>
                    Your name
                    <input name="name" type="text" required autoComplete="name" className={fieldClass} />
                  </label>

                  <label className={`block ${fontSize.sm} text-ink/70`}>
                    Work email
                    <input
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      className={fieldClass}
                    />
                  </label>

                  <label className={`block ${fontSize.sm} text-ink/70`}>
                    Company or brand
                    <input name="company" type="text" autoComplete="organization" className={fieldClass} />
                  </label>

                  <label className={`block ${fontSize.sm} text-ink/70`}>
                    What do you need?
                    <select name="need" required defaultValue="" className={fieldClass}>
                      <option value="" disabled>
                        Choose one
                      </option>
                      {needs.map((need) => (
                        <option key={need} value={need} className="bg-[#0C1F27]/95">
                          {need}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className={`block ${fontSize.sm} text-ink/70 sm:col-span-2`}>
                    Tell us a bit more <span className="text-ink/35">(optional)</span>
                    <textarea name="brief" rows={5} className={fieldClass} />
                  </label>

                 <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
                    <button
                      type="submit"
                     className={`glass glass-teal group inline-flex items-center gap-3 rounded-2xl px-6 py-3.5 font-mono ${fontSize.xs} uppercase tracking-[0.16em] text-teal transition-colors duration-300 hover:text-ink`}
                    >
                      Send
                     <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </button>
                    <p className={`${fontSize.xs} leading-relaxed text-ink/40`}>
                      We use these details only to reply to your enquiry.
                    </p>
                  </div>
                </form>
              </div>
            )}
          </Reveal>

          <Reveal as="aside" className="lg:col-span-5">
            <div>
              <div className="glass-soft rounded-2xl px-5 py-1">
               <div className="border-b border-ink/[0.08] py-4 last:border-b-0">
                  <p className={`font-mono ${fontSize.xs} uppercase tracking-[0.2em] text-ink/35`}>
                    Rather talk?
                  </p>
                 <p className={`mt-2 ${fontSize.sm} leading-relaxed text-ink/65`}>
                    Book a 20-minute call and we&rsquo;ll go through the project.
                  </p>
                  <Button
                    href={site.calendly}
                    target="_blank"
                    rel="noreferrer"
                   className="mt-2.5 sm:mt-4"
                    variant="outline"
                  >
                    Book a 20-minute call
                  </Button>
                </div>

               {!isPlaceholder(site.whatsapp) ? (
                 <div className="border-b border-ink/[0.08] py-4 last:border-b-0">
                  <p className={`font-mono ${fontSize.xs} uppercase tracking-[0.2em] text-ink/35`}>
                    WhatsApp
                  </p>
                  {site.whatsappHref ? (
                    <a
                      href={site.whatsappHref}
                     className={`mt-2 inline-flex items-center gap-2 ${fontSize.base} text-ink/70 transition-colors hover:text-teal`}
                    >
                      <span className="link-draw">{site.whatsapp}</span>
                    </a>
                  ) : (
                   <p className={`mt-2 ${fontSize.base} text-ink/70`}>{site.whatsapp}</p>
                  )}
                </div>
               ) : null}

               <div className="border-b border-ink/[0.08] py-4 last:border-b-0">
                  <p className={`font-mono ${fontSize.xs} uppercase tracking-[0.2em] text-ink/35`}>
                    Email
                  </p>
                  <a
                    href={`mailto:${site.email}`}
                   className={`mt-2 inline-flex items-center gap-2 ${fontSize.base} text-ink/70 transition-colors hover:text-teal`}
                  >
                    <span className="link-draw">{site.displayEmail}</span>
                  </a>
                </div>

               <div className="py-4">
                  <p className={`font-mono ${fontSize.xs} uppercase tracking-[0.2em] text-ink/35`}>
                    Studio
                  </p>
                 <p className={`mt-2 ${fontSize.sm} leading-relaxed text-ink/60`}>
                    Based in {site.city}, India. Working with clients everywhere.
                  </p>
                </div>
              </div>

             <p className={`mt-2.5 sm:mt-4 ${fontSize.sm} leading-relaxed text-ink/40`}>
                Prefer to see the work first?{' '}
               <Link href="/work/" className="inline-flex min-h-11 items-center text-ink/65 underline decoration-ink/20 underline-offset-4 hover:text-teal">
                  Start there
                </Link>
                .
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
