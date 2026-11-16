import Seo from '../../components/Seo'
import Hero from './Hero'
import Process from './Process'
import Work from './Work'
import AIVideo from './AIVideo'
import WhyTwelve from './WhyTwelve'
import FAQ from './FAQ'
import CTA from './CTA'

export default function HomePage() {
  return (
    <>
      <Seo
        title="AI video production agency in India | Twelve Frame"
        description="AI video production for marketing teams. Ads, product videos, reels and explainers, checked frame by frame. Based in Pune, working worldwide."
        path="/"
        jsonLd={[
          {
            '@type': 'VideoObject',
            name: 'Twelve Frame Studio film',
            description:
              'A short reel of AI video work: ads, product films, social reels and explainers.',
            thumbnailUrl: 'https://twelveframestudio.com/media/mars-opposition.jpg',
            uploadDate: '2026-11-01',
            contentUrl: 'https://twelveframestudio.com/media/Mars%20Opposition_V5.mp4',
          },
        ]}
      />
      <Hero />
      {/* <Facts /> */}
      <Work />
      <Process />
      <AIVideo />
      <WhyTwelve />
      <FAQ />
      <CTA />
    </>
  )
}
