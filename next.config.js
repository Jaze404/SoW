/** @type {import('next').NextConfig} */
const nextConfig = {
  // Enable static export for Firebase hosting
  output: 'export',
  trailingSlash: true,
  images: {
    unoptimized: true
  },
  experimental: {
    // Reduce hydration warnings
    optimizePackageImports: ['lucide-react', 'framer-motion'],
  },
  // Suppress hydration warnings for development
  reactStrictMode: true,
  // Handle browser extension interference
  compiler: {
    // Remove console.logs in production
    removeConsole: process.env.NODE_ENV === 'production',
    // Optimize for performance
    styledComponents: true,
  },
  // Optimize for better hydration and performance
  // Performance optimizations
  poweredByHeader: false,
  generateEtags: false,
  compress: true,
  // Optimize for high FPS animations
  webpack: (config, { dev, isServer }) => {
    // Optimize for animations
    if (!dev && !isServer) {
      config.optimization.splitChunks.cacheGroups.framerMotion = {
        test: /[\\/]node_modules[\\/]framer-motion[\\/]/,
        name: 'framer-motion',
        chunks: 'all',
        priority: 20,
      };
    }
    return config;
  },
}

module.exports = nextConfig