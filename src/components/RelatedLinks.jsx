import { ArrowUpRight } from 'lucide-react'
import Reveal from './Reveal'
import { Link } from '../lib/router'
import { fontSize } from '../lib/typography'

const related = [
  { label: 'Pricing', href: '/pricing/', note: 'Every package and what it includes' },
  { label: 'FAQ', href: '/faq/', note: 'Cost, timelines, ownership and quality' },
  { label: 'Works', href: '/work/', note: 'Client projects and concept pieces' },
]

export default function RelatedLinks({ workHref = '/work/' } = {}) {
  const links = related.map((item) =>
    item.href === '/work/' ? { ...item, href: workHref } : item,
  )

  return (
   <section className="border-t border-ink/10 px-6 py-12 sm:px-8 sm:py-[60px] lg:px-0 lg:py-[72px]">
     <div className="mx-auto w-full lg:max-w-[90%] 2xl:max-w-[1440px] lg:px-10">
       <Reveal className="grid gap-3 sm:grid-cols-3" stagger={0.08}>
          {links.map((link) => (
            <div key={link.href + link.label}>
              <Link
                href={link.href}
               className="group flex h-full flex-col justify-between gap-6 rounded-xl border border-ink/10 p-4 transition-colors hover:border-teal/40"
              >
               <span className="flex items-start justify-between gap-4">
                  <span className={`font-display ${fontSize.xl} font-medium tracking-[-0.04em] text-ink`}>
                    {link.label}
                  </span>
                 <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-ink/40 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-teal" />
                </span>
                <span className={`${fontSize.sm} leading-relaxed text-ink/45`}>{link.note}</span>
              </Link>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
