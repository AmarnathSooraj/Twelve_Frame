import Seo from '../components/Seo'
import PageHeader from '../components/PageHeader'
import Accordion from '../components/Accordion'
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
        reveal={false}
      >
        <Button href={whatsappHref}>WhatsApp the studio</Button>
        <Button href="/pricing/" variant="outline">
          See pricing
        </Button>
      </PageHeader>

     <section className="glass-section border-t border-ink/10 px-6 pb-14 pt-12 sm:px-8 sm:pb-16 lg:px-0 lg:pb-20">
       <div className="lg:mx-auto lg:w-full lg:max-w-[90%] 2xl:max-w-[1440px] lg:px-10">
          <Accordion items={faqs} defaultOpen={0} headingLevel="h2" />

         <div className="mt-4 sm:mt-6 flex flex-wrap items-center gap-4">
            <Button href="/contact/">Still have a question?</Button>
            <Button href={whatsappHref} variant="outline">
              Message us on WhatsApp
            </Button>
          </div>
        </div>
      </section>

      <CtaBand
        title="Tell us what you're making."
        body="A few lines about the product and the platform is enough. We will reply with an idea, a rough price and a timeline."
        reveal={false}
      />
    </>
  )
}
