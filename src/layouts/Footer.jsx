import { ArrowUp, ArrowUpRight, MapPin } from 'lucide-react'
import { Link } from '../lib/router'
import { legalLinks, site } from '../content/site'
import { fontSize } from '../lib/typography'

const columns = [
  {
    title: 'Explore',
    links: [
      { label: 'Services', href: '/services/' },
      { label: 'Work', href: '/work/' },
      { label: 'Pricing', href: '/pricing/' },
      { label: 'About', href: '/about/' },
      { label: 'FAQ', href: '/faq/' },
    ],
  },
  {
    title: 'More',
    links: [
      { label: 'For agencies', href: '/for-agencies/' },
      { label: 'Contact', href: '/contact/' },
      ...site.socials.map((social) => ({
        label: social.label,
        href: social.href,
        external: true,
      })),
    ],
  },
]

const hasWhatsapp = site.whatsapp && !site.whatsapp.includes('[')
const hasGstin = site.gstin && !site.gstin.includes('[')

function FooterLink({ href, children, external = false }) {
  const className = `block py-1.5 ${fontSize.sm} text-ink/55 transition-colors hover:text-ink`

  if (external) {
    return (
      <a href={href} target="_blank" rel="noreferrer" className={className}>
        {children}
      </a>
    )
  }

  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  )
}

export default function Footer() {
  return (
    <footer className="glass-section px-6 py-12 sm:px-8 lg:px-10 lg:py-16">
      <div className="mx-auto w-full max-w-[1440px]">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-start lg:gap-16">
          <div className="max-w-sm">
            <Link
              href="/"
              className="inline-flex items-center"
              aria-label="Twelve Frame Studio home"
            >
              <img
                src="/media/twelveframe-logo-horizontal-on-dark.png"
                alt=""
                width={2400}
                height={470}
                className="h-12 w-auto sm:h-[52px]"
              />
            </Link>

            <p className={`mt-4 max-w-xs text-pretty ${fontSize.sm} ${fontSize['sm:base']} leading-relaxed text-ink/55`}>
              AI video production for marketing teams. Ads, product videos, reels and explainers,
              checked frame by frame.
            </p>

            <a
              href={`mailto:${site.email}`}
              className={`mt-5 inline-flex items-center gap-2 ${fontSize.sm} ${fontSize['sm:base']} text-ink/70 transition-colors hover:text-ink`}
            >
              <span className="link-draw">{site.displayEmail}</span>
              <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
            </a>

            <p className={`mt-4 flex items-center gap-2 font-mono ${fontSize.xs} uppercase tracking-[0.12em] text-ink/40`}>
              <MapPin className="h-3.5 w-3.5 shrink-0" />
              {site.city}, India
            </p>
            {hasWhatsapp ? (
              <p className={`mt-2 font-mono ${fontSize.xs} uppercase tracking-[0.12em] text-ink/40`}>
                WhatsApp: {site.whatsapp}
              </p>
            ) : null}
          </div>

          <div className="grid grid-cols-2 gap-10 sm:gap-16 lg:min-w-[320px]">
            {columns.map((column) => (
              <section key={column.title}>
                <h2 className={`font-mono ${fontSize.xs} uppercase tracking-[0.16em] text-ink/40`}>
                  {column.title}
                </h2>
                <ul className="mt-4">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <FooterLink href={link.href} external={link.external}>
                        {link.label}
                      </FooterLink>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-ink/[0.08] pt-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink/40 sm:text-xs">
              © {new Date().getFullYear()} {site.legalName}. All rights reserved.
            </p>
            {hasGstin ? (
              <p className="mt-1.5 font-mono text-[11px] tracking-[0.08em] text-ink/30 sm:text-xs">
                GSTIN {site.gstin}
              </p>
            ) : null}
          </div>

          <div className="flex items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.12em] text-ink/40 sm:justify-end sm:gap-6 sm:text-xs">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              {legalLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="inline-flex min-h-6 items-center transition-colors hover:text-ink"
                >
                  {link.label}
                </Link>
              ))}
            </div>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="group inline-flex min-h-6 shrink-0 items-center gap-2 transition-colors hover:text-ink"
              aria-label="Back to top"
            >
              Back to top
              <ArrowUp className="h-3.5 w-3.5 shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}
