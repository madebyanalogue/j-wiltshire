<template>
  <article class="local-page">
    <section class="section section--pad-bottom-sm local-page__hero">
      <div class="wrapper">
        <div class="local-page__hero-layout">
          <div class="local-page__hero-copy">
            <p class="h5 local-page__eyebrow">{{ eyebrow }}</p>
            <h1 class="h1">{{ page.headline }}</h1>
            <p class="local-page__intro">{{ page.intro }}</p>
            <div class="local-page__actions">
              <a class="button" href="#contact-form">Get a quote</a>
              <a
                v-if="businessPhoneTel"
                class="local-page__phone"
                :href="`tel:${businessPhoneTel}`"
              >
                <svg
                  class="local-page__phone-icon"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M6.62 10.79a15.05 15.05 0 006.59 6.59l2.2-2.2a1 1 0 011.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 011 1V20a1 1 0 01-1 1C10.07 21 3 13.93 3 5a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.46.57 3.58a1 1 0 01-.25 1.01l-2.2 2.2z" />
                </svg>
                {{ businessPhoneDisplay }}
              </a>
            </div>
            <div v-if="page.body?.length" class="local-page__body">
              <p v-for="(paragraph, index) in page.body" :key="index">
                {{ paragraph }}
              </p>
            </div>
          </div>

          <div class="local-page__hero-media">
            <img
              class="local-page__hero-image"
              :src="heroImageSrc"
              :alt="heroImageAlt"
            >
          </div>
        </div>
      </div>
    </section>

    <PageSectionServicesList
      v-if="servicesSection"
      :section="servicesSection"
    />

    <PageSectionCoverageMap
      v-if="coverageSection"
      :section="coverageSection"
    />

    <PageSectionTestimonial
      v-if="testimonialSection"
      :section="testimonialSection"
    />

    <PageSectionContactForm :section="contactSection" />
  </article>
</template>

<script setup>
import { textBlocks } from '~/utils/portableText'
import { getDefaultHomePage } from '~/utils/defaultContent'
import { resolveSanityAssetUrl } from '~/utils/sanity'

const SERVICE_HERO_IMAGES = {
  'hedge-cutting': {
    src: '/images/gallery/08-tree-pruning.jpg',
    alt: 'Arborist pruning a tall tree with a tethered chainsaw',
  },
  'hedge-removal': {
    src: '/images/gallery/02-stump-chainsaw.jpg',
    alt: 'Chainsaw resting on a freshly cut stump after clearance work',
  },
  'hedge-maintenance': {
    src: '/images/gallery/08-tree-pruning.jpg',
    alt: 'Arborist pruning growth to keep boundaries tidy',
  },
  'tree-pruning': {
    src: '/images/gallery/08-tree-pruning.jpg',
    alt: 'Arborist pruning a tall tree with a tethered chainsaw',
  },
  'tree-removal': {
    src: '/images/gallery/04-sectional-aloft.jpg',
    alt: 'Tree surgeon in a harness holding a chainsaw high in a leafy tree',
  },
  'tree-planting': {
    src: '/images/gallery/03-ready-climbing.jpg',
    alt: 'Arborist carrying climbing kit beside tall garden trees',
  },
  'garden-clearance': {
    src: '/images/gallery/01-van-chipper.jpg',
    alt: 'J Wiltshire Tree Care van and wood chipper on site',
  },
  'tree-felling': {
    src: '/images/gallery/06-team-climbing.jpg',
    alt: 'Two arborists working high in a tree during sectional felling',
  },
  'tree-cutting': {
    src: '/images/gallery/07-sectioned-timber.jpg',
    alt: 'Cut timber rounds after tree cutting with a chainsaw nearby',
  },
}

const DEFAULT_HERO_IMAGE = {
  src: '/images/gallery/05-crown-reduction.jpg',
  alt: 'Arborist climbing a tall tree during crown reduction',
}

const props = defineProps({
  page: { type: Object, required: true },
})

const {
  businessPhoneDisplay,
  businessPhoneTel,
} = useSiteSettings()

const { data: homePage } = useHomePage()

const homeSections = computed(() => (
  homePage.value?.sections?.length
    ? homePage.value.sections
    : getDefaultHomePage().sections
))

