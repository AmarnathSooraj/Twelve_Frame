import Seo from '../components/Seo'
import Button from '../components/Button'
import { fontSize } from '../lib/typography'

export default function NotFoundPage() {
  return (
    <>
      <Seo
        title="Page not found | Twelve Frame Studio"
        description="That page does not exist. Head back to the work, services or contact page."
        path="/404/"
      />
     <section className="glass-section -mt-16 flex min-h-[70svh] flex-col justify-center px-6 py-16 sm:px-8 lg:-mt-[72px] lg:px-0">
       <div className="mx-auto w-full lg:max-w-[90%] 2xl:max-w-[1440px] lg:px-10">
          <p className={`font-mono ${fontSize.xs} uppercase tracking-[0.3em] text-ink/35`}>404</p>
         <h1 className={`mt-2.5 sm:mt-4 max-w-2xl font-display ${fontSize['3xl']} ${fontSize['sm:4xl']} ${fontSize['lg:5xl']} font-medium leading-[0.98] tracking-[-0.055em] text-ink`}>
            This frame is missing.
          </h1>
         <p className={`mt-2.5 sm:mt-4 max-w-md ${fontSize.sm} leading-relaxed text-ink/60`}>
            The page you were looking for is not here. Try the work, the services or the contact page.
          </p>
         <div className="mt-3 sm:mt-5 flex flex-wrap gap-3">
            <Button href="/">Back home</Button>
            <Button href="/work/" variant="outline">
              See the works
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
