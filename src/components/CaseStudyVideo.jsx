
import { fontSize } from '../lib/typography'

export default function CaseStudyVideo({ src, poster, label }) {
  return (
    <figure className="overflow-hidden rounded-2xl border border-ink/10 bg-black/40">
      <video
        controls
        playsInline
        preload="metadata"
        poster={poster}
        className="aspect-video w-full bg-black object-cover"
      >
        <source src={src} />
      </video>
     <figcaption className={`border-t border-ink/10 px-4 py-3 font-mono ${fontSize.xs} uppercase tracking-[0.16em] text-ink/40`}>
        {label}
      </figcaption>
    </figure>
  )
}
