import Reveal from '../../components/Reveal'
import { site } from '../../content/site'

const facts = [
  { value: `${site.facts.turnaround} days`, label: 'from approved script to final files' },
  { value: `₹${site.facts.adPrice}`, label: 'starting price for a 15-second ad' },
  { value: '3 formats', label: 'every video delivered in 16:9, 1:1 and 9:16' },
  { value: '2 rounds', label: 'of changes included in every project' },
]

export default function Facts() {
  return (
    <section className="border-t border-ink/10 px-6 py-14 sm:px-8 sm:py-16 lg:px-0">
      <div className="lg:mx-auto lg:w-full lg:max-w-[90%] lg:px-10">
        <div className="flex items-center justify-between">
          {facts.map((fact, index) => (
            <Reveal key={fact.label} delay={index * 80}>
              <p className="font-display text-[clamp(1.6rem,2.9vw,2.5rem)] font-medium leading-none tracking-[-0.05em] text-ink">
                {fact.value}
              </p>
              <p className="mt-3 max-w-[16rem] text-sm leading-relaxed text-ink/50">{fact.label}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
