import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      // mock images used in the scaffold
      { protocol: 'https', hostname: 'picsum.photos' },

      // Shopify images (future-proof for your real store)
      { protocol: 'https', hostname: 'cdn.shopify.com' },
      { protocol: 'https', hostname: '*.myshopify.com' }, // wildcard supported in remotePatterns
    ],
  },
};

export default nextConfig;
