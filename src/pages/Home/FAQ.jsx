import { ArrowUpRight } from 'lucide-react'
import SectionHeading from '../../components/SectionHeading'
import Reveal from '../../components/Reveal'
import Accordion from '../../components/Accordion'
import { Link } from '../../lib/router'
import { homeFaqs } from '../../content/faqs'

export default function FAQ() {
  return (
    <section
      id="faq"
      className="section-light scroll-mt-24 border-t border-ink/10 px-6 py-20 sm:px-8 sm:py-24 lg:px-0 lg:py-32"
    >
      <div className="grid gap-12 lg:mx-auto lg:w-full lg:max-w-[90%] lg:grid-cols-12 lg:gap-16 lg:px-10">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-32">
            <Reveal>
              <SectionHeading
title="Common questions"
                description="The three we get asked before every project."
                tone="light"
              />
            </Reveal>

            <Reveal delay={120}>
              <Link
                href="/faq/"
                className="group mt-6 inline-flex items-center gap-3 font-mono text-xs uppercase tracking-[0.16em] text-ink/70 transition-colors hover:text-teal"
              >
                <span className="link-draw">All questions</span>
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            </Reveal>
          </div>
        </div>

        <div className="lg:col-span-8">
          <Reveal delay={80}>
            <Accordion items={homeFaqs} defaultOpen={0} />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
