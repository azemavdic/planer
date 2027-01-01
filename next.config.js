const zaglavlja = [
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'Content-Security-Policy', value: "frame-ancestors 'none'" },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
]

module.exports = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'scontent.ftzl2-1.fna.fbcdn.net' },
    ],
  },
  async headers() {
    return [{ source: '/(.*)', headers: zaglavlja }]
  },
}
