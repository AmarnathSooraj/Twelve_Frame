import { ArrowUpRight } from 'lucide-react'
import Seo from '../components/Seo'
import PageHeader from '../components/PageHeader'
import CtaBand from '../components/CtaBand'
import CaseStudyVideo from '../components/CaseStudyVideo'
import { Link } from '../lib/router'
import { site } from '../content/site'
import { fontSize } from '../lib/typography'

const facts = [
  { label: 'Client', value: '[SOLAR CLIENT]' },
  { label: 'Type', value: 'Brand film' },
  { label: 'Length', value: '45 s + cut-downs' },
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

export default function DinosaurFilmPage() {
  return (
    <>
      <Seo
        title="A dinosaur film for a small solar business | Twelve Frame"
        description="How a small solar company in [TOWN], Tamil Nadu got a brand film with dinosaurs: AI video for small businesses, made in [X] days on a small budget."
        path="/work/dinosaur-film/"
        image="/media/mars-opposition.jpg"
        type="article"
        jsonLd={[
          {
            '@type': 'VideoObject',
            name: 'The dinosaur film for a solar business',
            description:
              'A brand film with dinosaurs, made with AI for a small solar business in Tamil Nadu.',
            thumbnailUrl: `${site.url}/media/mars-opposition.jpg`,
            uploadDate: '2026-10-01',
          },
        ]}
      />

      <PageHeader
title="A dinosaur film for a small-town solar business in Tamil Nadu"
        intro="How a small solar company got a brand film with dinosaurs, made with AI on a small-business budget."
        image="/media/mars-opposition.jpg"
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
              src="/media/Mars%20Opposition_V5.mp4"
              poster="/media/mars-opposition.jpg"
              label="The film · Brand film · 45 s"
            />
          </div>

          <Block title="The brief">
            <p>
              [SOLAR CLIENT] sells solar panels to [homes or businesses] in [REGION]. They wanted [a
              brand film, an ad, a launch video] that would [the goal, for example: stand out in a
              category full of panels-on-a-roof footage]. It ran on [where]. The brief came to us
              through their marketing agency, who managed the client throughout.
            </p>
          </Block>

          <Block title="Why this project matters to us">
            <p>
              [SOLAR CLIENT or &ldquo;The client&rdquo;] is a [NUMBER]-person business in [TOWN].
              They don&rsquo;t have a national ad budget. Their marketing agency, [AGENCY NAME or
              &ldquo;a local agency&rdquo;], brought us in to make the film. A few years ago, a film
              with dinosaurs in it would have needed a visual-effects team and the kind of money
              only big brands spend. With AI, a small business in a small town now has a brand film
              that can stand next to theirs. That&rsquo;s the kind of business we started this
              studio for.
            </p>
          </Block>

          <Block title="How they used it">
            <p>
              [Where the film went and what it did for them: local cable ads, WhatsApp, Instagram, a
              screen in the showroom, dealer meetings. Any change you know of, like more calls or
              walk-ins, even if it&rsquo;s what the owner told you rather than a measured number.
              Say which it is.]
            </p>
          </Block>

          <Block title="The idea">
            <p>
              [One or two sentences on why dinosaurs. If the film plays on fossil fuels dating from
              the age of dinosaurs, say that plainly.]
            </p>
          </Block>

          <Block title="How we made it">
            <p>
              [Which parts were AI-generated and which were shot or edited by hand. Mention anything
              hard you solved, such as keeping the dinosaurs looking the same from shot to shot.
              Buyers read this part to judge whether you can handle their project.]
            </p>
          </Block>

          <Block title="What we made">
            <p>
              A 45-second film, plus [cut-downs and formats]. Delivered in 16:9, 1:1 and 9:16 with
              subtitles.
            </p>
          </Block>

          <Block title="How long it took">
            <p>[X] working days from brief to final files.</p>
          </Block>

          <Block title="What happened">
            <p>
              [A real result the client will share, such as views, enquiries or leads. Leave this
              out if there isn&rsquo;t one.]
            </p>
          </Block>

          <Block title="From the client">
            <p>
              &ldquo;[Quote]&rdquo;, [Name], [Role], [SOLAR CLIENT]. Only with their written
              approval.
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
                href="/work/race-film/"
               className={`group inline-flex items-center gap-2 font-mono ${fontSize.xs} uppercase tracking-[0.16em] text-ink/60 transition-colors hover:text-teal`}
              >
                <span className="link-draw">Next: race day</span>
               <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      <CtaBand
title="Want a film like this for a small business?"
        body="Tell us the product, the town and the budget. We will tell you honestly what AI can do for it and what it will cost."
      />
    </>
  )
}
