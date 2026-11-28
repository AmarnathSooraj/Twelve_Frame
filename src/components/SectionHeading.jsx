
import Reveal from './Reveal'
import { fontSize } from '../lib/typography'

export default function SectionHeading({
  title,
  description,
  align = 'left',
  tone = 'dark',
  className = '',
  reveal = true,
}) {
  const alignment =
    align === 'center' ? 'mx-auto items-center text-center' : 'items-start text-left'
  const light = tone === 'light'
  const Tag = reveal ? Reveal : 'div'

  return (
    <Tag className={`flex max-w-3xl min-w-0 flex-col ${alignment} ${className}`}>
      <h2 className={`text-balance font-display ${fontSize['3xl']} ${fontSize['sm:4xl']} font-medium leading-[1.12] tracking-[-0.03em] text-ink sm:leading-[1.04] sm:tracking-[-0.045em]`}>
        {title}
      </h2>

      {description ? (
        <p
         className={`mt-4 max-w-xl text-pretty ${fontSize.sm} leading-relaxed sm:mt-5 ${fontSize['sm:lg']} ${light ? 'text-ink/70' : 'text-ink/55' }`}
        >
          {description}
        </p>
      ) : null}
    </Tag>
  )
}
