import './globals.css'
import { profile } from '@/master.js'
import { SITE } from '@/seo.jsx'

export const metadata = {
  metadataBase: new URL(SITE),
  authors: [{ name: profile.name }],
  robots: { index: true, follow: true, 'max-image-preview': 'large' },
  icons: { icon: '/logo.png', apple: '/logo.png' },
  other: {
    'geo.region': 'IN-KA',
    'geo.placename': 'Mangaluru, Karnataka, India',
    'geo.position': '12.9141;74.8560',
    ICBM: '12.9141, 74.8560',
  },
}

export const viewport = {
  themeColor: '#09090b',
}

export default function RootLayout({ children }) {
  return (
    // suppressHydrationWarning: browser extensions (Grammarly, ColorZilla, password managers, dark-mode
    // tools…) add attributes to <html>/<body> before React loads, which triggers a false hydration error.
    // This only silences attribute mismatches on these two tags, not on anything inside them.
    <html lang="en-IN" data-scroll-behavior="smooth" suppressHydrationWarning>
      <body className="min-h-screen bg-zinc-950 text-zinc-100 antialiased" suppressHydrationWarning>
        {children}
      </body>
    </html>
  )
}
