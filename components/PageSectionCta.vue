<template>
  <section
    :id="section.anchorId || undefined"
    class="section cta"
    :class="sectionPaddingClasses"
  >
    <div
      class="wrapper cta__layout"
      :class="{
        'cta__layout--with-image': Boolean(imageSrc),
        'cta__layout--image-right': imageOnRight,
      }"
    >
      <div v-if="imageSrc" class="cta__media">
        <img
          :src="imageSrc"
          :alt="imageAlt"
          class="cta__logo"
          width="320"
          height="320"
        >
      </div>

      <div class="cta__copy">
        <div v-if="section.ctaTitle?.length" class="h2">
          <SanityContent :blocks="section.ctaTitle" />
        </div>
        <div v-if="section.ctaDescription?.length">
          <SanityContent :blocks="section.ctaDescription" />
        </div>
        <div class="cta__actions">
          <a
            v-for="(link, index) in section.ctaLinks || []"
            :key="link._key || link.linkTitle"
            :href="getPageOrUrlLinkUrl(link, whatsappUrl)"
            class="button"
            :class="ctaButtonClass(index)"
            @click="onMenuClick($event, getPageOrUrlLinkUrl(link, whatsappUrl))"
          >
            {{ link.linkTitle }}
          </a>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { getPageOrUrlLinkUrl } from '~/utils/link'
import { resolveSanityAssetUrl } from '~/utils/sanity'

const props = defineProps({
  section: { type: Object, required: true },
})

const sectionPaddingClasses = useSectionPaddingClasses(() => props.section)

const { whatsappUrl } = useSiteSettings()
const { onMenuClick } = useMenuLinks()

const imageSrc = computed(() => resolveSanityAssetUrl(props.section?.ctaImage?.asset) || '')

const imageAlt = computed(() => (
  props.section?.ctaImage?.alt?.trim()
  || 'J Wiltshire Tree Care logo'
))

const imageOnRight = computed(() => props.section?.ctaImagePosition === 'right')

function ctaButtonClass(index) {
  if (index === 1) return 'button--secondary'
  if (index >= 2) return 'button--tertiary'
  return undefined
}
</script>

<style scoped>
.cta__layout {
  display: grid;
  gap: 28px;
  align-items: center;
}

.cta__layout--with-image {
  max-width: none;
}

@media (min-width: 1200px) {
  .cta__layout--with-image {
    grid-template-columns: minmax(180px, 280px) minmax(0, 1fr);
    gap: 48px;
  }

  .cta__layout--image-right .cta__media {
    order: 2;
  }
}

.cta__media {
  display: flex;
  justify-content: center;
}

.cta__logo {
  width: min(240px, 70vw);
  height: auto;
  aspect-ratio: 1;
  object-fit: contain;
  background: transparent;
}

.cta__copy {
  display: grid;
  gap: var(--gap-lg);
  max-width: 640px;
}

.cta__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}
</style>
