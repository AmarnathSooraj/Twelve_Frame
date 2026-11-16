import Seo from '../components/Seo'
import PageHeader from '../components/PageHeader'
import Reveal from '../components/Reveal'
import { site } from '../content/site'

const terms = [
  {
    title: 'Quotes and scope',
    body: 'Every project is quoted in writing. The quote covers the deliverables, length, number of versions and turnaround listed in it. Anything outside that scope is quoted separately before work starts.',
  },
  {
    title: 'Payment',
    body: 'Projects are paid 50% to start and 50% on approval of the final cut, unless the quote says otherwise. Monthly retainers are billed in advance. Prices exclude GST.',
  },
  {
    title: 'Changes',
    body: 'Every project includes two rounds of changes. A change means adjusting what we agreed: text, colour, timing or a different ending. A new idea after the script is approved is a new piece of work and will be quoted before it begins.',
  },
  {
    title: 'Cancellation',
    body: 'If you cancel after the script is approved, the first 50% is not refunded, because the work has started. If we cannot deliver the agreed work, we will refund the unused part of the payment.',
  },
  {
    title: 'Your materials',
    body: 'You confirm that you have the rights to any product photos, logos, footage, fonts or other material you send us, and that we may use them to make your video.',
  },
  {
    title: 'Ownership',
    body: 'On full payment, we transfer to you whatever rights we hold in the final video and script. We do not reuse your footage or product images for other clients. AI-generated material may not be copyrightable in every jurisdiction; if you plan to register a trademark or copyright, take legal advice.',
  },
  {
    title: 'Third-party tools and platforms',
    body: 'We use third-party AI tools whose terms allow commercial use. We are not responsible for changes to those tools or for how a platform such as Meta, YouTube or Google treats your video once it is published.',
  },
  {
    title: 'Results',
    body: 'We do not guarantee views, clicks, sales or any other campaign result. We make the video to the agreed brief and deliver it ready to publish.',
  },
  {
    title: 'Confidentiality',
    body: 'We keep client material and campaign details confidential. For agency work we sign an NDA before anything is shared, and we do not contact your clients directly.',
  },
  {
    title: 'Governing law',
    body: 'These terms are governed by the laws of India, and the courts of Pune, Maharashtra have jurisdiction.',
  },
]

export default function TermsPage() {
  return (
    <>
      <Seo
        title="Terms | Twelve Frame Studio"
        description="Terms for AI video production projects with Twelve Frame Studio: quotes, payment, changes, ownership and confidentiality."
        path="/terms/"
      />

      <PageHeader
        index="Legal"
title="Terms of business"
        intro="The short version of how projects, payment and ownership work."
        image="/media/mars-opposition.jpg"
      />

      <section className="border-t border-ink/10 px-6 pb-20 pt-10 sm:px-8 lg:px-0">
        <div className="lg:mx-auto lg:w-full lg:max-w-[90%] lg:px-10">
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-ink/35">
              Last updated: November 2026
            </p>
          </Reveal>

          <div className="mt-8 border-t border-ink/15">
            {terms.map((term, index) => (
              <Reveal key={term.title} delay={index * 40}>
                <div className="grid gap-2 border-b border-ink/10 py-6 sm:grid-cols-12 sm:gap-8">
                  <h2 className="font-display text-xl font-medium tracking-[-0.035em] text-ink sm:col-span-4">
                    {term.title}
                  </h2>
                  <p className="text-sm leading-relaxed text-ink/60 sm:col-span-8">{term.body}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={120}>
            <p className="mt-8 text-sm leading-relaxed text-ink/45">
              Questions about a project? Email{' '}
              <a href={`mailto:${site.email}`} className="text-ink/75 underline decoration-ink/20 underline-offset-4 hover:text-teal">
                {site.displayEmail}
              </a>
              . {site.name} is a brand of {site.legalName}.
            </p>
          </Reveal>
        </div>
      </section>
    </>
  )
}
