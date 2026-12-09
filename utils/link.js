export function getWhatsAppLinkUrl(whatsappUrl) {
  const url = typeof whatsappUrl === 'string'
    ? whatsappUrl
    : (whatsappUrl?.value ?? whatsappUrl?.url ?? '')
  return (typeof url === 'string' ? url.trim() : '') || '#'
}

export function getPageOrUrlLinkUrl(link, whatsappUrl = '') {
  if (!link) return '#'

  if (link.type === 'whatsapp') return getWhatsAppLinkUrl(whatsappUrl)
  if (link.type === 'contactForm') return '#contact-form'

  if (link.type === 'page') {
    const slug = link.page?.slug?.current
    if (slug === 'home') return '/'
    if (slug) return `/${slug}`
  }

  if (link.url) return link.url
  return '#'
}

export function getPageOrUrlLinkTarget(link) {
  if (link?.type === 'whatsapp') return '_blank'
  if (link?.type === 'url' && link.url) {
    if (link.url.startsWith('http://') || link.url.startsWith('https://') || link.url.startsWith('//')) {
      return '_blank'
    }
  }
  return undefined
}

export function getPageOrUrlLinkRel(link) {
  return getPageOrUrlLinkTarget(link) === '_blank' ? 'noopener' : undefined
}
