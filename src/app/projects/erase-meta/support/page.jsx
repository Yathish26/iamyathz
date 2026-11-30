import { emails } from '@/master.js'
import { eraseMeta, eraseMetaFaqs } from '@/eraseMeta.js'
import { JsonLd, SITE, pageMeta, faqPage } from '@/seo.jsx'
import { Icon } from '@/icons.jsx'
import { AppShell } from '@/components/AppShell.jsx'

export const metadata = pageMeta({
  title: 'Erase Meta Support – Help & Contact',
  description: 'Get help with Erase Meta for iPhone: answers to common questions and how to contact the developer.',
  path: eraseMeta.supportPath,
})

const mailto = `mailto:${emails.primary}?subject=${encodeURIComponent(`Erase Meta support (v${eraseMeta.version})`)}`

export default function EraseMetaSupport() {
  return (
    <AppShell>
      <JsonLd data={{ '@context': 'https://schema.org', ...faqPage(eraseMetaFaqs, `${SITE}${eraseMeta.supportPath}#faq`) }} />

      <section className="py-16">
        <p className="mb-3 font-mono text-sm text-blue-400">Support</p>
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">How can I help?</h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-zinc-400">
          Questions, bug reports and feature ideas for Erase Meta are all welcome. Check the answers below, or email
          me directly. I usually reply within a day or two.
        </p>
      </section>

      <section className="pb-10">
        <div className="rounded-2xl border border-blue-400/30 bg-blue-500/5 p-8">
          <h2 className="text-xl font-bold">Contact support</h2>
          <p className="mt-2 max-w-lg text-sm text-zinc-400">
            Include your iPhone model, iOS version and what happened. A screenshot helps, but please don’t send photos
            you want to keep private.
          </p>
          <a
            href={mailto}
            className="mt-5 inline-flex items-center gap-2 rounded-lg bg-blue-500 px-5 py-3 font-medium text-white transition hover:bg-blue-400"
          >
            <Icon name="mail" />
            {emails.primary}
          </a>
        </div>
      </section>

      <section id="faq" className="scroll-mt-20 py-10">
        <h2 className="mb-6 text-2xl font-bold">Frequently asked questions</h2>
        <div className="divide-y divide-zinc-800 rounded-xl border border-zinc-800">
          {eraseMetaFaqs.map((f) => (
            <details key={f.q} className="group px-5 py-4">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium [&::-webkit-details-marker]:hidden">
                {f.q}
                <span className="text-zinc-500 transition group-open:rotate-45" aria-hidden="true">
                  <Icon name="plus" className="h-4 w-4" />
                </span>
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-zinc-400">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="pb-20 pt-6">
        <h2 className="mb-3 text-lg font-semibold">App details</h2>
        <dl className="grid gap-x-6 gap-y-2 text-sm sm:grid-cols-[10rem_1fr]">
          <dt className="text-zinc-500">Version</dt>
          <dd className="text-zinc-300">{eraseMeta.version}</dd>
          <dt className="text-zinc-500">Platform</dt>
          <dd className="text-zinc-300">iPhone (iOS)</dd>
          <dt className="text-zinc-500">Developer</dt>
          <dd className="text-zinc-300">Yathish Acharya, Mangaluru, India</dd>
        </dl>
      </section>
    </AppShell>
  )
}
