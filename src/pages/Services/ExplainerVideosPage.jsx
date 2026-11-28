import ServicePageShell, { ServiceSection, CheckList } from '../../components/ServicePageShell'
import { site } from '../../content/site'
import { fontSize } from '../../lib/typography'

export default function ExplainerVideosPage() {
  return (
    <ServicePageShell
      seo={{
        title: 'AI explainer videos for SaaS | Twelve Frame',
        description:
          'Explainer videos that make your product easy to understand. Script, voiceover and a 15-second cut, for startups and SaaS teams.',
        path: '/services/explainer-videos/',
        image: '/media/mars-opposition.jpg',
        jsonLd: [
          {
            '@type': 'Service',
            name: 'Explainer videos',
            serviceType: 'AI explainer video production',
            provider: { '@id': `${site.url}/#studio` },
          },
        ],
      }}
title="Explainer videos that make your product easy to understand"
      intro="If people need to read three paragraphs to understand what you sell, a 60-second video will do it better. We write the script with you, then make the video with AI-generated scenes, animation and a voiceover in English, Hindi or another language you need."
      meta={[
        { label: 'Starting price', value: `₹${site.facts.explainerPrice}` },
        { label: 'Ready in', value: `${site.facts.turnaround} working days` },
        { label: 'Length', value: '60–90 s + 15 s cut' },
      ]}
      workHref="/work/"
      cta={{
title: 'Make the product easy to understand.',
        body: "Send the product and the audience. We will propose a script direction, a price and a timeline within one working day.",
        primaryLabel: 'Book a call about your explainer',
      }}
    >
      <ServiceSection title="What you get" intro="One idea, explained once, clearly.">
        <CheckList
          items={[
            'A script, written with you and approved before production',
            'One 60- to 90-second video with voiceover and subtitles',
            'A 15-second cut-down for ads and social',
            'The voiceover in one extra language, if you need it',
          ]}
        />
      </ServiceSection>

      <ServiceSection title="Where people use them">
       <div className="grid gap-3 sm:grid-cols-2">
          {[
            'On the homepage, above the fold',
            'In sales emails and follow-ups',
            'At the start of a demo call',
            'On app store listings',
          ].map((item) => (
            <div
              key={item}
             className={`glass-soft rounded-lg px-4 py-3 ${fontSize.sm} leading-relaxed text-ink/65`}
            >
              {item}
            </div>
          ))}
        </div>
      </ServiceSection>

      <ServiceSection title="What it costs">
       <div className="grid gap-4 sm:gap-6 sm:grid-cols-2">
         <div className="glass-soft glass-hover rounded-xl p-4">
            <p className={`font-mono ${fontSize.xs} uppercase tracking-[0.2em] text-ink/35`}>From</p>
           <p className={`mt-2 font-display ${fontSize['3xl']} font-medium tracking-[-0.05em] text-ink`}>
              ₹{site.facts.explainerPrice}
            </p>
           <p className={`mt-2 ${fontSize.sm} leading-relaxed text-ink/50`}>
              script, voiceover and 15 s cut
            </p>
          </div>
         <div className="glass-soft glass-hover rounded-xl p-4">
            <p className={`font-mono ${fontSize.xs} uppercase tracking-[0.2em] text-ink/35`}>Ready in</p>
           <p className={`mt-2 font-display ${fontSize['3xl']} font-medium tracking-[-0.05em] text-ink`}>
              {site.facts.turnaround}
            </p>
           <p className={`mt-2 ${fontSize.sm} leading-relaxed text-ink/50`}>working days from approval</p>
          </div>
        </div>
       <p className={`mt-2.5 sm:mt-4 ${fontSize.sm} leading-relaxed text-ink/45`}>
          See the full{' '}
         <a href="/pricing/" className="inline-flex min-h-11 items-center text-ink/70 underline decoration-ink/20 underline-offset-4 transition-colors hover:text-teal">
            pricing table
          </a>
          . {site.facts.gst}
        </p>
      </ServiceSection>

      <ServiceSection title="Languages">
        <p className={`max-w-2xl ${fontSize.sm} leading-relaxed text-ink/65`}>
          Voiceovers and subtitles in English, Hindi and other Indian languages on request. Tell us
          the market on the first call and we will confirm what is possible before quoting.
        </p>
      </ServiceSection>
    </ServicePageShell>
  )
}
