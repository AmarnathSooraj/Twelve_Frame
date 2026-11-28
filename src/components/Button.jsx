import { ArrowUpRight } from 'lucide-react'
import { Link } from '../lib/router'
import { fontSize } from '../lib/typography'

const styles = {
  primary: 'bg-teal text-ground hover:bg-ink',
  outline: 'border border-ink/25 text-ink hover:border-teal hover:text-teal',
  quiet: 'border border-ink/10 text-ink/70 hover:border-ink/30 hover:text-ink',
}

export default function Button({
  href,
  children,
  variant = 'primary',
  className = '',
  showIcon = true,
  ...rest
}) {
  return (
    <Link
      href={href}
     className={`group inline-flex min-h-11 items-center justify-center gap-2 px-4 py-2.5 font-mono ${fontSize.xs} uppercase tracking-[0.16em] transition-colors duration-300 sm:gap-3 sm:px-6 sm:py-3.5 ${styles[variant]} ${className}`}
      {...rest}
    >
      {children}
      {showIcon ? (
       <ArrowUpRight className="h-3 w-3 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 sm:h-3.5 sm:w-3.5" />
      ) : null}
    </Link>
  )
}
