// ============================================================
//  eraseMeta.js — content for the Erase Meta app pages
//  (/projects/erase-meta/, /support/ and /privacy/).
// ============================================================

export const eraseMeta = {
  name: 'Erase Meta',
  icon: '/projects/erase-meta.png',
  version: '1.0.0',
  bundleId: 'com.yathz.erasemeta',
  // Paste the App Store link here once it's live — '' shows "Coming soon"
  appStore: 'https://apps.apple.com/us/app/erase-meta/id6840949237',
  path: '/projects/erase-meta/',
  supportPath: '/projects/erase-meta/support/',
  privacyPath: '/projects/erase-meta/privacy/',
  privacyUpdated: '30 November 2026',
  tagline: 'Remove hidden metadata from your photos, right on your iPhone.',
  description:
    'Erase Meta shows the hidden data inside a photo (location, camera, date and software) and gives you a clean copy without it. Everything runs on your iPhone. Nothing is uploaded.',
}

export const eraseMetaSteps = [
  { t: 'Pick a photo', d: 'Choose any photo from your library with the system photo picker.' },
  { t: 'See what’s inside', d: 'Erase Meta lists the location, camera, date and software embedded in the file.' },
  { t: 'Clean it', d: 'The photo is re-exported as a fresh PNG that contains only the image pixels.' },
  { t: 'Share or save', d: 'Send the cleaned copy anywhere, or tap Save Image to keep it in your library.' },
]

export const eraseMetaFields = [
  { t: 'Location (GPS)', d: 'Where the photo was taken, often accurate to a few metres. Enough to find a home address.' },
  { t: 'Camera make & model', d: 'Which phone or camera took the photo.' },
  { t: 'Date taken', d: 'The exact date and time the shutter was pressed.' },
  { t: 'Software', d: 'The app or iOS version that created or edited the file.' },
]

export const eraseMetaFeatures = [
  { t: 'See before you clean', d: 'A metadata summary for every photo, with removed fields crossed out after cleaning.' },
  { t: 'On-device only', d: 'No account, no uploads, no analytics. Your photos never leave your iPhone.' },
  { t: 'Liquid Glass design', d: 'Built for the iOS 26 Liquid Glass look, with a frosted fallback on older iOS versions.' },
  { t: 'Photo backdrop', d: 'A blurred copy of your photo sits behind the app, then fades back to the default gradient.' },
  { t: 'Share sheet ready', d: 'Share the cleaned photo to any app, or save it straight to Photos.' },
  { t: 'Always up to date', d: 'Small fixes arrive automatically through over-the-air updates.' },
]

export const eraseMetaFaqs = [
  {
    q: 'What does Erase Meta remove?',
    a: 'Embedded metadata such as EXIF and GPS: the location, camera make and model, date taken and editing software. The cleaned copy is a new PNG that contains only the image pixels.',
  },
  {
    q: 'Does it change my original photo?',
    a: 'No. Erase Meta makes a cleaned copy. Your original stays in your library untouched, so delete it yourself if you no longer want it.',
  },
  {
    q: 'Are my photos uploaded anywhere?',
    a: 'No. Reading and cleaning both happen on your iPhone. The app has no account, no analytics and no server of its own.',
  },
  {
    q: 'Why is the cleaned photo a PNG?',
    a: 'Re-exporting the pixels into a fresh PNG is a reliable way to leave every piece of embedded metadata behind. PNG is lossless, so image quality is kept, although the file can be larger than the original.',
  },
  {
    q: 'Does it remove watermarks or AI labels?',
    a: 'No. Erase Meta removes data stored alongside the image. It does not remove invisible watermarks or other signals stored in the pixels themselves.',
  },
  {
    q: 'Why does it ask for photo library access?',
    a: 'Only to save a cleaned photo when you tap Save Image in the share sheet. Picking a photo uses the system picker, which needs no permission. The camera, microphone and location are never used.',
  },
  {
    q: 'The glass effect looks different on my iPhone.',
    a: 'Liquid Glass only renders on iOS 26 or later. On older iOS versions the app shows a frosted fallback that works the same way.',
  },
  {
    q: 'Does it work on iPad or Android?',
    a: 'Erase Meta is made for iPhone and is currently available only on the App Store.',
  },
]
