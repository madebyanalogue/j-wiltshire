/** Digits-only value for tel: links and schema. */
export function phoneTelHref(value) {
  const digits = String(value || '').replace(/\D/g, '')
  return digits || ''
}

/**
 * Format a UK mobile for display (e.g. 07534 984735).
 * Falls back to the trimmed original when the pattern is unexpected.
 */
export function formatPhoneDisplay(value) {
  const raw = String(value || '').trim()
  if (!raw) return ''
  const digits = raw.replace(/\D/g, '')
  if (digits.length === 11 && digits.startsWith('07')) {
    return `${digits.slice(0, 5)} ${digits.slice(5)}`
  }
  if (digits.length === 12 && digits.startsWith('447')) {
    return `0${digits.slice(2, 6)} ${digits.slice(6)}`
  }
  return raw
}
