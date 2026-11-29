import { servicePages } from '@/servicePages.js'
import { SITE } from '@/seo.jsx'

// Served at /sitemap.xml, generated at build time
export default function sitemap() {
  const lastModified = new Date()
  const entry = (path, priority) => ({ url: `${SITE}${path}`, lastModified, changeFrequency: 'monthly', priority })
  return [
    entry('/', 1.0),
    entry('/services/', 0.9),
    ...servicePages.map((p) => entry(`/services/${p.slug}/`, 0.9)),
    entry('/Yathish_CV.pdf', 0.5),
  ]
}
