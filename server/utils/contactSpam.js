const recentSubmissions = new Map()

const MIN_FILL_MS = 4000
const MAX_FILL_MS = 1000 * 60 * 60 * 6
const RATE_LIMIT_WINDOW_MS = 60 * 60 * 1000
const RATE_LIMIT_MAX = 3

const SPAM_PATTERNS = [
  /\b(viagra|cialis|crypto\s*invest|forex|seo\s*service|backlink|guest\s*post)\b/i,
  /\b(earn\s*\$|work\s*from\s*home|onlyfans)\b/i,
  /\[url=/i,
  /<a\s+href=/i,
]

function pruneOldEntries(now) {
  for (const [key, timestamps] of recentSubmissions.entries()) {
    const fresh = timestamps.filter((time) => now - time < RATE_LIMIT_WINDOW_MS)
    if (fresh.length) recentSubmissions.set(key, fresh)
    else recentSubmissions.delete(key)
  }
}

export function getClientIp(event) {
  const forwarded = getHeader(event, 'x-forwarded-for')
  if (forwarded) return forwarded.split(',')[0].trim()
  return getHeader(event, 'x-real-ip') || event.node?.req?.socket?.remoteAddress || 'unknown'
}

export function assertContactFormNotSpam({
  honeypot,
  startedAt,
  values,
  ip,
  origin,
  referer,
  siteUrl,
}) {
  // Bots fill hidden fields — reject without telling them why.
  if (typeof honeypot === 'string' && honeypot.trim()) {
    return { silent: true }
  }

  const started = Number(startedAt)
  const now = Date.now()
  if (!Number.isFinite(started) || started > now + 5000) {
    return { silent: true }
  }

  const elapsed = now - started
  if (elapsed < MIN_FILL_MS) {
    return { error: 'Please take a moment to complete the form, then try again.' }
  }
  if (elapsed > MAX_FILL_MS) {
    return { error: 'This form expired. Please refresh the page and try again.' }
  }

  pruneOldEntries(now)
  const key = String(ip || 'unknown')
  const timestamps = recentSubmissions.get(key) || []
  if (timestamps.length >= RATE_LIMIT_MAX) {
    return { error: 'Too many messages sent recently. Please call or email us directly.' }
  }

  const message = String(values?.message || '')
  const firstName = String(values?.firstName || '')
  const lastName = String(values?.lastName || '')
  const combined = [firstName, lastName, message, String(values?.email || '')].join('\n')

  const urlCount = (combined.match(/https?:\/\//gi) || []).length
    + (combined.match(/www\./gi) || []).length
  if (urlCount >= 2) {
    return { error: 'Please remove website links from your message and try again.' }
  }

  if (SPAM_PATTERNS.some((pattern) => pattern.test(combined))) {
    return { silent: true }
  }

  // Block empty-looking names that are just scripts / emails pasted into name fields.
  if (/https?:\/\//i.test(firstName) || /https?:\/\//i.test(lastName)) {
    return { silent: true }
  }

  if (siteUrl && process.env.NODE_ENV === 'production') {
    const allowedOrigin = String(siteUrl).replace(/\/$/, '')
    const requestOrigin = String(origin || '').replace(/\/$/, '')
    const requestReferer = String(referer || '')
    const originOk = !requestOrigin || requestOrigin === allowedOrigin
    const refererOk = !requestReferer || requestReferer.startsWith(allowedOrigin)
    if (!originOk && !refererOk) {
      return { silent: true }
    }
  }

  timestamps.push(now)
  recentSubmissions.set(key, timestamps)
  return { ok: true }
}
