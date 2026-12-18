import Link from 'next/link'
import { notFound } from 'next/navigation'
import { projects } from '@/master.js'
import { servicePages } from '@/servicePages.js'
import { JsonLd, SITE, pageMeta, personRef, areaServed, faqPage } from '@/seo.jsx'
import { Icon } from '@/icons.jsx'
import { ServiceShell, ContactBlock, LocationTag } from '@/components/ServiceShell.jsx'

// Only the slugs in servicePages.js exist; everything else is a 404
export const dynamicParams = false

export function generateStaticParams() {
  return servicePages.map((p) => ({ slug: p.slug }))
}

const findPage = (slug) => servicePages.find((p) => p.slug === slug)

export async function generateMetadata({ params }) {
  const p = findPage((await params).slug)
  if (!p) return {}
  return pageMeta({ title: p.title, description: p.description, path: `/services/${p.slug}/` })
}

const reasons = [
  ['Real products in production.', 'I built the Grojet delivery platform end to end: customer, merchant and rider apps, admin panel, live tracking, payments and automatic rider assignment.'],
  ['Local and reachable.', 'Based in Mangalore (Mangaluru) and also working from Bengaluru, so we can meet in person or work fully online.'],
  ['Full stack, one person.', 'Design, frontend, backend, database, deployment and launch, without passing your project between teams.'],
  ['Clients anywhere.', 'Mangalore, Udupi, Bengaluru, the rest of Karnataka, across India and worldwide.'],
]

const steps = ['Tell me what you need', 'Get a clear plan & quote', 'I build it, with regular updates', 'Launch & ongoing support']

export default async function ServicePage({ params }) {
  const p = findPage((await params).slug)
  if (!p) notFound()

  const url = `${SITE}/services/${p.slug}/`
  const related = p.projects.map((t) => projects.find((x) => x.title === t)).filter(Boolean)
  const others = servicePages.filter((o) => o.slug !== p.slug)

  const jsonld = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        '@id': `${url}#service`,
        name: `${p.name} in Mangalore`,
        serviceType: p.name,
        description: p.description,
        url,
        provider: personRef,
        areaServed,
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
          { '@type': 'ListItem', position: 2, name: 'Services', item: `${SITE}/services/` },
          { '@type': 'ListItem', position: 3, name: p.name, item: url },
        ],
      },
      faqPage(p.faqs),
    ],
  }

  return (
    <ServiceShell>
      <JsonLd data={jsonld} />
      <nav aria-label="Breadcrumb" className="pt-10 text-sm text-zinc-500">
        <Link href="/" className="hover:text-zinc-300">Home</Link> /{' '}
        <Link href="/services/" className="hover:text-zinc-300">Services</Link> /{' '}
        <span className="text-zinc-400">{p.name}</span>
      </nav>

      <section className="py-12">
        <LocationTag />
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">{p.h1}</h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-zinc-400">{p.lead}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#contact" className="rounded-lg bg-emerald-400 px-6 py-3 font-medium text-zinc-950 transition hover:bg-emerald-300">
            Get a free quote
          </a>
          <Link href="/#projects" className="rounded-lg border border-zinc-700 px-6 py-3 font-medium transition hover:border-zinc-400">
            See my work
          </Link>
        </div>
      </section>

      <section className="py-10">
        <h2 className="mb-6 text-2xl font-bold">What I offer</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {p.offerings.map((o) => (
            <div key={o.t} className="rounded-lg border border-zinc-800 bg-zinc-900/50 px-4 py-3">
              <h3 className="flex items-center gap-2 text-sm font-semibold">
                <span className="text-emerald-400"><Icon name="check" className="h-4 w-4" /></span>
                {o.t}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">{o.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-10">
        <h2 className="mb-4 text-2xl font-bold">Why work with me</h2>
        <ul className="space-y-3 text-zinc-400">
          {reasons.map(([strong, text]) => (
            <li key={strong} className="flex gap-3">
              <span className="mt-1 text-emerald-400"><Icon name="check" className="h-4 w-4" /></span>
              <span><strong className="text-zinc-200">{strong}</strong> {text}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="py-10">
        <h2 className="mb-4 text-2xl font-bold">How it works</h2>
        <ol className="grid gap-3 sm:grid-cols-4">
          {steps.map((s, i) => (
            <li key={s} className="rounded-lg border border-zinc-800 bg-zinc-900/50 px-4 py-3 text-sm">
              <span className="font-mono text-emerald-400">0{i + 1}</span>
              <p className="mt-1 text-zinc-300">{s}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="py-10">
        <h2 className="mb-4 text-2xl font-bold">Technologies</h2>
        <ul className="flex flex-wrap gap-2">
          {p.tech.map((t) => (
            <li key={t} className="rounded-full border border-zinc-800 bg-zinc-900 px-4 py-1.5 text-sm text-zinc-300">{t}</li>
          ))}
        </ul>
      </section>

      {related.length > 0 && (
        <section className="py-10">
          <h2 className="mb-4 text-2xl font-bold">Related projects</h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {related.map((r) => (
              <div key={r.title} className="flex gap-4 rounded-lg border border-zinc-800 bg-zinc-900/50 p-4">
                {r.icon && <img src={r.icon} alt={`${r.title} icon`} className="h-12 w-12 shrink-0 rounded-xl" loading="lazy" />}
                <div>
                  <h3 className="font-semibold">
                    {r.page ? (
                      <Link href={r.page} className="inline-flex items-center gap-1 hover:text-emerald-400">
                        {r.title}
                        <Icon name="arrow-up-right" className="h-4 w-4" />
                      </Link>
                    ) : r.link ? (
                      <a href={r.link} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:text-emerald-400">
                        {r.title}
                        <Icon name="arrow-up-right" className="h-4 w-4" />
                      </a>
                    ) : (
                      r.title
                    )}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-zinc-400">{r.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      <section className="py-10">
        <h2 className="mb-4 text-2xl font-bold">Frequently asked questions</h2>
        <div className="divide-y divide-zinc-800 rounded-xl border border-zinc-800">
          {p.faqs.map((f) => (
            <div key={f.q} className="px-5 py-4">
              <h3 className="font-medium">{f.q}</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">{f.a}</p>
            </div>
          ))}
        </div>
      </section>

      <ContactBlock heading={`Need ${p.name.toLowerCase()} in Mangalore or anywhere in India?`} />

      <section className="pb-16">
        <h2 className="mb-4 text-lg font-semibold">Other services</h2>
        <div className="flex flex-wrap gap-2">
          {others.map((o) => (
            <Link
              key={o.slug}
              href={`/services/${o.slug}/`}
              className="rounded-lg border border-zinc-800 px-3 py-1.5 text-sm text-zinc-300 transition hover:border-emerald-400 hover:text-emerald-400"
            >
              {o.name}
            </Link>
          ))}
        </div>
      </section>
    </ServiceShell>
  )
}
