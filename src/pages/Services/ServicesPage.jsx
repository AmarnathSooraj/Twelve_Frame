import { ArrowUpRight } from 'lucide-react'
import Seo from '../../components/Seo'
import PageHeader from '../../components/PageHeader'
import Button from '../../components/Button'
import Reveal from '../../components/Reveal'
import CtaBand from '../../components/CtaBand'
import { Link } from '../../lib/router'
import { services, site } from '../../content/site'

export default function ServicesPage() {
  return (
    <>
      <Seo
        title="AI video production services | Twelve Frame"
        description="AI video ads, product videos, social reels and explainer videos. Four services, made with AI and checked frame by frame. Based in Pune."
        path="/services/"
      />

      <PageHeader
title="AI video production services"
        intro="Four kinds of video, all made with AI and checked by a person, frame by frame. Pick the one that matches where the video will run."
        image="/media/mars-opposition.jpg"
      >
        <Button href={site.calendly} target="_blank" rel="noreferrer">
          Book a call
        </Button>
        <Button href="/pricing/" variant="outline">
          See pricing
        </Button>
      </PageHeader>

      <section className="border-t border-ink/10 px-6 pb-16 pt-10 sm:px-8 lg:px-0 lg:pb-24">
        <div className="lg:mx-auto lg:w-full lg:max-w-[90%] lg:px-10">
          <div className="grid gap-6 sm:grid-cols-2 lg:gap-8">
            {services.map((service, index) => (
              <Reveal key={service.slug} delay={index * 60}>
                <Link
                  href={service.slug}
                  className="group relative flex h-full min-h-[26rem] flex-col justify-end overflow-hidden rounded-2xl border border-ink/10 bg-black p-7 transition-all duration-500 hover:-translate-y-1 hover:border-teal/40 sm:min-h-[30rem] sm:p-8"
                >
                  <img
                    src={service.media}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 h-full w-full object-cover opacity-50 transition duration-700 group-hover:scale-105 group-hover:opacity-60"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent"
                  />
                  <div className="relative mb-auto flex items-start justify-end">
                    <span className="grid h-10 w-10 place-items-center rounded-full border border-ink/20 bg-ground/30 text-ink/60 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:border-teal group-hover:text-teal">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                  <div className="relative">
                    <h2 className="font-display text-2xl font-medium leading-tight tracking-[-0.04em] text-ink sm:text-3xl">
                      {service.title}
                    </h2>
                    <p className="mt-3 max-w-md text-sm leading-relaxed text-ink/65">
                      {service.short}
                    </p>
                    <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-ink/10 pt-4 font-mono text-xs uppercase tracking-[0.16em] text-ink/40">
                      <span>{service.deliverable}</span>
                      <span className="text-teal/70">From ₹{service.price}</span>
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>

          <Reveal delay={120}>
            <div className="mt-10 grid gap-6 rounded-2xl border border-ink/10 px-6 py-7 sm:px-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-8">
                <h2 className="font-display text-2xl font-medium tracking-[-0.04em] text-ink sm:text-3xl">
                  White-label AI video production
                </h2>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink/60">
                  We make the videos, you deliver them under your name. Agency pricing, NDA before
                  anything is shared, and no logo or watermark in the final files.
                </p>
              </div>
              <div className="lg:col-span-4 lg:text-right">
                <Link
                  href="/for-agencies/"
                  className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-ink/70 transition-colors hover:text-teal"
                >
                  <span className="link-draw">Agency partnership</span>
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBand
title="Tell us where the video will run."
        body="Send the product, the audience and the platform. We will tell you which format makes sense, what it costs and how long it takes."
      />
    </>
  )
}
