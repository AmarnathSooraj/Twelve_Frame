import { ArrowUpRight } from 'lucide-react'
import Reveal from '../../components/Reveal'
import { Link } from '../../lib/router'

export default function WhyTwelve() {
  return (
    <section className="border-t border-ink/10 px-6 py-20 sm:px-8 sm:py-24 lg:px-0 lg:py-32">
      <div className="grid gap-14 lg:mx-auto lg:w-full lg:max-w-[90%] lg:grid-cols-12 lg:gap-16 lg:px-10">
        <div className="lg:col-span-5">
          <Reveal>
            <h2 className="mt-5 font-display text-[clamp(2.25rem,4vw,3.5rem)] font-medium leading-[1.02] tracking-[-0.05em] text-ink">
              Why &ldquo;Twelve Frame&rdquo;
            </h2>
          </Reveal>

          <Reveal delay={120}>
            <div className="mt-10 grid grid-cols-4 gap-1.5" aria-hidden="true">
              {Array.from({ length: 12 }).map((_, index) => (
                <div
                  key={index}
                  className={`relative aspect-[4/3] rounded-[3px] border ${index === 7
                      ? 'border-teal/50 bg-teal/15'
                      : 'border-ink/10 bg-ink/[0.03]'
                    }`}
                >
                  {index === 7 ? (
                    <span className="absolute bottom-1.5 left-1.5 h-px w-3 bg-teal/70" />
                  ) : null}
                </div>
              ))}
            </div>
            <p className="mt-4 font-mono text-xs uppercase tracking-[0.18em] text-ink/30">
              Twelve frames · Palo Alto, 1878
            </p>
          </Reveal>

          <Reveal delay={180}>
            <Link
              href="/about/"
              className="group mt-8 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-ink/60 transition-colors hover:text-teal"
            >
              <span className="link-draw">About the studio</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </Reveal>
        </div>

        <div className="lg:col-span-7">
          <Reveal delay={80}>
            <div className="max-w-2xl space-y-6 text-pretty text-sm leading-relaxed text-ink/65 sm:text-lg">
              <p>
                In 1878, Eadweard Muybridge lined up 12 cameras along a racetrack to photograph a
                galloping horse. Those 12 frames showed, for the first time, what a horse&rsquo;s
                legs really do at full gallop, and they were one of the first steps toward the
                movies.
              </p>
              <p>
                We use new tools, but the job is the same one: frame by frame, make something
                people want to watch.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
