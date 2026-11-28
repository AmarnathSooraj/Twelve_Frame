/* eslint-disable react-refresh/only-export-components */
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useMemo,
  useState,
} from 'react'

const RouterContext = createContext(null)

export function normalizePath(pathname) {
  if (!pathname) return '/'
  const path = pathname.replace(/\/+$/, '')
  return path === '' ? '/' : path
}

function readLocation() {
  if (typeof window === 'undefined') return { path: '/', hash: '' }
  return {
    path: normalizePath(window.location.pathname),
    hash: window.location.hash,
  }
}

export function RouterProvider({ children }) {
  const [location, setLocation] = useState(readLocation)

  useEffect(() => {
    if (typeof window === 'undefined') return undefined
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual'
    }

    const sync = () => setLocation(readLocation())
    window.addEventListener('popstate', sync)
    window.addEventListener('hashchange', sync)
    return () => {
      window.removeEventListener('popstate', sync)
      window.removeEventListener('hashchange', sync)
    }
  }, [])

  useLayoutEffect(() => {
    if (typeof window === 'undefined') return undefined

    if (location.hash) {
      const id = decodeURIComponent(location.hash.slice(1))
      let attempts = 0
      let frame = 0
      const scroll = () => {
        const el = document.getElementById(id)
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' })
        } else if (attempts < 12) {
          attempts += 1
          frame = window.requestAnimationFrame(scroll)
        }
      }
      frame = window.requestAnimationFrame(scroll)
      return () => window.cancelAnimationFrame(frame)
    }

    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
    return undefined
  }, [location.path, location.hash])

  const navigate = useCallback((to, { replace = false } = {}) => {
    if (typeof window === 'undefined') return
    const url = new URL(to, window.location.origin)
    const next = { path: normalizePath(url.pathname), hash: url.hash }
    if (replace) {
      window.history.replaceState({}, '', url.href)
    } else {
      window.history.pushState({}, '', url.href)
    }
    setLocation(next)
  }, [])

  const value = useMemo(
    () => ({ ...location, navigate }),
    [location, navigate],
  )

  return <RouterContext.Provider value={value}>{children}</RouterContext.Provider>
}

export function useRouter() {
  const context = useContext(RouterContext)
  if (!context) throw new Error('useRouter must be used inside RouterProvider')
  return context
}

export function Link({ href = '/', onClick, children, ...rest }) {
  const { navigate } = useRouter()

  const handleClick = (event) => {
    onClick?.(event)
    if (event.defaultPrevented) return
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return
    }
    if (!href.startsWith('/')) return
    event.preventDefault()
    navigate(href)
  }

  return (
    <a href={href} onClick={handleClick} {...rest}>
      {children}
    </a>
  )
}
