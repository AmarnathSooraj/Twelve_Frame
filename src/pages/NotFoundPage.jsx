import Seo from '../components/Seo'
import Button from '../components/Button'

export default function NotFoundPage() {
  return (
    <>
      <Seo
        title="Page not found | Twelve Frame Studio"
        description="That page does not exist. Head back to the work, services or contact page."
        path="/404/"
      />
      <section className="-mt-20 flex min-h-[70svh] flex-col justify-center px-6 pb-32 pt-52 sm:px-8 sm:pt-56 lg:-mt-24 lg:px-0 lg:pt-64">
        <div className="mx-auto w-full lg:max-w-[90%] lg:px-10">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-ink/35">404</p>
          <h1 className="mt-5 max-w-2xl font-display text-[clamp(2.25rem,5.4vw,4.5rem)] font-medium leading-[0.98] tracking-[-0.055em] text-ink">
            This frame is missing.
          </h1>
          <p className="mt-6 max-w-md text-sm leading-relaxed text-ink/60">
            The page you were looking for is not here. Try the work, the services or the contact page.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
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
