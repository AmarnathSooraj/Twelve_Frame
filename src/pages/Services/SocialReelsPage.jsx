import ServicePageShell, { ServiceSection, CheckList } from '../../components/ServicePageShell'
import { site } from '../../content/site'
import { fontSize } from '../../lib/typography'

export default function SocialReelsPage() {
  return (
    <ServicePageShell
      seo={{
        title: 'AI reels for brands | Twelve Frame Studio',
        description:
          'Reels and Shorts for your brand, planned a month at a time and delivered in one batch. AI video production for Instagram and YouTube.',
        path: '/services/social-reels/',
        image: '/media/gauprapti.jpg',
        jsonLd: [
          {
            '@type': 'Service',
            name: 'Social reels',
            serviceType: 'AI social video production',
            provider: { '@id': `${site.url}/#studio` },
          },
        ],
      }}
title="Reels and Shorts for your brand, every week"
      intro="Posting once in a while doesn't build an account. Posting every week does, but few marketing teams have time to make that much video. We plan a month of reels with you, make them, and deliver them in one batch so your calendar is filled before the month starts."
      meta={[
        { label: 'Starting price', value: `₹${site.facts.reelsPrice} a month` },
        { label: 'Minimum', value: 'Three months' },
        { label: 'Delivered', value: 'One batch, before the month starts' },
      ]}
      cta={{
title: 'Plan next month before it starts.',
        body: 'Tell us the brand account and what the month is about. We will propose a content plan, a price and a delivery date.',
        primaryLabel: 'Plan a month of reels',
        primaryHref: '/contact/',
      }}
    >
      <ServiceSection
        title="What you get each month"
        intro="A month of video, planned and delivered in one go."
      >
        <CheckList
          items={[
            'A content plan agreed with you in the first week',
            `${site.facts.reelsCount} reels of 15 to 45 seconds, with captions and on-screen text`,
            'Cover images for each reel',
            'One round of changes on the whole batch',
          ]}
        />
      </ServiceSection>

      <ServiceSection title="What it costs">
       <div className="grid gap-4 sm:gap-6 sm:grid-cols-2">
         <div className="glass-soft glass-hover rounded-xl p-4">
            <p className={`font-mono ${fontSize.xs} uppercase tracking-[0.2em] text-ink/35`}>From</p>
           <p className={`mt-2 font-display ${fontSize['3xl']} font-medium tracking-[-0.05em] text-ink`}>
              ₹{site.facts.reelsPrice}
            </p>
           <p className={`mt-2 ${fontSize.sm} leading-relaxed text-ink/50`}>
              a month, on a three-month minimum
            </p>
          </div>
         <div className="glass-soft glass-hover rounded-xl p-4">
            <p className={`font-mono ${fontSize.xs} uppercase tracking-[0.2em] text-ink/35`}>Why three months</p>
           <p className={`mt-2 ${fontSize.sm} leading-relaxed text-ink/60`}>
              Reels take a few weeks to show results, and a short trial won't tell you much.
            </p>
          </div>
        </div>
       <p className={`mt-2.5 sm:mt-4 ${fontSize.sm} leading-relaxed text-ink/45`}>
          Every package is listed on the{' '}
         <a href="/pricing/" className="inline-flex min-h-11 items-center text-ink/70 underline decoration-ink/20 underline-offset-4 transition-colors hover:text-teal">
            pricing page
          </a>
          . {site.facts.gst}
        </p>
      </ServiceSection>

      <ServiceSection title="How the month works">
        <ol className="border-t border-ink/15">
          {[
            ['Plan', 'In the first week we agree the themes, the order and what each reel has to do.'],
            ['Make', 'We write, generate and edit the batch. You see a draft before anything is finalised.'],
            ['Deliver', 'Every reel arrives with captions, on-screen text and a cover image, ready to schedule.'],
          ].map(([title, body]) => (
           <li key={title} className="grid gap-2 border-b border-ink/10 py-4 sm:grid-cols-12 sm:gap-6">
              <span className={`font-mono ${fontSize.xs} uppercase tracking-[0.2em] text-teal/70 sm:col-span-2`}></span>
              <div className="sm:col-span-10">
                <h3 className={`${fontSize.lg} text-ink`}>{title}</h3>
               <p className={`mt-1 ${fontSize.sm} leading-relaxed text-ink/60`}>{body}</p>
              </div>
            </li>
          ))}
        </ol>
      </ServiceSection>
    </ServicePageShell>
  )
}
