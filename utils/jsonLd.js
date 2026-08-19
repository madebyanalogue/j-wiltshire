import { COVERAGE_LOCATIONS, SERVICES } from './coverageLocations.js'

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

  const streetAddress = address.streetAddress?.trim()
  const addressLocality = address.addressLocality?.trim()
  const addressRegion = address.addressRegion?.trim()
  const postalCode = address.postalCode?.trim()
  const addressCountry = address.addressCountry?.trim() || 'GB'

  if (!streetAddress && !addressLocality && !postalCode) return null

  return {
    '@type': 'PostalAddress',
    ...(streetAddress ? { streetAddress } : {}),
    ...(addressLocality ? { addressLocality } : {}),
    ...(addressRegion ? { addressRegion } : {}),
    ...(postalCode ? { postalCode } : {}),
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
  const services = uniqueStrings(business?.services?.length ? business.services : SERVICES.map((item) => item.title))

  const organization = {
    '@type': ['LocalBusiness', 'HomeAndConstructionBusiness'],
    additionalType: 'https://schema.org/TreeService',
    '@id': organizationId,
    name,
    url: `${origin}/`,
    ...(business?.legalName?.trim() ? { legalName: business.legalName.trim() } : {}),
    ...(business?.description?.trim() ? { description: business.description.trim() } : {}),
    ...(logoUrl ? { logo: absoluteUrl(origin, logoUrl), image: absoluteUrl(origin, logoUrl) } : {}),
    ...(business?.telephone?.trim() ? { telephone: business.telephone.trim() } : {}),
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
    organization.taxID = business.companyNumber.trim()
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

export function jsonLdScript(key, data) {
  if (!data) return null
  return {
    key,
    type: 'application/ld+json',
    innerHTML: JSON.stringify(data),
  }
}
