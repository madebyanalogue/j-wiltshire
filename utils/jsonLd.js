import { COVERAGE_LOCATIONS, SEO_SERVICE_TERMS, SERVICES } from './coverageLocations.js'
import { phoneTelHref } from './phone.js'

const DAY_TO_SCHEMA = {
  monday: 'Monday',
  tuesday: 'Tuesday',
  wednesday: 'Wednesday',
  thursday: 'Thursday',
  friday: 'Friday',
  saturday: 'Saturday',
  sunday: 'Sunday',
}

export function absoluteUrl(siteUrl, path = '/') {
  const origin = String(siteUrl || '').replace(/\/$/, '')
  if (!origin) return path || '/'
  if (!path || path === '/') return `${origin}/`
  if (/^https?:\/\//i.test(path)) return path
  return `${origin}${path.startsWith('/') ? path : `/${path}`}`
}

export function buildPostalAddress(address) {
  if (!address) return null

  // Public site only exposes town / region — never street or full postcode.
  const addressLocality = address.addressLocality?.trim()
  const addressRegion = address.addressRegion?.trim()
  const addressCountry = address.addressCountry?.trim() || 'GB'

  if (!addressLocality && !addressRegion) return null

  return {
    '@type': 'PostalAddress',
    ...(addressLocality ? { addressLocality } : {}),
    ...(addressRegion ? { addressRegion } : {}),
    addressCountry,
  }
}

export function buildGeoCoordinates(geo) {
  const latitude = Number(geo?.latitude)
  const longitude = Number(geo?.longitude)
  if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) return null
  return {
    '@type': 'GeoCoordinates',
    latitude,
    longitude,
  }
}

export function buildOpeningHoursSpecification(officeHours) {
  const schedule = officeHours?.schedule
  if (!Array.isArray(schedule) || !schedule.length) return []

  return schedule
    .filter((day) => day && !day.closed && day.open && day.close && DAY_TO_SCHEMA[day.day])
    .map((day) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: DAY_TO_SCHEMA[day.day],
      opens: day.open.trim(),
      closes: day.close.trim(),
    }))
}

function uniqueStrings(values) {
  return [...new Set((values || []).map((value) => String(value || '').trim()).filter(Boolean))]
}

export function buildSiteJsonLd({
  siteUrl,
  siteName,
  business,
  officeHours,
  logoUrl,
}) {
  const origin = String(siteUrl || '').replace(/\/$/, '')
  if (!origin) return null

  const name = business?.name?.trim() || siteName?.trim()
  if (!name) return null

  const organizationId = `${origin}/#organization`
  const websiteId = `${origin}/#website`
  const address = buildPostalAddress(business?.address)
  const geo = buildGeoCoordinates(business?.geo)
  const openingHoursSpecification = buildOpeningHoursSpecification(officeHours)
  const sameAs = uniqueStrings(business?.sameAs)
  const areas = uniqueStrings(business?.areasServed?.length ? business.areasServed : COVERAGE_LOCATIONS.map((item) => item.name))
  const services = uniqueStrings([
    ...(business?.services?.length ? business.services : SERVICES.map((item) => item.title)),
    ...SEO_SERVICE_TERMS,
  ])
  const telephone = phoneTelHref(business?.telephone)

  const organization = {
    '@type': ['LocalBusiness', 'HomeAndConstructionBusiness'],
    additionalType: 'https://schema.org/TreeService',
    '@id': organizationId,
    name,
    url: `${origin}/`,
    ...(business?.legalName?.trim() ? { legalName: business.legalName.trim() } : {}),
    ...(business?.description?.trim() ? { description: business.description.trim() } : {}),
    ...(logoUrl ? { logo: absoluteUrl(origin, logoUrl), image: absoluteUrl(origin, logoUrl) } : {}),
    ...(telephone ? { telephone } : {}),
    ...(business?.email?.trim() ? { email: business.email.trim() } : {}),
    ...(address ? { address } : {}),
    ...(geo ? { geo } : {}),
    ...(openingHoursSpecification.length ? { openingHoursSpecification } : {}),
    ...(sameAs.length ? { sameAs } : {}),
    ...(areas.length ? { areaServed: areas.map((area) => ({ '@type': 'City', name: area })) } : {}),
    ...(services.length
      ? {
          hasOfferCatalog: {
            '@type': 'OfferCatalog',
            name: 'Tree surgery and arborist services',
            itemListElement: services.map((service) => ({
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: service,
                areaServed: areas.map((area) => ({ '@type': 'City', name: area })),
              },
            })),
          },
        }
      : {}),
    knowsAbout: [
      'Tree Surgeon',
      'Tree Surgeons',
      'Tree Surgery',
      'Arborist',
      ...services,
    ],
    priceRange: '££',
  }

  if (business?.companyNumber?.trim()) {
    organization.identifier = {
      '@type': 'PropertyValue',
      name: 'Companies House Number',
      value: business.companyNumber.trim(),
    }
  }

  return {
    '@context': 'https://schema.org',
    '@graph': [
      organization,
      {
        '@type': 'WebSite',
        '@id': websiteId,
        url: `${origin}/`,
        name: siteName?.trim() || name,
        publisher: { '@id': organizationId },
        inLanguage: 'en-GB',
      },
    ],
  }
}

export function buildLandingPageJsonLd({
  siteUrl,
  page,
  businessName,
}) {
  const origin = String(siteUrl || '').replace(/\/$/, '')
  if (!origin || !page?.path) return null

  const organizationId = `${origin}/#organization`
  const pageUrl = absoluteUrl(origin, page.path)
  const areaServed = page.type === 'area' && page.areaName
    ? [{ '@type': 'City', name: page.areaName }]
    : (page.areas || []).map((area) => ({
        '@type': 'City',
        name: typeof area === 'string' ? area : area.name,
      }))

  const graph = [
    {
      '@type': 'WebPage',
      '@id': `${pageUrl}#webpage`,
      url: pageUrl,
      name: page.seoTitle || page.title,
      description: page.seoDescription || page.intro,
      isPartOf: { '@id': `${origin}/#website` },
      about: { '@id': organizationId },
      inLanguage: 'en-GB',
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${pageUrl}#breadcrumb`,
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: `${origin}/`,
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: page.type === 'service' ? 'Services' : 'Areas',
          item: page.type === 'service' ? `${origin}/#services` : `${origin}/#coverage`,
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: page.serviceName || page.areaName || page.headline,
          item: pageUrl,
        },
      ],
    },
  ]

  if (page.type === 'service' && page.serviceName) {
    graph.push({
      '@type': 'Service',
      '@id': `${pageUrl}#service`,
      name: page.serviceName,
      description: page.seoDescription || page.intro,
      provider: { '@id': organizationId },
      areaServed: areaServed.length ? areaServed : undefined,
      url: pageUrl,
    })
  }

  if (page.type === 'area' && page.areaName) {
    graph.push({
      '@type': 'Service',
      '@id': `${pageUrl}#local-service`,
      name: `Tree surgery in ${page.areaName}`,
      description: page.seoDescription || page.intro,
      provider: {
        '@type': 'LocalBusiness',
        '@id': organizationId,
        name: businessName || 'J Wiltshire Tree Care',
      },
      areaServed: [{ '@type': 'City', name: page.areaName }],
      url: pageUrl,
    })
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  }
}

export function jsonLdScript(key, data) {
  if (!data) return null
  return {
    key,
    type: 'application/ld+json',
    innerHTML: JSON.stringify(data),
  }
}
