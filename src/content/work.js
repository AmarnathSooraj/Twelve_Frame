// The three films currently in public/media. Posters are generated from the
// films themselves (see public/media/CREDITS.md).
const films = {
  gauprapti: {
    media: '/media/gauprapti.jpg',
    video: '/media/Gauprapti_Video1.mp4',
  },
  marsOpposition: {
    media: '/media/mars-opposition.jpg',
    video: '/media/Mars%20Opposition_V5.mp4',
  },
  zeropath: {
    media: '/media/zeropath.jpg',
    video: '/media/Zeropath_V3_0208.mp4',
  },
}

export const projects = [
  {
    slug: '/work/dinosaur-film/',
    title: 'The dinosaur film',
    client: '[SOLAR CLIENT]',
    kind: 'Brand film',
    length: '45 s',
    platform: 'YouTube',
    filter: 'Ads',
    label: '[SOLAR CLIENT] · Brand film · 45 s · YouTube',
    blurb:
      'A small solar business in Tamil Nadu got a brand film with dinosaurs, made with AI on a small-business budget.',
    ...films.marsOpposition,
    caseStudy: true,
  },
  {
    slug: '/work/race-film/',
    title: 'Race day',
    client: '[CLIENT]',
    kind: 'Motorsport film',
    length: '30 s',
    platform: 'Instagram',
    filter: 'Ads',
    label: '[CLIENT] · Motorsport film · 30 s · Instagram',
    blurb:
      'A 30-second race-day film made with AI, without using real team liveries, driver likenesses or race marks.',
    ...films.zeropath,
    caseStudy: true,
  },
  {
    slug: null,
    title: 'Gauprapti',
    client: 'Original work',
    kind: 'Brand film',
    length: '21 s',
    platform: 'Social',
    filter: 'Ads',
    label: 'Original work · Brand film · 21 s',
    blurb: 'An original AI film created by Twelve Frame Studio.',
    badge: 'Original',
    ...films.gauprapti,
  },
]

export const filters = ['All', 'Ads']
