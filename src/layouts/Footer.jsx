import { ArrowUpRight } from 'lucide-react'
import { Link } from '../lib/router'
import { legalLinks, site } from '../content/site'
import { fontSize } from '../lib/typography'

const columns = [
  {
    title: 'Studio',
    links: [
      { label: 'Services', href: '/services/' },
      { label: 'Works', href: '/work/' },
      { label: 'Pricing', href: '/pricing/' },
      { label: 'About', href: '/about/' },
    ],
  },
  {
    title: 'More',
    links: [
      { label: 'FAQ', href: '/faq/' },
      { label: 'For agencies', href: '/for-agencies/' },
      { label: 'Contact', href: '/contact/' },
    ],
  },
]

export default function Footer() {
  return (
   <footer className="relative overflow-hidden border-t border-ink/10 px-6 pt-10 sm:px-8 sm:pt-12 lg:mx-auto lg:w-full lg:max-w-[90%] 2xl:max-w-[1440px] lg:px-10 lg:pt-14">
     <div className="relative grid gap-8 lg:grid-cols-12 lg:gap-6">
        <div className="lg:col-span-5">
         <Link href="/" className="flex min-h-11 items-center gap-3" aria-label="Twelve Frame Studio home">
            <span className={`font-mono ${fontSize.xs} uppercase leading-tight tracking-[0.18em] text-ink`}>
              Twelve Frame Studio
            </span>
          </Link>

         <p className={`mt-3 max-w-xs ${fontSize.base} leading-relaxed text-ink/45`}>
            AI video production for marketing teams.
          </p>

          <a
            href={`mailto:${site.email}`}
           className={`group mt-4 inline-flex items-center gap-2 font-mono ${fontSize.lg} tracking-[0.02em] text-ink transition-colors hover:text-teal`}
          >
            <span className="link-draw">{site.displayEmail}</span>
           <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>

         <p className={`mt-3 font-mono ${fontSize.xs} uppercase tracking-[0.14em] text-ink/45`}>
            WhatsApp: {site.whatsapp}
          </p>
        </div>

       <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:col-span-7">
          {columns.map((column) => (
            <div key={column.title}>
              <h2 className={`font-mono ${fontSize.xs} uppercase tracking-[0.2em] text-ink/30`}>
                {column.title}
              </h2>
             <ul className="mt-2 flex flex-col">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                     className={`group inline-flex min-h-11 items-center gap-2 ${fontSize.base} text-ink/55 transition-colors hover:text-ink`}
                    >
                      {link.label}
                     <ArrowUpRight className="h-3 w-3 opacity-0 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h2 className={`font-mono ${fontSize.xs} uppercase tracking-[0.2em] text-ink/30`}>
              Elsewhere
            </h2>
           <ul className="mt-2 flex flex-col">
              {site.socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                   className={`group inline-flex min-h-11 items-center gap-2 ${fontSize.base} text-ink/55 transition-colors hover:text-ink`}
                  >
                    {social.label}
                   <ArrowUpRight className="h-3 w-3 opacity-0 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="sm:col-span-1">
            <h2 className={`font-mono ${fontSize.xs} uppercase tracking-[0.2em] text-ink/30`}>
              Based in
            </h2>
           <p className={`mt-3 ${fontSize.sm} leading-relaxed text-ink/55`}>
              {site.city}, India
              <br />
              Working with clients everywhere
            </p>
          </div>
        </div>
      </div>

     <div className="relative mt-10 select-none sm:mt-10" aria-hidden="true">
       <p className={`whitespace-nowrap text-center font-display ${fontSize['2xl']} ${fontSize['sm:3xl']} ${fontSize['lg:4xl']} font-medium uppercase leading-[0.8] tracking-[-0.06em] text-ink/[0.07] md:text-left`}>
          Twelve <span className="text-stroke-teal opacity-70">Frame</span>
        </p>
      </div>

     <div className="relative mt-4 flex flex-col gap-4 border-t border-ink/10 py-4 md:mt-6">
       <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className={`text-center font-mono ${fontSize.xs} uppercase tracking-[0.14em] text-ink/30 md:text-left`}>
            © {new Date().getFullYear()} {site.legalName}. All rights reserved.
          </p>
         <div className={`flex flex-wrap items-center justify-center gap-3 font-mono ${fontSize.xs} uppercase tracking-[0.16em] text-ink/35 sm:justify-end`}>
            {legalLinks.map((link) => (
             <Link key={link.href} href={link.href} className="inline-flex min-h-11 items-center transition-colors hover:text-teal">
                {link.label}
              </Link>
            ))}
          </div>
        </div>
        <p className={`text-center font-mono ${fontSize.xs} leading-relaxed tracking-[0.08em] text-ink/25 md:text-left`}>
          Twelve Frame Studio is a brand of {site.legalName}. GSTIN {site.gstin}.
        </p>
      </div>
    </footer>
  )
}
