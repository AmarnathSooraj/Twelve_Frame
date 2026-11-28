import { RouterProvider } from './lib/router'
import Navbar from './layouts/Navbar'
import Footer from './layouts/Footer'
import PageTransition from './components/PageTransition'
import HomePage from './pages/Home/HomePage'
import ServicesPage from './pages/Services/ServicesPage'
import AiVideoAdsPage from './pages/Services/AiVideoAdsPage'
import ProductVideosPage from './pages/Services/ProductVideosPage'
import SocialReelsPage from './pages/Services/SocialReelsPage'
import ExplainerVideosPage from './pages/Services/ExplainerVideosPage'
import ForAgenciesPage from './pages/ForAgenciesPage'
import WorkPage from './pages/WorkPage'
import DinosaurFilmPage from './pages/DinosaurFilmPage'
import RaceFilmPage from './pages/RaceFilmPage'
import AboutPage from './pages/AboutPage'
import PricingPage from './pages/PricingPage'
import FaqPage from './pages/FaqPage'
import ContactPage from './pages/ContactPage'
import PrivacyPage from './pages/PrivacyPage'
import TermsPage from './pages/TermsPage'
import NotFoundPage from './pages/NotFoundPage'
import { fontSize } from './lib/typography'

const routes = {
  '/': HomePage,
  '/services': ServicesPage,
  '/services/ai-video-ads': AiVideoAdsPage,
  '/services/product-videos': ProductVideosPage,
  '/services/social-reels': SocialReelsPage,
  '/services/explainer-videos': ExplainerVideosPage,
  '/for-agencies': ForAgenciesPage,
  '/work': WorkPage,
  '/work/dinosaur-film': DinosaurFilmPage,
  '/work/race-film': RaceFilmPage,
  '/about': AboutPage,
  '/pricing': PricingPage,
  '/faq': FaqPage,
  '/contact': ContactPage,
  '/privacy': PrivacyPage,
  '/terms': TermsPage,
}

function Shell() {
  return (
   <div className="relative min-h-screen bg-ground text-ink">
      <a
        href="#main"
       className={`sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:bg-teal focus:px-4 focus:py-2 focus:font-mono ${fontSize['focus:xs']} focus:uppercase focus:tracking-[0.16em] focus:text-ground`}
      >
        Skip to content
      </a>
      <div className="relative overflow-clip rounded-xl bg-primary ring-1 ring-ink/10">
        <Navbar />
        <PageTransition>
          {(displayPath) => {
            const Page = routes[displayPath] || NotFoundPage
            return <Page />
          }}
        </PageTransition>
        <Footer />
      </div>
    </div>
  )
}

export default function App() {
  return (
    <RouterProvider>
      <Shell />
    </RouterProvider>
  )
}
