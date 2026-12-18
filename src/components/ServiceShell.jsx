// Shared header, contact block and footer for the /services pages.
import Link from 'next/link'
import { profile, emails, phone, socials, projects } from '@/master.js'
import { servicePages } from '@/servicePages.js'
import { tel } from '@/seo.jsx'
import { Icon } from '@/icons.jsx'

export function ServiceShell({ children }) {
  return (
    <>
      <header className="sticky top-0 z-10 border-b border-zinc-800/60 bg-zinc-950/80 backdrop-blur">
        <nav className="mx-auto flex max-w-4xl items-center justify-between px-6 py-4">
          <Link href="/" aria-label={`${profile.name} – home`}>
            <img
              src={profile.logo}
              alt={profile.handle}
              className="h-10 w-auto"
              style={{
                imageRendering: 'pixelated',
                filter: 'drop-shadow(0 0 1px rgba(255,255,255,0.6)) drop-shadow(0 0 8px rgba(52,211,153,0.45))',
              }}
            />
          </Link>
          <div className="flex gap-6 text-sm text-zinc-400">
            <Link href="/services/" className="hover:text-zinc-100">Services</Link>
            <Link href="/projects/" className="hover:text-zinc-100">Projects</Link>
            <a href="#contact" className="hover:text-zinc-100">Contact</a>
          </div>
        </nav>
      </header>
      <main className="mx-auto max-w-4xl px-6">{children}</main>
      <footer className="border-t border-zinc-800/60 py-8">
        <div className="mx-auto max-w-4xl px-6 text-sm text-zinc-500">
          <p className="mb-3 font-medium text-zinc-400">Developer services in Mangalore, Karnataka &amp; India</p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {servicePages.map((p) => (
              <li key={p.slug}>
                <Link href={`/services/${p.slug}/`} className="hover:text-emerald-400">{p.name}</Link>
              </li>
            ))}
          </ul>
          <p className="mb-3 mt-6 font-medium text-zinc-400">Projects</p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {projects
              .filter((p) => p.page)
              .map((p) => (
                <li key={p.title}>
                  <Link href={p.page} className="hover:text-emerald-400">{p.title}</Link>
                </li>
              ))}
          </ul>
          <p className="mt-6 flex flex-wrap gap-x-4 gap-y-1">
            <Link href="/" className="hover:text-emerald-400">{profile.name}</Link>
            {socials.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="hover:text-emerald-400">
                {s.label}
              </a>
            ))}
          </p>
        </div>
      </footer>
    </>
  )
}

export function ContactBlock({ heading }) {
  return (
    <section id="contact" className="scroll-mt-20 py-16">
      <div className="rounded-2xl border border-emerald-400/30 bg-emerald-400/5 p-8 text-center">
        <h2 className="text-2xl font-bold">{heading}</h2>
        <p className="mx-auto mt-3 max-w-lg text-zinc-400">
          Tell me what you need. I reply quickly and can meet in person in Mangalore or Bengaluru, or work fully online.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <a
            href={`mailto:${emails.primary}`}
            className="inline-flex items-center gap-2 rounded-lg bg-emerald-400 px-5 py-3 font-medium text-zinc-950 transition hover:bg-emerald-300"
          >
            <Icon name="mail" />
            {emails.primary}
          </a>
          <a
            href={`tel:${tel}`}
            className="inline-flex items-center gap-2 rounded-lg border border-zinc-700 px-5 py-3 font-medium transition hover:border-emerald-400 hover:text-emerald-400"
          >
            <Icon name="phone" />
            {phone}
          </a>
        </div>
        <p className="mt-5 inline-flex items-center gap-1.5 text-sm text-zinc-500">
          <Icon name="map-pin" className="h-4 w-4 text-emerald-400" />
          {profile.location}
        </p>
      </div>
    </section>
  )
}

export function LocationTag() {
  return (
    <p className="mb-4 inline-flex items-center gap-1.5 font-mono text-sm text-emerald-400">
      <Icon name="map-pin" className="h-4 w-4 text-emerald-400" />
      Mangalore (Mangaluru), Karnataka, India
    </p>
  )
}
