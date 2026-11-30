import { ArrowUpRight } from 'lucide-react'
import Seo from '../../components/Seo'
import PageHeader from '../../components/PageHeader'
import Button from '../../components/Button'
import CtaBand from '../../components/CtaBand'
import Reveal from '../../components/Reveal'
import { Link } from '../../lib/router'
import { services, site } from '../../content/site'
import { fontSize } from '../../lib/typography'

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

     <section className="glass-section px-6 pb-14 pt-12 sm:px-8 sm:pb-16 lg:px-0 lg:pb-20">
       <div className="lg:mx-auto lg:w-full lg:max-w-[90%] 2xl:max-w-[1440px] lg:px-10">
         <Reveal className="grid gap-5 sm:gap-6 sm:grid-cols-2 lg:gap-6" stagger={0.08}>
            {services.map((service) => (
              <div key={service.slug}>
                <Link
                  href={service.slug}
                 className="group relative flex h-full min-h-[24rem] flex-col justify-end overflow-hidden glass-soft glass-hover rounded-2xl p-6 transition-all duration-500 hover:-translate-y-1 hover:border-teal/40 sm:min-h-[26rem] sm:p-8"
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
                    className="absolute inset-0 bg-gradient-to-t from-ground/85 via-ground/40 to-transparent"
                  />
                 <div className="relative mb-auto flex items-start justify-end">
                   <span className="grid h-11 w-11 place-items-center glass rounded-full text-ink/60 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:border-teal/50 group-hover:text-teal">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                  <div className="relative">
                    <h2 className={`font-display ${fontSize.xl} font-medium leading-tight tracking-[-0.04em] text-ink ${fontSize['sm:2xl']}`}>
                      {service.title}
                    </h2>
                   <p className={`mt-3 max-w-md ${fontSize.xs} leading-relaxed text-ink/65 ${fontSize['sm:base']}`}>
                      {service.short}
                    </p>
                   <div className={`mt-2.5 sm:mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-ink/10 pt-3 font-mono ${fontSize.xs} uppercase tracking-[0.16em] text-ink/40`}>
                      <span>{service.deliverable}</span>
                      <span className="text-teal/70">From ₹{service.price}</span>
                    </div>
                  </div>
                </Link>
              </div>
            ))}
          </Reveal>

          <Reveal>
           <div className="mt-5 sm:mt-6 glass-soft glass-hover grid gap-4 sm:gap-6 rounded-2xl px-6 py-10 sm:px-8 sm:py-12 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-8">
                <h2 className={`font-display ${fontSize['2xl']} font-medium tracking-[-0.04em] text-ink ${fontSize['sm:3xl']}`}>
                  White-label AI video production
                </h2>
               <p className={`mt-3 max-w-2xl ${fontSize.sm} leading-relaxed text-ink/60`}>
                  We make the videos, you deliver them under your name. Agency pricing, NDA before
                  anything is shared, and no logo or watermark in the final files.
                </p>
              </div>
              <div className="lg:col-span-4 lg:text-right">
                <Link
                  href="/for-agencies/"
                 className={`group inline-flex items-center gap-2 font-mono ${fontSize.xs} uppercase tracking-[0.16em] text-ink/70 transition-colors hover:text-teal`}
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
