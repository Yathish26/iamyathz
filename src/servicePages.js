// ============================================================
//  servicePages.js — one SEO landing page per service.
//  Each entry becomes a real page at  /services/<slug>/
//  Pages are rendered by src/app/services/[slug]/page.jsx and statically
//  generated at build time; the sitemap (src/app/sitemap.js) picks them up too.
//
//  To add a page: copy one entry, give it a new slug, and write UNIQUE
//  text for it (Google ignores pages that copy each other).
// ============================================================

export const servicePages = [
  {
    slug: 'website-developer-mangalore',
    name: 'Website Development',
    title: 'Website Developer & Website Builder in Mangalore | Yathish Acharya',
    description:
      'Need a website in Mangalore (Mangaluru)? Yathish Acharya builds fast, modern, mobile-friendly websites and web apps for businesses in Mangalore, Karnataka and across India.',
    h1: 'Website Developer & Website Builder in Mangalore',
    lead: "I design and build fast, modern, mobile-friendly websites and web apps for shops, startups, restaurants, clinics and businesses in Mangalore (Mangaluru), across Karnataka and anywhere in India. You get a site that loads quickly, looks great on phones, and shows up on Google.",
    offerings: [
      { t: 'Business websites', d: 'A clean website for your shop, office, restaurant or brand, with your services, photos, location and contact buttons.' },
      { t: 'Landing pages', d: 'Single pages built to sell one product or service and turn visitors into calls, WhatsApp chats or orders.' },
      { t: 'Web apps & dashboards', d: 'Logins, admin panels, booking systems, order management and custom tools for your team.' },
      { t: 'E-commerce & online ordering', d: 'Product catalogues, carts and online payments with Razorpay.' },
      { t: 'SEO-ready from day one', d: 'Proper titles, descriptions, sitemaps and structured data, so Google can find and understand your site.' },
      { t: 'Redesigns & fixes', d: 'Make an old, slow or broken website fast, modern and mobile-friendly again.' },
    ],
    tech: ['React.js', 'Next.js', 'Tailwind CSS', 'Node.js', 'Express.js', 'MongoDB', 'PostgreSQL', 'Vercel', 'AWS'],
    projects: ['Grojet', 'Seva Mein', 'Hirearrive', 'Cuisineberg'],
    faqs: [
      { q: 'Do you build websites for small businesses in Mangalore?', a: 'Yes. I build websites for shops, restaurants, clinics, startups and local businesses in Mangalore (Mangaluru) and across Karnataka, and I can meet in person in Mangalore or Bengaluru.' },
      { q: 'Will my website work on mobile phones?', a: 'Yes. Every site I build is designed mobile-first, so it looks and works great on phones, tablets and computers.' },
      { q: 'Can you help my website show up on Google?', a: 'Yes. I set up the technical SEO (titles, descriptions, sitemap, structured data and fast loading) and help you set up Google Search Console and a Google Business Profile.' },
      { q: 'Can you work with clients outside Mangalore?', a: 'Yes. I work with clients across India and worldwide, fully online.' },
    ],
  },
  {
    slug: 'app-developer-mangalore',
    name: 'Mobile App Development',
    title: 'App Developer & App Maker in Mangalore – Android & iOS | Yathish Acharya',
    description:
      'Android and iOS app developer in Mangalore (Mangaluru), Karnataka. Yathish Acharya builds and publishes mobile apps to Google Play and the App Store for businesses across India.',
    h1: 'App Developer & App Maker in Mangalore (Android & iOS)',
    lead: 'I build mobile apps for Android and iPhone and publish them on Google Play and the App Store. From one simple app to a full platform with separate customer, business and delivery apps, I handle everything from design to launch, for clients in Mangalore (Mangaluru), Karnataka and across India.',
    offerings: [
      { t: 'Android & iOS apps', d: 'One codebase with React Native and Expo, so you get both an Android and an iPhone app.' },
      { t: 'Delivery & on-demand apps', d: 'Customer, merchant and rider apps with live location tracking, order status and automatic assignment.' },
      { t: 'Payments', d: 'Secure in-app payments with Razorpay.' },
      { t: 'Maps & location', d: 'Google Maps and Places for address search, navigation, delivery zones and distance pricing.' },
      { t: 'Push notifications & deep links', d: 'Keep users updated about orders and offers, and open the right screen from a link.' },
      { t: 'Publishing to the stores', d: 'I handle the Google Play and App Store submission process for you.' },
    ],
    tech: ['React Native', 'Expo', 'Node.js', 'Express.js', 'MongoDB', 'Redis', 'WebSockets', 'Google Maps API', 'Razorpay'],
    projects: ['Grojet', 'Grojet Merchants', 'Grojet Go'],
    faqs: [
      { q: 'Can you build both an Android and an iPhone app?', a: 'Yes. I use React Native and Expo, so one project gives you both an Android app and an iOS app.' },
      { q: 'Have you published apps on the Play Store and App Store?', a: 'Yes. My Grojet customer app and Grojet Merchants app are live on both Google Play and the App Store.' },
      { q: 'Can you build a delivery app like Grojet for my business?', a: 'Yes. I built the full Grojet platform: customer app, merchant app, rider app, admin panel, live tracking, payments and automatic rider assignment.' },
      { q: 'Do you make apps for clients outside Mangalore?', a: 'Yes. I build apps for clients in Mangalore, Bengaluru, across India and worldwide.' },
    ],
  },
  {
    slug: 'telegram-bot-developer-mangalore',
    name: 'Telegram Bot Development',
    title: 'Telegram Bot Developer in Mangalore & India | Yathish Acharya',
    description:
      'Custom Telegram bots built by Yathish Acharya, a developer in Mangalore (Mangaluru), Karnataka. Bots for orders, alerts, support, communities, payments and automation.',
    h1: 'Telegram Bot Developer in Mangalore',
    lead: 'I build custom Telegram bots that take orders, send alerts, answer questions, manage groups and channels, and connect to your other tools. Bots work 24/7 and your customers already have Telegram, so there is nothing new to install.',
    offerings: [
      { t: 'Order & booking bots', d: 'Let customers browse, order or book straight from a Telegram chat.' },
      { t: 'Alert & notification bots', d: 'Instant messages when something happens: a new order, a price change, a form submission or a server issue.' },
      { t: 'Customer support bots', d: 'Answer common questions automatically and pass harder ones to a human.' },
      { t: 'Group & channel management', d: 'Welcome messages, moderation, member checks and scheduled posts.' },
      { t: 'AI-powered bots', d: 'Bots that understand normal language and can answer, summarise or take actions using AI.' },
      { t: 'Integrations', d: 'Connect your bot to Google Sheets, databases, websites, payment systems and other apps.' },
    ],
    tech: ['Python', 'Node.js', 'Telegram Bot API', 'MongoDB', 'PostgreSQL', 'Redis', 'AWS', 'Google Cloud'],
    projects: [],
    faqs: [
      { q: 'What can a Telegram bot do for my business?', a: 'Take orders, send alerts, answer customer questions, manage groups, collect data and connect to your other systems, all automatically and 24/7.' },
      { q: 'Can the bot use AI?', a: 'Yes. I can build bots that understand normal messages and answer or take actions using AI models.' },
      { q: 'Do you build bots for clients outside Mangalore?', a: 'Yes. Bots are built and delivered online, so I work with clients anywhere in India and worldwide.' },
    ],
  },
  {
    slug: 'automation-developer-mangalore',
    name: 'Automation',
    title: 'Automation Developer in Mangalore – Business & Workflow Automation | Yathish Acharya',
    description:
      'Business and workflow automation by Yathish Acharya in Mangalore (Mangaluru), Karnataka. Automate repetitive tasks, reports, data entry and app integrations to save hours every week.',
    h1: 'Automation Developer in Mangalore',
    lead: 'If you or your team do the same task again and again, such as copying data, sending reports, updating spreadsheets or checking websites, I can automate it. I build automation tools and workflows for businesses in Mangalore (Mangaluru), Karnataka and across India that save hours every week.',
    offerings: [
      { t: 'Workflow automation', d: 'Connect your apps so data moves between them automatically: forms, sheets, email, CRMs and databases.' },
      { t: 'Automatic reports', d: 'Daily, weekly or monthly reports created and sent to you without anyone touching a spreadsheet.' },
      { t: 'Data entry automation', d: 'Stop typing the same information into multiple places.' },
      { t: 'Scheduled jobs', d: 'Scripts that run on their own: backups, price checks, reminders, clean-ups.' },
      { t: 'API integrations', d: 'Custom connections between tools that don’t talk to each other out of the box.' },
      { t: 'AI automation', d: 'Use AI to read, sort, summarise or reply to emails, documents and messages.' },
    ],
    tech: ['Python', 'Node.js', 'REST APIs', 'WebSockets', 'PM2', 'MongoDB', 'PostgreSQL', 'AWS', 'Google Cloud'],
    projects: ['Grojet'],
    faqs: [
      { q: 'What kind of tasks can be automated?', a: 'Almost anything repetitive on a computer: moving data between apps, creating reports, sending messages, checking websites, filling forms and processing files.' },
      { q: 'Do I need to change the tools I already use?', a: 'Usually not. I connect the tools you already use so they work together automatically.' },
      { q: 'Can you automate things for businesses outside Mangalore?', a: 'Yes. I work online with clients across India and worldwide.' },
    ],
  },
  {
    slug: 'web-scraping-services-mangalore',
    name: 'Web Scraping',
    title: 'Web Scraping Services in Mangalore & India | Yathish Acharya',
    description:
      'Web scraping and data extraction by Yathish Acharya, a developer in Mangalore (Mangaluru), Karnataka. Collect product, price, listing and business data from websites into clean spreadsheets.',
    h1: 'Web Scraping & Data Extraction Services in Mangalore',
    lead: 'I build web scrapers that collect data from websites (products, prices, listings, reviews, contacts and more) and deliver it as clean Excel, CSV or database data you can actually use. One-time extractions or scrapers that run on a schedule.',
    offerings: [
      { t: 'Product & price scraping', d: 'Track products and prices across e-commerce sites and competitors.' },
      { t: 'Listings & directories', d: 'Collect business, property, job or event listings into one spreadsheet.' },
      { t: 'Scheduled scraping', d: 'Scrapers that run daily or hourly and alert you when something changes.' },
      { t: 'Clean, ready-to-use output', d: 'Data cleaned, de-duplicated and delivered as Excel, CSV, Google Sheets or a database.' },
      { t: 'Dynamic websites', d: 'Scraping sites that load content with JavaScript, not just simple pages.' },
      { t: 'Analysis on top', d: 'Turn the scraped data into stats, charts and dashboards.' },
    ],
    tech: ['Python', 'Node.js', 'MongoDB', 'PostgreSQL', 'REST APIs', 'AWS', 'Google Cloud'],
    projects: [],
    faqs: [
      { q: 'What format do I get the data in?', a: 'Whatever suits you: Excel, CSV, Google Sheets, JSON or loaded straight into your database.' },
      { q: 'Can the scraper run automatically?', a: 'Yes. Scrapers can run on a schedule and send you the new data or an alert when something changes.' },
      { q: 'Do you scrape for clients outside Mangalore?', a: 'Yes. I work online with clients across India and worldwide.' },
    ],
  },
  {
    slug: 'ai-agent-developer-mangalore',
    name: 'AI Agents',
    title: 'AI Agent & AI App Developer in Mangalore | Yathish Acharya',
    description:
      'AI agents, chatbots and AI-powered tools built by Yathish Acharya in Mangalore (Mangaluru), Karnataka. Automate support, research, documents and workflows with AI.',
    h1: 'AI Agent & AI App Developer in Mangalore',
    lead: 'I build AI agents and AI-powered tools that read, understand, decide and act: assistants that answer customers, process documents, research information or run multi-step tasks across your apps. For businesses in Mangalore (Mangaluru), Karnataka, across India and worldwide.',
    offerings: [
      { t: 'AI customer assistants', d: 'Chatbots on your website, WhatsApp-style chats or Telegram that answer questions using your own information.' },
      { t: 'Document processing', d: 'Read invoices, forms, PDFs and emails, pull out the important details and file them automatically.' },
      { t: 'AI agents with tools', d: 'Agents that can search, look things up in your database, call APIs and complete tasks step by step.' },
      { t: 'AI inside your app', d: 'Add AI features like smart search, summaries and recommendations to your website or app.' },
      { t: 'AI workflow automation', d: 'Sort, tag, summarise and reply to messages and tickets automatically.' },
      { t: 'Data + AI', d: 'Ask questions about your business data in plain English.' },
    ],
    tech: ['Python', 'Node.js', 'REST APIs', 'MongoDB', 'PostgreSQL', 'Redis', 'AWS', 'Google Cloud'],
    projects: [],
    faqs: [
      { q: 'What is an AI agent?', a: 'An AI agent is a program that uses an AI model to understand a goal and complete it step by step, for example looking things up, filling in data or replying to messages, instead of only chatting.' },
      { q: 'Can the AI answer using my business information?', a: 'Yes. I can connect the AI to your documents, website and database so it answers using your own information.' },
      { q: 'Do you build AI tools for clients outside Mangalore?', a: 'Yes. I work online with clients across India and worldwide.' },
    ],
  },
  {
    slug: 'data-analysis-services-mangalore',
    name: 'Data Analysis',
    title: 'Data Analysis, Data Cleaning & Dashboards in Mangalore | Yathish Acharya',
    description:
      'Data analysis, data cleaning, statistics and dashboards by Yathish Acharya in Mangalore (Mangaluru), Karnataka. Turn messy spreadsheets and business data into clear answers.',
    h1: 'Data Analysis, Data Cleaning & Dashboards in Mangalore',
    lead: 'I turn messy spreadsheets and business data into clear answers. I clean and fix your data, analyse it to find trends and numbers that matter, and build dashboards and reports that are easy to read and share, for businesses in Mangalore (Mangaluru), Karnataka and across India.',
    offerings: [
      { t: 'Data cleaning', d: 'Fix duplicates, typos, missing values and inconsistent formats so your data is accurate.' },
      { t: 'Data analysis & stats', d: 'Find trends, patterns, top products, best customers and what is driving your numbers.' },
      { t: 'Dashboards', d: 'Live dashboards with the charts and numbers your team checks every day.' },
      { t: 'Reports', d: 'Clear reports and summaries, created automatically on a schedule.' },
      { t: 'Combining data sources', d: 'Merge data from spreadsheets, apps, databases and websites into one place.' },
      { t: 'Business analytics', d: 'Sales, orders, delivery and customer analytics, like the analytics I built for Grojet and Cuisineberg.' },
    ],
    tech: ['Python', 'JavaScript', 'MongoDB', 'PostgreSQL', 'React.js', 'Google Cloud', 'AWS'],
    projects: ['Grojet', 'Cuisineberg'],
    faqs: [
      { q: 'My data is in messy Excel sheets. Can you help?', a: 'Yes. I can clean, combine and organise messy spreadsheets, then analyse them and build reports or dashboards.' },
      { q: 'What do I get at the end?', a: 'Clean data, a clear summary of what the numbers mean, and if you want, a dashboard or automatic report you can keep using.' },
      { q: 'Do you work with clients outside Mangalore?', a: 'Yes. I work online with clients across India and worldwide.' },
    ],
  },
]
