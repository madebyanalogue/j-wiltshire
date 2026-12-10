<template>
  <section
    :id="section.anchorId || undefined"
    class="section section--modules emergency"
    :class="[
      sectionPaddingClasses,
      asideMode === 'image' ? 'emergency--image' : 'emergency--list',
    ]"
  >
    <div class="wrapper">
      <div class="section-modules">
        <div class="section-module section-module--square emergency__copy">
          <div v-if="titleBlocks.length" class="h2 emergency__title">
            <SanityContent :blocks="titleBlocks" />
          </div>
          <h2 v-else class="h2 emergency__title">{{ titleText }}</h2>

          <p v-if="intro" class="emergency__intro">{{ intro }}</p>
          <p v-if="body" class="emergency__body">{{ body }}</p>

          <p v-if="closing" class="emergency__closing">{{ closing }}</p>
          <div class="emergency__actions">
            <a class="button button--secondary emergency__cta" :href="`tel:${telephoneDigits}`">
              {{ ctaLabel }}
            </a>
            <a v-if="telephoneDisplay" class="emergency__phone" :href="`tel:${telephoneDigits}`">
              {{ telephoneDisplay }}
            </a>
          </div>
        </div>

        <div
          v-if="showAside"
          class="section-module section-module--square emergency__aside"
          :class="{ 'emergency__aside--image': asideMode === 'image' }"
        >
          <ul v-if="asideMode === 'list'" class="emergency__list">
            <li v-for="item in items" :key="item">{{ item }}</li>
          </ul>

          <figure v-else-if="imageSrc" class="emergency__media">
            <img
              class="emergency__image"
              :src="imageSrc"
              :alt="imageAlt"
            >
          </figure>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { resolveSanityAssetUrl } from '~/utils/sanity'

const props = defineProps({
  section: { type: Object, required: true },
})

const sectionPaddingClasses = useSectionPaddingClasses(() => props.section)
const { business } = useSiteSettings()

const titleBlocks = computed(() => props.section?.emergencyTitle || [])
const titleText = computed(() => (
  props.section?.emergencyTitleText?.trim()
  || 'Emergency Tree Work & Fallen Tree Clearance'
))
const intro = computed(() => props.section?.emergencyIntro?.trim() || '')
const body = computed(() => props.section?.emergencyBody?.trim() || '')
const closing = computed(() => props.section?.emergencyClosing?.trim() || '')
const ctaLabel = computed(() => (
  props.section?.emergencyCtaLabel?.trim() || 'Call for Emergency Assistance'
))

const asideMode = computed(() => (
  props.section?.emergencyAside === 'image' ? 'image' : 'list'
))

const items = computed(() => {
  const source = props.section?.emergencyItems || []
  return source
    .map((item) => (typeof item === 'string' ? item : item?.text || item?.title || ''))
    .map((item) => item.trim())
    .filter(Boolean)
})

const imageSrc = computed(() => (
  resolveSanityAssetUrl(props.section?.emergencyImage?.asset)
  || props.section?.emergencyImage?.src
  || ''
))

const imageAlt = computed(() => (
  props.section?.emergencyImage?.alt?.trim()
  || 'Emergency tree work'
))

const showAside = computed(() => (
  asideMode.value === 'list' ? items.value.length > 0 : Boolean(imageSrc.value)
))

const telephone = computed(() => business.value?.telephone?.trim() || '07534984735')
const telephoneDigits = computed(() => telephone.value.replace(/[^\d+]/g, ''))
const telephoneDisplay = computed(() => {
  const digits = telephone.value.replace(/\D/g, '')
  if (digits.length === 11 && digits.startsWith('07')) {
    return `${digits.slice(0, 5)} ${digits.slice(5)}`
  }
  return telephone.value
})
</script>

<style scoped>
.emergency {
  background: var(--color-paper);
  color: var(--color-earth);
}

.emergency__copy,
.emergency__aside {
  justify-content: center;
  overflow: auto;
}

.emergency__aside--image {
  align-items: center;
  overflow: hidden;
}

.emergency__title {
  color: var(--color-earth);
}

.emergency__title :deep(*) {
  color: inherit;
}

.emergency__intro,
.emergency__body,
.emergency__closing {
  margin: 0;
  color: var(--color-earth);
  font-family: var(--font-ui);
  font-size: var(--body-size);
  line-height: var(--body-leading);
}

.emergency__body,
.emergency__closing {
  max-width: 32em;
}

.emergency__intro {
  font-weight: 500;
}

.emergency__list {
  margin: 0;
  padding: 0;
  list-style: none;
  display: grid;
  gap: 8px;
}

.emergency__list li {
  position: relative;
  padding-left: 1.1em;
  color: var(--color-earth);
  font-family: var(--font-mono);
  font-size: var(--h6-size);
  line-height: var(--h6-leading);
}

.emergency__list li::before {
  content: '•';
  position: absolute;
  left: 0;
  color: var(--color-earth);
}

.emergency__media {
  margin: 0;
  width: min(72%, 30rem);
  max-width: 100%;
}

.emergency__image {
  display: block;
  width: 100%;
  height: auto;
  object-fit: contain;
  border-radius: 6px;
}

.emergency__actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 40px;
  margin-top: 10px;
}

.emergency__cta {
  width: fit-content;
  max-width: 100%;
}

.emergency__phone {
  color: var(--color-earth);
  font-family: var(--font-ui);
  font-size: var(--body-size);
  line-height: var(--body-leading);
  text-decoration: underline;
  text-underline-offset: 3px;
}

@media (max-width: 1199px) {
  .emergency__aside--image {
    aspect-ratio: auto;
    padding-top: 12px;
    padding-bottom: 48px;
  }

  .emergency__media {
    width: min(85%, 22rem);
  }
}
</style>
