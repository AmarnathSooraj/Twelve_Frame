import { useId, useState } from 'react'
import { Plus } from 'lucide-react'
import { fontSize } from '../lib/typography'

export default function Accordion({ items, defaultOpen = -1, headingLevel = 'h3' }) {
  const [openIndex, setOpenIndex] = useState(defaultOpen)
  const baseId = useId()
  const Heading = headingLevel

  return (
    <div className="glass-soft rounded-2xl px-4 sm:px-5">
      {items.map((item, index) => {
        const open = openIndex === index
        const panelId = `${baseId}-panel-${index}`
        const buttonId = `${baseId}-button-${index}`

        return (
          <div key={item.question} className="border-b border-ink/[0.08] last:border-b-0">
            <Heading>
              <button
                id={buttonId}
                type="button"
                onClick={() => setOpenIndex(open ? -1 : index)}
                aria-expanded={open}
                aria-controls={panelId}
               className="group flex w-full items-start justify-between gap-4 sm:gap-6 py-4 text-left sm:py-4"
              >
                <span
                  className={`max-w-2xl ${fontSize.base} leading-snug transition-colors duration-300 ${fontSize['sm:lg']} ${
                    open ? 'text-ink' : 'text-ink/70 group-hover:text-ink/90'
                  }`}
                >
                  {item.question}
                </span>
                <Plus
                  aria-hidden="true"
                 className={`mt-1 h-4 w-4 shrink-0 transition-all duration-300 ${
                    open ? 'rotate-45 text-teal' : 'text-ink/60 group-hover:text-ink'
                  }`}
                />
              </button>
            </Heading>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              aria-hidden={!open}
              className={`grid transition-[grid-template-rows,opacity] duration-[420ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
              }`}
            >
              <div className="overflow-hidden">
               <p className={`max-w-2xl pb-5 pr-10 ${fontSize.sm} leading-relaxed text-ink/70 ${fontSize['lg:base']}`}>
                  {item.answer}
                </p>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
