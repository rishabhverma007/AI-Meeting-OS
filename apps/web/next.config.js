/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  transpilePackages: ["@meetingmind/ui", "@meetingmind/hooks", "@meetingmind/shared"],
  experimental: {
    optimizePackageImports: ["lucide-react", "recharts", "framer-motion"],
  },
  images: {
    domains: ["localhost", "avatars.githubusercontent.com"],
  },
  output: "standalone",
};

module.exports = nextConfig;
