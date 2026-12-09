import { getSanityClient, isSanityConfigured } from '~/utils/sanity'
import { ensureEmergencyNavItem, getDefaultSiteSettings } from '~/utils/defaultContent'

function withEmergencyNav(settings) {
  if (!settings) return settings
  return {
    ...settings,
    mainMenu: settings.mainMenu
      ? { ...settings.mainMenu, items: ensureEmergencyNavItem(settings.mainMenu.items) }
      : settings.mainMenu,
    footerMenu: settings.footerMenu
      ? { ...settings.footerMenu, items: ensureEmergencyNavItem(settings.footerMenu.items) }
      : settings.footerMenu,
  }
}

const portableTextProjection = `{
  _type,
  _key,
  style,
  listItem,
  level,
  children[] {
    _type,
    _key,
    text,
    marks
  },
  markDefs[] {
    _type,
    _key,
    href
  }
}`

const menuProjection = `{
  title,
  items[] {
    _key,
    itemType,
    text,
    isButton,
    link {
      type,
      page-> { slug { current } },
      url
    }
  }
}`

export default defineEventHandler(async () => {
  const config = useRuntimeConfig()
  if (!isSanityConfigured(config)) {
    return getDefaultSiteSettings()
  }

  try {
    const client = getSanityClient(config)
    const settings = await client.fetch(`*[_type == "siteSettings"][0] {
      title,
      footerBackgroundColor,
      footerTextColor,
      seoTitle,
      seoDescription,
      facebookShareImage {
        asset-> { _id, url, _ref }
      },
      business {
        name,
        legalName,
        description,
        logo { asset-> { _id, url, _ref } },
        logoSvg,
        telephone,
        email,
        address {
          streetAddress,
          addressLocality,
          addressRegion,
          postalCode,
          addressCountry
        },
        geo { latitude, longitude },
        areasServed,
        services,
        sameAs,
        companyNumber
      },
      googleReviews {
        rating,
        reviewCount,
        url
      },
      officeHours {
        schedule[] {
          day,
          open,
          close,
          closed
        }
      },
      favicon {
        asset-> { _id, url, _ref, extension }
      },
      googleAnalyticsId,
      googleTagManagerId,
      metaPixelId,
      hotjarSiteId,
      redirects[] {
        from,
        to,
        enabled
      },
      mainMenu-> ${menuProjection},
      footerMenu-> ${menuProjection},
      footerLegal[] ${portableTextProjection},
      whatsapp {
        enabled,
        url,
        phoneNumber,
        message
      }
    }`)

    return withEmergencyNav(settings || getDefaultSiteSettings())
  } catch (error) {
    console.error('Failed to load site settings', error)
    return getDefaultSiteSettings()
  }
})
