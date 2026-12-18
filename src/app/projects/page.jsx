import Link from 'next/link'
import { profile, projects } from '@/master.js'
import { JsonLd, SITE, pageMeta, projectsList, projectsJsonLd } from '@/seo.jsx'
import { Icon } from '@/icons.jsx'
import { ServiceShell, ContactBlock, LocationTag } from '@/components/ServiceShell.jsx'

export const metadata = pageMeta({
  title: 'Projects – Apps, Websites & Platforms by Yathish Acharya, Developer in Mangalore',
  description:
    'Apps and platforms by Yathish Acharya: Grojet grocery delivery, Erase Meta, Teleque, ALEOS rewards, Seva Mein, Hirearrive, Cuisineberg and more. Web, Android and iOS, built in Mangalore, India.',
  path: '/projects/',
})

const jsonld = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'CollectionPage',
      '@id': `${SITE}/projects/#webpage`,
      url: `${SITE}/projects/`,
      name: `Projects by ${profile.name}`,
      inLanguage: 'en-IN',
      author: { '@id': `${SITE}/#person` },
      mainEntity: { '@id': `${SITE}/#projects` },
    },
    projectsList,
    ...projectsJsonLd,
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
        { '@type': 'ListItem', position: 2, name: 'Projects', item: `${SITE}/projects/` },
      ],
    },
  ],
}

export default function ProjectsPage() {
  return (
    <ServiceShell>
      <JsonLd data={jsonld} />
      <nav aria-label="Breadcrumb" className="pt-10 text-sm text-zinc-500">
        <Link href="/" className="hover:text-zinc-300">Home</Link> /{' '}
        <span className="text-zinc-400">Projects</span>
      </nav>

      <section className="py-12">
        <LocationTag />
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">Projects</h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-zinc-400">
          Delivery platforms, mobile apps, marketplaces, job portals, restaurant software and Telegram tools, live on
          the web, Google Play and the App Store.
        </p>
      </section>

      <section className="pb-8">
        <div className="grid gap-4 sm:grid-cols-2">
          {projects.map((p) => (
            <Link
              key={p.title}
              href={p.page ?? p.link ?? '/#projects'}
              className="flex flex-col rounded-xl border border-zinc-800 bg-zinc-900/50 p-5 transition hover:border-emerald-400/50"
            >
              <div className="flex items-center gap-4">
                {p.icon && <img src={p.icon} alt={`${p.title} icon`} className="h-12 w-12 shrink-0 rounded-xl" loading="lazy" />}
                <h2 className="inline-flex items-center gap-1.5 text-lg font-semibold">
                  {p.title}
                  <Icon name="arrow-up-right" className="h-4 w-4" />
                </h2>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-zinc-400">{p.description}</p>
              <p className="mt-auto flex flex-wrap gap-2 pt-4">
                {p.tags.map((t) => (
                  <span key={t} className="font-mono text-xs text-zinc-500">#{t}</span>
                ))}
              </p>
            </Link>
          ))}
        </div>
      </section>

      <ContactBlock heading="Have a project in mind?" />
    </ServiceShell>
  )
}
