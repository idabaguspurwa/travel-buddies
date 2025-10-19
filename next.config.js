/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  experimental: {
    optimizePackageImports: [
      "lucide-react",
      "@radix-ui/react-icons",
      "gsap"
    ]
  },
  images: {
    domains: [
      "localhost",
      "your-supabase-project.supabase.co",
      "images.unsplash.com",
      "api.unsplash.com"
    ],
    formats: ["image/webp", "image/avif"]
  },
  env: {
    CUSTOM_KEY: process.env.CUSTOM_KEY
  },
  // Performance optimizations
  compiler: {
    removeConsole: process.env.NODE_ENV === "production" ? {
      exclude: ["error", "warn"]
    } : false
  },
  // Enable strict mode for better error handling
  typescript: {
    ignoreBuildErrors: false
  },
  eslint: {
    ignoreDuringBuilds: false
  },
  // Webpack configuration for GSAP and other libraries
  webpack: (config, { isServer }) => {
    // Optimize for GSAP
    config.resolve.alias = {
      ...config.resolve.alias,
      // Add aliases for commonly used paths
      "@components": "./src/components",
      "@lib": "./src/lib",
      "@types": "./src/types",
      "@utils": "./src/utils",
      "@hooks": "./src/hooks",
      "@animations": "./src/animations"
    }

    // Handle client-side only modules
    if (!isServer) {
      config.resolve.fallback = {
        ...config.resolve.fallback,
        fs: false
      }
    }

    return config
  },
  // Headers for security and performance
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          {
            key: "X-Content-Type-Options",
            value: "nosniff"
          },
          {
            key: "X-Frame-Options",
            value: "DENY"
          },
          {
            key: "X-XSS-Protection",
            value: "1; mode=block"
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin"
          }
        ]
      },
      {
        source: "/api/(.*)",
        headers: [
          {
            key: "Cache-Control",
            value: "no-store, must-revalidate"
          }
        ]
      },
      {
        source: "/_next/static/(.*)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable"
          }
        ]
      },
      {
        source: "/images/(.*)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=86400"
          }
        ]
      }
    ]
  },
  // Redirects for common patterns
  async redirects() {
    return [
      {
        source: "/home",
        destination: "/",
        permanent: true
      }
    ]
  },
  // Rewrite rules for API endpoints and external services
  async rewrites() {
    return {
      beforeFiles: [
        // Add any rewrites here if needed
      ]
    }
  }
}

module.exports = nextConfig