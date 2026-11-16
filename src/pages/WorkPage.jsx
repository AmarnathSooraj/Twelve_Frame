import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import Seo from '../components/Seo'
import PageHeader from '../components/PageHeader'
import AmbientVideo from '../components/AmbientVideo'
import Reveal from '../components/Reveal'
import CtaBand from '../components/CtaBand'
import { Link } from '../lib/router'
import { filters, projects } from '../content/work'
import { site } from '../content/site'

function ProjectTile({ project }) {
  const badge = project.badge ?? (project.slug ? 'Case study' : 'Concept')
  return (
    <article className="group relative overflow-hidden rounded-2xl border border-ink/10 on-dark">
      <AmbientVideo
        src={project.video}
        poster={project.media}
        label={`${project.title} — ${project.kind}`}
        className="aspect-[4/5]"
        controls={!project.slug}
        videoClassName="absolute inset-0 h-full w-full object-cover opacity-75 transition-transform duration-[1400ms] ease-out group-hover:scale-[1.05] group-hover:opacity-90"
        controlsClassName="absolute right-4 top-4 z-20"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ground via-ground/30 to-transparent"
        />

        <div className="relative flex h-full flex-col justify-between p-5 sm:p-6">
          <div className="flex items-start justify-between gap-3">
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-ink/50"></span>
            <span
              className={`rounded-full border bg-ground/45 px-3 py-1 font-mono text-xs uppercase tracking-[0.16em] ${
                project.slug
                  ? 'border-teal/30 text-teal'
                  : 'border-ink/15 text-ink/60'
              }`}
            >
              {badge}
            </span>
          </div>

          <div>
            <p className="font-mono text-xs uppercase leading-relaxed tracking-[0.16em] text-ink/55">
              {project.label}
            </p>
            <h2 className="mt-3 font-display text-2xl font-medium leading-tight tracking-[-0.04em] text-ink transition-colors duration-300 group-hover:text-teal">
              {project.title}
            </h2>
            <div className="mt-3 flex items-end justify-between gap-4">
              <p className="max-w-[18rem] text-sm leading-relaxed text-ink/55">{project.blurb}</p>
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-ink/20 bg-ground/45 text-ink/80 transition-all duration-300 group-hover:border-teal group-hover:bg-teal group-hover:text-ground">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </div>
          </div>
        </div>
      </AmbientVideo>
    </article>
  )
}

export default function WorkPage() {
  const [active, setActive] = useState('All')
  const visible =
    active === 'All' ? projects : projects.filter((project) => project.filter === active)

  const jsonLd = [
    {
      '@type': 'CollectionPage',
      name: 'Works',
      description: 'Original AI films and client projects by Twelve Frame Studio.',
      hasPart: projects.map((project) => ({
        '@type': 'CreativeWork',
        name: project.title,
        about: project.kind,
        creator: { '@id': `${site.url}/#organization` },
      })),
    },
  ]

  return (
    <>
      <Seo
        title="Works | Twelve Frame Studio"
        description="Original AI films and client projects: ads, brand films and more by Twelve Frame Studio."
        path="/work/"
        image="/media/mars-opposition.jpg"
        jsonLd={jsonLd}
      />

      <PageHeader
        title="Works"
        intro="A selection of original films and client projects. Each piece says what it was for, how long it runs and where it played."
        image="/media/mars-opposition.jpg"
      />

      <section id="work-grid" className="scroll-mt-28 border-t border-ink/10 px-6 pb-16 pt-8 sm:px-8 lg:px-0 lg:pb-24">
        <div className="lg:mx-auto lg:w-full lg:max-w-[90%] lg:px-10">
          <div className="flex flex-wrap gap-2 border-b border-ink/10 pb-6">
          {filters.map((filter) => (
            <button
              key={filter}
              type="button"
              onClick={() => setActive(filter)}
              aria-pressed={active === filter}
              className={`rounded-full border px-4 py-2 font-mono text-xs uppercase tracking-[0.16em] transition-colors ${
                active === filter
                  ? 'border-teal bg-teal text-ground'
                  : 'border-ink/15 text-ink/55 hover:border-ink/35 hover:text-ink'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {visible.length ? (
          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {visible.map((project, index) => (
              <Reveal key={project.title} delay={index * 50}>
                {project.slug ? (
                  <Link href={project.slug} className="block h-full" aria-label={`Read about ${project.title}`}>
                    <ProjectTile project={project} index={index} />
                  </Link>
                ) : (
                  <ProjectTile project={project} index={index} />
                )}
              </Reveal>
            ))}
          </div>
        ) : (
          <p className="mt-12 text-base text-ink/50">No work in this category yet.</p>
        )}

        <Reveal delay={120}>
          <p className="mt-10 max-w-2xl text-sm leading-relaxed text-ink/40">
            Media on this page is looped as a preview. Full films, with sound, are available on
            request or on the case study pages.
          </p>
        </Reveal>
        </div>
      </section>

      <CtaBand
title="Want something like this for your product?"
        body="Tell us what you're selling and where the video will run. We will reply within one working day with an idea, a price and a timeline."
      />
    </>
  )
}
