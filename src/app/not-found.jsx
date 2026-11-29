// Shown for any URL that doesn't exist (and for unknown /services/<slug>/ pages).
// Next.js serves it with a 404 status and a noindex robots tag automatically.
import Link from 'next/link'
import { profile } from '@/master.js'
import { servicePages } from '@/servicePages.js'
import { Icon } from '@/icons.jsx'

export const metadata = {
  title: { absolute: 'Page not found | iamyathz' },
  description: 'This page does not exist. Head back to the home page or browse the services.',
  // Override the site-wide "index, follow" so the 404 doesn't carry two conflicting robots tags
  robots: { index: false, follow: true },
}

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-screen max-w-4xl flex-col justify-center px-6 py-16">
      <Link href="/" aria-label={`${profile.name} – home`} className="mb-10 w-fit">
        <img
          src={profile.logo}
          alt={profile.handle}
          className="h-14 w-auto transition duration-300 hover:scale-110"
          style={{
            imageRendering: 'pixelated',
            filter: 'drop-shadow(0 0 1px rgba(255,255,255,0.6)) drop-shadow(0 0 8px rgba(52,211,153,0.45))',
          }}
        />
      </Link>

      <p className="font-mono text-sm text-emerald-400">Error 404</p>
      <h1 className="mt-3 text-5xl font-bold tracking-tight sm:text-7xl">Page not found.</h1>
      <p className="mt-6 max-w-xl text-lg leading-relaxed text-zinc-400">
        The page you&apos;re looking for doesn&apos;t exist or has moved. Check the URL, or pick one of the links
        below.
      </p>

      <div className="mt-10 flex flex-wrap gap-4">
        <Link
          href="/"
          className="rounded-lg bg-emerald-400 px-6 py-3 font-medium text-zinc-950 transition hover:bg-emerald-300"
        >
          Back to home
        </Link>
        <Link
          href="/#projects"
          className="rounded-lg border border-zinc-700 px-6 py-3 font-medium transition hover:border-zinc-400"
        >
          See my work
        </Link>
        <Link
          href="/#contact"
          className="rounded-lg border border-zinc-700 px-6 py-3 font-medium transition hover:border-emerald-400 hover:text-emerald-400"
        >
          Get in touch
        </Link>
      </div>

      <section className="mt-16">
        <h2 className="mb-4 font-mono text-xs uppercase tracking-wider text-zinc-500">Services</h2>
        <div className="flex flex-wrap gap-2">
          {servicePages.map((p) => (
            <Link
              key={p.slug}
              href={`/services/${p.slug}/`}
              className="inline-flex items-center gap-1 rounded-lg border border-zinc-800 px-3 py-1.5 text-sm text-zinc-300 transition hover:border-emerald-400 hover:text-emerald-400"
            >
              {p.name}
              <Icon name="arrow-up-right" className="h-3 w-3" />
            </Link>
          ))}
        </div>
      </section>
    </main>
  )
}
