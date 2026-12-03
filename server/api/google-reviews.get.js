const DEFAULT_PLACE_QUERY = 'J Wiltshire Tree Care Ltd Fairburn'
const DEFAULT_MAPS_URL = 'https://www.google.com/maps/place/J+Wiltshire+Tree+Care+Ltd/@53.742958,-1.2846819,17z/data=!4m6!3m5!1s0x4879599b471d3f2b:0xf01e58438936cd89!8m2!3d53.742958!4d-1.2846819!16s%2Fg%2F11lgdwz_kt'

export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig(event)
  const apiKey = config.googleMapsApiKey || config.public?.googleMapsApiKey || ''
  const placeId = config.googlePlaceId || ''

  if (!apiKey) {
    return {
      live: false,
      rating: null,
      reviewCount: null,
      url: DEFAULT_MAPS_URL,
      reason: 'missing_api_key',
    }
  }

  try {
    const resolvedPlaceId = placeId || await findPlaceId(apiKey)
    if (!resolvedPlaceId) {
      return {
        live: false,
        rating: null,
        reviewCount: null,
        url: DEFAULT_MAPS_URL,
        reason: 'place_not_found',
      }
    }

    const detailsUrl = new URL('https://maps.googleapis.com/maps/api/place/details/json')
    detailsUrl.searchParams.set('place_id', resolvedPlaceId)
    detailsUrl.searchParams.set('fields', 'name,rating,user_ratings_total,url')
    detailsUrl.searchParams.set('key', apiKey)

    const details = await $fetch(detailsUrl.toString())
    if (details?.status !== 'OK' || !details?.result) {
      return {
        live: false,
        rating: null,
        reviewCount: null,
        url: DEFAULT_MAPS_URL,
        reason: details?.status || 'details_failed',
      }
    }

    const rating = Number(details.result.rating)
    const reviewCount = Number(details.result.user_ratings_total)

    setHeader(event, 'Cache-Control', 'public, max-age=3600, s-maxage=3600')

    return {
      live: true,
      rating: Number.isFinite(rating) ? rating : null,
      reviewCount: Number.isFinite(reviewCount) ? reviewCount : null,
      url: details.result.url || DEFAULT_MAPS_URL,
      name: details.result.name || 'J Wiltshire Tree Care Ltd',
      placeId: resolvedPlaceId,
    }
  } catch {
    return {
      live: false,
      rating: null,
      reviewCount: null,
      url: DEFAULT_MAPS_URL,
      reason: 'request_failed',
    }
  }
})

async function findPlaceId(apiKey) {
  const findUrl = new URL('https://maps.googleapis.com/maps/api/place/findplacefromtext/json')
  findUrl.searchParams.set('input', DEFAULT_PLACE_QUERY)
  findUrl.searchParams.set('inputtype', 'textquery')
  findUrl.searchParams.set('fields', 'place_id')
  findUrl.searchParams.set('key', apiKey)

  const result = await $fetch(findUrl.toString())
  return result?.candidates?.[0]?.place_id || ''
}
