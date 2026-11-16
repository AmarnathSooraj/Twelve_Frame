import Seo from '../components/Seo'
import PageHeader from '../components/PageHeader'
import Reveal from '../components/Reveal'
import { site } from '../content/site'

export default function PrivacyPage() {
  return (
    <>
      <Seo
        title="Privacy policy | Twelve Frame Studio"
        description="How Twelve Frame Studio collects, uses and protects the personal data you send through this website."
        path="/privacy/"
      />

      <PageHeader
        index="Legal"
title="Privacy policy"
        intro="How we handle the details you send us through this site."
        image="/media/mars-opposition.jpg"
      />

      <section className="border-t border-ink/10 px-6 pb-20 pt-10 sm:px-8 lg:px-0">
        <div className="space-y-8 text-sm leading-relaxed text-ink/65 lg:mx-auto lg:w-full lg:max-w-[90%] lg:px-10">
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-ink/35">
              Last updated: November 2026
            </p>
          </Reveal>

          <Reveal delay={60}>
            <div className="space-y-3">
              <h2 className="font-display text-2xl font-medium tracking-[-0.04em] text-ink">
                Who we are
              </h2>
              <p>
                {site.name} is a brand of {site.legalName}, based in {site.city}, India. For
                questions about this policy or your data, email{' '}
                <a href={`mailto:${site.email}`} className="text-ink underline decoration-ink/20 underline-offset-4 hover:text-teal">
                  {site.displayEmail}
                </a>
                .
              </p>
            </div>
          </Reveal>

          <Reveal delay={80}>
            <div className="space-y-3">
              <h2 className="font-display text-2xl font-medium tracking-[-0.04em] text-ink">
                What we collect
              </h2>
              <p>
                When you use the contact form, we collect the name, email address, company name,
                project type and brief you choose to send. If you email or message us on WhatsApp,
                we receive whatever you include in that message. We do not ask for payment details
                through this website.
              </p>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="space-y-3">
              <h2 className="font-display text-2xl font-medium tracking-[-0.04em] text-ink">
                Why we use it
              </h2>
              <p>
                We use your details only to reply to your enquiry, prepare a quote and manage a
                project if you become a client. If you ask us to, we may also send updates about a
                project. We do not sell personal data.
              </p>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="space-y-3">
              <h2 className="font-display text-2xl font-medium tracking-[-0.04em] text-ink">
                Analytics
              </h2>
              <p>
                We use privacy-conscious analytics to count visits, form submissions and WhatsApp or
                call clicks. These tools may set cookies or use similar identifiers. You can block
                cookies in your browser settings; the site will still work.
              </p>
            </div>
          </Reveal>

          <Reveal delay={140}>
            <div className="space-y-3">
              <h2 className="font-display text-2xl font-medium tracking-[-0.04em] text-ink">
                How long we keep it
              </h2>
              <p>
                We keep enquiry messages for as long as needed to answer them and, if a project
                starts, for the period required for tax and contract records. If you ask us to
                delete your enquiry, we will do so unless we are required to keep it by law.
              </p>
            </div>
          </Reveal>

          <Reveal delay={160}>
            <div className="space-y-3">
              <h2 className="font-display text-2xl font-medium tracking-[-0.04em] text-ink">
                Your rights
              </h2>
              <p>
                Under India&rsquo;s Digital Personal Data Protection Act 2023, you can ask to
                access, correct or erase the personal data we hold about you, and you can withdraw
                consent to us using it. Email us and we will respond within a reasonable time. If
                you are not satisfied, you can raise the matter with the Data Protection Board of
                India.
              </p>
            </div>
          </Reveal>

          <Reveal delay={180}>
            <div className="space-y-3">
              <h2 className="font-display text-2xl font-medium tracking-[-0.04em] text-ink">
                Sharing
              </h2>
              <p>
                We share data only with service providers who help us run the studio and this site,
                such as email and hosting providers, and only as needed to provide the service. We
                may also disclose data where the law requires it.
              </p>
            </div>
          </Reveal>

          <Reveal delay={200}>
            <div className="space-y-3">
              <h2 className="font-display text-2xl font-medium tracking-[-0.04em] text-ink">
                Changes
              </h2>
              <p>
                If this policy changes, we will update the date at the top of this page. Please
                check back before sending new personal data.
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
