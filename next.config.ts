import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  experimental: { globalNotFound: true },
  // Endereços do site antigo que podem estar salvos ou indexados.
  async redirects() {
    return [
      { source: '/works', destination: '/#products', permanent: true },
      { source: '/works/:slug', destination: '/#products', permanent: true },
    ]
  },
}

export default nextConfig
