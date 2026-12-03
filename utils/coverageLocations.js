import { slugify } from './slugify.js'

/** Major cities drawn as always-on map labels for orientation. */
export const CONTEXT_CITIES = [
  { name: 'Leeds', latitude: 53.8008, longitude: -1.5491, rank: 'primary' },
  { name: 'York', latitude: 53.959, longitude: -1.0873, rank: 'primary' },
  { name: 'Harrogate', latitude: 53.998, longitude: -1.575, rank: 'secondary' },
  { name: 'Bradford', latitude: 53.795, longitude: -1.7594, rank: 'secondary' },
]

export const COVERAGE_LOCATIONS = [
  { name: 'Aberford', latitude: 53.8264, longitude: -1.3422 },
  { name: 'Adel', latitude: 53.8528, longitude: -1.5832 },
  { name: 'Barkston Ash', latitude: 53.8184, longitude: -1.2562 },
  { name: 'Barwick in Elmet', latitude: 53.8308, longitude: -1.3936 },
  { name: 'Boroughbridge', latitude: 54.0954, longitude: -1.3986 },
  { name: 'Boston Spa', latitude: 53.904, longitude: -1.345 },
  { name: 'Chapel Allerton', latitude: 53.829, longitude: -1.5364 },
  { name: 'Fairburn', latitude: 53.7448, longitude: -1.281 },
  { name: 'Ferrensby', latitude: 54.0352, longitude: -1.4372 },
  { name: 'Harrogate', latitude: 53.9921, longitude: -1.5412 },
  { name: 'Headingley', latitude: 53.8194, longitude: -1.5754 },
  { name: 'Horsforth', latitude: 53.8382, longitude: -1.6376 },
  { name: 'Knaresborough', latitude: 54.0083, longitude: -1.467 },
  { name: 'Meanwood', latitude: 53.8302, longitude: -1.5628 },
  { name: 'Micklefield', latitude: 53.7962, longitude: -1.3254 },
  { name: 'Monk Fryston', latitude: 53.7613, longitude: -1.236 },
  { name: 'Moor Allerton', latitude: 53.8508, longitude: -1.545 },
  { name: 'Moortown', latitude: 53.8504, longitude: -1.5352 },
  { name: 'North Leeds', latitude: 53.85, longitude: -1.55 },
  { name: 'Oakwood', latitude: 53.8272, longitude: -1.505 },
  { name: 'Roundhay', latitude: 53.8314, longitude: -1.497 },
  { name: 'Seacroft', latitude: 53.8218, longitude: -1.4618 },
  { name: 'Shadwell', latitude: 53.8502, longitude: -1.4788 },
  { name: 'Sherburn in Elmet', latitude: 53.7954, longitude: -1.2328 },
  { name: 'South Milford', latitude: 53.7765, longitude: -1.2474 },
  { name: 'Spofforth', latitude: 53.9542, longitude: -1.4484 },
  { name: 'Tadcaster', latitude: 53.8848, longitude: -1.2635 },
  { name: 'Thorner', latitude: 53.8553, longitude: -1.4248 },
  { name: 'Weetwood', latitude: 53.8334, longitude: -1.5896 },
  { name: 'Wetherby', latitude: 53.9277, longitude: -1.3868 },
].map((location) => ({
  ...location,
  slug: slugify(location.name),
}))

/** Geo from the Google Business Profile pin for J Wiltshire Tree Care Ltd. */
export const SERVICE_HUB_GEO = {
  latitude: 53.742958,
  longitude: -1.2846819,
}

/** Visible services list / footer defaults. */
export const SERVICES = [
  { title: 'Hedge Cutting', description: 'Seasonal hedge cutting to keep boundaries tidy, healthy, and to height.' },
  { title: 'Hedge Removal', description: 'Safe hedge removal and stump work where a boundary needs to be cleared.' },
  { title: 'Hedge Maintenance', description: 'Ongoing hedge maintenance so growth stays under control through the year.' },
  { title: 'Tree Pruning', description: 'Crown reduction, thinning, and formative pruning by a qualified arborist.' },
  { title: 'Tree Removal', description: 'Careful tree removal in gardens and tight access sites across North Yorkshire.' },
  { title: 'Tree Planting', description: 'Advice and planting of replacement trees suited to the site and soil.' },
  { title: 'Garden Clearance', description: 'Green works and garden clearance — overgrowth, brash, and vegetation only.' },
].map((service) => ({
  ...service,
  slug: slugify(service.title),
}))

/** Shown under “Other services” and kept in schema / meta SEO. */
export const OTHER_SERVICES = [
  'Tree Felling',
  'Tree Cutting',
  'Fencing',
  'Turfing',
  'Mobile Log Splitting',
  'Stump Grinding',
]

export const OTHER_SERVICES_TEXT = `${OTHER_SERVICES.join(', ')}.`

/** Extra service phrases kept for schema / meta SEO, not shown in the main services list. */
export const SEO_SERVICE_TERMS = [...OTHER_SERVICES]

/** Secondary services that still get dedicated landing pages. */
export const SEO_SERVICES = [
  {
    title: 'Tree Felling',
    description: 'Sectional tree felling and controlled takedowns for gardens and restricted sites.',
  },
  {
    title: 'Tree Cutting',
    description: 'Precise tree cutting for reductions, removals, and awkward access work.',
  },
].map((service) => ({
  ...service,
  slug: slugify(service.title),
}))

export const ALL_SERVICES = [...SERVICES, ...SEO_SERVICES]

export const IDENTIFIERS = [
  'Tree Surgeon',
  'Arborist',
  'NPTC Qualified',
  'Insured to £5m',
  'Friendly local service',
]

export function findCoverageLocationBySlug(slug) {
  const value = slugify(slug)
  return COVERAGE_LOCATIONS.find((location) => location.slug === value) || null
}

export function findServiceBySlug(slug) {
  const value = slugify(slug)
  return ALL_SERVICES.find((service) => service.slug === value) || null
}
