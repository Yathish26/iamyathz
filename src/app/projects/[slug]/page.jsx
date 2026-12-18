import Link from 'next/link'
import { notFound } from 'next/navigation'
import { profile, projects } from '@/master.js'
import { projectPages } from '@/projectPages.js'
import { servicePages } from '@/servicePages.js'
import { JsonLd, SITE, pageMeta, faqPage, projectJsonLd } from '@/seo.jsx'
import { Icon } from '@/icons.jsx'
import { ServiceShell, ContactBlock } from '@/components/ServiceShell.jsx'

// Only the slugs in projectPages.js exist; everything else is a 404.
// (Erase Meta has its own folder at /projects/erase-meta/.)
export const dynamicParams = false

export function generateStaticParams() {
  return projectPages.map((p) => ({ slug: p.slug }))
}

const findPage = (slug) => {
  const page = projectPages.find((p) => p.slug === slug)
  const project = page && projects.find((x) => x.title === page.project)
  return page && project ? { page, project } : null
}

export async function generateMetadata({ params }) {
  const found = findPage((await params).slug)
  if (!found) return {}
  const { page, project } = found
  return {
    ...pageMeta({
      title: page.title,
      description: page.description,
      path: `/projects/${page.slug}/`,
      ogTitle: page.h1,
      extra: project.icon ? { openGraph: { images: [{ url: `${SITE}${project.icon}`, alt: `${project.title} icon` }] } } : {},
    }),
    keywords: [project.title, `${project.title} app`, ...project.tags, profile.name],
  }
}

const platformLabel = { iOS: 'iPhone', Android: 'Android', Web: 'Web' }

