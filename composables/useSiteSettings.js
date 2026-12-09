import { SERVICE_HUB_GEO } from '~/utils/coverageLocations'
import { absoluteUrl } from '~/utils/jsonLd'
import { DEFAULT_OFFICE_HOURS } from '~/utils/officeHours'
import { formatPhoneDisplay, phoneTelHref } from '~/utils/phone'
import { resolveSanityAssetUrl } from '~/utils/sanity'

const faviconMimeTypes = {
  png: 'image/png',
  ico: 'image/x-icon',
  svg: 'image/svg+xml',
  jpg: 'image/jpeg',
  jpeg: 'image/jpeg',
}

export function useSiteSettings() {
  const { data: settings, refresh } = useFetch('/api/site-settings', {
    key: 'siteSettings',
    ...freshDataOptions,
  })
  const siteConfig = useSiteConfig()
  const requestURL = useRequestURL()
  const siteOrigin = computed(() => {
    const configured = String(siteConfig.url || '').replace(/\/$/, '')
    if (configured) return configured
    return String(requestURL.origin || '').replace(/\/$/, '')
  })

  const siteTitle = computed(() => settings.value?.title || 'J Wiltshire Tree Care')
  const seoTitle = computed(() => settings.value?.seoTitle || settings.value?.title || 'J Wiltshire Tree Care')
  const seoDescription = computed(() => settings.value?.seoDescription || '')
  const facebookShareImage = computed(() => {
    const fromCms = resolveSanityAssetUrl(settings.value?.facebookShareImage?.asset)
    if (fromCms) return fromCms
    const fallbackPath = settings.value?.defaultShareImagePath || '/images/gallery/01-van-chipper.jpg'
    return absoluteUrl(siteOrigin.value, fallbackPath)
  })
  const faviconUrl = computed(() => resolveSanityAssetUrl(settings.value?.favicon?.asset) || '/favicon.svg')
  const faviconType = computed(() => {
    if (!settings.value?.favicon?.asset) return 'image/svg+xml'
    const extension = settings.value?.favicon?.asset?.extension?.toLowerCase() || 'png'
    return faviconMimeTypes[extension] || 'image/png'
  })
  const business = computed(() => {
    const value = settings.value?.business
    if (!value) return null
    const latitude = Number(value.geo?.latitude)
    const longitude = Number(value.geo?.longitude)
    const hasGeo = Number.isFinite(latitude) && Number.isFinite(longitude)
    return {
      ...value,
      geo: hasGeo ? { latitude, longitude } : { ...SERVICE_HUB_GEO },
    }
  })
  const officeHours = computed(() => settings.value?.officeHours?.schedule?.length
    ? settings.value.officeHours
    : DEFAULT_OFFICE_HOURS)
  const googleReviews = computed(() => {
    const value = settings.value?.googleReviews || {}
    const rating = Number(value.rating)
    const reviewCount = Number(value.reviewCount)
    return {
      rating: Number.isFinite(rating) ? rating : 5,
      reviewCount: Number.isFinite(reviewCount) && reviewCount > 0 ? Math.round(reviewCount) : 25,
      url: value.url?.trim() || '',
    }
  })
  const redirects = computed(() => (settings.value?.redirects || []).filter((item) => item?.enabled !== false && item?.from && item?.to))
  const businessPhoneDisplay = computed(() => formatPhoneDisplay(business.value?.telephone))
  const businessPhoneTel = computed(() => phoneTelHref(business.value?.telephone))
  const siteLogoSvg = computed(() => settings.value?.business?.logoSvg?.trim() || '')
  const headerLogoUrl = computed(() => resolveSanityAssetUrl(settings.value?.business?.logo?.asset) || '')
  const businessLogoUrl = computed(() => (
    headerLogoUrl.value
    || faviconUrl.value
    || facebookShareImage.value
    || ''
  ))
  const footerBackgroundColor = computed(() => settings.value?.footerBackgroundColor || 'canopy')
  const footerTextColor = computed(() => settings.value?.footerTextColor || 'cream')
  const footerLegal = computed(() => settings.value?.footerLegal || [])
  const mainMenu = computed(() => settings.value?.mainMenu || null)
  const footerMenu = computed(() => settings.value?.footerMenu || null)
  const googleTagManagerId = computed(() => settings.value?.googleTagManagerId?.trim() || '')
  const googleAnalyticsId = computed(() => settings.value?.googleAnalyticsId?.trim() || '')
  const metaPixelId = computed(() => settings.value?.metaPixelId?.trim() || '')
  const hotjarSiteId = computed(() => settings.value?.hotjarSiteId?.trim() || '')
  const whatsappEnabled = computed(() => settings.value?.whatsapp?.enabled === true)
  const whatsappLinkUrl = computed(() => settings.value?.whatsapp?.url?.trim() || '')
  const whatsappPhoneNumber = computed(() => settings.value?.whatsapp?.phoneNumber?.trim() || '')
  const whatsappMessage = computed(() => settings.value?.whatsapp?.message?.trim() || '')
  const whatsappUrl = computed(() => {
    if (whatsappLinkUrl.value) return whatsappLinkUrl.value
    if (!whatsappEnabled.value) return null
    const digits = whatsappPhoneNumber.value.replace(/\D/g, '')
    if (!digits) return null
    const base = `https://wa.me/${digits}`
    return whatsappMessage.value ? `${base}?text=${encodeURIComponent(whatsappMessage.value)}` : base
  })

  return {
    settings,
    refresh,
    siteTitle,
    seoTitle,
    seoDescription,
    facebookShareImage,
    faviconUrl,
    faviconType,
    business,
    officeHours,
    googleReviews,
    redirects,
    businessPhoneDisplay,
    businessPhoneTel,
    businessLogoUrl,
    headerLogoUrl,
    siteLogoSvg,
    footerBackgroundColor,
    footerTextColor,
    footerLegal,
    mainMenu,
    footerMenu,
    googleTagManagerId,
    googleAnalyticsId,
    metaPixelId,
    hotjarSiteId,
    whatsappEnabled,
    whatsappLinkUrl,
    whatsappPhoneNumber,
    whatsappMessage,
    whatsappUrl,
  }
}
