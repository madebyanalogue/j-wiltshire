import { getSanityClient, isSanityConfigured } from '~/utils/sanity'
import { getRouterPageSlug, sanityFetchOptions } from '~/server/utils/sanityQuery'
import { pageSectionProjection, portableTextProjection } from '~/server/utils/pageSectionProjection'
import { getDefaultHomePage } from '~/utils/defaultContent'

export default defineEventHandler(async (event) => {
  const slug = getRouterPageSlug(event) || 'home'
  const config = useRuntimeConfig()

  if (!isSanityConfigured(config)) {
    if (slug === 'home') return getDefaultHomePage()
    throw createError({ statusCode: 404, statusMessage: 'Page not found' })
  }

  try {
    const client = getSanityClient(config)
    const page = await client.fetch(
      `*[_type == "page" && slug.current == $slug][0] {
        _id,
        title,
        slug,
        pageColor,
        pageTextColor,
        seoTitle,
        seoDescription,
        seoImage {
          asset-> { _id, url, extension }
        },
        richText[] ${portableTextProjection},
        "sections": sections[0...50]->${pageSectionProjection()}
      }`,
      { slug },
      sanityFetchOptions(),
    )

    if (!page) {
      if (slug === 'home') return getDefaultHomePage()
      throw createError({ statusCode: 404, statusMessage: 'Page not found' })
    }

    return page
  } catch (error) {
    if (error.statusCode) throw error
    if (slug === 'home') return getDefaultHomePage()
    throw createError({
      statusCode: 500,
      message: 'Failed to fetch page',
    })
  }
})
