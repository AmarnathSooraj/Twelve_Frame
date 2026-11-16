import Reveal from './Reveal'

export default function PageHeader({
  title,
  intro,
  children,
  className = '',
  tone = 'dark',
  image,
}) {
  const light = tone === 'light'

  return (
    <header className={`relative overflow-hidden ${image ? '-mt-20 lg:-mt-24' : ''}`}>
      {image ? (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <img
            src={image}
            alt=""
            loading="eager"
            decoding="async"
            className="h-full w-full object-cover opacity-45"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/45 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/10" />
        </div>
      ) : null}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-10 h-72 w-72 rounded-full bg-teal/5 blur-[120px]"
      />
      <div
        className={`relative mx-auto w-full px-6 pb-14 sm:px-8 sm:pb-16 lg:max-w-[90%] lg:px-10 lg:pb-20 ${
          image ? 'pt-52 sm:pt-56 lg:pt-64' : 'pt-32 sm:pt-36 lg:pt-40'
        } ${className}`}
      >
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-8">
            <Reveal>
              <h1 className="max-w-4xl text-balance font-display text-[clamp(2rem,4.8vw,4rem)] font-medium leading-[0.98] tracking-[-0.055em] text-ink">
                {title}
              </h1>
            </Reveal>
            {intro ? (
              <Reveal delay={160}>
                <p className={`mt-7 max-w-2xl text-pretty text-sm leading-relaxed sm:text-lg ${light ? 'text-ink/70' : 'text-ink/60'}`}>
                  {intro}
                </p>
              </Reveal>
            ) : null}
            {children ? (
              <Reveal delay={240}>
                <div className="mt-8 flex flex-wrap items-center gap-4">{children}</div>
              </Reveal>
            ) : null}
          </div>
        </div>
      </div>
    </header>
  )
}
