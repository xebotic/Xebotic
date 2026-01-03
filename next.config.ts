import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  // Enable React strict mode for better development experience
  reactStrictMode: true,

  // PWA configuration (can be enhanced later with next-pwa)
  // For now, we'll add manifest and other PWA features incrementally

  // Image optimization
  images: {
    formats: ['image/avif', 'image/webp'],
    // Add domains as needed for external images
    remotePatterns: [],
  },

  // Performance optimizations
  poweredByHeader: false,
  compress: true,

  // Experimental features
  experimental: {
    // Enable optimizations
    optimizePackageImports: ['lucide-react', '@radix-ui/react-icons'],
  },
}

export default nextConfig
