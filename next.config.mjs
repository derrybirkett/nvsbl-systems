/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  // The agency pages retired in the pivot to products (docs/2026-11-27-pivot-plan.md, Phase 2).
  async redirects() {
    return [
      { source: "/services", destination: "/approach", permanent: true },
      { source: "/services/:slug*", destination: "/approach", permanent: true },
      { source: "/work", destination: "/products", permanent: true },
      { source: "/work/:slug*", destination: "/products", permanent: true },
      { source: "/about", destination: "/approach", permanent: true },
    ]
  },
}

export default nextConfig
