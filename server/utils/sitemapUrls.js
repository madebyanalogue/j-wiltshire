import { listLocalSitemapPaths } from '~/utils/localPages'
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
  const urls = []
  const seen = new Set()

  const add = (loc, lastmod) => {
    if (!loc || seen.has(loc)) return
    seen.add(loc)
    urls.push(lastmod ? { loc, lastmod } : { loc })
  }

  add('/')

  for (const loc of listLocalSitemapPaths()) {
    add(loc)
  }

  if (!isSanityConfigured(config)) {
    return urls
  }

  try {
    const client = getSanityClient(config)
    const pages = await client.fetch(`*[_type == "page" && defined(slug.current)] {
      "slug": slug.current,
      _updatedAt
    }`)

    for (const page of pages || []) {
      add(pagePath(page.slug), toLastmod(page._updatedAt))
    }
  } catch (error) {
    console.error('Failed to load sitemap pages', error)
  }

  return urls
}
