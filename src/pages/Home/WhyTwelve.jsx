import { ArrowUpRight } from 'lucide-react'
import Reveal from '../../components/Reveal'
import { Link } from '../../lib/router'
import { fontSize } from '../../lib/typography'

export default function WhyTwelve() {
  return (
   <section className="border-t border-ink/10 px-6 py-12 sm:px-8 sm:py-[60px] lg:px-0 lg:py-[72px]">
     <div className="lg:mx-auto lg:w-full lg:max-w-[90%] 2xl:max-w-[1440px] lg:px-10">
        <Reveal>
         <h2 className={`mt-4 font-display ${fontSize['3xl']} font-medium leading-[1.02] tracking-[-0.05em] text-ink`}>
            Why &ldquo;Twelve Frame&rdquo;
          </h2>
        </Reveal>

       <div className="mt-6 grid gap-8 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-5">
            <img
              src="/media/twelveframe2.png"
              alt="Twelve frames of a galloping horse, after Eadweard Muybridge's 1878 sequence"
              loading="lazy"
              decoding="async"
              className="h-auto w-full max-w-[13rem] sm:max-w-[15rem]"
            />
           <p className={`mt-4 font-mono ${fontSize.xs} uppercase tracking-[0.18em] text-ink/30`}>
              Twelve frames · Palo Alto, 1878
            </p>

            <Link
              href="/about/"
             className={`group mt-5 inline-flex items-center gap-2 font-mono ${fontSize.xs} uppercase tracking-[0.16em] text-ink/60 transition-colors hover:text-teal`}
            >
              <span className="link-draw">About the studio</span>
             <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </Reveal>

          <Reveal className="lg:col-span-7">
           <div className={`max-w-2xl space-y-4 text-pretty ${fontSize.sm} leading-relaxed text-ink/65 ${fontSize['sm:lg']}`}>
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
