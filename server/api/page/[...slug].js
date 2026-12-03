import { getSanityClient, isSanityConfigured } from '~/utils/sanity'
import { getRouterPageSlug, sanityFetchOptions } from '~/server/utils/sanityQuery'
import { pageSectionProjection, portableTextProjection } from '~/server/utils/pageSectionProjection'
import { ensureEmergencySection, getDefaultHomePage } from '~/utils/defaultContent'

function withEmergencySection(page, slug) {
  if (!page || slug !== 'home') return page
  return {
    ...page,
    sections: ensureEmergencySection(page.sections || []),
  }
}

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

    return withEmergencySection(page, slug)
  } catch (error) {
    if (slug === 'home') return getDefaultHomePage()
    if (error.statusCode) throw error
    throw createError({
      statusCode: 500,
      message: 'Failed to fetch page',
    })
  }
})
