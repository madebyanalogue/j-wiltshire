<template>
  <section
    v-if="items.length"
    :id="section.anchorId || undefined"
    class="section gallery-section"
    :class="sectionPaddingClasses"
  >
    <div class="wrapper gallery">
      <div class="gallery__layout">
        <div class="gallery__side gallery__side--left">
          <div v-if="sectionTitleBlocks.length" class="gallery__section-title h3">
            <SanityContent :blocks="sectionTitleBlocks" />
          </div>
          <p v-else-if="sectionTitleText" class="gallery__section-title h3">
            {{ sectionTitleText }}
          </p>
        </div>

        <div class="gallery__stage">
          <div class="gallery__images" aria-live="polite">
            <img
              v-if="activeItem"
              class="gallery__media"
              :src="activeItem.src"
              :alt="activeItem.alt || activeItem.caption || ''"
              draggable="false"
            >
          </div>

          <div v-if="items.length > 1" class="gallery__nav">
            <button
              type="button"
              class="gallery__arrow gallery__arrow--prev"
              aria-label="Previous image"
              @click="prev"
            >
              <svg class="gallery__arrow-icon" viewBox="0 0 24 24" aria-hidden="true" fill="none">
                <path d="M20 12H4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
                <path d="M10 6 4 12l6 6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </button>
            <button
              type="button"
              class="gallery__arrow gallery__arrow--next"
              aria-label="Next image"
              @click="next"
            >
              <svg class="gallery__arrow-icon" viewBox="0 0 24 24" aria-hidden="true" fill="none">
                <path d="M4 12h16" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
                <path d="m14 6 6 6-6 6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </button>
          </div>
        </div>

        <div class="gallery__side gallery__side--right">
          <p class="gallery__item-title h3">{{ activeCaption }}</p>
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

const activeIndex = ref(0)

const items = computed(() => {
  const source = props.section?.galleryItems || []
  return source
    .map((item, index) => ({
      _key: item._key || `gallery-${index}`,
      src: resolveSanityAssetUrl(item.image?.asset) || item.src || '',
      caption: item.caption?.trim() || '',
      alt: item.alt?.trim() || item.image?.alt?.trim() || item.caption?.trim() || '',
    }))
    .filter((item) => item.src)
})

const sectionTitleBlocks = computed(() => props.section?.galleryTitle || [])
const sectionTitleText = computed(() => plainTextFromBlocks(sectionTitleBlocks.value))

const activeItem = computed(() => items.value[activeIndex.value] || items.value[0] || null)

const activeCaption = computed(() => (
  activeItem.value?.caption
  || activeItem.value?.alt
  || ''
))

function prev() {
  const total = items.value.length
  if (!total) return
  activeIndex.value = (activeIndex.value - 1 + total) % total
}

function next() {
  const total = items.value.length
  if (!total) return
  activeIndex.value = (activeIndex.value + 1) % total
}

watch(items, (list) => {
  if (activeIndex.value >= list.length) activeIndex.value = Math.max(0, list.length - 1)
})
</script>

<style scoped>
.gallery-section {
  position: relative;
  background: var(--color-forest);
  color: var(--color-paper);
}

.gallery {
  min-height: min(100vh, 920px);
  display: grid;
  align-items: center;
  padding-block: clamp(48px, 6vw, 96px);
}

.gallery__layout {
  display: grid;
  grid-template-columns: minmax(16rem, 1fr) minmax(280px, 480px) minmax(16rem, 1fr);
  align-items: center;
  gap: clamp(28px, 4vw, 72px);
}

.gallery__side--left {
  justify-self: start;
  text-align: left;
  width: 100%;
}

.gallery__side--right {
  justify-self: end;
  text-align: right;
  width: 100%;
}

.gallery__section-title,
.gallery__item-title {
  margin: 0;
  max-width: 22rem;
  color: var(--color-paper);
}

.gallery__section-title :deep(*) {
  color: inherit;
}

.gallery__side--right .gallery__item-title {
  margin-left: auto;
}

.gallery__stage {
  display: grid;
  grid-template-rows: 1fr auto;
  gap: 28px;
  justify-items: center;
  width: 100%;
  min-height: min(70vh, 680px);
}

.gallery__images {
  position: relative;
  width: 100%;
  height: min(70vh, 600px);
  display: grid;
  place-items: center;
}

.gallery__media {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: contain;
  object-position: center;
}

.gallery__nav {
  display: flex;
  align-items: center;
  gap: 0;
}

.gallery__arrow {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 56px;
  height: 56px;
  padding: 0;
  border: 1px solid color-mix(in srgb, var(--color-paper) 35%, transparent);
  background: transparent;
  color: var(--color-paper);
  cursor: pointer;
}

.gallery__arrow--next {
  border-left: 0;
}

.gallery__arrow:hover {
  opacity: 0.7;
}

.gallery__arrow-icon {
  width: 24px;
  height: 24px;
}

@media (max-width: 899px) {
  .gallery {
    min-height: 0;
  }

  .gallery__layout {
    grid-template-columns: 1fr;
    justify-items: center;
    gap: 28px;
  }

  .gallery__side--left,
  .gallery__side--right {
    justify-self: center;
    text-align: center;
  }

  .gallery__section-title,
  .gallery__item-title {
    max-width: 24rem;
  }

  .gallery__side--right .gallery__item-title {
    margin-left: 0;
  }

  .gallery__stage {
    min-height: 0;
    width: min(78vw, 420px);
  }

  .gallery__images {
    height: min(58vh, 480px);
  }

  .gallery__side--right {
    order: 3;
  }
}
</style>
