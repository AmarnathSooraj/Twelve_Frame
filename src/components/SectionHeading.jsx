export default function SectionHeading({
  title,
  description,
  align = 'left',
  tone = 'dark',
  className = '',
}) {
  const alignment =
    align === 'center' ? 'mx-auto items-center text-center' : 'items-start text-left'
  const light = tone === 'light'

  return (
    <div className={`flex max-w-3xl flex-col ${alignment} ${className}`}>
      <h2 className="text-balance font-display text-[clamp(1.875rem,3.2vw,2.75rem)] font-medium leading-[1.04] tracking-[-0.045em] text-ink">
        {title}
      </h2>

      {description ? (
        <p
          className={`mt-4 max-w-xl text-pretty text-sm leading-relaxed sm:text-lg ${light ? 'text-ink/70' : 'text-ink/55'
            }`}
        >
          {description}
        </p>
      ) : null}
    </div>
  )
}