export default async function ProjectPage({ params }) {
  const found = findPage((await params).slug)
  if (!found) notFound()
  const { page, project } = found

  const url = `${SITE}/projects/${page.slug}/`
  const platforms = project.tags.filter((t) => platformLabel[t]).map((t) => platformLabel[t])
  const buttons = [
    ...(project.link && !project.links?.some((l) => l.href === project.link) ? [{ label: 'Visit website', href: project.link }] : []),
    ...(project.links ?? []),
  ]
  const services = page.services.map((s) => servicePages.find((x) => x.slug === s)).filter(Boolean)
  const others = projects.filter((x) => x.title !== project.title && x.page)

  const jsonld = {
    '@context': 'https://schema.org',
    '@graph': [
      { ...projectJsonLd(project), name: project.title, description: page.description, applicationCategory: page.category },
      {
        '@type': 'WebPage',
        '@id': `${url}#webpage`,
        url,
        name: page.title,
        description: page.description,
        inLanguage: 'en-IN',
        about: { '@id': projectJsonLd(project)['@id'] },
        author: { '@id': `${SITE}/#person` },
        isPartOf: { '@id': `${SITE}/#website` },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
          { '@type': 'ListItem', position: 2, name: 'Projects', item: `${SITE}/projects/` },
          { '@type': 'ListItem', position: 3, name: project.title, item: url },
        ],
      },
      faqPage(page.faqs),
    ],
  }

  return (
    <ServiceShell>
      <JsonLd data={jsonld} />
      <nav aria-label="Breadcrumb" className="pt-10 text-sm text-zinc-500">
        <Link href="/" className="hover:text-zinc-300">Home</Link> /{' '}
        <Link href="/projects/" className="hover:text-zinc-300">Projects</Link> /{' '}
        <span className="text-zinc-400">{project.title}</span>
      </nav>

      {/* Hero */}
      <section className="py-12">
        {project.icon && (
          <img src={project.icon} alt={`${project.title} icon`} className="mb-6 h-20 w-20 rounded-2xl" />
        )}
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">{page.h1}</h1>
        <p className="mt-4 text-xl text-zinc-300">{page.tagline}</p>
        {platforms.length > 0 && (
          <p className="mt-4 flex flex-wrap gap-2">
            {platforms.map((pl) => (
              <span key={pl} className="rounded-full bg-emerald-400/10 px-3 py-1 font-mono text-xs text-emerald-400">
                {pl}
              </span>
            ))}
          </p>
        )}
        {buttons.length > 0 && (
          <div className="mt-8 flex flex-wrap gap-3">
            {buttons.map((b, i) => {
              const internal = b.href.startsWith('/')
              const Tag = internal ? Link : 'a'
              return (
                <Tag
                  key={b.label}
                  href={b.href}
                  {...(!internal && { target: '_blank', rel: 'noreferrer' })}
                  className={
                    i === 0
                      ? 'inline-flex items-center gap-1.5 rounded-lg bg-emerald-400 px-5 py-3 font-medium text-zinc-950 transition hover:bg-emerald-300'
                      : 'inline-flex items-center gap-1.5 rounded-lg border border-zinc-700 px-5 py-3 font-medium transition hover:border-emerald-400 hover:text-emerald-400'
                  }
                >
                  {b.label}
                  <Icon name="arrow-up-right" className="h-4 w-4" />
                </Tag>
              )
            })}
          </div>
        )}
        {project.note && <p className="mt-4 text-sm text-zinc-500">{project.note}</p>}
      </section>

      {/* Overview */}
      <section className="py-8">
        <h2 className="mb-4 text-2xl font-bold">About {project.title}</h2>
        <div className="space-y-4 leading-relaxed text-zinc-400">
          {page.overview.map((para) => (
            <p key={para.slice(0, 32)}>{para}</p>
          ))}
        </div>
      </section>

      {project.highlight && (
        <section className="py-6">
          <div className="flex gap-4 rounded-2xl border border-emerald-400/30 bg-emerald-400/5 p-6">
            <Icon name="bot" className="mt-0.5 h-6 w-6 shrink-0 text-emerald-400" />
            <div>
              <h2 className="text-lg font-semibold text-emerald-400">{project.highlight.title}</h2>
              <p className="mt-1 text-sm leading-relaxed text-zinc-400">{project.highlight.text}</p>
            </div>
          </div>
        </section>
      )}

      {/* Features */}
      <section className="py-8">
        <h2 className="mb-6 text-2xl font-bold">Features</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {page.features.map((f) => (
            <div key={f.t} className="rounded-lg border border-zinc-800 bg-zinc-900/50 px-4 py-3">
              <h3 className="flex items-center gap-2 text-sm font-semibold">
                <span className="text-emerald-400"><Icon name="check" className="h-4 w-4" /></span>
                {f.t}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">{f.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* My role */}
      <section className="py-8">
        <h2 className="mb-4 text-2xl font-bold">What I built</h2>
        <ul className="space-y-3 text-zinc-400">
          {page.role.map((r) => (
            <li key={r} className="flex gap-3">
              <span className="mt-1 text-emerald-400"><Icon name="check" className="h-4 w-4" /></span>
              <span>{r}</span>
            </li>
          ))}
        </ul>
      </section>

      {page.tech.length > 0 && (
        <section className="py-8">
          <h2 className="mb-4 text-2xl font-bold">Tech stack</h2>
          <ul className="flex flex-wrap gap-2">
            {page.tech.map((t) => (
              <li key={t} className="rounded-full border border-zinc-800 bg-zinc-900 px-4 py-1.5 text-sm text-zinc-300">{t}</li>
            ))}
          </ul>
        </section>
      )}

      {/* FAQ */}
      <section className="py-8">
        <h2 className="mb-4 text-2xl font-bold">Frequently asked questions</h2>
        <div className="divide-y divide-zinc-800 rounded-xl border border-zinc-800">
          {page.faqs.map((f) => (
            <div key={f.q} className="px-5 py-4">
              <h3 className="font-medium">{f.q}</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">{f.a}</p>
            </div>
          ))}
        </div>
      </section>

      {services.length > 0 && (
        <section className="py-8">
          <h2 className="mb-4 text-2xl font-bold">Want something like {project.title}?</h2>
          <div className="flex flex-wrap gap-2">
            {services.map((s) => (
              <Link
                key={s.slug}
                href={`/services/${s.slug}/`}
                className="inline-flex items-center gap-1 rounded-lg border border-zinc-800 px-4 py-2 text-sm text-zinc-300 transition hover:border-emerald-400 hover:text-emerald-400"
              >
                {s.name}
                <Icon name="arrow-up-right" className="h-3.5 w-3.5" />
              </Link>
            ))}
          </div>
        </section>
      )}

      <ContactBlock heading={`Want an app like ${project.title}? Let's talk.`} />

      {/* Other projects */}
      <section className="pb-16">
        <h2 className="mb-4 text-lg font-semibold">More projects</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {others.map((o) => (
            <Link
              key={o.title}
              href={o.page}
              className="flex items-center gap-3 rounded-lg border border-zinc-800 bg-zinc-900/50 p-3 transition hover:border-emerald-400/50"
            >
              {o.icon && <img src={o.icon} alt={`${o.title} icon`} className="h-10 w-10 shrink-0 rounded-xl" loading="lazy" />}
              <span className="font-medium">{o.title}</span>
            </Link>
          ))}
        </div>
      </section>
    </ServiceShell>
  )
}
