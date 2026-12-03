import { absoluteUrl, buildLandingPageJsonLd, buildSiteJsonLd, jsonLdScript } from '~/utils/jsonLd'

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
    officeHours,
  } = useSiteSettings()
  const siteUrl = useSiteUrl()

  useHead(() => {
    const data = buildSiteJsonLd({
      siteUrl: siteUrl.value,
      siteName: seoTitle.value || siteTitle.value,
      business: business.value,
      officeHours: officeHours.value,
      logoUrl: businessLogoUrl.value,
    })
    const script = jsonLdScript('site-schema', data)
    return script ? { script: [script] } : {}
  })
}

export function useLandingPageSeo(pageRef) {
  const pageSeoTitle = useState('pageSeoTitle', () => '')
  const pageSeoDescription = useState('pageSeoDescription', () => '')
  const pageCanonicalPath = useState('pageCanonicalPath', () => '')
  const {
    siteTitle,
    business,
  } = useSiteSettings()
  const siteUrl = useSiteUrl()

  watchEffect(() => {
    const page = unref(pageRef)
    pageSeoTitle.value = page?.seoTitle?.trim() || ''
    pageSeoDescription.value = page?.seoDescription?.trim() || ''
    pageCanonicalPath.value = page?.path || ''
  })

  useHead(() => {
    const page = unref(pageRef)
    if (!page) return {}
    const data = buildLandingPageJsonLd({
      siteUrl: siteUrl.value,
      page,
      businessName: business.value?.name || siteTitle.value,
    })
    const script = jsonLdScript('landing-schema', data)
    return script ? { script: [script] } : {}
  })

  onBeforeUnmount(() => {
    pageSeoTitle.value = ''
    pageSeoDescription.value = ''
    pageCanonicalPath.value = ''
  })
}
