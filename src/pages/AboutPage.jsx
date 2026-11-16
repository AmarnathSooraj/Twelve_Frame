import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import Seo from '../components/Seo'
import PageHeader from '../components/PageHeader'
import Button from '../components/Button'
import Reveal from '../components/Reveal'
import CtaBand from '../components/CtaBand'
import { Link } from '../lib/router'
import { site } from '../content/site'

const principles = [
  {
    title: 'You approve the look first',
    body: 'Every project starts with a script and still frames. Changing a still costs minutes. Changing a finished video costs days.',
  },
  {
    title: 'A person checks every frame',
    body: 'AI makes mistakes with hands, faces, text and logos. We look for them before you do.',
  },
  {
    title: 'We say when AI is wrong',
    body: 'If your video needs a real person, a real place or footage that has to be literally true, we will say so on the first call.',
  },
  {
    title: 'No licence games',
    body: 'You can use the finished video anywhere, for as long as you like. No per-channel licences, no renewal fees.',
  },
]

function FrameStrip() {
  return (
    <div className="grid grid-cols-6 gap-1.5" aria-hidden="true">
      {Array.from({ length: 12 }).map((_, index) => (
        <div
          key={index}
          className={`relative aspect-[4/3] rounded-[3px] border ${index === 7 ? 'border-teal/50 bg-teal/15' : 'border-ink/10 bg-ink/[0.03]'
            }`}
        >
          <span className="absolute left-1.5 top-1 font-mono text-xs tracking-[0.1em] text-ink/30"></span>
        </div>
      ))}
    </div>
  )
}

function Portrait({ src, name }) {
  const [failed, setFailed] = useState(false)
  const initials = name
    .split(' ')
    .map((word) => word[0])
    .join('')
    .slice(0, 2)

  return (
    <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl border border-ink/10 bg-ink/[0.03]">
      {!failed && src ? (
        <img
          src={src}
          alt={name}
          loading="lazy"
          decoding="async"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover"
        />
      ) : (
        <div className="flex h-full items-center justify-center font-display text-4xl font-medium text-ink/25">
          {initials}
        </div>
      )}
    </div>
  )
}