function findHomeSection(...types) {
  return homeSections.value.find((section) => types.includes(section?.sectionType)) || null
}

const eyebrow = computed(() => (
  props.page.type === 'service'
    ? 'Tree surgery services'
    : 'Local tree surgeon'
))

const heroImage = computed(() => {
  if (props.page.type === 'service') {
    return SERVICE_HERO_IMAGES[props.page.slug] || DEFAULT_HERO_IMAGE
  }

  const homeServices = findHomeSection('services')
  const fromCms = resolveSanityAssetUrl(homeServices?.servicesImage?.asset)
  if (fromCms) {
    return {
      src: fromCms,
      alt: homeServices?.servicesImage?.alt?.trim() || DEFAULT_HERO_IMAGE.alt,
    }
  }

  return {
    src: '/images/gallery/01-van-chipper.jpg',
    alt: 'J Wiltshire Tree Care van and wood chipper parked on a gravel driveway',
  }
})

const heroImageSrc = computed(() => heroImage.value.src)
const heroImageAlt = computed(() => heroImage.value.alt)

const servicesLabel = computed(() => (
  props.page.type === 'service'
    ? 'Related services'
    : 'Services'
))

const servicesSection = computed(() => {
  const source = props.page.services || []
  if (!source.length) return null
  return {
    anchorId: 'services',
    servicesListLabel: servicesLabel.value,
    servicesListItems: source.map((service, index) => ({
      _key: service.slug || `service-${index}`,
      title: service.title,
      slug: service.slug,
    })),
  }
})

const coverageSection = computed(() => {
  const section = findHomeSection('coverageMap')
  if (!section) return null
  return {
    ...section,
    anchorId: section.anchorId || 'areas',
  }
})

const testimonialSection = computed(() => {
  const section = findHomeSection('testimonial')
  if (!section) return null
  return {
    ...section,
    anchorId: section.anchorId || 'testimonials',
  }
})

const contactSection = computed(() => ({
  anchorId: 'contact-form',
  contactFormTitle: textBlocks(
    props.page.type === 'service'
      ? `Get a quote for ${props.page.serviceName || 'this service'}`
      : `Book a tree surgeon in ${props.page.areaName || 'your area'}`,
    'local-contact-title',
  ),
  contactFormSubtitle: props.page.type === 'service'
    ? 'Tell us about the site and what you need doing — we’ll come back with a clear quote.'
    : 'Tell us about the job and we’ll get back with a clear quote and a date to visit.',
}))
</script>

<style scoped>
.local-page__hero {
  --section-pad-top: calc(var(--header-height) + clamp(48px, 8vw, 96px));
}

.local-page__hero-layout {
  display: grid;
  gap: var(--gap-lg);
  align-items: stretch;
}

@media (min-width: 1200px) {
  .local-page__hero-layout {
    grid-template-columns: repeat(2, 1fr);
    gap: 0;
  }
}

.local-page__hero-copy {
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: var(--section-module-gap);
  min-height: 100%;
  padding: var(--section-module-padding);
  max-width: none;
}

.local-page__eyebrow {
  margin: 0;
}

.local-page__intro {
  margin: 0;
  max-width: 36rem;
  font-family: var(--font-ui);
  font-size: var(--body-size);
  line-height: var(--body-leading);
  color: var(--color-text);
}

.local-page__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 30px;
  align-items: center;
}

.local-page__phone {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  white-space: nowrap;
  font-family: var(--nav-font);
  font-size: var(--nav-size);
  font-weight: var(--nav-weight);
  line-height: var(--nav-leading);
  letter-spacing: var(--nav-tracking);
  color: inherit;
  text-decoration: none;
}

.local-page__phone-icon {
  width: 18px;
  height: 18px;
  flex-shrink: 0;
  fill: currentColor;
}

.local-page__body {
  display: grid;
  gap: 1.1rem;
  max-width: 36rem;
  padding-top: 8px;
}

.local-page__body p {
  margin: 0;
  font-family: var(--font-ui);
  font-size: var(--body-size);
  line-height: var(--body-leading);
  color: var(--color-muted);
}

.local-page__hero-media {
  width: 100%;
  aspect-ratio: 1;
  overflow: hidden;
}

.local-page__hero-image {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
}
</style>
