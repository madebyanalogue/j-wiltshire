import { createClient } from '@sanity/client'
import { createImageUrlBuilder } from '@sanity/image-url'

function getSanityConfig(config) {
  return {
    projectId: config?.public?.sanity?.projectId || '',
    dataset: config?.public?.sanity?.dataset || 'production',
    apiVersion: config?.public?.sanity?.apiVersion || '2024-03-19',
  }
}

export function isSanityConfigured(config) {
  const projectId = getSanityConfig(config).projectId
  return Boolean(projectId && projectId !== 'replace-me')
}

export function getSanityClient(config, options = {}) {
  const { projectId, dataset, apiVersion } = getSanityConfig(config)
  const useCdn = options.useCdn ?? (
    import.meta.server
      ? config?.sanityUseCdn === true
      : config?.public?.sanity?.useCdn === true
  )

  return createClient({
    projectId,
    dataset,
    apiVersion,
    useCdn,
  })
}

export function getImageUrlBuilder(config) {
  return createImageUrlBuilder(getSanityConfig(config))
}

export function urlFor(source, config) {
  return getImageUrlBuilder(config).image(source)
}

export function resolveSanityAssetUrl(asset) {
  if (!asset) return null
  if (asset.url) return asset.url

  const ref = asset._ref || asset._id
  if (typeof ref !== 'string') return null

  const match = ref.match(/image-([^-]+)-(\d+)x(\d+)-(\w+)/)
  if (!match) return null

  const [, assetId, width, height, ext] = match
  let projectId = ''
  let dataset = 'production'

  try {
    const config = useRuntimeConfig()
    projectId = config?.public?.sanity?.projectId || ''
    dataset = config?.public?.sanity?.dataset || 'production'
  } catch {
    // Outside Nuxt context — fall through without a CDN rebuild.
  }

  if (!projectId) return null
  return `https://cdn.sanity.io/images/${projectId}/${dataset}/${assetId}-${width}x${height}.${ext}`
}
