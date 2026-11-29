import Link from 'next/link'
import { profile } from '@/master.js'
import { servicePages } from '@/servicePages.js'
import { JsonLd, SITE, pageMeta } from '@/seo.jsx'
import { Icon } from '@/icons.jsx'
import { ServiceShell, ContactBlock, LocationTag } from '@/components/ServiceShell.jsx'

export const metadata = pageMeta({
  title: 'Developer Services in Mangalore, Karnataka & India | Yathish Acharya',
  description:
    'Website development, Android & iOS apps, Telegram bots, automation, web scraping, AI agents and data analysis by Yathish Acharya, a full stack developer in Mangalore (Mangaluru), Karnataka, India.',
  path: '/services/',
})

const jsonld = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'Developer services in Mangalore',
  itemListElement: servicePages.map((p, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: p.name,
    url: `${SITE}/services/${p.slug}/`,
  })),
}

export default function ServicesIndex() {
  return (
    <ServiceShell>
      <JsonLd data={jsonld} />
      <section className="py-16">
        <LocationTag />
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">Developer Services in Mangalore</h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-zinc-400">
          I&apos;m {profile.name}, a full stack developer in Mangalore (Mangaluru) and Bengaluru. I build websites,
          mobile apps, bots, automations, AI agents and data tools for businesses in Mangalore, across Karnataka and
          India, and worldwide.
        </p>
      </section>
      <section className="grid gap-4 pb-6 sm:grid-cols-2">
        {servicePages.map((p) => (
          <Link
            key={p.slug}
            href={`/services/${p.slug}/`}
            className="group rounded-xl border border-zinc-800 bg-zinc-900/50 p-5 transition hover:border-emerald-400/50"
          >
            <h2 className="flex items-center justify-between font-semibold group-hover:text-emerald-400">
              {p.h1}
              <Icon name="arrow-up-right" className="h-4 w-4" />
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-zinc-400">{p.description}</p>
          </Link>
        ))}
      </section>
      <ContactBlock heading="Have a project in mind?" />
    </ServiceShell>
  )
}
