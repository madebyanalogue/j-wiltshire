import {
  ALL_SERVICES,
  COVERAGE_LOCATIONS,
  SERVICES,
  findCoverageLocationBySlug,
  findServiceBySlug,
} from './coverageLocations.js'

const PRIORITY_AREA_SLUGS = new Set([
  'fairburn',
  'north-leeds',
  'harrogate',
  'wetherby',
  'tadcaster',
  'sherburn-in-elmet',
  'knaresborough',
  'headingley',
  'horsforth',
  'roundhay',
  'boston-spa',
  'boroughbridge',
  'chapel-allerton',
  'moortown',
  'meanwood',
])

function nearbyLocations(slug, limit = 6) {
  return COVERAGE_LOCATIONS
    .filter((location) => location.slug !== slug)
    .slice(0, limit)
}

function relatedServices(slug, limit = 4) {
  return SERVICES.filter((service) => service.slug !== slug).slice(0, limit)
}

export function getServiceLandingPage(slug) {
  const service = findServiceBySlug(slug)
  if (!service) return null

  const areas = COVERAGE_LOCATIONS.slice(0, 8).map((location) => location.name)
  const areaList = areas.slice(0, 5).join(', ')

  return {
    type: 'service',
    slug: service.slug,
    path: `/services/${service.slug}`,
    title: `${service.title} | J Wiltshire Tree Care`,
    seoTitle: `${service.title} in Fairburn, Leeds & Harrogate | J Wiltshire Tree Care`,
    seoDescription: `${service.description} NPTC qualified tree surgeons based in Fairburn, covering ${areaList}, and surrounding North Yorkshire.`,
    headline: `${service.title} across Fairburn, Leeds and Harrogate`,
    intro: `${service.description} J Wiltshire Tree Care is NPTC qualified and insured for up to £5 million, working from Fairburn across North Leeds, Harrogate, Wetherby, Tadcaster and Sherburn in Elmet.`,
    body: [
      `Whether you need a one-off visit or ongoing maintenance, we plan ${service.title.toLowerCase()} around access, neighbours, and the condition of the trees or hedges on site.`,
      'We chip, reuse and recycle green waste wherever we can, and can help with TPO and conservation area paperwork before work starts.',
    ],
    services: relatedServices(service.slug),
    areas: nearbyLocations('').slice(0, 8),
    serviceName: service.title,
  }
}

export function getAreaLandingPage(slug) {
  const location = findCoverageLocationBySlug(slug)
  if (!location) return null

  const nearby = nearbyLocations(location.slug)
  const nearbyNames = nearby.slice(0, 4).map((item) => item.name).join(', ')

  return {
    type: 'area',
    slug: location.slug,
    path: `/areas/${location.slug}`,
    title: `Tree Surgeon ${location.name} | J Wiltshire Tree Care`,
    seoTitle: `Tree Surgeon ${location.name} | J Wiltshire Tree Care`,
    seoDescription: `Local tree surgeon and arborist for ${location.name}. Hedge cutting, tree pruning, tree removal and garden clearance from Fairburn across ${nearbyNames}.`,
    headline: `Tree surgeon in ${location.name}`,
    intro: `Looking for a tree surgeon in ${location.name}? J Wiltshire Tree Care is based in Fairburn and regularly works in ${location.name} and nearby gardens — NPTC qualified, insured for up to £5 million, and careful in tight access sites.`,
    body: [
      `From hedge cutting and crown reductions to sectional felling, we treat every ${location.name} job like it is in our own garden.`,
      `We also cover ${nearbyNames}, so if you are just outside ${location.name} we are usually still in range.`,
    ],
    services: SERVICES,
    areas: nearby,
    areaName: location.name,
    geo: {
      latitude: location.latitude,
      longitude: location.longitude,
    },
  }
}

export function listServiceLandingPages() {
  return ALL_SERVICES
    .map((service) => getServiceLandingPage(service.slug))
    .filter(Boolean)
}

export function listAreaLandingPages() {
  return COVERAGE_LOCATIONS
    .filter((location) => PRIORITY_AREA_SLUGS.has(location.slug))
    .map((location) => getAreaLandingPage(location.slug))
    .filter(Boolean)
}

export function listLocalSitemapPaths() {
  return [
    ...listServiceLandingPages().map((page) => page.path),
    ...listAreaLandingPages().map((page) => page.path),
  ]
}

export function isPriorityAreaSlug(slug) {
  return PRIORITY_AREA_SLUGS.has(String(slug || ''))
}
