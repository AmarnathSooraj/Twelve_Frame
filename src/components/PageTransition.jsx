import { useRouter } from '../lib/router'

/**
 * Renders the active route immediately. The router already handles scroll
 * restoration, so no transition state or animation lifecycle is needed here.
 */
export default function PageTransition({ children }) {
  const { path } = useRouter()

  return (
    <main id="main">
      <div>{children(path)}</div>
    </main>
  )
}
