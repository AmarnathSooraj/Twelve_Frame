import { Check, X } from 'lucide-react'
import SectionHeading from '../../components/SectionHeading'
import Reveal from '../../components/Reveal'
import { fontSize } from '../../lib/typography'

const good = [
  'Product scenes, moods and settings you could not afford to film',
  'Ten versions of an ad for the price of one shoot',
  'Animated explainers and ads you want to test in many versions',
]

const notGood = [
  "A real person's exact face",
  'A long scene of people talking',
  'Footage that must be literally true, like a factory tour or testimonial',
]

export default function AIVideo() {
  return (
   <section className="glass-section border-t border-ink/10 px-6 py-12 sm:px-8 sm:py-[60px] lg:px-0 lg:py-[72px]">
     <div className="grid gap-5 sm:gap-8 lg:mx-auto lg:w-full lg:max-w-[90%] 2xl:max-w-[1440px] lg:grid-cols-12 lg:gap-10 lg:px-10">
        <div className="lg:col-span-5">
          <div>
            <SectionHeading
              title="Where AI video works, and where it doesn't"
              description="AI lets us show your product in places you couldn't afford to film, and make ten versions of an ad for the price of one shoot."
              tone="light"
            />
          </div>
          <Reveal>
           <p className={`mt-3 sm:mt-5 max-w-md ${fontSize.sm} leading-relaxed text-ink/55 ${fontSize['sm:lg']}`}>
              Every frame is checked by a person before it reaches you. Hands, text and logos are
              the things AI gets wrong most often, so we check those every time.
            </p>
          </Reveal>
        </div>

       <Reveal className="grid gap-3 sm:grid-cols-2 lg:col-span-7" stagger={0.08}>
          <div>
           <div className="glass-soft glass-hover h-full rounded-2xl p-5 sm:p-5">
             <div className="flex items-center gap-3">
                <span className="grid h-7 w-7 place-items-center rounded-full bg-teal/15 text-teal">
                  <Check className="h-3.5 w-3.5" />
                </span>
                <h3 className={`font-mono ${fontSize.xs} uppercase tracking-[0.2em] text-teal`}>
                  Good for
                </h3>
              </div>
             <ul className="mt-2.5 sm:mt-4 flex flex-col gap-4">
                {good.map((item) => (
                 <li key={item} className={`border-b border-ink/10 pb-4 ${fontSize.sm} leading-relaxed text-ink/75 last:border-0 last:pb-0`}>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div>
           <div className="glass-soft glass-hover h-full rounded-2xl p-5 sm:p-5">
             <div className="flex items-center gap-3">
                <span className="grid h-7 w-7 place-items-center rounded-full bg-orange/10 text-orange">
                  <X className="h-3.5 w-3.5" />
                </span>
                <h3 className={`font-mono ${fontSize.xs} uppercase tracking-[0.2em] text-orange/90`}>
                  Not the right tool
                </h3>
              </div>
             <ul className="mt-2.5 sm:mt-4 flex flex-col gap-4">
                {notGood.map((item) => (
                 <li key={item} className={`border-b border-ink/10 pb-4 ${fontSize.sm} leading-relaxed text-ink/60 last:border-0 last:pb-0`}>
                    {item}
                  </li>
                ))}
              </ul>
             <p className={`mt-2.5 sm:mt-4 ${fontSize.sm} leading-relaxed text-ink/45`}>
                If your project is one of these, we will tell you on the first call. Film it.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
