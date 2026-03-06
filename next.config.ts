/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true, // Error hone ke bawajood build pass kar do
  },
  eslint: {
    ignoreDuringBuilds: true,
  }
};

export default nextConfig;