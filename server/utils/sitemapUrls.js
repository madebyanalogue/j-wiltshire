import { getSanityClient, isSanityConfigured } from '~/utils/sanity'

function toLastmod(value) {
  if (!value) return undefined
  const date = new Date(value)
  return Number.isNaN(date.getTime()) ? undefined : date.toISOString()
}

function pagePath(slug) {
  if (!slug || slug === 'home') return '/'
  return `/${slug}`
}

export async function fetchSitemapUrls(config) {
  if (!isSanityConfigured(config)) {
    return [{ loc: '/' }]
  }

  const client = getSanityClient(config)
  const pages = await client.fetch(`*[_type == "page" && defined(slug.current)] {
    "slug": slug.current,
    _updatedAt
  }`)

  const urls = []
  const seen = new Set()

  for (const page of pages || []) {
    const loc = pagePath(page.slug)
    if (seen.has(loc)) continue
    seen.add(loc)
    urls.push({
      loc,
      lastmod: toLastmod(page._updatedAt),
    })
  }

  if (!seen.has('/')) urls.unshift({ loc: '/' })
  return urls
}
