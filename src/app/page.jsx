import Home from '@/components/Home.jsx'
import { JsonLd, homeJsonLd, pageMeta } from '@/seo.jsx'
import { projects } from '@/master.js'

const projectKeywords = projects.map((p) => p.title)

export const metadata = {
  ...pageMeta({
    title: 'Yathish Acharya – Full Stack Developer in Mangalore (Mangaluru), Karnataka, India | iamyathz',
    description:
      'Yathish Acharya is a full stack web & app developer in Mangalore (Mangaluru), Karnataka, India. Websites, Android & iOS apps, Telegram bots, automation, web scraping, AI agents and data analysis. Also in Bengaluru.',
    path: '/',
    ogType: 'profile',
    ogTitle: 'Yathish Acharya – Full Stack Developer in Mangalore, Karnataka, India',
    ogDescription:
      'Websites, Android & iOS apps, Telegram bots, automation, web scraping, AI agents and data analysis. Based in Mangalore (Mangaluru) & Bengaluru, Karnataka, India.',
    twitterDescription:
      'Websites, apps, Telegram bots, automation, web scraping, AI agents and data analysis. Mangalore & Bengaluru, India.',
    extra: { openGraph: { firstName: 'Yathish', lastName: 'Acharya', username: 'iamyathz' } },
  }),
  keywords: [
    'Yathish Acharya', 'Yathish', 'iamyathz', 'iam.yathz', 'Yathish26',
    'top developers in Mangalore', 'best developer in Mangalore', 'developer in Mangalore', 'developer in Mangaluru',
    'software developer Mangalore', 'web developer Mangalore', 'website developer Mangalore', 'app developer Mangalore',
    'mobile app developer Mangalore', 'Android app developer Mangalore', 'iOS app developer Mangalore',
    'full stack developer Mangalore', 'freelance developer Mangalore', 'freelancer Mangaluru',
    'React developer Mangalore', 'React Native developer Mangalore', 'Node.js developer Mangalore',
    'Python developer Mangalore', 'Telegram bot developer Mangalore', 'automation developer Mangalore',
    'web scraping Mangalore', 'AI agent developer Mangalore', 'AI developer Mangalore', 'data analyst Mangalore',
    'data analysis Mangalore', 'data cleaning services', 'dashboard developer',
    'top developers in Karnataka', 'developer in Karnataka', 'web developer Karnataka', 'app developer Karnataka',
    'developer in Bengaluru', 'developer in Bangalore', 'web developer Bengaluru', 'app developer Bengaluru',
    'top developers in India', 'full stack developer India', 'freelance developer India', 'hire developer India',
    ...projectKeywords,
  ],
}

export default function Page() {
  return (
    <>
      <JsonLd data={homeJsonLd} />
      <Home />
    </>
  )
}
