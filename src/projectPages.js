// ============================================================
//  projectPages.js — one SEO page per project.
//  Each entry becomes a real page at  /projects/<slug>/
//  Pages are rendered by src/app/projects/[slug]/page.jsx, statically
//  generated at build time, and listed in the sitemap automatically.
//
//  `project` must match a title in the projects list in master.js — the icon,
//  links, tags and short description come from there.
//
//  To add a page: copy one entry, give it a new slug, set `page: '/projects/<slug>/'`
//  on the project in master.js, and write UNIQUE text (Google ignores copied pages).
//  Erase Meta has its own hand-made page at /projects/erase-meta/, so it is not here.
// ============================================================

export const projectPages = [
  {
    slug: 'grojet',
    project: 'Grojet',
    title: 'Grojet – Grocery Delivery App & Platform in Mangalore | Yathish Acharya',
    description:
      'Grojet is a grocery delivery and on-demand logistics platform in Mangalore, with customer, merchant, rider and admin apps on web, Android and iOS. Architected and built by Yathish Acharya.',
    h1: 'Grojet – Grocery Delivery Platform for Mangalore',
    tagline: 'Fresh groceries and local deliveries, from order to doorstep.',
    category: 'ShoppingApplication',
    overview: [
      'Grojet is a grocery delivery and on-demand logistics platform based in Mangalore (Mangaluru). Customers order fresh groceries and everyday essentials from the website or the Android and iOS apps, and get them delivered to their door.',
      "Behind the customer app is a full delivery business: a merchant app for stores, a rider app for delivery partners, an admin panel for operations, and Grojet Express, an on-demand pickup-and-drop service for parcels and errands. I've led the technical architecture, development and maintenance of the whole platform as Senior Software Engineer since July 2025.",
    ],
    features: [
      { t: 'Online grocery ordering', d: 'Browse products by category, add to cart and check out on the web, Android or iPhone.' },
      { t: 'Razorpay payments', d: 'Secure online payments integrated directly into checkout.' },
      { t: 'Live order tracking', d: 'Real-time rider location and order status updates from pickup to delivery.' },
      { t: 'Smart address selection', d: 'Google Maps and Places for address search, verified locations and nearby landmarks.' },
      { t: 'Automatic rider assignment', d: 'Orders are assigned to the nearest available rider, with acceptance and rejection flows.' },
      { t: 'Grojet Express', d: 'On-demand pickup and drop for parcels, errands and local logistics, with tracking and status updates.' },
      { t: 'Push notifications & deep links', d: 'Order updates and offers that open the right screen in the app.' },
      { t: 'Delivery zones & distance pricing', d: 'Latitude/longitude zones and distance calculations for accurate delivery coverage and fees.' },
    ],
    role: [
      'Designed the system architecture for customer, merchant, rider, admin and Grojet Express services.',
      'Built the REST APIs with Node.js, Express.js and MongoDB: authentication, inventory, orders, delivery workflows and user management.',
      'Built the web app with React.js and the mobile apps with React Native and Expo, and published them to Google Play and the App Store.',
      'Built rider operations: proximity-based assignment, earnings, incentives, surge pricing and performance metrics.',
      'Built merchant and admin tools for products, inventory, merchants, delivery zones, offers and analytics.',
      'Deployed and maintain the platform in production on AWS and Google Cloud.',
    ],
    tech: ['React.js', 'React Native', 'Expo', 'Node.js', 'Express.js', 'MongoDB', 'Redis', 'WebSockets', 'Google Maps / Places API', 'Razorpay', 'AWS', 'Google Cloud Platform'],
    services: ['app-developer-mangalore', 'website-developer-mangalore'],
    faqs: [
      { q: 'What is Grojet?', a: 'Grojet is a grocery delivery and on-demand logistics platform in Mangalore (Mangaluru), available on the web at grojetdelivery.com and as apps on Android and iOS.' },
      { q: 'Who built the Grojet app?', a: 'Yathish Acharya, a full stack developer from Mangalore, leads Grojet\'s technical architecture and development and built its customer, merchant, rider and admin apps.' },
      { q: 'Is Grojet available on Android and iPhone?', a: 'Yes. The Grojet customer app is on Google Play and the App Store, and so is the Grojet Merchants app for stores.' },
      { q: 'Can you build a delivery app like Grojet for my business?', a: 'Yes. I can build a delivery platform with customer, merchant and rider apps, live tracking, payments and automatic rider assignment. Email yathishkumar2013@gmail.com to talk about your project.' },
    ],
  },
  {
    slug: 'grojet-merchants',
    project: 'Grojet Merchants',
    title: 'Grojet Merchants – Store & Order Management App | Yathish Acharya',
    description:
      'Grojet Merchants is the Android and iOS app stores on Grojet use to manage products, inventory, incoming orders and deliveries. Built by Yathish Acharya in Mangalore.',
    h1: 'Grojet Merchants – The App for Stores on Grojet',
    tagline: 'Manage your store, stock and orders from your phone.',
    category: 'BusinessApplication',
    overview: [
      'Grojet Merchants is the companion app for the stores and merchants that sell on Grojet. It turns a phone into the store\'s control panel: new orders arrive in real time, products and stock are updated in a few taps, and every order can be followed until the rider delivers it.',
      'It shares its backend with the Grojet customer and rider apps, so a change in a store\'s inventory shows up for customers straight away. It is live on both Google Play and the App Store.',
    ],
    features: [
      { t: 'Real-time order alerts', d: 'New orders arrive instantly with push notifications, so stores can accept and prepare them quickly.' },
      { t: 'Accept or reject orders', d: 'Stores confirm what they can fulfil, and customers are kept updated automatically.' },
      { t: 'Product & inventory management', d: 'Add products, set prices and mark items in or out of stock from the phone.' },
      { t: 'Delivery handoff', d: 'See which rider is assigned and follow each order until it is delivered.' },
      { t: 'Order history', d: 'A full record of past orders for the store.' },
      { t: 'Android & iOS', d: 'One React Native codebase, published to both app stores.' },
    ],
    role: [
      'Designed and built the app with React Native and Expo.',
      'Built the merchant APIs for products, inventory and order processing in Node.js, Express.js and MongoDB.',
      'Connected merchant orders to Grojet\'s rider assignment and live tracking.',
      'Published and maintain the app on Google Play and the App Store.',
    ],
    tech: ['React Native', 'Expo', 'Node.js', 'Express.js', 'MongoDB', 'WebSockets', 'Push notifications'],
    services: ['app-developer-mangalore'],
    faqs: [
      { q: 'What is Grojet Merchants?', a: 'Grojet Merchants is the app stores and merchants on Grojet use to manage their products, stock, orders and deliveries.' },
      { q: 'Who developed Grojet Merchants?', a: 'Yathish Acharya, a full stack developer from Mangalore who also built the rest of the Grojet platform.' },
      { q: 'Where can I download Grojet Merchants?', a: 'It is available on the App Store for iPhone and on Google Play for Android.' },
      { q: 'Can you build a merchant or vendor app for my marketplace?', a: 'Yes. I build vendor apps with order alerts, inventory and delivery tracking that connect to your customer app and backend.' },
    ],
  },
  {
    slug: 'grojet-go',
    project: 'Grojet Go',
    title: 'Grojet Go – Delivery Rider App for Grojet | Yathish Acharya',
    description:
      'Grojet Go is the Android rider app Grojet delivery partners use to accept, pick up and deliver orders, with navigation, live location and earnings. Built by Yathish Acharya.',
    h1: 'Grojet Go – Rider App for Grojet Delivery Partners',
    tagline: 'Everything a delivery partner needs, from pickup to drop.',
    category: 'BusinessApplication',
    overview: [
      'Grojet Go is the native Android app used by Grojet\'s delivery partners. Riders go online, receive orders assigned to them by proximity, navigate to the store and the customer, and update the order status at every step.',
      'While a rider is on a delivery, the app shares their live location so customers and stores can follow the order in real time. It is distributed privately to riders as an APK and is not listed on the app stores.',
    ],
    features: [
      { t: 'Automatic order assignment', d: 'Orders are offered to the nearest available rider, who can accept or reject them.' },
      { t: 'Live location sharing', d: 'Real-time location updates power tracking in the customer and merchant apps.' },
      { t: 'Navigation', d: 'Google Maps directions to the pickup point and the customer\'s address.' },
      { t: 'Order status updates', d: 'Picked up, on the way, delivered: each step updates every other app instantly.' },
      { t: 'Earnings & incentives', d: 'Riders see their earnings, incentives and surge pay.' },
      { t: 'Performance metrics', d: 'Delivery counts and performance data for riders and operations.' },
    ],
    role: [
      'Built the rider app for Android.',
      'Built proximity-based rider assignment and the acceptance and rejection flow.',
      'Built real-time location tracking over WebSockets.',
      'Built the earnings, incentives, surge pricing and performance logic on the backend.',
    ],
    tech: ['Android', 'Node.js', 'Express.js', 'MongoDB', 'Redis', 'WebSockets', 'Google Maps API'],
    services: ['app-developer-mangalore'],
    faqs: [
      { q: 'What is Grojet Go?', a: 'Grojet Go is the Android app Grojet delivery partners use to receive orders, navigate, update delivery status and track their earnings.' },
      { q: 'Can I download Grojet Go from the Play Store?', a: 'No. Grojet Go is shared privately with Grojet riders as an APK and is not listed on the app stores.' },
      { q: 'Who built Grojet Go?', a: 'Yathish Acharya, the developer behind the Grojet platform.' },
      { q: 'Can you build a rider or driver app for my delivery business?', a: 'Yes. I build rider apps with automatic assignment, live tracking, navigation and earnings, connected to your customer and merchant apps.' },
    ],
  },
  {
    slug: 'teleque',
    project: 'Teleque',
    title: 'Teleque (TeleQueue) – Telegram Post Scheduler App | Yathish Acharya',
    description:
      'Teleque (TeleQueue) schedules and auto-publishes posts to your Telegram channels. Send or forward posts to your own bot in bulk and they go out at the interval you pick. Free on iPhone.',
    h1: 'Teleque – Schedule & Auto-Post to Telegram Channels',
    tagline: 'Queue your Telegram posts once. They publish themselves.',
    category: 'SocialNetworkingApplication',
    overview: [
      'Teleque (also called TeleQueue) is a free scheduler and auto-poster for Telegram channels. You connect your own bot and channel, then send or forward your posts to the bot: text, photos, videos, files and albums.',
      'Teleque keeps them in a queue and publishes them to your channel one at a time, at the interval you choose, from every 30 seconds to once every few days. You can pause the queue at any time. It is available on iPhone and works through the web tool on Hirearrive.',
    ],
    features: [
      { t: 'Use your own bot', d: 'Connect your own Telegram bot and channel, so your posts stay under your control.' },
      { t: 'Bulk send or forward', d: 'Forward dozens of posts at once and they are queued in order.' },
      { t: 'All post types', d: 'Text, photos, videos, files and albums.' },
      { t: 'Flexible intervals', d: 'Post instantly or on a schedule, from every 30 seconds to once every few days.' },
      { t: 'Pause anytime', d: 'Stop and resume the queue whenever you want.' },
      { t: 'Free', d: 'No credit card needed.' },
    ],
    role: [
      'Designed and built the app with React Native and Expo, and published it on the App Store.',
      'Built the Telegram bot integration and the queue that publishes posts on schedule.',
      'Built the web version at hirearrive.in/telegram-bots.',
    ],
    tech: ['React Native', 'Expo', 'Telegram Bot API', 'Node.js'],
    services: ['telegram-bot-developer-mangalore', 'automation-developer-mangalore', 'app-developer-mangalore'],
    faqs: [
      { q: 'What is Teleque?', a: 'Teleque (TeleQueue) is a free app that schedules posts for Telegram channels. You send posts to your own bot, and Teleque publishes them to your channel automatically at the interval you pick.' },
      { q: 'Is Teleque free?', a: 'Yes. Teleque is free to use, with no credit card needed.' },
      { q: 'Is Teleque on iPhone?', a: 'Yes. Teleque is available on the App Store.' },
      { q: 'Who made Teleque?', a: 'Yathish Acharya, a developer from Mangalore who builds Telegram bots, automations and mobile apps.' },
      { q: 'Can you build a custom Telegram bot for me?', a: 'Yes. I build Telegram bots for posting, notifications, orders, support and communities. Email yathishkumar2013@gmail.com.' },
    ],
  },
  {
    slug: 'aleos',
    project: 'ALEOS',
    title: 'ALEOS Rewards – Local Shopping Rewards Platform | Yathish Acharya',
    description:
      'ALEOS is a local rewards network in India: shoppers earn reward points at partner cafes, salons, grocery and retail stores, and local businesses grow with loyal customers. Built by Yathish Acharya.',
    h1: 'ALEOS – Shop Local, Earn Reward Points',
    tagline: 'All | Live | Events | Offers | Services',
    category: 'LifestyleApplication',
    overview: [
      'ALEOS is a local rewards network. Members earn reward points every time they shop at partner businesses nearby: cafes, salons, grocery stores and retail shops.',
      'For shoppers it is a reason to keep buying local. For businesses it is a simple loyalty programme that brings customers back, without building one of their own. ALEOS also brings together live updates, events, offers and services from partners in one place.',
    ],
    features: [
      { t: 'Reward points', d: 'Members earn points on purchases at partner shops.' },
      { t: 'Partner network', d: 'Cafes, salons, grocery and retail stores in one rewards network.' },
      { t: 'Offers & events', d: 'Partner offers, events and live updates in one place.' },
      { t: 'Loyalty for local businesses', d: 'Merchants get repeat customers without running their own loyalty programme.' },
    ],
    role: ['Designed and built the ALEOS website at aleos.co.in.'],
    tech: [],
    services: ['website-developer-mangalore'],
    faqs: [
      { q: 'What is ALEOS?', a: 'ALEOS is a local rewards network where shoppers earn reward points at partner cafes, salons, grocery and retail stores.' },
      { q: 'How do I earn points with ALEOS?', a: 'Shop at an ALEOS partner business and you earn reward points on your purchase.' },
      { q: 'Who built the ALEOS website?', a: 'Yathish Acharya, a full stack developer from Mangalore.' },
      { q: 'Can you build a rewards or loyalty platform for my business?', a: 'Yes. I build loyalty, rewards and membership platforms for the web and mobile. Email yathishkumar2013@gmail.com.' },
    ],
  },
  {
    slug: 'seva-mein',
    project: 'Seva Mein',
    title: 'Seva Mein – Local Help & Task Marketplace in Mangaluru | Yathish Acharya',
    description:
      'Seva Mein is a peer-to-peer platform in Mangaluru connecting people with KYC-verified locals and students. Post a task, compare offers and get help nearby, or earn by helping. Built by Yathish Acharya.',
    h1: 'Seva Mein – Get Help Nearby in Mangaluru',
    tagline: 'Post a task, compare offers, get help in minutes.',
    category: 'LifestyleApplication',
    overview: [
      'Seva Mein is a peer-to-peer marketplace for local help in Mangaluru (Mangalore). Anyone can post a task, from errands and deliveries to small jobs around the house, and get offers from KYC-verified locals and students nearby.',
      'It works both ways: people get help quickly, and students and locals earn money by helping their neighbours. It covers areas across the city, including Surathkal, Bejai, Kadri, Kottara and Hampankatta.',
    ],
    features: [
      { t: 'Post a task', d: 'Describe what you need, where and when.' },
      { t: 'Compare offers', d: 'Get offers from helpers nearby and pick the one that suits you.' },
      { t: 'KYC-verified helpers', d: 'Helpers are verified locals and students, for safer local help.' },
      { t: 'Earn by helping', d: 'Students and locals can pick up part-time tasks and earn nearby.' },
      { t: 'Hyperlocal to Mangaluru', d: 'Built for neighbourhoods across Mangaluru.' },
    ],
    role: ['Designed and built the Seva Mein web platform.'],
    tech: [],
    services: ['website-developer-mangalore'],
    faqs: [
      { q: 'What is Seva Mein?', a: 'Seva Mein is a peer-to-peer platform in Mangaluru where you can post a task and get help from KYC-verified locals and students nearby, or earn by helping others.' },
      { q: 'Which areas does Seva Mein cover?', a: 'Seva Mein works across Mangaluru, including Surathkal, Bejai, Kadri, Kottara and Hampankatta.' },
      { q: 'Who built Seva Mein?', a: 'Yathish Acharya, a full stack developer from Mangalore.' },
      { q: 'Can you build a marketplace platform like Seva Mein?', a: 'Yes. I build marketplaces with listings, offers, verification and payments for the web and mobile.' },
    ],
  },
  {
    slug: 'hirearrive',
    project: 'Hirearrive',
    title: 'Hirearrive – Job Portal for India with an MCP Server | Yathish Acharya',
    description:
      'Hirearrive (Hire Arrive) is a job portal for India: browse jobs, post jobs for free and build an ATS-friendly resume. It also has an MCP server so AI assistants like Claude can use it. Built by Yathish Acharya.',
    h1: 'Hirearrive – Find Jobs & Hire Talent in India',
    tagline: 'Jobs, hiring and resumes in one place, now reachable from AI assistants too.',
    category: 'BusinessApplication',
    overview: [
      'Hirearrive (Hire Arrive) is a job portal connecting job seekers with employers across India. Job seekers browse the latest openings, build their profile and create an ATS-friendly resume. Employers post jobs for free and review applicants.',
      'Hirearrive also runs its own MCP (Model Context Protocol) server. That means AI assistants such as Claude can connect to it directly to search jobs, read job details, apply, post jobs and manage applicants, on behalf of a signed-in user.',
      'The site also hosts a business directory, startup calculators and TeleQueue, a free Telegram post scheduler.',
    ],
    features: [
      { t: 'Job search', d: 'Browse and filter the latest jobs across India and industries.' },
      { t: 'Free job posting', d: 'Employers post jobs and manage applicants at no cost.' },
      { t: 'ATS-friendly resume builder', d: 'Build a clean resume that applicant tracking systems can read.' },
      { t: 'Profiles & applications', d: 'Job seekers keep a profile and track their applications.' },
      { t: 'Business directory', d: 'Companies can list their business and be found.' },
      { t: 'MCP server for AI assistants', d: 'Claude and other assistants can search jobs, apply, post jobs and update applicant status.' },
    ],
    role: [
      'Designed and built the Hirearrive job portal.',
      'Built the MCP server that lets AI assistants search jobs, apply, post jobs and manage applicants.',
      'Built the resume builder, business directory and TeleQueue tool on the same site.',
    ],
    tech: ['MCP (Model Context Protocol)'],
    services: ['website-developer-mangalore', 'ai-agent-developer-mangalore'],
    faqs: [
      { q: 'What is Hirearrive?', a: 'Hirearrive (Hire Arrive) is a job portal for India where job seekers find jobs and build resumes, and employers post jobs for free and hire talent.' },
      { q: 'Does Hirearrive work with Claude or other AI assistants?', a: 'Yes. Hirearrive has an MCP server, so AI assistants like Claude can connect to it to search jobs, apply, post jobs and manage applicants.' },
      { q: 'Is posting a job on Hirearrive free?', a: 'Yes. Employers can post jobs on Hirearrive for free.' },
      { q: 'Who built Hirearrive?', a: 'Yathish Acharya, a full stack developer from Mangalore, Karnataka.' },
      { q: 'Can you build an MCP server for my product?', a: 'Yes. I build MCP servers and AI agents that let assistants like Claude work with your app\'s data and actions. Email yathishkumar2013@gmail.com.' },
    ],
  },
  {
    slug: 'cuisineberg',
    project: 'Cuisineberg',
    title: 'Cuisineberg – Restaurant Digital Menu, KOT & Analytics Software | Yathish Acharya',
    description:
      'Cuisineberg is a dine-in platform for restaurants: customers view the menu on their phone and order, while restaurants get KOT billing, pantry tracking and business analytics. Built by Yathish Acharya.',
    h1: 'Cuisineberg – The Art of Fine Dine',
    tagline: 'Phone menus for guests. KOT, pantry and analytics for restaurants.',
    category: 'BusinessApplication',
    overview: [
      'Cuisineberg is a modern dine-in platform for restaurants. Guests view the menu on their own phone at the table and place customised orders, with no app to install.',
      'On the restaurant side, orders flow straight into KOT (kitchen order ticket) billing, pantry deliveries and stock are tracked, and owners get reports on how the business is performing, all from one system.',
    ],
    features: [
      { t: 'Phone menu ordering', d: 'Guests open the menu on their phone and order from the table.' },
      { t: 'Custom orders', d: 'Guests customise dishes and add notes for the kitchen.' },
      { t: 'KOT billing', d: 'Orders become kitchen order tickets and bills automatically.' },
      { t: 'Pantry management', d: 'Track pantry deliveries and stock.' },
      { t: 'Business analytics', d: 'Sales and performance reports for restaurant owners.' },
    ],
    role: ['Designed and built the Cuisineberg platform: guest menu, ordering, KOT billing, pantry tracking and analytics.'],
    tech: [],
    services: ['website-developer-mangalore', 'data-analysis-services-mangalore'],
    faqs: [
      { q: 'What is Cuisineberg?', a: 'Cuisineberg is a dine-in platform where guests view the menu and order from their phone, and restaurants manage KOT billing, pantry stock and analytics.' },
      { q: 'Do guests need to install an app?', a: 'No. Guests open the menu on their phone\'s browser.' },
      { q: 'Who built Cuisineberg?', a: 'Yathish Acharya, a full stack developer from Mangalore.' },
      { q: 'Can you build restaurant software for my restaurant?', a: 'Yes. I build digital menus, ordering, billing and analytics systems for restaurants and cafes.' },
    ],
  },
]
