<template>
  <section :id="section.anchorId || undefined" class="section gallery-section" :class="sectionPaddingClasses">
    <div class="wrapper gallery">
      <div v-if="section.galleryTitle?.length || section.galleryIntro?.length" class="gallery__intro">
        <div v-if="section.galleryTitle?.length" class="h2">
          <SanityContent :blocks="section.galleryTitle" />
        </div>
        <div v-if="section.galleryIntro?.length" class="subdued">
          <SanityContent :blocks="section.galleryIntro" />
        </div>
      </div>

      <ul
        v-if="items.length"
        class="gallery__grid"
        :class="`gallery__grid--cols-${columns}`"
      >
        <li
          v-for="(item, index) in items"
          :key="item._key || index"
          class="gallery__item"
        >
          <button
            v-if="item.src"
            type="button"
            class="gallery__button"
            :aria-label="item.alt || item.caption || `Open gallery image ${index + 1}`"
            @click="openLightbox(index)"
          >
            <img
              :src="item.src"
              :alt="item.alt || item.caption || ''"
              loading="lazy"
              decoding="async"
            >
          </button>
          <div
            v-else
            class="gallery__placeholder"
            :style="{ '--placeholder-shift': `${(index * 37) % 100}%` }"
            role="img"
            :aria-label="item.alt || item.caption || 'Gallery placeholder'"
          />
          <p v-if="item.caption" class="gallery__caption">{{ item.caption }}</p>
        </li>
      </ul>
    </div>

    <Teleport to="body">
      <div
        v-if="lightboxOpen && activeItem"
        class="gallery-lightbox"
        role="dialog"
        aria-modal="true"
        :aria-label="activeItem.alt || activeItem.caption || 'Gallery image'"
        @click.self="closeLightbox"
      >
        <button
          type="button"
          class="gallery-lightbox__close"
          aria-label="Close gallery"
          @click="closeLightbox"
        >
          Close
        </button>
        <button
          v-if="items.length > 1"
          type="button"
          class="gallery-lightbox__nav gallery-lightbox__nav--prev"
          aria-label="Previous image"
          @click="showPrevious"
        >
          ‹
        </button>
        <figure class="gallery-lightbox__figure">
          <img
            v-if="activeItem.src"
            :src="activeItem.src"
            :alt="activeItem.alt || activeItem.caption || ''"
          >
          <figcaption v-if="activeItem.caption">{{ activeItem.caption }}</figcaption>
        </figure>
        <button
          v-if="items.length > 1"
          type="button"
          class="gallery-lightbox__nav gallery-lightbox__nav--next"
          aria-label="Next image"
          @click="showNext"
        >
          ›
        </button>
      </div>
    </Teleport>
  </section>
</template>

<script setup>
import { resolveSanityAssetUrl } from '~/utils/sanity'

const props = defineProps({
  section: { type: Object, required: true },
})

const sectionPaddingClasses = useSectionPaddingClasses(() => props.section)

const lightboxIndex = ref(-1)

const columns = computed(() => {
  const value = String(props.section?.galleryColumns || '3')
  return ['2', '3', '4'].includes(value) ? value : '3'
})

const items = computed(() => {
  const source = props.section?.galleryItems || []
  return source.map((item, index) => ({
    _key: item._key || `gallery-${index}`,
    src: resolveSanityAssetUrl(item.image?.asset) || item.src || '',
    caption: item.caption?.trim() || '',
    alt: item.alt?.trim() || item.image?.alt?.trim() || item.caption?.trim() || '',
  }))
})

const lightboxOpen = computed(() => lightboxIndex.value >= 0)
const activeItem = computed(() => items.value[lightboxIndex.value] || null)

function openLightbox(index) {
  if (!items.value[index]?.src) return
  lightboxIndex.value = index
}

function closeLightbox() {
  lightboxIndex.value = -1
}

function showPrevious() {
  const total = items.value.length
  if (!total) return
  lightboxIndex.value = (lightboxIndex.value - 1 + total) % total
}

