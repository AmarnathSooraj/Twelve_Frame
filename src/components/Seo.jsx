import { useEffect } from 'react'
import { site } from '../content/site'

function canonicalPath(path) {
  const clean = path.replace(/\/+$/, '')
  return clean === '' ? '/' : `${clean}/`
}

function setMeta(attribute, key, content) {
  if (!content) return
  let tag = document.head.querySelector(`meta[${attribute}="${key}"]`)
  if (!tag) {
    tag = document.createElement('meta')
    tag.setAttribute(attribute, key)
    document.head.appendChild(tag)
  }
  tag.setAttribute('content', content)
}

function setLink(rel, href) {
  let tag = document.head.querySelector(`link[rel="${rel}"]`)
  if (!tag) {
    tag = document.createElement('link')
    tag.setAttribute('rel', rel)
    document.head.appendChild(tag)
  }
  tag.setAttribute('href', href)
}

const organization = {
  '@type': 'Organization',
  '@id': `${site.url}/#organization`,
  name: site.name,
  legalName: site.legalName,
  url: site.url,
  email: site.email,
  logo: `${site.url}/media/twelveframe-logo-horizontal-on-dark.png`,
  description:
    'AI video production studio making ads, product videos, social reels and explainers for brands and agencies.',
  address: {
    '@type': 'PostalAddress',
    addressLocality: site.city,
    addressRegion: site.region,
    addressCountry: 'IN',
  },
}

const professionalService = {
  '@type': 'ProfessionalService',
  '@id': `${site.url}/#studio`,
  name: site.name,
  url: site.url,
  image: `${site.url}/media/mars-opposition.jpg`,
  email: site.email,
  description:
    'AI video production for marketing teams: video ads, product videos, social reels and explainer videos.',
  address: {
    '@type': 'PostalAddress',
    addressLocality: site.city,
    addressRegion: site.region,
    addressCountry: 'IN',
  },
  areaServed: ['India', 'Worldwide'],
  knowsAbout: [
    'AI video production',
    'AI video ads',
    'product videos',
    'social reels',
    'explainer videos',
  ],
}

export default function Seo({
  title,
  description,
  path,
  image = '/media/mars-opposition.jpg',
  type = 'website',
  jsonLd,
}) {
  useEffect(() => {
    const canonical = `${site.url}${canonicalPath(path)}`
    const absoluteImage = image.startsWith('http') ? image : `${site.url}${image}`

    document.title = title
    setMeta('name', 'description', description)
    setMeta('property', 'og:title', title)
    setMeta('property', 'og:description', description)
    setMeta('property', 'og:type', type)
    setMeta('property', 'og:url', canonical)
    setMeta('property', 'og:image', absoluteImage)
    setMeta('property', 'og:site_name', site.name)
    setMeta('name', 'twitter:card', 'summary_large_image')
    setMeta('name', 'twitter:title', title)
    setMeta('name', 'twitter:description', description)
    setMeta('name', 'twitter:image', absoluteImage)
    setLink('canonical', canonical)

    const graph = [organization, professionalService, ...(jsonLd || [])]
    let script = document.getElementById('page-jsonld')
    if (!script) {
      script = document.createElement('script')
      script.id = 'page-jsonld'
      script.type = 'application/ld+json'
      document.head.appendChild(script)
    }
    script.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': graph,
    })
  }, [title, description, path, image, type, jsonLd])

  return null
}
