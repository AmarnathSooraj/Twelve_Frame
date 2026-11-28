import { ArrowUpRight } from 'lucide-react'
import SectionHeading from '../../components/SectionHeading'
import Accordion from '../../components/Accordion'
import { Link } from '../../lib/router'
import { homeFaqs } from '../../content/faqs'
import { fontSize } from '../../lib/typography'

export default function FAQ() {
  return (
    <section
      id="faq"
     className="glass-section scroll-mt-24 border-t border-ink/10 px-6 py-12 sm:px-8 sm:py-[60px] lg:px-0 lg:py-[72px]"
    >
     <div className="grid gap-5 sm:gap-8 lg:mx-auto lg:w-full lg:max-w-[90%] 2xl:max-w-[1440px] lg:grid-cols-12 lg:gap-10 lg:px-10">
        <div className="lg:col-span-4">
          <SectionHeading
            title="Common questions"
            description="The three we get asked before every project."
            tone="light"
            reveal={false}
          />

          <Link
            href="/faq/"
           className={`group mt-2.5 sm:mt-4 inline-flex items-center gap-3 font-mono ${fontSize.xs} uppercase tracking-[0.16em] text-ink/70 transition-colors hover:text-teal`}
          >
            <span className="link-draw">All questions</span>
           <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </div>

        <div className="lg:col-span-8">
          <Accordion items={homeFaqs} defaultOpen={0} />
        </div>
      </div>
    </section>
  )
}
