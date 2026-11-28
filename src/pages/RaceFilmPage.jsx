import { ArrowUpRight } from 'lucide-react'
import Seo from '../components/Seo'
import PageHeader from '../components/PageHeader'
import CtaBand from '../components/CtaBand'
import CaseStudyVideo from '../components/CaseStudyVideo'
import { Link } from '../lib/router'
import { site } from '../content/site'
import { fontSize } from '../lib/typography'

const facts = [
  { label: 'Client', value: '[CLIENT]' },
  { label: 'Type', value: 'Race-day film' },
  { label: 'Length', value: '30 s + social cuts' },
  { label: 'Made in', value: '[X] working days' },
]

function Block({ title, children }) {
  return (
    <div>
     <section className="glass-section border-t border-ink/10 pt-8 sm:pt-10 lg:pt-12">
        <h2 className={`font-display ${fontSize['2xl']} font-medium leading-tight tracking-[-0.04em] text-ink`}>
          {title}
        </h2>
       <div className={`mx-auto mt-2.5 sm:mt-4 max-w-6xl space-y-2.5 sm:space-y-3 text-pretty ${fontSize.sm} leading-relaxed text-ink/65 ${fontSize['sm:lg']}`}>
          {children}
        </div>
      </section>
    </div>
  )
}

export default function RaceFilmPage() {
  return (
    <>
      <Seo
        title="[CLIENT]: an AI race film | Twelve Frame Studio"
        description="An AI motorsport video for [CLIENT]: a 30-second race film about speed, made without real team liveries, driver likenesses or race marks."
        path="/work/race-film/"
        image="/media/zeropath.jpg"
        type="article"
        jsonLd={[
          {
            '@type': 'VideoObject',
            name: 'Race day: an AI motorsport film',
            description:
              'A 30-second race-day film made with AI and checked frame by frame.',
            thumbnailUrl: `${site.url}/media/zeropath.jpg`,
            uploadDate: '2026-10-15',
          },
        ]}
      />

      <PageHeader
title="[CLIENT]: a 30-second race-day film"
        intro="A race film built to make speed feel physical in 30 seconds, without using real team liveries, driver likenesses or race marks."
        image="/media/zeropath.jpg"
      />

     <section className="glass-section px-6 pb-12 sm:px-8 sm:pb-14 lg:px-0 lg:pb-16">
       <div className="mx-auto grid w-full gap-4 sm:gap-6 border-y border-ink/10 py-5 sm:grid-cols-4 sm:py-6 lg:max-w-[90%] 2xl:max-w-[1440px] lg:px-10">
          {facts.map((fact) => (
            <div key={fact.label}>
              <p className={`font-mono ${fontSize.xs} uppercase tracking-[0.2em] text-ink/35`}>
                {fact.label}
              </p>
             <p className={`mt-2 ${fontSize.base} text-ink/80`}>{fact.value}</p>
            </div>
          ))}
        </div>
      </section>

     <div className="px-6 pb-14 pt-12 sm:px-8 sm:pb-16 lg:px-0 lg:pb-20">
       <div className="mx-auto w-full space-y-12 sm:space-y-14 lg:space-y-16 lg:max-w-[90%] 2xl:max-w-[1440px] lg:px-10">
          <div>
            <CaseStudyVideo
              src="/media/Zeropath_V3_0208.mp4"
              poster="/media/zeropath.jpg"
              label="Race day · Motorsport film · 30 s"
            />
          </div>

          <Block title="The brief">
            <p>
              [Who it was for and what they needed: the team, sponsor or event, where the film was
              going to run, and what it had to do. If this was our own piece rather than a client
              project, say so plainly here.]
            </p>
          </Block>

          <Block title="How we made it">
            <p>
              Fast motion is one of the hardest things for AI video: cars change shape, wheels stop
              turning, backgrounds smear. We built the film around short, controlled bursts of
              movement, then cut between angles before the model had time to drift. Every frame was
              checked for wheel rotation, body lines and reflections. Where a shot could not hold
              together, we changed the angle rather than passing it to the client.
            </p>
          </Block>

          <Block title="What we made">
            <p>A 30-second film, plus a 15-second cut and vertical versions for social.</p>
          </Block>

          <Block title="How long it took">
            <p>[X] working days from brief to final files.</p>
          </Block>

          <Block title="What happened">
            <p>
              [Views, shares or a client result, if it is real. Leave this out if there is nothing
              measured to share. Never estimate a result.]
            </p>
          </Block>

          <Block title="From the client">
            <p>
              [A line from the client, with their name and role, only if they wrote it or approved
              it word for word.]
            </p>
          </Block>

          <div>
           <div className="flex flex-wrap items-center justify-between gap-4 border-t border-ink/10 pt-8 sm:pt-10 lg:pt-12">
              <Link
                href="/work/"
               className={`group inline-flex items-center gap-2 font-mono ${fontSize.xs} uppercase tracking-[0.16em] text-ink/60 transition-colors hover:text-teal`}
              >
                <span className="link-draw">All works</span>
               <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
              <Link
                href="/work/dinosaur-film/"
               className={`group inline-flex items-center gap-2 font-mono ${fontSize.xs} uppercase tracking-[0.16em] text-ink/60 transition-colors hover:text-teal`}
              >
                <span className="link-draw">Next: the dinosaur film</span>
               <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      <CtaBand
title="Have a fast product to show?"
        body="Tell us what moves and where the video will run. We will tell you which shots AI can carry and which need a camera."
      />
    </>
  )
}
