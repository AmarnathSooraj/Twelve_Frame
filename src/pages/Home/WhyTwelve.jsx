import { ArrowUpRight } from 'lucide-react'
import Reveal from '../../components/Reveal'
import { Link } from '../../lib/router'
import { fontSize } from '../../lib/typography'

export default function WhyTwelve() {
  return (
   <section className="glass-section px-6 py-12 sm:px-8 sm:py-[60px] lg:px-0 lg:py-[72px]">
     <div className="lg:mx-auto lg:w-full lg:max-w-[90%] 2xl:max-w-[1440px] lg:px-10">
        <Reveal>
         <h2 className={`mt-2.5 sm:mt-4 font-display ${fontSize['3xl']} font-medium leading-[1.02] tracking-[-0.05em] text-ink`}>
            Why &ldquo;Twelve Frame&rdquo;
          </h2>
        </Reveal>

       <Reveal>
        <article className="glass-soft glass-hover mt-4 flex flex-col gap-4 rounded-2xl p-5 sm:flex-row sm:items-start sm:gap-8 sm:p-6">
          <figure className="w-full shrink-0 sm:w-64 lg:w-96">
            <img
              src="/media/twelveframe2.png"
              alt="Twelve frames of a galloping horse, after Eadweard Muybridge's 1878 sequence"
              width={1024}
              height={883}
              loading="lazy"
              decoding="async"
              className="aspect-[1024/883] w-full object-cover"
            />
            <figcaption className={`mt-2 font-mono ${fontSize.xs} uppercase leading-snug tracking-[0.12em] text-ink/30`}>
              Twelve frames · Palo Alto, 1878
            </figcaption>
          </figure>
          <div className={`min-w-0 flex-1 space-y-3 sm:space-y-4 text-pretty ${fontSize.sm} leading-relaxed text-ink/65 ${fontSize['sm:lg']}`}>
            <p>
              In 1878, Eadweard Muybridge lined up 12 cameras along a racetrack to photograph a
              galloping horse. Those 12 frames revealed what the eye couldn&rsquo;t catch and became
              one of the first steps toward the movies.
            </p>
            <p>
              We took our name from those frames. The tools have changed since 1878, but the work
              hasn&rsquo;t: decide what each frame needs to show, and make sure it shows it.
            </p>
            <Link
              href="/about/"
              className={`group inline-flex items-center gap-2 font-mono ${fontSize.xs} uppercase tracking-[0.16em] text-ink/60 transition-colors hover:text-teal`}
            >
              <span className="link-draw">About the studio</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </div>
        </article>
      </Reveal>
      </div>
    </section>
  )
}
