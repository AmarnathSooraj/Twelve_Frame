import Seo from '../components/Seo'
import PageHeader from '../components/PageHeader'
import Accordion from '../components/Accordion'
import Reveal from '../components/Reveal'
import CtaBand from '../components/CtaBand'
import Button from '../components/Button'
import { faqs } from '../content/faqs'
import { whatsappHref } from '../content/site'

export default function FaqPage() {
  return (
    <>
      <Seo
        title="AI video questions answered | Twelve Frame Studio"
        description="Cost, timelines, who owns the video, and whether it will look AI-made. Straight answers about AI video production."
        path="/faq/"
        jsonLd={[
          {
            '@type': 'FAQPage',
            mainEntity: faqs.map((faq) => ({
              '@type': 'Question',
              name: faq.question,
              acceptedAnswer: {
                '@type': 'Answer',
                text: faq.answer,
              },
            })),
          },
        ]}
      />

      <PageHeader
title="Questions about AI video"
        intro="Cost, timelines, ownership and quality. If your question is not here, message us on WhatsApp and we will answer it."
        image="/media/mars-opposition.jpg"
      >
        <Button href={whatsappHref}>WhatsApp the studio</Button>
        <Button href="/pricing/" variant="outline">
          See pricing
        </Button>
      </PageHeader>

      <section className="border-t border-ink/10 px-6 pb-16 pt-10 sm:px-8 lg:px-0 lg:pb-24">
        <div className="lg:mx-auto lg:w-full lg:max-w-[90%] lg:px-10">
          <Reveal>
            <Accordion items={faqs} defaultOpen={0} headingLevel="h2" />
          </Reveal>

          <Reveal delay={100}>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Button href="/contact/">Still have a question?</Button>
              <Button href={whatsappHref} variant="outline">
                Message us on WhatsApp
              </Button>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBand
title="Tell us what you're making."
        body="A few lines about the product and the platform is enough. We will reply with an idea, a rough price and a timeline."
      />
    </>
  )
}
