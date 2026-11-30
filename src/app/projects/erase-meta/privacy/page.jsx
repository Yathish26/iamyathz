import { emails } from '@/master.js'
import { eraseMeta } from '@/eraseMeta.js'
import { pageMeta } from '@/seo.jsx'
import { AppShell } from '@/components/AppShell.jsx'

export const metadata = pageMeta({
  title: 'Erase Meta Privacy Policy',
  description: 'Erase Meta does not collect, store or transmit personal data. Photos are processed entirely on your iPhone.',
  path: eraseMeta.privacyPath,
})

const sections = [
  {
    h: 'The short version',
    p: [
      'Erase Meta does not collect, store or transmit personal data. Photos are processed entirely on your iPhone. There is no account, no advertising and no analytics.',
    ],
  },
  {
    h: 'Your photos',
    p: [
      'When you pick a photo, Erase Meta reads it and its metadata on your device to show you what’s inside and to create a cleaned copy. Photos and their metadata are never uploaded, shared with the developer or sent to any third party.',
      'A cleaned copy only leaves the app when you choose to share it from the share sheet, and then it goes only where you send it.',
    ],
  },
  {
    h: 'Permissions',
    p: [
      'Photo library (add): used only to save a cleaned photo when you tap Save Image in the share sheet.',
      'Photo library (read): declared for the photo picker. The system picker itself needs no prompt, and Erase Meta only sees the photos you choose.',
      'Erase Meta does not use the camera, microphone or your location.',
    ],
  },
  {
    h: 'App updates',
    p: [
      'The only network request the app makes is a check for app updates, served by Expo (EAS Update). Like any web request, this exposes basic technical details such as your IP address, the app version and the platform to Expo’s servers. No photos or personal data are included, and the developer does not use this request to identify or track you.',
    ],
  },
  {
    h: 'Children',
    p: ['Erase Meta collects no data from anyone, including children under 13.'],
  },
  {
    h: 'Changes to this policy',
    p: ['If this policy changes, the updated version will be posted on this page with a new date.'],
  },
]

export default function EraseMetaPrivacy() {
  return (
    <AppShell>
      <article className="max-w-2xl py-16 pb-24">
        <p className="mb-3 font-mono text-sm text-blue-400">Privacy policy</p>
        <h1 className="text-4xl font-bold tracking-tight">Erase Meta Privacy Policy</h1>
        <p className="mt-4 text-sm text-zinc-500">Last updated {eraseMeta.privacyUpdated}</p>

        {sections.map((s) => (
          <section key={s.h} className="mt-10">
            <h2 className="text-xl font-semibold">{s.h}</h2>
            {s.p.map((t) => (
              <p key={t} className="mt-3 leading-relaxed text-zinc-400">
                {t}
              </p>
            ))}
          </section>
        ))}

        <section className="mt-10">
          <h2 className="text-xl font-semibold">Contact</h2>
          <p className="mt-3 leading-relaxed text-zinc-400">
            Questions about this policy? Email{' '}
            <a href={`mailto:${emails.primary}`} className="text-blue-400 hover:text-blue-300">
              {emails.primary}
            </a>
            .
          </p>
        </section>
      </article>
    </AppShell>
  )
}
