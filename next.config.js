/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [360, 480, 640, 768, 1024, 1280, 1536],
  },
  async redirects() {
    return [
      {
        source: '/intro-class',
        destination: '/intro-class/ml',
        permanent: false,
      },
    ];
  },
};

module.exports = nextConfig;
