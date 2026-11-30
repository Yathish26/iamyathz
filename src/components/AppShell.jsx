// Shared header and footer for the Erase Meta app pages.
import Link from 'next/link'
import { profile, emails } from '@/master.js'
import { eraseMeta } from '@/eraseMeta.js'
import { Icon } from '@/icons.jsx'

const nav = [
  { label: 'Overview', href: eraseMeta.path },
  { label: 'Support', href: eraseMeta.supportPath },
  { label: 'Privacy', href: eraseMeta.privacyPath },
]

export function AppShell({ children }) {
  return (
    <div className="min-h-screen bg-zinc-950 bg-[radial-gradient(60rem_30rem_at_50%_-10rem,rgba(29,78,216,0.28),transparent)]">
      <header className="sticky top-0 z-10 border-b border-zinc-800/60 bg-zinc-950/80 backdrop-blur">
        <nav className="mx-auto flex max-w-4xl items-center justify-between gap-4 px-6 py-4">
          <Link href={eraseMeta.path} className="flex items-center gap-2.5 font-semibold">
            <img src={eraseMeta.icon} alt="" className="h-8 w-8 rounded-lg" />
            {eraseMeta.name}
          </Link>
          <div className="flex gap-5 text-sm text-zinc-400">
            {nav.map((n) => (
              <Link key={n.href} href={n.href} className="hover:text-zinc-100">
                {n.label}
              </Link>
            ))}
          </div>
        </nav>
      </header>
      <main className="mx-auto max-w-4xl px-6">{children}</main>
      <footer className="border-t border-zinc-800/60 py-8">
        <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-4 px-6 text-sm text-zinc-500">
          <p>
            {eraseMeta.name} is made by{' '}
            <Link href="/" className="text-zinc-300 hover:text-blue-400">
              {profile.name}
            </Link>
            .
          </p>
          <p className="flex flex-wrap gap-x-5 gap-y-2">
            {nav.map((n) => (
              <Link key={n.href} href={n.href} className="hover:text-blue-400">
                {n.label}
              </Link>
            ))}
            <a href={`mailto:${emails.primary}?subject=${encodeURIComponent('Erase Meta')}`} className="hover:text-blue-400">
              Contact
            </a>
          </p>
        </div>
      </footer>
    </div>
  )
}

// App Store button, or a "coming soon" pill until the link is set in eraseMeta.js
export function AppStoreButton() {
  if (!eraseMeta.appStore) {
    return (
      <span className="inline-flex items-center gap-2 rounded-lg border border-zinc-700 px-6 py-3 font-medium text-zinc-400">
        <Icon name="smartphone" className="h-5 w-5" />
        Coming soon to the App Store
      </span>
    )
  }
  return (
    <a
      href={eraseMeta.appStore}
      target="_blank"
      rel="noreferrer"
      className="inline-flex items-center gap-2 rounded-lg bg-blue-500 px-6 py-3 font-medium text-white transition hover:bg-blue-400"
    >
      <Icon name="download" className="h-5 w-5" />
      Download on the App Store
    </a>
  )
}
