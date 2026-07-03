/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'picsum.photos',
      },
      {
        protocol: 'https',
        hostname: 'i5.walmartimages.com',
      },
      {
        protocol: 'https',
        hostname: '**.walmartimages.com',
      },
      {
        protocol: 'https',
        hostname: '**', // ✅ يسمح بكل المواقع (حل سريع)
      },
    ],
  },
};

export default nextConfig;