/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  reactStrictMode: true,
  images: {
    domains: ['images.unsplash.com'], // Whitelist Unsplash to allow Next.js optimization
  },
};

export default nextConfig;