function Person({ name, role, photo, linkedin, linkedinLabel, children }) {
  return (
    <article className="grid gap-6 rounded-2xl border border-ink/10 bg-ink/[0.02] p-6 transition-colors duration-300 hover:border-teal/30 sm:grid-cols-[14rem_1fr] sm:gap-8 sm:p-8 lg:grid-cols-[18rem_1fr]">
      <Portrait src={photo} name={name} />
      <div>
        <h3 className="font-display text-xl font-medium tracking-[-0.035em] text-ink sm:text-2xl">
          {name} · {role}
        </h3>
        <div className="mt-3 space-y-4">{children}</div>
        {linkedin ? (
          <a
            href={linkedin}
            target={linkedin.startsWith('http') ? '_blank' : undefined}
            rel={linkedin.startsWith('http') ? 'noreferrer' : undefined}
            className="group mt-4 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-ink/45 transition-colors hover:text-teal"
          >
            <span className="link-draw">{linkedinLabel}</span>
            <ArrowUpRight className="h-3 w-3 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        ) : null}
      </div>
    </article>
  )
}

function Section({ title, children }) {
  return (
    <Reveal>
      <section>
        <h2 className="font-display text-[clamp(1.6rem,2.7vw,2.25rem)] font-medium leading-tight tracking-[-0.045em] text-ink">
          {title}
        </h2>
        <div className="mt-5 max-w-none space-y-4 text-pretty text-sm leading-relaxed text-ink/65 sm:text-lg">
          {children}
        </div>
      </section>
    </Reveal>
  )
}

export default function AboutPage() {
  return (
    <>
      <Seo
        title={`About Twelve Frame Studio | AI video studio in ${site.city}`}
        description="Named after Muybridge's 12 frames from 1878. Run by a filmmaker and a digital marketer in Pune, India, working with brands everywhere."
        path="/about/"
        image="/media/gauprapti.jpg"
      />

      <PageHeader
        title="About Twelve Frame Studio"
        intro="A film studio built on an old idea: decide what each frame needs to show, then make sure it shows it."
        image="/media/gauprapti.jpg"
      >
        <Button href={site.calendly} target="_blank" rel="noreferrer">
          Book a call
        </Button>
        <Button href="/work/" variant="outline">
          See the works
        </Button>
      </PageHeader>

      <div className="border-t border-ink/10 px-6 pb-16 pt-10 sm:px-8 lg:px-0 lg:pb-24">
        <div className="space-y-14 lg:mx-auto lg:w-full lg:max-w-[90%] lg:px-10">
          <Reveal>
            <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-5">
                <FrameStrip />
                <p className="mt-3 font-mono text-xs uppercase tracking-[0.16em] text-ink/30">
                  Twelve frames · Palo Alto, 1878
                </p>
              </div>
              <div className="lg:col-span-7">
                <div className="space-y-4 text-pretty text-sm leading-relaxed text-ink/65 sm:text-lg">
                  <p>
                    In June 1878, the photographer Eadweard Muybridge set up 12 cameras beside a
                    racetrack in Palo Alto, California. A horse called Sallie Gardner galloped past,
                    tripping a thread at each camera, and 12 photographs came out a fraction of a
                    second apart.
                  </p>
                  <p>
                    For centuries, painters had shown galloping horses with their legs stretched out
                    front and back. The 12 frames showed something else: at one moment all four
                    hooves are off the ground, tucked under the body. Played in sequence, the frames
                    moved. It was one of the first steps toward the cinema.
                  </p>
                  <p>
                    We named the studio after those 12 frames. The tools have changed completely
                    since 1878. The work hasn&rsquo;t: decide what each frame needs to show, and make
                    sure it shows it.
                  </p>
                  <a
                    href="https://commons.wikimedia.org/wiki/File:The_Horse_in_Motion.jpg"
                    target="_blank"
                    rel="noreferrer"
                    className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-ink/45 transition-colors hover:text-teal"
                  >
                    <span className="link-draw">See the original sequence (public domain)</span>
                    <ArrowUpRight className="h-3 w-3 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>
                </div>
              </div>
            </div>
          </Reveal>

          <Section title="Who we are">
            <div className="space-y-10">
              <Person
                name={site.founder}
                role="Film and production"
                photo={site.founderPhoto}
                linkedin={site.founderLinkedIn}
                linkedinLabel={`${site.founder} on LinkedIn`}
              >
                <p>
                  Bijesh spent eight years at a YouTube channel with over a million subscribers,
                  where the team shot brand films, online courses and YouTube videos. Since going
                  independent, he has filmed corporate and industrial shoots for companies
                  including thyssenkrupp, Matrix Group and Lulu Finance.
                </p>
                <p>
                  Those years on real sets are where our shots get their framing, light and pacing.
                  We decide those the way a cinematographer would, before any AI tool is opened.
                  Since 2023, Bijesh has also tested and written about AI tools on aigeekworld.com,
                  so we know which ones hold up on client work.
                </p>
              </Person>

              <Person
                name={site.partner}
                role="Digital marketing"
                photo={site.partnerPhoto}
                linkedin={site.partnerLinkedIn}
                linkedinLabel={`${site.partner} on LinkedIn`}
              >
                <p>
                  {site.partner} leads marketing. She has [X] years in digital marketing, working on
                  [paid social, SEO, performance campaigns, content] for [types of brands, or named
                  companies if she can share them]. She plans each video around where it will run
                  and what it has to do: the hook for people who&rsquo;ve never heard of you, the
                  right length for each platform, and an ending that matches the campaign.
                </p>
                <p>[Add a result she&rsquo;s proud of, with a number.]</p>
              </Person>
            </div>
          </Section>

          <Section title="How we work">
            <div className="grid gap-8 rounded-2xl border border-ink/10 bg-ink/[0.02] p-6 sm:p-8 lg:grid-cols-2 lg:gap-12 lg:p-10">
              <div className="space-y-6">
                {principles.map((item) => (
                  <div key={item.title}>
                    <h3 className="text-lg text-ink">{item.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-ink/60">{item.body}</p>
                  </div>
                ))}
              </div>

              <div className="border-t border-ink/10 pt-8 lg:border-l lg:border-t-0 lg:pl-12 lg:pt-0">
                <h3 className="font-display text-xl font-medium tracking-[-0.035em] text-ink sm:text-2xl">
                  What we use
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink/60">
                  We use Runway, Kling, Veo, ElevenLabs and Adobe Premiere, and we switch tools when
                  a better one comes out. You&rsquo;re paying for the result, so we&rsquo;ll use
                  whatever gets your video right.
                </p>
              </div>
            </div>
          </Section>

          <Section title="Where we are">
            <p>
              We&rsquo;re based in {site.city}, India, and work with brands and agencies across
              India and abroad. Everything happens online, so your location doesn&rsquo;t matter.
              Calls are in English or Hindi.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Button href={site.calendly} target="_blank" rel="noreferrer">
                Book a call
              </Button>
              <Button href="/contact/" variant="outline">
                Contact the studio
              </Button>
            </div>
          </Section>

          <Reveal>
            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-ink/10 pt-8">
              <Link
                href="/pricing/"
                className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-ink/60 transition-colors hover:text-teal"
              >
                <span className="link-draw">See pricing</span>
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
              <Link
                href="/faq/"
                className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-ink/60 transition-colors hover:text-teal"
              >
                <span className="link-draw">Read the FAQ</span>
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </Reveal>
        </div>
      </div>

      <CtaBand />
    </>
  )
}
