import type { MetadataRoute } from 'next'

const siteUrl =
  process.env.BETTER_AUTH_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : 'http://localhost:3000')

export default function sitemap(): MetadataRoute.Sitemap {
  const publicPaths = ['/sign-in', '/sign-up']

  return publicPaths.map((path) => ({
    url: `${siteUrl}${path}`,
    changeFrequency: 'monthly',
    priority: path === '/sign-in' ? 0.8 : 0.6,
  }))
}
