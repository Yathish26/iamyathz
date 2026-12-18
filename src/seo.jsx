// ============================================================
//  seo.jsx — shared metadata helpers and structured data (JSON-LD).
// ============================================================

import { profile, emails, phone, socials, faqs, projects } from './master.js'

export const SITE = 'https://iamyathz.dev'

export const tel = phone.replace(/\s/g, '')

// Next.js merges metadata shallowly, so every page gets complete openGraph/twitter objects.
export function pageMeta({ title, description, path, ogType = 'website', ogTitle, ogDescription, twitterDescription, extra = {} }) {
  const url = `${SITE}${path}`
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: {
      type: ogType,
      siteName: profile.handle,
      title: ogTitle ?? title,
      description: ogDescription ?? description,
      url,
      locale: 'en_IN',
      images: [{ url: `${SITE}/logo.png`, alt: 'iamyathz logo – pixel cat with 3D glasses' }],
      ...extra.openGraph,
    },
    twitter: {
      card: 'summary',
      site: '@iamyathz',
      creator: '@iamyathz',
      title: ogTitle ?? title,
      description: twitterDescription ?? ogDescription ?? description,
      images: [`${SITE}/logo.png`],
    },
  }
}

export const personRef = { '@type': 'Person', '@id': `${SITE}/#person`, name: profile.name, url: `${SITE}/` }

export const areaServed = [
  { '@type': 'City', name: 'Mangaluru' },
  { '@type': 'City', name: 'Bengaluru' },
  { '@type': 'State', name: 'Karnataka' },
  { '@type': 'Country', name: 'India' },
]

const address = {
  '@type': 'PostalAddress',
  addressLocality: 'Mangaluru',
  addressRegion: 'Karnataka',
  addressCountry: 'IN',
}

export const faqPage = (list, id) => ({
  '@type': 'FAQPage',
  ...(id && { '@id': id }),
  mainEntity: list.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
})

// ---------- Projects: tells search engines each project was made by Yathish Acharya ----------
// Built automatically from the projects list in master.js, so new projects are picked up on their own.

const absolute = (href) => (href.startsWith('/') ? `${SITE}${href}` : href)

const slugify = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')

export const projectUrl = (p) => absolute(p.page ?? p.link ?? p.links?.[0]?.href ?? `/#projects`)

export const projectId = (p) => (p.page ? `${SITE}${p.page}#app` : `${SITE}/#project-${slugify(p.title)}`)

function projectJsonLd(p) {
  const os = [
    p.tags.includes('Android') && 'Android',
    p.tags.includes('iOS') && 'iOS',
    p.tags.includes('Web') && 'Web browser',
  ].filter(Boolean)
  const mobileOnly = !p.tags.includes('Web') && (p.tags.includes('iOS') || p.tags.includes('Android'))
  const url = projectUrl(p)
  const storeLinks = (p.links ?? []).filter((l) => /apps\.apple\.com|play\.google\.com/.test(l.href))
  const sameAs = [...new Set([p.link, ...(p.links ?? []).map((l) => l.href)].filter(Boolean).map(absolute))].filter(
    (href) => href !== url && !href.startsWith(SITE),
  )

  return {
    '@type': mobileOnly ? 'MobileApplication' : p.tags.includes('Web') && os.length === 1 ? 'WebApplication' : 'SoftwareApplication',
    '@id': projectId(p),
    name: p.title,
    description: p.description,
    url,
    ...(p.icon && { image: absolute(p.icon) }),
    ...(os.length && { operatingSystem: os.join(', ') }),
    keywords: p.tags.join(', '),
    author: personRef,
    creator: personRef,
    ...(storeLinks.length && { installUrl: storeLinks.map((l) => l.href) }),
    ...(sameAs.length && { sameAs }),
  }
}

export { projectJsonLd }

export const projectsJsonLd = projects.map(projectJsonLd)

export const projectsList = {
  '@type': 'ItemList',
  '@id': `${SITE}/#projects`,
  name: `Projects by ${profile.name}`,
  description: `Websites, web apps and mobile apps designed and developed by ${profile.name}, full stack developer in Mangalore, India.`,
  itemListElement: projects.map((p, i) => ({ '@type': 'ListItem', position: i + 1, item: { '@id': projectId(p) } })),
}

// Structured data for the home page: who you are, what you offer, where, and FAQs
export const homeJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': `${SITE}/#person`,
      name: profile.name,
      alternateName: ['Yathish', 'iamyathz', 'iam.yathz'],
      url: `${SITE}/`,
      image: `${SITE}/logo.png`,
      jobTitle: 'Full Stack Developer',
      description: 'Full stack web and mobile app developer in Mangalore (Mangaluru), Karnataka, India.',
      alumniOf: { '@type': 'CollegeOrUniversity', name: 'University of Mysore' },
      address,
      homeLocation: [
        { '@type': 'City', name: 'Mangaluru (Mangalore), Karnataka, India' },
        { '@type': 'City', name: 'Bengaluru (Bangalore), Karnataka, India' },
      ],
      email: `mailto:${emails.primary}`,
      telephone: phone.replace(/\s/g, '-'),
      knowsAbout: [
        'Web Development', 'Mobile App Development', 'Android Apps', 'iOS Apps',
        'JavaScript', 'Python', 'React.js', 'React Native', 'Next.js', 'Tailwind CSS', 'Expo',
        'Node.js', 'Express.js', 'REST APIs', 'WebSockets', 'MongoDB', 'PostgreSQL', 'Redis',
        'AWS', 'Google Cloud Platform', 'Telegram Bots', 'Web Scraping', 'Automation',
        'AI Agents', 'Data Analysis', 'Data Cleaning', 'Dashboards',
      ],
      sameAs: socials.map((s) => s.href),    },
    {
      '@type': 'ProfessionalService',
      '@id': `${SITE}/#service`,
      name: 'Yathish Acharya – Web, App, Bot & AI Development in Mangalore',
      url: `${SITE}/`,
      image: `${SITE}/logo.png`,
      description:
        'Freelance full stack development in Mangalore (Mangaluru), Karnataka, India: websites, web apps, Android and iOS apps, Telegram bots, automation, web scraping, AI agents, data analysis, data cleaning and dashboards.',
      founder: { '@id': `${SITE}/#person` },
      email: emails.primary,
      telephone: phone.replace(/\s/g, '-'),
      address,
      geo: { '@type': 'GeoCoordinates', latitude: 12.9141, longitude: 74.856 },
      areaServed,
      knowsAbout: [
        'Website Development', 'Web App Development', 'Android App Development', 'iOS App Development',
        'Telegram Bot Development', 'Automation', 'Web Scraping', 'AI Agents',
        'Data Analysis', 'Data Cleaning', 'Dashboards',
      ],
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE}/#website`,
      url: `${SITE}/`,
      name: 'iamyathz – Yathish Acharya',
      inLanguage: 'en-IN',
      author: { '@id': `${SITE}/#person` },
    },
    projectsList,
    ...projectsJsonLd,
    faqPage(faqs, `${SITE}/#faq`),
  ],
}

export function JsonLd({ data }) {
  return (
    <script
      type="application/ld+json"
      // Escape "<" so content can never close the script tag early
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  )
}
