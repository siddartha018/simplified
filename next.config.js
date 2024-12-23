/** @type {import('next').NextConfig} */
const nextConfig = {
  distDir: 'build',
  images: {
    domains: ['placeholder.com', 'via.placeholder.com'],
    unoptimized: true
  }
}

module.exports = nextConfig;
