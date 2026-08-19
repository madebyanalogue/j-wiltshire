import { absoluteUrl, buildSiteJsonLd, jsonLdScript } from '~/utils/jsonLd'

export function useSiteUrl() {
  const siteConfig = useSiteConfig()
  const requestURL = useRequestURL()

  return computed(() => {
    const configured = String(siteConfig.url || '').replace(/\/$/, '')
    if (configured) return configured
    return String(requestURL.origin || '').replace(/\/$/, '')
  })
}

export function useCanonicalUrl(pathOverride) {
  const siteUrl = useSiteUrl()
  const route = useRoute()

  return computed(() => {
    const override = unref(pathOverride)
    const path = typeof override === 'string' && override
      ? override
      : route.path || '/'
    return absoluteUrl(siteUrl.value, path)
  })
}

export function useSiteJsonLd() {
  const {
    siteTitle,
    seoTitle,
    business,
    businessLogoUrl,
  } = useSiteSettings()
  const siteUrl = useSiteUrl()

  useHead(() => {
    const data = buildSiteJsonLd({
      siteUrl: siteUrl.value,
      siteName: seoTitle.value || siteTitle.value,
      business: business.value,
      logoUrl: businessLogoUrl.value,
    })
    const script = jsonLdScript('site-schema', data)
    return script ? { script: [script] } : {}
  })
}
