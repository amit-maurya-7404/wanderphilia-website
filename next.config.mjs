/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  outputFileTracingExcludes: {
    '*': ['./public/**/*'],
  },
  serverExternalPackages: ['jspdf', 'fflate', 'pdf-parse', 'pdfjs-dist', 'tesseract.js'],
  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'images.pexels.com',
      },
      {
        protocol: 'https',
        hostname: 'upload.wikimedia.org',
      },
    ],
  },
  allowedDevOrigins: [
    'localhost',
    'localhost:3000',
    '127.0.0.1',
    '127.0.0.1:3000',
    '192.168.1.106',
    '192.168.1.106:3000',
    '192.168.1.109',
    '192.168.1.109:3000',
  ],
  async redirects() {
    return [
      {
        source: '/trips',
        destination: '/upcoming-tours',
        permanent: true,
      },
      {
        source: '/itinerary',
        destination: '/',
        permanent: false,
      },
      {
        source: '/srilanka-shravya',
        destination: '/itinerary/srilanka-shravya',
        permanent: false,
      },
      {
        source: '/thailand-dimple',
        destination: '/itinerary/thailand-dimple',
        permanent: false,
      },
      {
        source: '/Thailand-dimple',
        destination: '/itinerary/thailand-dimple',
        permanent: false,
      },
      {
        source: '/trips/thailand-dimple',
        destination: '/itinerary/thailand-dimple',
        permanent: false,
      },
      {
        source: '/trips/Thailand-dimple',
        destination: '/itinerary/thailand-dimple',
        permanent: false,
      },
      {
        source: '/bhutan-heer',
        destination: '/itinerary/bhutan-heer',
        permanent: false,
      },
      {
        source: '/Bhutan-heer',
        destination: '/itinerary/bhutan-heer',
        permanent: false,
      },
      {
        source: '/trips/bhutan-heer',
        destination: '/itinerary/bhutan-heer',
        permanent: false,
      },
      {
        source: '/trips/Bhutan-heer',
        destination: '/itinerary/bhutan-heer',
        permanent: false,
      },
      {
        source: '/thailand-dimple-revised',
        destination: '/itinerary/thailand-dimple-revised',
        permanent: false,
      },
      {
        source: '/Thailand-dimple-revised',
        destination: '/itinerary/thailand-dimple-revised',
        permanent: false,
      },
      {
        source: '/trips/thailand-dimple-revised',
        destination: '/itinerary/thailand-dimple-revised',
        permanent: false,
      },
      {
        source: '/trips/Thailand-dimple-revised',
        destination: '/itinerary/thailand-dimple-revised',
        permanent: false,
      },
    ]
  },
}

export default nextConfig
