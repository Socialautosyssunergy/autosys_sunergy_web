import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Image optimization
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'cdn.sanity.io',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'nvwqkpwakpujlmgowmdb.supabase.co',
        port: '',
        pathname: '/storage/v1/object/**',
      },
      {
        protocol: 'https',
        hostname: 'autosyssunergy.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'www.autosyssunergy.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'http',
        hostname: 'localhost',
        port: '',
        pathname: '/**',
      },
    ],
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 60 * 60 * 24 * 30, // 30 days
    dangerouslyAllowSVG: true,
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },

  // Performance optimizations
  compress: true,
  poweredByHeader: false,
  
  // React optimizations
  reactStrictMode: true,
  
  // NOTE (PageSpeed audit): the previous custom webpack block forced a
  // single "vendors" splitChunks group + sideEffects:false + a
  // framer-motion client external. That made First Load JS ~2.48 MB on
  // EVERY route (even /_not-found and API routes). Next.js default
  // splitting/tree-shaking is used instead; no mp4 imports exist in src
  // (videos are public/ URLs), so the file-loader rule was also dead.

  // Headers for security and performance
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          // Security headers
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=31536000',
          },
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=(), browsing-topics=()',
          },
          // Performance headers
          {
            key: 'X-DNS-Prefetch-Control',
            value: 'on',
          },
        ],
      },
      // API responses are never publicly cached by default: enquiry and
      // admin routes carry lead data (name/phone/message), and a shared
      // cache must never store or replay them. Only the public catalogue
      // list endpoints below (GET-only, no personal data) opt back in.
      {
        source: '/api/(.*)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'no-store',
          },
        ],
      },
      {
        source: '/api/products',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=300, s-maxage=300, stale-while-revalidate=600',
          },
        ],
      },
      {
        source: '/api/services',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=300, s-maxage=300, stale-while-revalidate=600',
          },
        ],
      },
      {
        source: '/api/blog',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=300, s-maxage=300, stale-while-revalidate=600',
          },
        ],
      },
      // Utility files must never be indexed as thin/blank pages.
      {
        source: '/offline.html',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }],
      },
      {
        source: '/sw.js',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }],
      },
      {
        source: '/_next/static/(.*)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
      {
        source: '/(.*\\.(?:jpg|jpeg|png|webp|avif|gif|svg|ico))',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
      {
        source: '/(.*\\.(?:mp4|webm|ogg))',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
    ];
  },

  // Redirects for SEO
  async redirects() {
    return [
      // Canonical host: www is the indexed host (canonicals, sitemap and
      // Search Console property all use www). The bare domain was serving
      // the full site with no redirect, splitting signals across two hosts.
      // permanent:true is a 308 in Next.js, so POSTs (enquiry forms) keep
      // their method and body — no lead loss.
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'autosyssunergy.com' }],
        destination: 'https://www.autosyssunergy.com/:path*',
        permanent: true,
      },
      // Redirect old URLs to new structure
      {
        source: '/home',
        destination: '/',
        permanent: true,
      },
      {
        source: '/solar-panel',
        destination: '/products',
        permanent: true,
      },
      {
        source: '/solar-inverter',
        destination: '/products',
        permanent: true,
      },
      {
        source: '/residential',
        destination: 'https://www.autosyssolar.com',
        permanent: true,
      },
      {
        source: '/commercial',
        destination: '/services',
        permanent: true,
      },
      {
        source: '/industrial',
        destination: '/services',
        permanent: true,
      },
      // Former rewrites served /services and /products content under
      // unlimited city/state URLs (duplicate/doorway risk, crawl waste).
      // Permanent redirects keep any existing link equity, no traffic loss.
      {
        source: '/solar-installation-:city',
        destination: '/services',
        permanent: true,
      },
      {
        source: '/solar-panels-:state',
        destination: '/products',
        permanent: true,
      },
    ];
  },

  // Environment variables
  env: {
    CUSTOM_KEY: 'my-value',
  },

  // Output configuration - removed 'standalone' for Vercel deployment
  // output: 'standalone', // Only use for Docker deployments
  
  // TypeScript configuration
  typescript: {
    ignoreBuildErrors: false,
  },
  
  // ESLint configuration - ignore warnings during builds (warnings still shown)
  eslint: {
    ignoreDuringBuilds: true,
  },
};

export default nextConfig;
