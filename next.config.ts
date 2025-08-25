import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
   reactStrictMode: true,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'nomadblob.vercel.app',
        port: '',
        pathname: '/api/media/file/**',
      },
    ],
  },
};

export default nextConfig;
