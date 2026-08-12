/** @type {import('next').NextConfig} */
const nextConfig = {
  /**
   * Remote Image Domain Configuration
   * Future developers: Add any new CDN hostnames or image providers here
   * to allow Next.js <Image /> component or remote image URLs to load safely.
   */
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'lh3.googleusercontent.com',
      },
    ],
  },
};

export default nextConfig;
