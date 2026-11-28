import { ArrowUpRight } from 'lucide-react'
import Seo from '../components/Seo'
import PageHeader from '../components/PageHeader'
import Button from '../components/Button'
import CtaBand from '../components/CtaBand'
import Reveal from '../components/Reveal'
import { Link } from '../lib/router'
import { site } from '../content/site'
import { fontSize } from '../lib/typography'

const steps = [
  {
    title: 'Brief us like your editor',
    body: "You brief us the way you'd brief your own editor. We work in your Slack or WhatsApp group if you prefer.",
  },
  {
    title: 'NDA first',
    body: 'We sign an NDA before you share anything about your client.',
  },
  {
    title: 'Agency pricing',
    body: 'You get agency pricing, billed monthly, so you can add your own margin.',
  },
  {
    title: 'Your name only',
    body: 'Final files come without our logo or watermark, ready to send.',
  },
]

const fits = [
  {
    title: 'Performance agencies',
    body: 'More ad variations each month, without adding editors or another shoot day.',
  },
  {
    title: 'Social media agencies',
    body: 'Several brand accounts, each needing a steady run of Reels and Shorts.',
  },
  {
    title: 'Creative agencies',
    body: 'Want to offer AI video without hiring for it or learning the tools in public.',
  },
]

export default function ForAgenciesPage() {
  return (
    <>
      <Seo
        title="White-label AI video production | Twelve Frame"
        description="White-label AI video for marketing agencies. We make the videos, you deliver under your name. NDA, agency pricing and clean final files."
        path="/for-agencies/"
      />

      <PageHeader
title="White-label AI video for marketing agencies"
        intro="Your clients want more video, and your team is already full. We make the videos and you deliver them under your agency's name. We never contact your clients, and our name appears nowhere in the files."
        image="/media/mars-opposition.jpg"
      >
        <Button href={site.calendly} target="_blank" rel="noreferrer">
          Talk to us about agency pricing
        </Button>
        <Button href="/work/" variant="outline">
          See the works
        </Button>
      </PageHeader>

     <section className="glass-section border-t border-ink/10 px-6 pb-14 pt-12 sm:px-8 sm:pb-16 lg:px-0 lg:pb-20">
       <div className="lg:mx-auto lg:w-full lg:max-w-[90%] 2xl:max-w-[1440px] lg:px-10">
          <Reveal>
            <h2 className={`font-display ${fontSize['2xl']} font-medium leading-tight tracking-[-0.045em] text-ink`}>
              How it works with agencies
            </h2>
          </Reveal>

         <Reveal className="mt-4 sm:mt-6 grid gap-3 sm:grid-cols-2" stagger={0.08}>
            {steps.map((step) => (
              <div key={step.title}>
               <div className="glass-soft glass-hover flex h-full flex-col rounded-2xl p-5 sm:p-5">
                  <span className={`font-mono ${fontSize.xs} uppercase tracking-[0.22em] text-teal/70`}>
                    
                  </span>
                 <h3 className={`mt-2.5 sm:mt-4 font-display ${fontSize['2xl']} font-medium tracking-[-0.04em] text-ink`}>
                    {step.title}
                  </h3>
                 <p className={`mt-3 ${fontSize.sm} leading-relaxed text-ink/60`}>{step.body}</p>
                </div>
              </div>
            ))}
          </Reveal>

         <div className="mt-8 grid gap-4 sm:gap-6 lg:grid-cols-12 lg:gap-10">
            <Reveal className="lg:col-span-4">
              <h2 className={`font-display ${fontSize['2xl']} font-medium leading-tight tracking-[-0.045em] text-ink`}>
                Good fits
              </h2>
             <p className={`mt-2.5 sm:mt-4 max-w-sm ${fontSize.sm} leading-relaxed text-ink/45`}>
                Agencies that already sell the work and need a production partner behind it.
              </p>
            </Reveal>
            <Reveal className="lg:col-span-8">
              <div className="border-t border-ink/15">
                {fits.map((fit) => (
                  <div key={fit.title}>
                   <div className="grid gap-3 border-b border-ink/10 py-4 sm:grid-cols-12 sm:gap-6">
                      <h3 className={`font-display ${fontSize.xl} font-medium tracking-[-0.035em] text-ink sm:col-span-5`}>
                        {fit.title}
                      </h3>
                      <p className={`${fontSize.sm} leading-relaxed text-ink/60 sm:col-span-7`}>{fit.body}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          <Reveal>
           <div className="mt-10 glass-soft glass-hover grid gap-4 sm:gap-6 rounded-2xl p-5 sm:p-6 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-8">
                <p className={`font-mono ${fontSize.xs} uppercase tracking-[0.2em] text-teal/70`}>
                  Proof, on request
                </p>
               <h2 className={`mt-3 font-display ${fontSize['2xl']} font-medium tracking-[-0.04em] text-ink ${fontSize['sm:3xl']}`}>
                  White-label work stays white-label.
                </h2>
               <p className={`mt-3 max-w-2xl ${fontSize.sm} leading-relaxed text-ink/60`}>
                  We do not publish a client project as an agency example unless that agency has
                  agreed to be named. Ask on the call and we will walk you through relevant work
                  privately, including the dinosaur film made for a solar brand through their
                  agency.
                </p>
              </div>
              <div className="lg:col-span-4 lg:text-right">
                <Link
                  href="/about/"
                 className={`group inline-flex items-center gap-2 font-mono ${fontSize.xs} uppercase tracking-[0.16em] text-ink/70 transition-colors hover:text-teal`}
                >
                  <span className="link-draw">Who you're working with</span>
                 <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBand
title="Add video capacity without adding headcount."
        body="Tell us the client category, the volume and the turnaround you need. We will send agency rates and a delivery plan."
        primaryLabel="Talk to us about agency pricing"
      />
    </>
  )
}
