import Link from 'next/link'
import { eraseMeta, eraseMetaSteps, eraseMetaFields, eraseMetaFeatures } from '@/eraseMeta.js'
import { JsonLd, SITE, pageMeta, personRef } from '@/seo.jsx'
import { Icon } from '@/icons.jsx'
import { AppShell, AppStoreButton } from '@/components/AppShell.jsx'

const title = 'Erase Meta – Remove Photo Metadata & GPS Location on iPhone'

export const metadata = pageMeta({
  title,
  description: eraseMeta.description,
  path: eraseMeta.path,
  extra: { openGraph: { images: [{ url: `${SITE}${eraseMeta.icon}`, alt: 'Erase Meta app icon' }] } },
})

const url = `${SITE}${eraseMeta.path}`

const jsonld = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'MobileApplication',
      '@id': `${url}#app`,
      name: eraseMeta.name,
      description: eraseMeta.description,
      url,
      image: `${SITE}${eraseMeta.icon}`,
      operatingSystem: 'iOS',
      applicationCategory: 'PhotographyApplication',
      softwareVersion: eraseMeta.version,
      author: personRef,
      ...(eraseMeta.appStore && { downloadUrl: eraseMeta.appStore, installUrl: eraseMeta.appStore }),
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
        { '@type': 'ListItem', position: 2, name: 'Projects', item: `${SITE}/#projects` },
        { '@type': 'ListItem', position: 3, name: eraseMeta.name, item: url },
      ],
    },
  ],
}

export default function EraseMetaPage() {
  return (
    <AppShell>
      <JsonLd data={jsonld} />

      {/* Hero */}
      <section className="py-20 text-center sm:py-28">
        <img
          src={eraseMeta.icon}
          alt="Erase Meta app icon"
          className="mx-auto h-28 w-28 rounded-[1.75rem] shadow-[0_20px_60px_-15px_rgba(37,99,235,0.6)]"
        />
        <h1 className="mt-8 text-5xl font-bold tracking-tight sm:text-6xl">{eraseMeta.name}</h1>
        <p className="mx-auto mt-4 max-w-xl text-xl text-zinc-300">{eraseMeta.tagline}</p>
        <p className="mx-auto mt-4 max-w-xl leading-relaxed text-zinc-400">
          Every photo you take carries hidden data: where it was taken, which phone took it, when, and what software
          edited it. Erase Meta shows you what’s inside and gives you a clean copy without it.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <AppStoreButton />
          <Link
            href={eraseMeta.supportPath}
            className="rounded-lg border border-zinc-700 px-6 py-3 font-medium transition hover:border-zinc-400"
          >
            Get help
          </Link>
        </div>
        <p className="mt-5 font-mono text-xs text-zinc-500">For iPhone · No accounts, ads or tracking</p>
      </section>

      {/* What's hiding */}
      <section className="py-12">
        <h2 className="text-2xl font-bold">What’s hiding in your photos</h2>
        <p className="mb-6 mt-2 text-sm text-zinc-400">
          Share a photo straight from your camera roll and this can go with it.
        </p>
        <div className="grid gap-3 sm:grid-cols-2">
          {eraseMetaFields.map((f) => (
            <div key={f.t} className="rounded-lg border border-zinc-800 bg-zinc-900/50 px-4 py-3">
              <h3 className="text-sm font-semibold">
                <span className="text-zinc-500 line-through decoration-blue-400 decoration-2">{f.t}</span>
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">{f.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="py-12">
        <h2 className="mb-6 text-2xl font-bold">How it works</h2>
        <ol className="grid gap-3 sm:grid-cols-4">
          {eraseMetaSteps.map((s, i) => (
            <li key={s.t} className="rounded-lg border border-zinc-800 bg-zinc-900/50 px-4 py-3">
              <span className="font-mono text-sm text-blue-400">0{i + 1}</span>
              <h3 className="mt-1 text-sm font-semibold">{s.t}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">{s.d}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Features */}
      <section className="py-12">
        <h2 className="mb-6 text-2xl font-bold">Features</h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {eraseMetaFeatures.map((f) => (
            <div key={f.t} className="rounded-lg border border-zinc-800 bg-zinc-900/50 px-4 py-3">
              <h3 className="flex items-center gap-2 text-sm font-semibold">
                <span className="text-blue-400">
                  <Icon name="check" className="h-4 w-4" />
                </span>
                {f.t}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">{f.d}</p>
            </div>
          ))}
        </div>
        <p className="mt-6 rounded-lg border border-zinc-800 px-4 py-3 text-xs leading-relaxed text-zinc-500">
          <strong className="text-zinc-300">Good to know:</strong> re-exporting removes embedded metadata such as EXIF
          and GPS. It does not remove invisible watermarks or other signals stored in the pixels themselves.
        </p>
      </section>

      {/* Privacy */}
      <section className="py-12">
        <div className="rounded-2xl border border-blue-400/30 bg-blue-500/5 p-8 text-center">
          <h2 className="text-2xl font-bold">Private by design</h2>
          <p className="mx-auto mt-3 max-w-lg text-zinc-400">
            Erase Meta collects no data. Photos are processed entirely on your iPhone, with no account, no uploads
            and no analytics.
          </p>
          <Link
            href={eraseMeta.privacyPath}
            className="mt-5 inline-flex items-center gap-1.5 text-sm text-blue-400 hover:text-blue-300"
          >
            Read the privacy policy
            <Icon name="arrow-up-right" className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <section className="pb-20 pt-6 text-center">
        <h2 className="text-2xl font-bold">Clean your first photo</h2>
        <div className="mt-6 flex justify-center">
          <AppStoreButton />
        </div>
      </section>
    </AppShell>
  )
}
