/** Default in-page anchors when Sanity `anchorId` is empty. */
export const DEFAULT_SECTION_ANCHORS = {
  hero: 'top',
  services: 'intro',
  servicesList: 'services',
  textAndImage: 'about',
  gallery: 'gallery',
  coverageMap: 'areas',
  testimonial: 'testimonials',
  googleReviews: 'google-reviews',
  hoursOfOperation: 'hours',
  emergency: 'emergency',
  cta: 'cta',
  contactForm: 'contact-form',
}

export function resolveSectionAnchorId(section, { fallbackIndex } = {}) {
  const custom = String(section?.anchorId || '').trim()
  if (custom) return custom

  const byType = DEFAULT_SECTION_ANCHORS[section?.sectionType]
  if (byType) return byType

  if (fallbackIndex != null) return `section-${fallbackIndex + 1}`
  return ''
}

/**
 * Ensures every section has a unique anchor id for nav hash links.
 * Prefers CMS `anchorId`, then type defaults, then `section-N`.
 */
export function withResolvedSectionAnchors(sections = []) {
  const used = new Set()

  return sections.filter(Boolean).map((section, index) => {
    let anchorId = resolveSectionAnchorId(section, { fallbackIndex: index })

    if (used.has(anchorId)) {
      anchorId = `${anchorId}-${index + 1}`
    }

    used.add(anchorId)

    return {
      ...section,
      anchorId,
    }
  })
}
