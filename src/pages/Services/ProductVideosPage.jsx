import ServicePageShell, { ServiceSection, CheckList } from '../../components/ServicePageShell'
import { site } from '../../content/site'
import { fontSize } from '../../lib/typography'

export default function ProductVideosPage() {
  return (
    <ServicePageShell
      seo={{
        title: 'AI product videos for D2C brands | Twelve Frame',
        description:
          'AI product videos made from the photos you already have. Three scenes plus a studio version, for D2C and ecommerce brands.',
        path: '/services/product-videos/',
        image: '/media/zeropath.jpg',
        jsonLd: [
          {
            '@type': 'Service',
            name: 'AI product videos',
            serviceType: 'AI product video production',
            provider: { '@id': `${site.url}/#studio` },
          },
        ],
      }}
title="AI product videos, without a shoot"
      intro="A product shoot means a studio, a photographer, props and a week of scheduling. We start from the product photos you already have and place the product wherever it sells best: on a bathroom shelf, on a mountain trail, in someone's hand in a café."
      meta={[
        { label: 'Starting price', value: `₹${site.facts.productPrice}` },
        { label: 'Ready in', value: `${site.facts.turnaround} working days` },
        { label: 'Deliverables', value: '3 scenes + studio version' },
      ]}
      cta={{
title: 'Send us the product photos you already have.',
        body: 'Four angles on a plain background is enough to start. We will reply with an idea, a price and a timeline.',
        primaryLabel: 'Send us your product',
        primaryHref: '/contact/',
      }}
    >
      <ServiceSection
        title="What you get"
        intro="Short videos for the places a buyer actually looks."
      >
        <CheckList
          items={[
            '3 short videos of 6 to 15 seconds, each showing the product in a different setting',
            'A clean studio version for your product page and marketplace listings',
            'Formats for Amazon, Flipkart, Shopify and Instagram',
          ]}
        />
      </ServiceSection>

      <ServiceSection
        title="What we need from you"
        intro="The better the photos, the less we have to invent."
      >
        <p className={`max-w-2xl ${fontSize.sm} leading-relaxed text-ink/65`}>
          Clear photos of the product from at least four angles, on a plain background. If your
          product has small text on the label, send a close-up of it too. AI blurs small text, so we
          fix labels by hand.
        </p>
      </ServiceSection>

      <ServiceSection title="What it costs">
       <div className="grid gap-4 sm:gap-6 sm:grid-cols-2">
         <div className="glass-soft glass-hover rounded-xl p-4">
            <p className={`font-mono ${fontSize.xs} uppercase tracking-[0.2em] text-ink/35`}>From</p>
           <p className={`mt-2 font-display ${fontSize['3xl']} font-medium tracking-[-0.05em] text-ink`}>
              ₹{site.facts.productPrice}
            </p>
           <p className={`mt-2 ${fontSize.sm} leading-relaxed text-ink/50`}>for three videos</p>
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
          See the full{' '}
         <a href="/pricing/" className="inline-flex min-h-11 items-center text-ink/70 underline decoration-ink/20 underline-offset-4 transition-colors hover:text-teal">
            pricing table
          </a>{' '}
          and what is included. {site.facts.gst}
        </p>
      </ServiceSection>

      <ServiceSection title="Good to know">
        <p className={`max-w-2xl ${fontSize.sm} leading-relaxed text-ink/65`}>
          Product scenes, reflections and labels are the parts AI gets wrong most often. We check
          every frame and fix text and logos by hand before delivery. If a product needs to be shown
          exactly as it is, with no visual invention, say so on the first call.
        </p>
      </ServiceSection>
    </ServicePageShell>
  )
}
