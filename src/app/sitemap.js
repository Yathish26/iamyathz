import { servicePages } from '@/servicePages.js'
import { SITE } from '@/seo.jsx'
import { eraseMeta } from '@/eraseMeta.js'
import { projectPages } from '@/projectPages.js'

// Served at /sitemap.xml, generated at build time
export default function sitemap() {
  const lastModified = new Date()
  const entry = (path, priority) => ({ url: `${SITE}${path}`, lastModified, changeFrequency: 'monthly', priority })
  return [
    entry('/', 1.0),
    entry('/services/', 0.9),
    ...servicePages.map((p) => entry(`/services/${p.slug}/`, 0.9)),
    entry('/projects/', 0.9),
    ...projectPages.map((p) => entry(`/projects/${p.slug}/`, 0.8)),
    entry(eraseMeta.path, 0.8),
    entry(eraseMeta.supportPath, 0.5),
    entry(eraseMeta.privacyPath, 0.3),
    entry('/Yathish_CV.pdf', 0.5),
  ]
}
