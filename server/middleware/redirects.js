import { getDefaultSiteSettings } from '~/utils/defaultContent'
import { getSanityClient, isSanityConfigured } from '~/utils/sanity'

let cachedRedirects = null
let cachedAt = 0
const CACHE_MS = 60_000

function normalizePath(value) {
  const raw = String(value || '').trim()
  if (!raw) return ''
  try {
    if (/^https?:\/\//i.test(raw)) {
      return new URL(raw).pathname.replace(/\/+$/, '') || '/'
    }
  } catch {
    return ''
  }
  const path = raw.startsWith('/') ? raw : `/${raw}`
  return path.replace(/\/+$/, '') || '/'
}

function buildMap(redirects) {
  const map = new Map()
  for (const item of redirects || []) {
    if (item?.enabled === false) continue
    const from = normalizePath(item?.from)
    const to = String(item?.to || '').trim()
    if (!from || !to || from === normalizePath(to)) continue
    map.set(from, to)
  }
  // Always collapse the CMS home slug to the canonical root.
  map.set('/home', '/')
  return map
}

async function loadRedirectMap() {
  const now = Date.now()
  if (cachedRedirects && now - cachedAt < CACHE_MS) return cachedRedirects

  const defaults = buildMap(getDefaultSiteSettings().redirects)

  try {
    const config = useRuntimeConfig()
    if (!isSanityConfigured(config)) {
      cachedRedirects = defaults
      cachedAt = now
      return cachedRedirects
    }

    const client = getSanityClient(config)
    const settings = await client.fetch(`*[_type == "siteSettings"][0] {
      redirects[] { from, to, enabled }
    }`)
    cachedRedirects = buildMap([
      ...(getDefaultSiteSettings().redirects || []),
      ...(settings?.redirects || []),
    ])
    cachedAt = now
    return cachedRedirects
  } catch (error) {
    console.error('Failed to load redirects', error)
    cachedRedirects = defaults
    cachedAt = now
    return cachedRedirects
  }
}

export default defineEventHandler(async (event) => {
  const path = normalizePath(getRequestURL(event).pathname)
  if (!path || path.startsWith('/api') || path.startsWith('/_')) return

  const redirects = await loadRedirectMap()
  const target = redirects.get(path)
  if (!target) return

  return sendRedirect(event, target, 301)
})