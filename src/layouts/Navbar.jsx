import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { Link, useRouter } from '../lib/router'
import Button from '../components/Button'
import { navLinks, site } from '../content/site'
import { fontSize } from '../lib/typography'

const desktopLinks = navLinks.filter((link) => link.label !== 'FAQ')

export default function Navbar() {
  const { path } = useRouter()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const overlayRef = useRef(null)
  const toggleRef = useRef(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const solid = scrolled && !open

  useEffect(() => {
    if (!open) return undefined

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setOpen(false)
        toggleRef.current?.focus({ preventScroll: true })
      }
    }

    const media = window.matchMedia('(min-width: 1024px)')
    const onChange = (event) => {
      if (event.matches) setOpen(false)
    }

    window.addEventListener('keydown', onKeyDown)
    media.addEventListener('change', onChange)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
      media.removeEventListener('change', onChange)
    }
  }, [open])

  useEffect(() => {
    if (!open) return undefined
    const timer = window.setTimeout(() => {
      overlayRef.current?.focus({ preventScroll: true })
    }, 300)
    return () => window.clearTimeout(timer)
  }, [open])

  const close = () => {
    setOpen(false)
    toggleRef.current?.focus({ preventScroll: true })
  }

  const isActive = (href) => {
    const clean = href.replace(/\/+$/, '')
    if (clean === '/services') return path.startsWith('/services')
    return path === clean
  }

  return (
    <>
     <header className="sticky top-0 z-50">
        <div
          aria-hidden="true"
         className={`pointer-events-none absolute inset-0 border-b transition-[translate,opacity,border-color,background-color] duration-500 ease-out ${solid ? 'translate-y-0 border-ink/[0.08] bg-primary/60 opacity-100 backdrop-blur-md backdrop-saturate-120' : '-translate-y-full border-transparent bg-transparent opacity-0'
            }`}
        />

       <div className="relative flex h-16 items-center justify-between gap-4 sm:gap-6 px-6 sm:px-8 lg:mx-auto lg:h-[72px] lg:w-full lg:px-10 2xl:max-w-[1440px]">
         <Link href="/" className="flex min-h-11 items-center gap-3" aria-label="Twelve Frame Studio home">
            <span className="flex flex-col">
              <span className={`font-mono ${fontSize.xs} uppercase leading-tight tracking-[0.18em] text-ink`}>
                Twelve Frame Studio
              </span>
             <span className={`mt-1 font-mono ${fontSize.xs} uppercase tracking-[0.22em] text-ink/35`}>
                AI video production
              </span>
            </span>
          </Link>

         <nav className="hidden min-w-0 items-center gap-4 sm:gap-5 lg:flex" aria-label="Main">
            {desktopLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
               className={`inline-flex min-h-11 items-center [-webkit-text-stroke:0.4px_currentColor] ${fontSize.sm} tracking-[0.08em] transition-colors duration-300 ${isActive(link.href) ? 'text-teal' : 'text-ink/55 hover:text-ink'
                  }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="hidden lg:block">
            <Button href={site.calendly} target="_blank" rel="noreferrer">
              Book a call
            </Button>
          </div>

          <button
            ref={toggleRef}
            type="button"
            onClick={() => (open ? close() : setOpen(true))}
            className={`-mr-2 glass grid h-11 w-11 place-items-center rounded-full transition-colors duration-300 lg:hidden ${open ? 'text-teal' : 'text-ink hover:text-teal'
              }`}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            <span aria-hidden="true" className="relative block h-2 w-[18px]">
              <span
               className={`absolute left-0 top-0 h-px w-full origin-center bg-current transition-transform duration-300 ease-out ${open ? 'translate-y-[3.5px] rotate-45' : ''
                  }`}
              />
              <span
                className={`absolute bottom-0 left-0 h-px w-full origin-center bg-current transition-transform duration-300 ease-out ${open ? '-translate-y-[3.5px] -rotate-45' : ''
                  }`}
              />
            </span>
          </button>
        </div>
      </header>

      <div
        id="mobile-menu"
        ref={overlayRef}
        tabIndex={-1}
        inert={!open}
        aria-hidden={!open}
        aria-label="Mobile menu"
        className={`fixed inset-0 z-40 overflow-y-auto bg-primary/80 backdrop-blur-md outline-none transition-opacity duration-300 lg:hidden ${open ? 'visible opacity-100' : 'invisible opacity-0'
          }`}
      >
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
         <span className="absolute -right-16 top-[16%] hidden h-48 w-48 rounded-full bg-teal/10 blur-[60px] sm:block" />
          <span className="absolute -left-16 bottom-[12%] hidden h-48 w-48 rounded-full bg-orange/5 blur-[60px] sm:block" />
          <span className={`text-stroke absolute -bottom-10 -right-6 select-none font-display ${fontSize['4xl']} font-medium leading-none opacity-30`}>
            12
          </span>
        </div>

       <div className="relative flex min-h-full flex-col px-6 pb-6 pt-24 sm:px-8 sm:pt-24 landscape:pt-14">
          <p className={`font-mono ${fontSize.xs} uppercase tracking-[0.3em] text-ink/35`}>
            Menu — Index
          </p>

         <nav className="flex flex-1 flex-col justify-center py-8" aria-label="Mobile">
            <ul className="border-y border-ink/10">
              {navLinks.map((link) => (
                <li key={link.href} className="border-b border-ink/10 last:border-b-0">
                  <Link
                    href={link.href}
                    onClick={close}
                   className="group flex min-h-11 items-baseline gap-4 py-3 sm:py-3 landscape:py-2"
                  >

                    <span
                     className={`font-display ${fontSize['2xl']} ${fontSize['sm:3xl']} ${fontSize['landscape:xl']} [-webkit-text-stroke:0.5px_currentColor] font-medium leading-[0.95] tracking-[0.01em] transition-colors duration-300 group-hover:text-teal ${isActive(link.href) ? 'text-teal' : 'text-ink'
                        }`}
                    >
                      {link.label}
                    </span>
                   <ArrowUpRight className="ml-auto h-5 w-5 self-center text-ink/25 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-teal" />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <Button href={site.calendly} target="_blank" rel="noreferrer" onClick={close} className="w-full">
              Book a call
            </Button>

           <div className="mt-2.5 sm:mt-4 flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t border-ink/10 pt-4">
              <p className={`font-mono ${fontSize.xs} uppercase tracking-[0.18em] text-ink/35`}>
                {site.city} · Working worldwide
              </p>
             <div className="flex items-center gap-4 sm:gap-5">
                {site.socials.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    onClick={close}
                   className={`inline-flex min-h-11 items-center font-mono ${fontSize.xs} uppercase tracking-[0.18em] text-ink/45 transition-colors hover:text-teal`}
                  >
                    {social.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
