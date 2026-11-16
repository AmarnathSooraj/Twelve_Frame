import SectionHeading from '../../components/SectionHeading'
import Reveal from '../../components/Reveal'
import { site } from '../../content/site'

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
    <section className="section-light border-t border-ink/10 px-6 py-20 sm:px-8 sm:py-24 lg:px-0 lg:py-32">
      <div className="grid gap-12 lg:mx-auto lg:w-full lg:max-w-[90%] lg:grid-cols-12 lg:gap-16 lg:px-10">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-32">
            <Reveal>
              <SectionHeading
title="How a project works"
                description="Four steps, with an approval before anything expensive happens."
                tone="light"
              />
            </Reveal>
          </div>
        </div>

        <div className="lg:col-span-8">
          <ol className="border-t border-ink/15">
            {steps.map((step, index) => (
              <Reveal key={step.title} delay={index * 70}>
                <li className="grid gap-4 border-b border-ink/10 py-7 sm:grid-cols-12 sm:gap-8 sm:py-8">
                  <div className="sm:col-span-4">
                    <span className="font-mono text-xs uppercase tracking-[0.22em] text-teal/70">
                      
                    </span>
                    <h3 className="mt-2 font-display text-2xl font-medium tracking-[-0.04em] text-ink">
                      {step.title}
                    </h3>
                  </div>
                  <p className="text-sm leading-relaxed text-ink/65 sm:col-span-8">{step.body}</p>
                </li>
              </Reveal>
            ))}
          </ol>

          <Reveal delay={140}>
            <p className="mt-8 max-w-xl text-sm leading-relaxed text-ink/50">
              You see and approve the look before any video is made, so there are no surprises at
              the end.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
