/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  // The agency pages retired in the pivot to products (docs/2026-11-27-pivot-plan.md, Phase 2).
  async redirects() {
    return [
      // One-page site for now: everything except the legal pages goes to the home page.
      // Remove these to bring the pages back.
      { source: "/products", destination: "/", permanent: false },
      { source: "/products/:slug*", destination: "/", permanent: false },
      { source: "/approach", destination: "/", permanent: false },
      { source: "/contact", destination: "/", permanent: false },
      { source: "/services", destination: "/", permanent: true },
      { source: "/services/:slug*", destination: "/", permanent: true },
      { source: "/work", destination: "/", permanent: true },
      { source: "/work/:slug*", destination: "/", permanent: true },
      { source: "/about", destination: "/", permanent: true },
    ]
  },
}

export default nextConfig
