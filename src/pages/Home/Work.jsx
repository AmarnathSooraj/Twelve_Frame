import { ArrowUpRight } from 'lucide-react'
import AmbientVideo from '../../components/AmbientVideo'
import SectionHeading from '../../components/SectionHeading'
import Button from '../../components/Button'
import Reveal from '../../components/Reveal'
import { Link } from '../../lib/router'
import { projects } from '../../content/work'
import { fontSize } from '../../lib/typography'

const featured = projects.slice(0, 3)

function ProjectCard({ project }) {
  const badge = project.badge ?? (project.slug ? 'Case study' : 'Concept')
  const inner = (
    <article className="group relative h-full overflow-hidden rounded-2xl border border-ink/10">
      <AmbientVideo
        src={project.video}
        poster={project.media}
        label={`${project.title} — ${project.kind}`}
        className="aspect-[4/5] h-full on-dark"
        controls={!project.slug}
        videoClassName="absolute inset-0 h-full w-full object-cover opacity-80 transition-transform duration-[1400ms] ease-out group-hover:scale-[1.05]"
        controlsClassName="absolute right-4 top-4 z-20"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ground via-ground/35 to-transparent"
        />

       <div className="relative flex h-full flex-col justify-between p-4 sm:p-5">
         <div className="flex items-center justify-between gap-3">
            <span
             className={`rounded-full border bg-ground/45 px-3 py-1 font-mono ${fontSize.xs} uppercase tracking-[0.18em] ${
                project.slug
                  ? 'border-teal/30 text-teal'
                  : 'border-ink/15 text-ink/60'
              }`}
            >
              {badge}
            </span>
          </div>

          <div>
            <p className={`font-mono ${fontSize.xs} uppercase leading-relaxed tracking-[0.16em] text-ink/55`}>
              {project.label}
            </p>
           <div className="mt-3 flex items-end justify-between gap-4">
             <h3 className={`font-display ${fontSize['2xl']} font-medium leading-tight tracking-[-0.04em] text-ink transition-colors duration-300 group-hover:text-teal`}>
                {project.title}
              </h3>
             <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-ink/20 bg-ground/45 text-ink/80 transition-all duration-300 group-hover:border-teal group-hover:bg-teal group-hover:text-ground">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </div>
          </div>
        </div>
      </AmbientVideo>
    </article>
  )

  if (!project.slug) return inner

  return (
    <Link href={project.slug} className="block h-full" aria-label={`Read about ${project.title}`}>
      {inner}
    </Link>
  )
}

export default function Work() {
  return (
    <section
      id="work"
     className="scroll-mt-24 border-t border-ink/10 px-6 py-12 sm:px-8 sm:py-[60px] lg:px-0 lg:py-[72px]"
    >
     <div className="lg:mx-auto lg:w-full lg:max-w-[90%] 2xl:max-w-[1440px] lg:px-10">
     <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <SectionHeading
            title="Recent works"
            description="A selection of original films and client projects. Each label says what it was for, how long it runs and where it played."
          />
        </div>
        <div>
          <Link
            href="/work/"
           className={`group inline-flex items-center gap-2 font-mono ${fontSize.xs} uppercase tracking-[0.16em] text-ink/60 transition-colors hover:text-teal`}
          >
            <span className="link-draw">See all works</span>
           <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>

     <Reveal className="mt-6 grid gap-3 sm:mt-8 sm:grid-cols-2 lg:grid-cols-3" stagger={0.08}>
        {featured.map((project) => (
          <div key={project.title}>
            <ProjectCard project={project} />
          </div>
        ))}
      </Reveal>

      <Reveal>
       <div className="mt-6 flex flex-wrap items-center gap-4">
          <Button href="/work/" variant="outline">
            All works
          </Button>
        </div>
      </Reveal>
      </div>
    </section>
  )
}
