/** @type {import('next').NextConfig} */
const nextConfig = {
  // Keep the existing /services/<slug>/ URLs (canonical links and sitemap use the trailing slash)
  trailingSlash: true,
}

export default nextConfig
