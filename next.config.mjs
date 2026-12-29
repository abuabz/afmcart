/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    // Resized photos are kept for a month. Uploads get a new name each time, so they never go stale.
    minimumCacheTTL: 2678400,
  },
  // The dev badge covers the Home tab on phones
  devIndicators: false,
}

export default nextConfig
