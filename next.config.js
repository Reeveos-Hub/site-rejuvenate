/** @type {import('next').NextConfig} */
const nextConfig = {
  // No basePath or output:export — Vercel handles deployment natively
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'cdn.shopify.com' },
      { protocol: 'https', hostname: 'rejuvenateskinexperts.co.uk' },
      { protocol: 'https', hostname: 'images.unsplash.com' },
      { protocol: 'https', hostname: 'portal.rezvo.app' },
      { protocol: 'https', hostname: 'slelguoygbfzlpylpxfs.supabase.co' },
    ],
  },
}

module.exports = nextConfig
