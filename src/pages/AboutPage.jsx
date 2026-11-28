import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import Seo from '../components/Seo'
import PageHeader from '../components/PageHeader'
import Button from '../components/Button'
import CtaBand from '../components/CtaBand'
import Reveal from '../components/Reveal'
import { Link } from '../lib/router'
import { site } from '../content/site'
import { fontSize } from '../lib/typography'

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

function Portrait({ src, name }) {
  const [failed, setFailed] = useState(false)
  const initials = name
    .split(' ')
    .map((word) => word[0])
    .join('')
    .slice(0, 2)

  return (
    <div className="relative aspect-[4/5] w-full max-w-[3.5rem] overflow-hidden rounded-xl border border-ink/10 bg-ink/[0.03] sm:max-w-[4rem] md:max-w-none">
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
        <div className={`flex h-full items-center justify-center font-display ${fontSize['5xl']} font-medium text-ink/25`}>
          {initials}
        </div>
      )}
    </div>
  )
}

function Person({ name, role, photo, linkedin, linkedinLabel, proseClassName = '', children }) {
  return (
   <article className="glass-soft grid gap-6 rounded-2xl p-5 transition-colors duration-300 hover:border-teal/30 md:grid-cols-[4rem_1fr] md:gap-6 md:p-6 lg:grid-cols-[5rem_1fr]">
      <Portrait src={photo} name={name} />
      <div>
        <h3 className={`font-display ${fontSize['2xl']} font-medium tracking-[-0.035em] text-ink ${fontSize['sm:3xl']}`}>
          {name} · {role}
        </h3>
       <div className={`mt-3 space-y-3 text-pretty ${proseClassName || `${fontSize.lg} leading-relaxed text-ink/65 ${fontSize['sm:xl']}`}`}>
          {children}
        </div>
        {linkedin ? (
          <a
            href={linkedin}
            target={linkedin.startsWith('http') ? '_blank' : undefined}
            rel={linkedin.startsWith('http') ? 'noreferrer' : undefined}
           className={`group mt-4 inline-flex items-center gap-2 font-mono ${fontSize.sm} uppercase tracking-[0.16em] text-ink/45 transition-colors hover:text-teal`}
          >
            <span className="link-draw">{linkedinLabel}</span>
           <ArrowUpRight className="h-3 w-3 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        ) : null}
      </div>
    </article>
  )
}

function Section({ title, children, reveal = true }) {
  const ContentTag = reveal ? Reveal : 'div'

  return (
    <div>
      <ContentTag as="section">
        <h2 className={`font-display ${fontSize['3xl']} font-medium leading-tight tracking-[-0.045em] text-ink`}>
          {title}
        </h2>
       <div className={`mt-4 max-w-none space-y-3 text-pretty ${fontSize.lg} leading-relaxed text-ink/65 ${fontSize['sm:xl']}`}>
          {children}
        </div>
      </ContentTag>
    </div>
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
        titleClassName={`${fontSize['4xl']} ${fontSize['lg:5xl']}`}
        introClassName={`${fontSize.base} ${fontSize['sm:xl']}`}
        image="/media/gauprapti.jpg"
      >
        <Button href={site.calendly} target="_blank" rel="noreferrer">
          Book a call
        </Button>
        <Button href="/work/" variant="outline">
          See the works
        </Button>
      </PageHeader>

     <div className="border-t border-ink/10 px-6 pb-14 pt-12 sm:px-8 sm:pb-16 lg:px-0 lg:pb-20">
       <div className="space-y-12 sm:space-y-14 lg:space-y-16 lg:mx-auto lg:w-full lg:max-w-[90%] 2xl:max-w-[1440px] lg:px-10">
          <Reveal>
           <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
              <div className="flex flex-col items-center text-center lg:col-span-5 lg:items-start lg:text-left">
                <img
                  src="/media/twelveframe2.png"
                  alt="Twelve frames of a galloping horse, after Eadweard Muybridge's 1878 sequence"
                  loading="lazy"
                  decoding="async"
                  className="h-auto w-full max-w-[13rem] sm:max-w-[15rem]"
                />
                <p className={`mt-3 font-mono ${fontSize.sm} uppercase tracking-[0.16em] text-ink/30`}>
                  Twelve frames · Palo Alto, 1878
                </p>
              </div>
              <div className="lg:col-span-7">
               <div className={`space-y-3 text-pretty ${fontSize.lg} leading-relaxed text-ink/65 ${fontSize['sm:xl']}`}>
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
                   className={`group inline-flex items-center gap-2 font-mono ${fontSize.sm} uppercase tracking-[0.16em] text-ink/45 transition-colors hover:text-teal`}
                  >
                    <span className="link-draw">See the original sequence (public domain)</span>
                   <ArrowUpRight className="h-3 w-3 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>
                </div>
              </div>
            </div>
          </Reveal>

          <section>
            <Reveal>
              <h2 className={`font-display ${fontSize['3xl']} font-medium leading-tight tracking-[-0.045em] text-ink`}>
                Who we are
              </h2>
            </Reveal>
           <Reveal className="mt-4 space-y-6" stagger={0.08}>
              <Person
                name={site.founder}
                role="Film and production"
                photo={site.founderPhoto}
                linkedin={site.founderLinkedIn}
                linkedinLabel={`${site.founder} on LinkedIn`}
                proseClassName={`${fontSize.base} leading-relaxed text-ink/65 ${fontSize['sm:lg']}`}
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
            </Reveal>
          </section>

          <Section title="How we work">
           <div className="grid gap-6 rounded-2xl border border-ink/10 bg-ink/[0.02] p-5 sm:p-6 lg:grid-cols-2 lg:gap-8 lg:p-6">
             <div className="space-y-4">
                {principles.map((item) => (
                  <div key={item.title}>
                    <h3 className={`${fontSize.xl} text-ink`}>{item.title}</h3>
                   <p className={`mt-1 ${fontSize.base} leading-relaxed text-ink/60 ${fontSize['sm:lg']}`}>{item.body}</p>
                  </div>
                ))}
              </div>

             <div className="border-t border-ink/10 pt-6 lg:border-l lg:border-t-0 lg:pl-12 lg:pt-0">
                <h3 className={`font-display ${fontSize['2xl']} font-medium tracking-[-0.035em] text-ink ${fontSize['sm:3xl']}`}>
                  What we use
                </h3>
               <p className={`mt-3 ${fontSize.base} leading-relaxed text-ink/60 ${fontSize['sm:lg']}`}>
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

          <div>
           <div className="flex flex-wrap items-center justify-between gap-4 border-t border-ink/10 pt-6">
              <Link
                href="/pricing/"
               className={`group inline-flex items-center gap-2 font-mono ${fontSize.sm} uppercase tracking-[0.16em] text-ink/60 transition-colors hover:text-teal`}
              >
                <span className="link-draw">See pricing</span>
               <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
              <Link
                href="/faq/"
               className={`group inline-flex items-center gap-2 font-mono ${fontSize.sm} uppercase tracking-[0.16em] text-ink/60 transition-colors hover:text-teal`}
              >
                <span className="link-draw">Read the FAQ</span>
               <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      <CtaBand />
    </>
  )
}
