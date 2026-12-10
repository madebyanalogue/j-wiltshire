<template>
  <section
    ref="heroEl"
    :id="section.anchorId || undefined"
    class="section hero"
    :class="[heroClass, sectionPaddingClasses]"
  >
    <div
      v-if="isFullBleed"
      class="hero__media"
      aria-hidden="true"
    >
      <img
        v-if="imageSrc"
        class="hero__image"
        :src="imageSrc"
        :alt="imageAlt"
        width="1920"
        height="1080"
      >
      <div class="hero__scrim" />
    </div>

    <div
      class="hero__layout"
      :class="{
        wrapper: layout === 'none',
        'hero__layout--split': isSplit,
        'hero__layout--image-left': isSplit && imageOnLeft,
      }"
    >
      <div
        v-if="isSplit"
        class="hero__split-media"
      >
        <img
          v-if="imageSrc"
          class="hero__split-image"
          :src="imageSrc"
          :alt="imageAlt"
          width="960"
          height="1200"
        >
        <div
          v-else
          class="hero__split-placeholder"
        />
      </div>

      <div class="hero__grid">
        <h1 v-if="heroTitleText" class="h1">
          {{ heroTitleText }}
        </h1>
        <div v-if="section.heroDescription?.length" class="hero__copy">
          <SanityContent :blocks="section.heroDescription" />
        </div>
        <div class="hero__actions">
          <a
            href="#contact-form"
            class="button"
            @click="onMenuClick($event, '#contact-form')"
          >
            Get a quote
          </a>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { plainTextFromBlocks } from '~/utils/portableText'
import { resolveSanityAssetUrl } from '~/utils/sanity'

const props = defineProps({
  section: { type: Object, required: true },
})

const sectionPaddingClasses = useSectionPaddingClasses(() => props.section)

const { onMenuClick } = useMenuLinks()
const { setOverHero } = useHeroNav()

const heroTitleText = computed(() => plainTextFromBlocks(props.section?.heroTitle))

const layout = computed(() => {
  const value = props.section?.heroLayout
  if (value === 'split' || value === 'fullBleed') return value
  return 'none'
})

const isFullBleed = computed(() => layout.value === 'fullBleed')
const isSplit = computed(() => layout.value === 'split')
const imageOnLeft = computed(() => props.section?.heroImagePosition === 'left')

const imageSrc = computed(() => (
  resolveSanityAssetUrl(props.section?.heroBackgroundImage?.asset)
  || props.section?.heroBackgroundImageUrl
  || ''
))

const imageAlt = computed(() => (
  props.section?.heroBackgroundImage?.alt?.trim()
  || 'Tree surgery work'
))

const heroClass = computed(() => ({
  'hero--none': layout.value === 'none',
  'hero--split': isSplit.value,
  'hero--fullbleed': isFullBleed.value,
}))

const heroEl = ref(null)

let observer = null

function stopObserving() {
  if (observer) {
    observer.disconnect()
    observer = null
  }
  setOverHero(false)
}

function startObserving() {
  stopObserving()
  if (!isFullBleed.value || !import.meta.client) return

  if (!heroEl.value || typeof IntersectionObserver === 'undefined') {
    setOverHero(true)
    return
  }

  const headerOffset = () => {
    const raw = getComputedStyle(document.documentElement).getPropertyValue('--header-height')
    return Number.parseInt(raw, 10) || 72
  }

  observer = new IntersectionObserver(
    ([entry]) => {
      setOverHero(entry.isIntersecting)
    },
    {
      root: null,
      rootMargin: `-${headerOffset()}px 0px 0px 0px`,
      threshold: 0,
    },
  )

  observer.observe(heroEl.value)
}

onMounted(() => {
  startObserving()
})

watch(isFullBleed, () => {
  startObserving()
})

onBeforeUnmount(() => {
  stopObserving()
})
</script>

<style scoped>
.hero.section {
  padding-top: 0;
  padding-bottom: 0;
}

.hero--none {
  min-height: 100dvh;
  padding-top: var(--header-height);
  box-sizing: border-box;
  display: flex;
  align-items: center;
}

.hero--none .hero__layout {
  width: 100%;
}

.hero--none .hero__grid {
  display: grid;
  gap: var(--gap-lg);
  max-width: 860px;
}

.hero--split {
  min-height: calc(100dvh - var(--header-height));
}

.hero__layout--split {
  display: grid;
  gap: 0;
  max-width: none;
  padding-left: 0;
  padding-right: 0;
  align-items: stretch;
  min-height: calc(100dvh - var(--header-height));
}

@media (min-width: 1200px) {
  .hero__layout--split {
    grid-template-columns: repeat(2, 1fr);
    gap: 0;
  }

  .hero__layout--image-left .hero__split-media {
    order: -1;
  }
}

.hero__split-media,
.hero__split-placeholder {
  min-height: 320px;
  background: var(--color-border);
}

.hero__split-image {
  width: 100%;
  height: 100%;
  min-height: 320px;
  object-fit: cover;
}

@media (min-width: 1200px) {
  .hero__split-media,
  .hero__split-image,
  .hero__split-placeholder {
    min-height: 100%;
  }
}

.hero--split .hero__grid {
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: var(--section-module-gap);
  min-height: 100%;
  padding: var(--section-module-padding);
  max-width: none;
}

.hero--fullbleed {
  position: relative;
  isolation: isolate;
  display: flex;
  align-items: center;
  min-height: 100dvh;
  margin-top: calc(var(--header-height) * -1);
  padding-top: var(--header-height);
  box-sizing: border-box;
  overflow: hidden;
  color: var(--color-white);
}

.hero--fullbleed .hero__layout {
  width: 100%;
  max-width: var(--wrapper-max-width);
  margin: 0 auto;
  padding-left: var(--wrapper-padding);
  padding-right: var(--wrapper-padding);
}

.hero__media {
  position: absolute;
  inset: 0;
  z-index: -1;
}

.hero__image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
}

.hero__scrim {
  position: absolute;
  inset: 0;
  background:
    linear-gradient(
      180deg,
      color-mix(in srgb, var(--color-text) 55%, transparent) 0%,
      color-mix(in srgb, var(--color-text) 35%, transparent) 42%,
      color-mix(in srgb, var(--color-text) 72%, transparent) 100%
    );
}

.hero--fullbleed .hero__grid {
  display: grid;
  gap: var(--gap-lg);
  max-width: 860px;
}

.hero--fullbleed .hero__grid > .h1 {
  color: inherit;
}

.hero--split .hero__grid > .h1 {
  color: var(--color-text);
}

.hero__copy {
  font-size: var(--text-body);
  line-height: var(--leading-body);
  max-width: 670px;
}

.hero--fullbleed .hero__copy,
.hero--split .hero__copy {
  opacity: 0.94;
}

.hero__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}
</style>
