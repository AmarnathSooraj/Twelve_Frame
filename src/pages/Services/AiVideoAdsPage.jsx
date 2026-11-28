import ServicePageShell, { ServiceSection, CheckList } from '../../components/ServicePageShell'
import Accordion from '../../components/Accordion'
import { site } from '../../content/site'
import { fontSize } from '../../lib/typography'

const adsFaqs = [
  {
    question: 'Will it match our brand guidelines?',
    answer:
      'Yes. Send your guidelines, fonts and logo files with the brief. We build the look from them and show you still frames before making any video.',
  },
  {
    question: 'Can you make ads with people in them?',
    answer:
      "Yes, with AI-generated people who don't exist. We don't recreate real people, including celebrities, without their written consent.",
  },
]

export default function AiVideoAdsPage() {
  return (
    <ServicePageShell
      seo={{
        title: 'AI video ads agency | Twelve Frame Studio',
        description:
          'AI video ads for Meta, YouTube and Google. Three hooks, two endings and every format, from ₹' +
          site.facts.adPrice +
          '.',
        path: '/services/ai-video-ads/',
        image: '/media/zeropath.jpg',
        jsonLd: [
          {
            '@type': 'Service',
            name: 'AI video ads',
            serviceType: 'AI video ad production',
            provider: { '@id': `${site.url}/#studio` },
            areaServed: ['India', 'Worldwide'],
          },
        ],
      }}
title="AI video ads for Meta, YouTube and Google"
      intro="Most ads fail in the first two seconds. The fix is to test more openings, and that used to mean more shoots. With AI we can make one ad with several hooks for about the cost of a single version, so you find the winner on a small budget before you scale it."
      meta={[
        { label: 'Starting price', value: `₹${site.facts.adPrice}` },
        { label: 'Ready in', value: `${site.facts.turnaround} working days` },
        { label: 'Formats', value: '9:16 · 1:1 · 16:9' },
      ]}
      workHref="/work/dinosaur-film/"
      cta={{
title: 'Test more openings before you spend more.',
        body: 'Send the product and where the ad will run. We will come back with an idea, a price and a timeline within one working day.',
        primaryLabel: 'Book a call about your ads',
      }}
    >
      <ServiceSection
        title="What you get"
        intro="One ad, built to be tested in combinations."
      >
        <CheckList
          items={[
            'One 15- or 30-second ad, written and produced from your brief',
            '3 different openings (hooks) and 2 different endings, so you can test combinations',
            'Every version in 9:16 for Reels and Shorts, 1:1 for feeds and 16:9 for YouTube',
            'Burned-in subtitles, because most people watch ads with the sound off',
            'Music cleared for paid advertising',
          ]}
        />
      </ServiceSection>

      <ServiceSection title="Who it's for">
        <p className={`max-w-2xl text-pretty ${fontSize.sm} leading-relaxed text-ink/65 ${fontSize['sm:lg']}`}>
          D2C brands running paid social, app and SaaS companies that need fresh creative every
          month, and agencies whose clients want more ad variations than their budget can shoot.
        </p>
      </ServiceSection>

      <ServiceSection title="What it costs">
       <div className="grid gap-4 sm:gap-6 sm:grid-cols-2">
         <div className="glass-soft glass-hover rounded-xl p-4">
            <p className={`font-mono ${fontSize.xs} uppercase tracking-[0.2em] text-ink/35`}>From</p>
           <p className={`mt-2 font-display ${fontSize['3xl']} font-medium tracking-[-0.05em] text-ink`}>
              ₹{site.facts.adPrice}
            </p>
           <p className={`mt-2 ${fontSize.sm} leading-relaxed text-ink/50`}>for the package above</p>
          </div>
         <div className="glass-soft glass-hover rounded-xl p-4">
            <p className={`font-mono ${fontSize.xs} uppercase tracking-[0.2em] text-ink/35`}>Ready in</p>
           <p className={`mt-2 font-display ${fontSize['3xl']} font-medium tracking-[-0.05em] text-ink`}>
              {site.facts.turnaround}
            </p>
           <p className={`mt-2 ${fontSize.sm} leading-relaxed text-ink/50`}>working days</p>
          </div>
        </div>
       <p className={`mt-2.5 sm:mt-4 ${fontSize.sm} leading-relaxed text-ink/45`}>
          Monthly plans are on the{' '}
         <a href="/pricing/" className="inline-flex min-h-11 items-center text-ink/70 underline decoration-ink/20 underline-offset-4 transition-colors hover:text-teal">
            pricing page
          </a>
          . {site.facts.gst}
        </p>
      </ServiceSection>

      <ServiceSection
        title="Questions about AI ads"
        intro="Two things buyers ask before an ad project starts."
        reveal={false}
      >
        <Accordion items={adsFaqs} />
      </ServiceSection>
    </ServicePageShell>
  )
}
