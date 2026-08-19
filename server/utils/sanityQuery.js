export function normalizePageSlug(slug) {
  const value = String(slug ?? '').trim().toLowerCase()
  if (!value) return ''
  if (value === 'home') return 'home'
  return value
}

export function getRouterPageSlug(event) {
  const param = getRouterParam(event, 'slug')
  if (!param) return ''
  const parts = Array.isArray(param) ? param : [param]
  return normalizePageSlug(parts.map((part) => decodeURIComponent(part)).join('/'))
}

export function sanityFetchOptions(overrides = {}) {
  return {
    timeout: 30000,
    perspective: 'published',
    ...overrides,
  }
}
