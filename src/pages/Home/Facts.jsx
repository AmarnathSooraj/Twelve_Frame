import { site } from '../../content/site'
import Reveal from '../../components/Reveal'
import { fontSize } from '../../lib/typography'

const facts = [
  { value: `${site.facts.turnaround} days`, label: 'from approved script to final files' },
  { value: `₹${site.facts.adPrice}`, label: 'starting price for a 15-second ad' },
  { value: '3 formats', label: 'every video delivered in 16:9, 1:1 and 9:16' },
  { value: '2 rounds', label: 'of changes included in every project' },
]

export default function Facts() {
  return (
   <section className="glass-section border-t border-ink/10 px-6 py-12 sm:px-8 sm:py-[60px] lg:px-0 lg:py-[72px]">
     <div className="lg:mx-auto lg:w-full lg:max-w-[90%] 2xl:max-w-[1440px] lg:px-10">
        <Reveal className="flex items-center justify-between" stagger={0.08}>
          {facts.map((fact) => (
            <div key={fact.label}>
              <p className={`font-display ${fontSize['2xl']} font-medium leading-none tracking-[-0.05em] text-ink`}>
                {fact.value}
              </p>
             <p className={`mt-3 max-w-[16rem] ${fontSize.sm} leading-relaxed text-ink/50`}>{fact.label}</p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
