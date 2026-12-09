<template>
  <section
    :id="section.anchorId || undefined"
    class="section section--modules section--forest"
    :class="sectionPaddingClasses"
  >
    <div class="wrapper">
      <div class="section-modules">
        <div class="section-module section-module--wide services-list">
          <p class="h5 services-list__label">{{ listLabel }}</p>
          <ul v-if="items.length" class="services-list__names">
            <li v-for="item in items" :key="item._key || item.title">
              <NuxtLink
                v-if="item.slug"
                class="h1 services-list__name"
                :to="`/services/${item.slug}`"
              >
                {{ item.title }}
              </NuxtLink>
              <span v-else class="h1 services-list__name">{{ item.title }}</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { SERVICES, findServiceBySlug } from '~/utils/coverageLocations'
import { slugify } from '~/utils/slugify'

const props = defineProps({
  section: { type: Object, required: true },
})

const sectionPaddingClasses = useSectionPaddingClasses(() => props.section)

const listLabel = computed(() => props.section?.servicesListLabel?.trim() || 'Services')

function resolveServiceSlug(title, explicitSlug) {
  const fromExplicit = explicitSlug ? slugify(explicitSlug) : ''
  if (fromExplicit && findServiceBySlug(fromExplicit)) return fromExplicit
  const fromTitle = slugify(title)
  return findServiceBySlug(fromTitle)?.slug || fromTitle || ''
}

const items = computed(() => {
  const source = props.section?.servicesListItems || []
  if (source.length) {
    return source
      .map((item) => {
        const title = item?.title?.trim() || ''
        return {
          _key: item._key,
          title,
          slug: resolveServiceSlug(title, item?.slug),
        }
      })
      .filter((item) => item.title)
  }

  return SERVICES.map((item, index) => ({
    _key: `default-${index}`,
    title: item.title,
    slug: item.slug,
  }))
})
</script>

<style scoped>
.services-list {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: clamp(28px, 4vw, 48px);
  padding: clamp(48px, 8vw, 160px) clamp(16px, 4vw, 48px);
  text-align: center;
  min-height: 0;
}

.services-list__label {
  margin: 0;
  color: var(--color-paper);
}

.services-list__names {
  display: grid;
  gap: 0;
  list-style: none;
  margin: 0;
  padding: 0;
}

.services-list__name {
  display: block;
  color: var(--color-highlight);
  text-decoration: none;
  transition: opacity 160ms ease;
  line-height: 1.55;
}

a.services-list__name:hover {
  opacity: 0.72;
}
</style>
