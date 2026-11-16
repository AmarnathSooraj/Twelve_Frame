import { ArrowUpRight } from 'lucide-react'
import Reveal from './Reveal'
import { Link } from '../lib/router'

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
    <section className="border-t border-ink/10 px-6 py-14 sm:px-8 lg:px-0">
      <div className="mx-auto w-full lg:max-w-[90%] lg:px-10">
        <div className="grid gap-3 sm:grid-cols-3">
          {links.map((link, index) => (
            <Reveal key={link.href + link.label} delay={index * 60}>
              <Link
                href={link.href}
                className="group flex h-full flex-col justify-between gap-6 rounded-xl border border-ink/10 p-5 transition-colors hover:border-teal/40"
              >
                <span className="flex items-start justify-between gap-4">
                  <span className="font-display text-xl font-medium tracking-[-0.04em] text-ink">
                    {link.label}
                  </span>
                  <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-ink/40 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-teal" />
                </span>
                <span className="text-sm leading-relaxed text-ink/45">{link.note}</span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