function showNext() {
  const total = items.value.length
  if (!total) return
  lightboxIndex.value = (lightboxIndex.value + 1) % total
}

function onKeydown(event) {
  if (!lightboxOpen.value) return
  if (event.key === 'Escape') closeLightbox()
  if (event.key === 'ArrowLeft') showPrevious()
  if (event.key === 'ArrowRight') showNext()
}

watch(lightboxOpen, (open) => {
  if (!import.meta.client) return
  document.body.style.overflow = open ? 'hidden' : ''
})

onMounted(() => {
  if (!import.meta.client) return
  window.addEventListener('keydown', onKeydown)
})

onBeforeUnmount(() => {
  if (!import.meta.client) return
  window.removeEventListener('keydown', onKeydown)
  document.body.style.overflow = ''
})
</script>

<style scoped>
.gallery-section {
  background: var(--color-text);
  color: var(--color-white);
}

.gallery-section :deep(.h2) {
  color: var(--color-white);
}

.gallery-section :deep(.subdued),
.gallery-section :deep(.subdued *) {
  color: color-mix(in srgb, var(--color-white) 78%, transparent);
}

.gallery {
  display: grid;
  gap: clamp(30px, 5vw, 90px);
}

.gallery__intro {
  display: grid;
  gap: var(--gap-lg);
  max-width: 720px;
}

.gallery__grid {
  display: grid;
  gap: 14px;
  list-style: none;
  grid-template-columns: 1fr;
}

@media (min-width: 700px) {
  .gallery__grid--cols-2,
  .gallery__grid--cols-3,
  .gallery__grid--cols-4 {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 1000px) {
  .gallery__grid--cols-3 {
    grid-template-columns: repeat(3, 1fr);
  }

  .gallery__grid--cols-4 {
    grid-template-columns: repeat(4, 1fr);
  }
}

.gallery__item {
  display: grid;
  gap: 8px;
}

.gallery__button,
.gallery__placeholder {
  display: block;
  width: 100%;
  aspect-ratio: 4 / 3;
  border: 1px solid color-mix(in srgb, var(--color-white) 16%, transparent);
  border-radius: 3px;
  overflow: hidden;
  padding: 0;
  cursor: zoom-in;
  background: color-mix(in srgb, var(--color-white) 8%, transparent);
}

.gallery__button img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.35s ease;
}

.gallery__button:hover img,
.gallery__button:focus-visible img {
  transform: scale(1.04);
}

.gallery__placeholder {
  cursor: default;
  background: color-mix(in srgb, var(--color-white) 8%, transparent);
}

.gallery__caption {
  font-size: 0.88rem;
  color: color-mix(in srgb, var(--color-white) 82%, transparent);
}

.gallery-lightbox {
  position: fixed;
  inset: 0;
  z-index: 80;
  display: grid;
  place-items: center;
  padding: 24px;
  background: color-mix(in srgb, var(--color-text) 88%, transparent);
  color: var(--color-white);
}

.gallery-lightbox__figure {
  max-width: min(1100px, 100%);
  max-height: 90dvh;
  display: grid;
  gap: 12px;
  justify-items: center;
}

.gallery-lightbox__figure img {
  max-width: 100%;
  max-height: calc(90dvh - 48px);
  border-radius: 3px;
  object-fit: contain;
}

.gallery-lightbox__close,
.gallery-lightbox__nav {
  position: absolute;
  border: 0;
  background: color-mix(in srgb, var(--color-white) 12%, transparent);
  color: inherit;
  cursor: pointer;
}

.gallery-lightbox__close {
  top: 18px;
  right: 18px;
  padding: 10px 14px;
  border-radius: 3px;
  font-weight: 400;
}

.gallery-lightbox__nav {
  top: 50%;
  transform: translateY(-50%);
  width: 48px;
  height: 48px;
  border-radius: 3px;
  font-size: 1.8rem;
  line-height: 1;
}

.gallery-lightbox__nav--prev {
  left: 16px;
}

.gallery-lightbox__nav--next {
  right: 16px;
}
</style>
