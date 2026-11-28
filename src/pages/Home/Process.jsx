import SectionHeading from '../../components/SectionHeading'
import Reveal from '../../components/Reveal'
import { site } from '../../content/site'
import { fontSize } from '../../lib/typography'

const steps = [
  {
    title: 'Brief',
    body: 'A 20-minute call or a short form. You tell us the product, the audience and where the video will run.',
  },
  {
    title: 'Script and look',
    body: `Within ${site.facts.scriptDays} days you get a script and a set of still frames showing the style. Nothing gets animated until you approve these.`,
  },
  {
    title: 'First cut',
    body: 'We make the video and send a watchable draft. You mark changes with timestamps.',
  },
  {
    title: 'Final files',
    body: 'You get the finished video in every format you need, with subtitles if you want them.',
  },
]

export default function Process() {
  return (
    <section className="section-light border-t border-ink/10 px-6 py-12 sm:px-8 sm:py-[60px] lg:px-0 lg:py-[72px]">
      <div className="lg:mx-auto lg:w-full lg:max-w-[90%] 2xl:max-w-[1440px] lg:px-10">
        <div>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              title="How a project works"
              description="Four steps, with an approval before anything expensive happens."
              tone="light"
            />
          </div>
        </div>

        <Reveal as="ol" className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5" stagger={0.08}>
          {steps.map((step, index) => (
            <li key={step.title} className="h-full">
              <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-ink/10 bg-ground/25 p-5 transition-colors duration-300 hover:border-teal/30 hover:bg-teal/[0.04] sm:p-5">
                <div className="flex items-start justify-between gap-3">
                  <span
                    className={`font-display ${fontSize['3xl']} font-medium leading-none tracking-[-0.06em] text-teal/25 transition-colors duration-300 group-hover:text-teal/45`}
                    aria-hidden="true"
                  >
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>

                <div className="mt-4 h-px w-full bg-ink/10" aria-hidden="true" />

                <h3 className={`mt-4 font-display ${fontSize.xl} font-medium tracking-[-0.04em] text-ink`}>
                  {step.title}
                </h3>
                <p className={`mt-3 ${fontSize.sm} leading-relaxed text-ink/60`}>
                  {step.body}
                </p>
              </article>
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
