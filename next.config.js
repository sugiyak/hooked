/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // build plain HTML files into out/, served at https://sugiyak.github.io/hooked/
  output: 'export',
  basePath: '/hooked',
}

module.exports = nextConfig
