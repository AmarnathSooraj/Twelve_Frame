// Facts that only the studio can supply are kept in one place so they can be
// filled in (and checked) before launch. Anything still in [SQUARE BRACKETS]
// is a placeholder from the copy brief.

export const site = {
  name: 'Twelve Frame Studio',
  tagline: 'AI video production for marketing teams',
  legalName: 'RB Digital Solutions',
  url: 'https://twelveframestudio.com',
  city: 'Pune',
  region: 'Maharashtra',
  country: 'India',
  // TODO: confirm this inbox before launch (brief left it as [EMAIL]).
  email: 'hello@twelveframestudio.com',
  displayEmail: 'hello@twelveframestudio.com',
  // TODO: add the studio's WhatsApp number, including country code.
  whatsapp: '[WHATSAPP NUMBER]',
  whatsappHref: '',
  // TODO: confirm the partner's name (brief uses [Radha] once, [PARTNER NAME] later).
  partner: 'Radha',
  founder: 'Bijesh Narayanan',
  // Portraits are not supplied yet; empty sources let the About page show the
  // initials fallback without firing 404 requests on every visit.
  founderPhoto: '',
  partnerPhoto: '',
  founderLinkedIn: 'https://www.linkedin.com/in/bijeshnarayanan/',
  partnerLinkedIn: '#',
  calendly: 'https://calendly.com/bijeshnarayanan/30min',
  gstin: '[NUMBER, if registered]',
  founded: 2023,
  socials: [
    { label: 'Instagram', href: '#' },
    { label: 'LinkedIn', href: '#' },
    { label: 'YouTube', href: '#' },
  ],
  facts: {
    turnaround: '[TURNAROUND]',
    adPrice: '[STARTING PRICE]',
    productPrice: '[PRICE]',
    explainerPrice: '[PRICE]',
    reelsPrice: '[MONTHLY PRICE]',
    reelsCount: '[NUMBER]',
    scriptDays: '[X]',
    rushFee: '[X]',
    gst: 'Prices exclude GST.',
  },
}

export const whatsappHref = site.whatsappHref || '/contact/'

export const isPlaceholder = (value) =>
  typeof value === 'string' && /\[[^\]]+\]/.test(value)

export const navLinks = [
  { label: 'About', href: '/about/' },
  { label: 'Contact', href: '/contact/' },
  { label: 'FAQ', href: '/faq/' },
  { label: 'For agencies', href: '/for-agencies/' },
  { label: 'Pricing', href: '/pricing/' },
  { label: 'Services', href: '/services/' },
  { label: 'Works', href: '/work/' },
]

export const footerLinks = [
  { label: 'Services', href: '/services/' },
  { label: 'Works', href: '/work/' },
  { label: 'Pricing', href: '/pricing/' },
  { label: 'About', href: '/about/' },
  { label: 'FAQ', href: '/faq/' },
  { label: 'For agencies', href: '/for-agencies/' },
  { label: 'Contact', href: '/contact/' },
]

export const services = [
  {
    slug: '/services/ai-video-ads/',
    title: 'AI video ads',
    short:
      'Short ads for Meta, YouTube and Google, built to be tested. Several hooks and endings for the same ad, so you find the winner before you spend.',
    deliverable: '15–30 s ad · 3 hooks · 2 endings · 3 formats',
    price: site.facts.adPrice,
    media: '/media/mars-opposition.jpg',
  },
  {
    slug: '/services/product-videos/',
    title: 'Product videos',
    short:
      'Your product in a kitchen, on a beach or under studio light, without booking a shoot. Made from the product photos you already have.',
    deliverable: '3 videos · 6–15 s · studio version',
    price: site.facts.productPrice,
    media: '/media/zeropath.jpg',
  },
  {
    slug: '/services/social-reels/',
    title: 'Social reels',
    short:
      'A steady run of Reels and Shorts for your brand account, planned a month at a time and delivered in one batch.',
    deliverable: `${site.facts.reelsCount} reels a month · captions · covers`,
    price: site.facts.reelsPrice,
    media: '/media/gauprapti.jpg',
  },
  {
    slug: '/services/explainer-videos/',
    title: 'Explainer videos',
    short:
      'A 60-second video that explains what you sell, for the homepage, sales calls and app stores.',
    deliverable: '60–90 s · script · voiceover · 15 s cut',
    price: site.facts.explainerPrice,
    media: '/media/mars-opposition.jpg',
  },
]

export const legalLinks = [
  { label: 'Privacy policy', href: '/privacy/' },
  { label: 'Terms', href: '/terms/' },
]
