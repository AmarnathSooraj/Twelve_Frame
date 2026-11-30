import Reveal from './Reveal'
import { fontSize } from '../lib/typography'

export default function PageHeader({
  title,
  intro,
  children,
  className = '',
  tone = 'dark',
  image,
  reveal = true,
  titleClassName = '',
  introClassName = '',
}) {
  const light = tone === 'light'
  const ContentTag = reveal ? Reveal : 'div'
  const headingSize =
    titleClassName || `${fontSize['3xl']} ${fontSize['sm:4xl']} ${fontSize['lg:5xl']}`
  const introSize = introClassName || `${fontSize.sm} ${fontSize['sm:lg']}`

  return (
   <header className={`relative overflow-hidden ${image ? '-mt-16 lg:-mt-[72px]' : ''}`}>
      {image ? (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <img
            src={image}
            alt=""
            loading="eager"
            decoding="async"
            className="h-full w-full object-cover opacity-45"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-ground/80 via-ground/35 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-ground/40 via-transparent to-ground/10" />
        </div>
      ) : null}
      <div
        aria-hidden="true"
       className="pointer-events-none absolute -right-24 top-10 hidden h-56 w-56 rounded-full bg-teal/10 blur-[70px] sm:block"
      />
      <div
       className={`relative mx-auto w-full px-6 pb-20 sm:px-8 sm:pb-12 lg:max-w-[90%] 2xl:max-w-[1440px] lg:px-10 lg:pb-14 ${image ? 'pt-56 sm:pt-40 lg:pt-44' : 'pt-24 sm:pt-28 lg:pt-32'} ${className}`}
      >
       <div className="grid gap-4 sm:gap-6 lg:grid-cols-12 lg:gap-10">
          <ContentTag className="min-w-0 lg:col-span-8">
            <div>
              <h1 className={`max-w-4xl text-balance font-display ${headingSize} font-medium leading-[1.08] tracking-[-0.035em] text-ink sm:leading-[0.98] sm:tracking-[-0.055em]`}>
                {title}
              </h1>
            </div>
            {intro ? (
              <div>
               <p className={`mt-4 max-w-2xl text-pretty ${introSize} leading-relaxed sm:mt-5 ${light ? 'text-ink/70' : 'text-ink/60'}`}>
                  {intro}
                </p>
              </div>
            ) : null}
            {children ? (
              <div>
               <div className="mt-5 flex flex-wrap items-center gap-4 sm:mt-6">{children}</div>
              </div>
            ) : null}
          </ContentTag>
        </div>
      </div>
    </header>
  )
}
