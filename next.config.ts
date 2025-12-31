/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  images: { unoptimized: true },
  // опционально, но часто спасает роутинг на статике:
  trailingSlash: true,
};

export default nextConfig;
