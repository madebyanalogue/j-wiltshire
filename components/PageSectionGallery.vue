<template>
  <section
    v-if="items.length"
    :id="section.anchorId || undefined"
    class="section gallery-section"
    :class="[
      sectionPaddingClasses,
      isSplit ? 'section--modules gallery-section--split' : '',
      isMasonry ? 'gallery-section--masonry' : '',
      isStrip ? 'gallery-section--strip' : '',
    ]"
  >
    <!-- Split: emergency-style copy + centered carousel -->
    <div v-if="isSplit" class="wrapper">
      <div class="section-modules gallery-split">
        <div class="section-module section-module--square gallery-split__copy">
          <div v-if="sectionTitleBlocks.length" class="h2 gallery-split__title">
            <SanityContent :blocks="sectionTitleBlocks" />
          </div>
          <h2 v-else-if="sectionTitleText" class="h2 gallery-split__title">
            {{ sectionTitleText }}
          </h2>

          <div v-if="introBlocks.length" class="gallery-split__intro">
            <SanityContent :blocks="introBlocks" />
          </div>

          <div v-if="linkHref" class="gallery-split__actions">
            <a
              class="button button--secondary gallery-split__cta"
              :href="linkHref"
              :target="linkTarget"
              :rel="linkRel"
              @click="onMenuClick($event, linkHref)"
            >
              {{ linkLabel }}
            </a>
          </div>
        </div>

        <div class="section-module section-module--square gallery-split__stage">
          <button
            v-if="items.length > 1"
            type="button"
            class="gallery-split__arrow gallery-split__arrow--prev"
            aria-label="Previous image"
            @click="prev"
          >
            <svg class="gallery-split__arrow-icon" viewBox="0 0 24 24" aria-hidden="true" fill="none">
              <path d="M20 12H4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
              <path d="M10 6 4 12l6 6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </button>

          <div class="gallery-split__viewport">
            <div
              v-for="(item, index) in items"
              :key="item._key"
              class="gallery-split__slide"
              :class="{ 'is-active': index === activeIndex }"
              :aria-hidden="index !== activeIndex"
            >
              <div class="gallery-split__frame">
                <img
                  class="gallery-split__media"
                  :src="item.src"
                  :alt="item.alt || item.caption || ''"
                  draggable="false"
                >
              </div>
              <p class="mono gallery-split__caption">
                {{ item.caption || item.alt }}
              </p>
            </div>
          </div>

          <button
            v-if="items.length > 1"
            type="button"
            class="gallery-split__arrow gallery-split__arrow--next"
            aria-label="Next image"
            @click="next"
          >
            <svg class="gallery-split__arrow-icon" viewBox="0 0 24 24" aria-hidden="true" fill="none">
              <path d="M4 12h16" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
              <path d="m14 6 6 6-6 6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </button>
        </div>
      </div>
    </div>

    <!-- 4-up grid / horizontal strip below 1200px -->
    <div v-else-if="isMasonry" class="wrapper gallery gallery--masonry">
      <div v-if="sectionTitleBlocks.length || sectionTitleText" class="gallery__heading">
        <div v-if="sectionTitleBlocks.length" class="gallery__section-title h2">
          <SanityContent :blocks="sectionTitleBlocks" />
        </div>
        <p v-else class="gallery__section-title h2">
          {{ sectionTitleText }}
        </p>
      </div>

      <div class="gallery-masonry gallery-masonry--grid" aria-label="Gallery">
        <article
          v-for="item in items"
          :key="item._key"
          class="gallery-masonry__card"
        >
          <div class="gallery-masonry__frame">
            <img
              class="gallery-masonry__media"
              :src="item.src"
              :alt="item.alt || item.caption || ''"
              loading="lazy"
            >
          </div>
          <p class="mono gallery-masonry__caption">
            {{ item.caption || item.alt }}
          </p>
        </article>
      </div>

      <div
        ref="trackEl"
        class="gallery__track gallery-masonry--strip"
        :class="{ 'is-dragging': isDragging }"
        aria-label="Gallery"
        @pointerdown="onPointerDown"
        @wheel="onWheel"
      >
        <article
          v-for="(item, index) in items"
          :key="`strip-${item._key}`"
          class="gallery__card"
          :style="cardStyle(index)"
        >
          <div class="gallery__frame">
            <img
              class="gallery__media"
              :src="item.src"
              :alt="item.alt || item.caption || ''"
              draggable="false"
            >
          </div>
          <p v-if="item.caption || item.alt" class="mono gallery__caption">
            {{ item.caption || item.alt }}
          </p>
        </article>
      </div>
    </div>

    <!-- Strip: existing horizontal gallery -->
    <div v-else class="wrapper gallery">
      <div v-if="sectionTitleBlocks.length || sectionTitleText" class="gallery__heading">
        <div v-if="sectionTitleBlocks.length" class="gallery__section-title h2">
          <SanityContent :blocks="sectionTitleBlocks" />
        </div>
        <p v-else class="gallery__section-title h2">
          {{ sectionTitleText }}
        </p>
      </div>

      <div
        ref="trackEl"
        class="gallery__track"
        :class="{ 'is-dragging': isDragging }"
        aria-label="Gallery"
        @pointerdown="onPointerDown"
        @wheel="onWheel"
      >
        <article
          v-for="(item, index) in items"
          :key="item._key"
          class="gallery__card"
          :style="cardStyle(index)"
        >
          <div class="gallery__frame">
            <img
              class="gallery__media"
              :src="item.src"
              :alt="item.alt || item.caption || ''"
              draggable="false"
            >
          </div>
          <p v-if="item.caption || item.alt" class="mono gallery__caption">
            {{ item.caption || item.alt }}
          </p>
        </article>
      </div>
    </div>
  </section>
</template>

<script setup>
import { getPageOrUrlLinkRel, getPageOrUrlLinkTarget, getPageOrUrlLinkUrl } from '~/utils/link'
import { plainTextFromBlocks } from '~/utils/portableText'
import { resolveSanityAssetUrl } from '~/utils/sanity'

/** Frame sizes in gallery cells (same scale as before). */
const SIZES = [
  { cols: 16, rows: 11 },
  { cols: 14, rows: 18 },
  { cols: 16, rows: 12 },
  { cols: 12, rows: 16 },
  { cols: 18, rows: 12 },
  { cols: 12, rows: 14 },
  { cols: 14, rows: 10 },
  { cols: 12, rows: 16 },
  { cols: 14, rows: 12 },
]

const props = defineProps({
  section: { type: Object, required: true },
})

const sectionPaddingClasses = useSectionPaddingClasses(() => props.section)
const { whatsappUrl } = useSiteSettings()
const { onMenuClick } = useMenuLinks()

const trackEl = ref(null)
const isDragging = ref(false)
const activeIndex = ref(0)

const FRICTION = 0.965
const MIN_VELOCITY = 0.35
const MAX_VELOCITY = 110
const FLICK_BOOST = 1.35

let dragOrigin = null
let velocity = 0
let moveSamples = []
let inertiaFrame = 0

const layout = computed(() => props.section?.galleryLayout || 'strip')
const isSplit = computed(() => layout.value === 'split')
const isMasonry = computed(() => layout.value === 'masonry')
const isStrip = computed(() => !isSplit.value && !isMasonry.value)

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
const introBlocks = computed(() => props.section?.galleryIntro || [])

const galleryLink = computed(() => props.section?.galleryLink || null)
const linkHref = computed(() => {
  if (!galleryLink.value?.linkTitle?.trim()) return ''
  return getPageOrUrlLinkUrl(galleryLink.value, whatsappUrl.value)
})
const linkLabel = computed(() => galleryLink.value?.linkTitle?.trim() || '')
const linkTarget = computed(() => getPageOrUrlLinkTarget(galleryLink.value))
const linkRel = computed(() => getPageOrUrlLinkRel(galleryLink.value))

function sizeFor(index) {
  return SIZES[index % SIZES.length]
}

function cardStyle(index) {
  const size = sizeFor(index)
  return {
    width: `min(75vw, calc(var(--gallery-cell) * ${size.cols}))`,
    '--gallery-frame-h': `min(calc(75vw * ${size.rows} / ${size.cols}), calc(var(--gallery-cell) * ${size.rows}))`,
  }
}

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
  if (activeIndex.value >= list.length) activeIndex.value = 0
})

function stopInertia() {
  if (!inertiaFrame) return
  cancelAnimationFrame(inertiaFrame)
  inertiaFrame = 0
}

function clampVelocity(value) {
  return Math.max(-MAX_VELOCITY, Math.min(MAX_VELOCITY, value))
}

function releaseVelocity() {
  const now = performance.now()
  const recent = moveSamples.filter((sample) => now - sample.time <= 100)
  if (recent.length < 2) return 0

  const first = recent[0]
  const last = recent[recent.length - 1]
  const dt = Math.max(last.time - first.time, 1)
  const dx = last.x - first.x
  return clampVelocity((-(dx / dt) * 16) * FLICK_BOOST)
}

function startInertia(initialVelocity) {
  stopInertia()
  velocity = clampVelocity(initialVelocity)
  if (Math.abs(velocity) < MIN_VELOCITY) {
    velocity = 0
    return
  }

  const step = () => {
    const track = trackEl.value
    if (!track || Math.abs(velocity) < MIN_VELOCITY) {
      velocity = 0
      inertiaFrame = 0
      return
    }

    track.scrollLeft += velocity
    velocity *= FRICTION

    const maxScroll = track.scrollWidth - track.clientWidth
    if (track.scrollLeft <= 0 || track.scrollLeft >= maxScroll) {
      track.scrollLeft = Math.max(0, Math.min(maxScroll, track.scrollLeft))
      velocity = 0
      inertiaFrame = 0
      return
    }

    inertiaFrame = requestAnimationFrame(step)
  }

  inertiaFrame = requestAnimationFrame(step)
}

function onWheel(event) {
  const track = trackEl.value
  if (!track) return
  if (!event.deltaX) return

  event.preventDefault()
  stopInertia()
  startInertia(event.deltaX * 0.55)
}

function onPointerDown(event) {
  if (event.button != null && event.button !== 0) return
  // Native touch scrolling already has flick inertia.
  if (event.pointerType === 'touch') return

  const track = trackEl.value
  if (!track) return

  if (event.target instanceof HTMLElement && event.target.closest('a, button')) return

  stopInertia()
  isDragging.value = true
  velocity = 0
  moveSamples = [{ x: event.clientX, time: performance.now() }]
  dragOrigin = {
    startX: event.clientX,
    scrollLeft: track.scrollLeft,
  }

  track.setPointerCapture?.(event.pointerId)
  window.addEventListener('pointermove', onPointerMove)
  window.addEventListener('pointerup', onPointerUp)
  window.addEventListener('pointercancel', onPointerUp)
}

function onPointerMove(event) {
  if (!dragOrigin || !trackEl.value) return

  const now = performance.now()
  moveSamples.push({ x: event.clientX, time: now })
  moveSamples = moveSamples.filter((sample) => now - sample.time <= 120)

  const delta = event.clientX - dragOrigin.startX
  trackEl.value.scrollLeft = dragOrigin.scrollLeft - delta
}

function onPointerUp() {
  const flick = releaseVelocity()
  isDragging.value = false
  dragOrigin = null
  moveSamples = []
  window.removeEventListener('pointermove', onPointerMove)
  window.removeEventListener('pointerup', onPointerUp)
  window.removeEventListener('pointercancel', onPointerUp)
  startInertia(flick)
}

onBeforeUnmount(() => {
  stopInertia()
  onPointerUp()
})
</script>

<style scoped>
.gallery-section {
  position: relative;
  overflow: visible;
  background: var(--color-paper);
  color: var(--color-earth);
}

.gallery {
  --gallery-cell: calc(var(--unit) * 2);
  display: grid;
  gap: clamp(28px, 4vw, 48px);
  padding-block: clamp(32px, 4vw, 64px);
  overflow: visible;
}

.gallery__heading {
  position: relative;
  z-index: 2;
  max-width: 22rem;
  margin-bottom: clamp(28px, 5vw, 72px);
}

.gallery__section-title {
  margin: 0;
  color: var(--color-earth);
}

.gallery__section-title :deep(*) {
  color: inherit;
}

.gallery__track {
  display: flex;
  align-items: center;
  gap: calc(var(--gallery-cell) * 2);
  width: 100vw;
  max-width: 100vw;
  margin-left: calc(50% - 50vw);
  padding-left: max(var(--wrapper-padding), calc((100vw - var(--wrapper-max-width)) / 2 + var(--wrapper-padding)));
  padding-right: max(var(--wrapper-padding), calc((100vw - var(--wrapper-max-width)) / 2 + var(--wrapper-padding)));
  padding-bottom: calc(var(--gallery-cell) * 1);
  overflow-x: auto;
  overflow-y: visible;
  cursor: grab;
  touch-action: pan-x;
  scrollbar-width: none;
  -ms-overflow-style: none;
  user-select: none;
}

@media (max-width: 899px) {
  .gallery__track {
    gap: 20px;
  }
}

@media (min-width: 900px) {
  .gallery {
    padding-block: 0;
  }

  .gallery__heading {
    max-width: unset;
    margin-bottom: 20px;
  }

  .gallery__track {
    gap: 50px;
  }
}

.gallery__track::-webkit-scrollbar {
  display: none;
}

.gallery__track.is-dragging {
  cursor: grabbing;
  scroll-behavior: auto;
}

.gallery__card {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: calc(var(--gallery-cell) * 0.7);
  justify-items: stretch;
  flex: 0 0 auto;
  pointer-events: none;
}

.gallery__frame {
  width: 100%;
  height: var(--gallery-frame-h);
  overflow: hidden;
  border-radius: 6px;
}

.gallery__media {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
  pointer-events: none;
  border-radius: 6px;
}

.gallery__caption {
  margin: 0;
  justify-self: start;
  width: auto;
  max-width: 100%;
  text-align: left;
  color: var(--color-earth);
  font-size: max(10px, var(--text-sm));
  line-height: var(--leading-sm);
}

/* 4-up grid / horizontal strip below 1200px */
.gallery--masonry {
  padding-block: clamp(32px, 4vw, 64px);
}

.gallery-masonry--grid {
  display: none;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 30px;
}

.gallery-masonry--strip {
  display: flex;
}

.gallery-masonry__card {
  display: grid;
  gap: calc(var(--gallery-cell) * 0.7);
  min-width: 0;
}

.gallery-masonry__frame {
  width: 100%;
  overflow: hidden;
  border-radius: 6px;
  aspect-ratio: 0.79;
}

.gallery-masonry__media {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
  border-radius: 6px;
}

.gallery-masonry__caption {
  margin: 0;
  width: 100%;
  max-width: 100%;
  height: calc(max(10px, var(--text-sm)) * var(--leading-sm) * 2);
  text-align: left;
  color: var(--color-earth);
  font-size: max(10px, var(--text-sm));
  line-height: var(--leading-sm);
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  overflow: hidden;
}

@media (min-width: 900px) {
  .gallery--masonry {
    padding-block: 0;
  }
}

@media (min-width: 1200px) {
  .gallery-masonry--grid {
    display: grid;
  }

  .gallery-masonry--strip {
    display: none;
  }
}

/* Split layout */
.gallery-split {
  background: transparent;
}

.gallery-split__copy {
  justify-content: center;
  gap: 24px;
}

.gallery-split__title {
  margin: 0;
  color: var(--color-earth);
}

.gallery-split__title :deep(*) {
  color: inherit;
}

.gallery-split__intro {
  max-width: 32em;
  color: var(--color-earth);
  font-family: var(--font-ui);
  font-size: var(--body-size);
  line-height: var(--body-leading);
}

.gallery-split__intro :deep(p) {
  margin: 0 0 0.8em;
}

.gallery-split__intro :deep(p:last-child) {
  margin-bottom: 0;
}

.gallery-split__actions {
  margin-top: 10px;
}

.gallery-split__cta {
  width: fit-content;
  max-width: 100%;
}

.gallery-split__stage {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

.gallery-split__viewport {
  display: grid;
  justify-items: center;
  width: 100%;
  min-width: 0;
}

.gallery-split__slide {
  grid-area: 1 / 1;
  display: grid;
  gap: calc(var(--unit) * 0.7);
  justify-items: center;
  width: 100%;
  visibility: hidden;
  pointer-events: none;
}

.gallery-split__slide.is-active {
  visibility: visible;
  pointer-events: auto;
}

.gallery-split__frame {
  width: 100%;
  aspect-ratio: 1;
  overflow: hidden;
  border-radius: 6px;
}

.gallery-split__media {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
  border-radius: 6px;
}

.gallery-split__caption {
  margin: 0;
  width: 100%;
  max-width: 100%;
  height: calc(max(10px, var(--text-sm)) * var(--leading-sm) * 2);
  text-align: center;
  color: var(--color-earth);
  font-size: max(10px, var(--text-sm));
  line-height: var(--leading-sm);
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  overflow: hidden;
}

.gallery-split__arrow {
  position: absolute;
  top: 50%;
  z-index: 2;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 70px;
  height: 70px;
  padding: 0;
  border: 0;
  background: transparent;
  color: var(--color-forest);
  line-height: 1;
  cursor: pointer;
  transform: translateY(-50%);
}

.gallery-split__arrow--prev {
  left: 0;
}

.gallery-split__arrow--next {
  right: 0;
}

.gallery-split__arrow-icon {
  width: 30px;
  height: 30px;
}

.gallery-split__arrow:hover {
  opacity: 0.7;
}

@media (max-width: 1199px) {
  .gallery-split__stage {
    aspect-ratio: auto;
    padding-top: 12px;
    padding-bottom: 48px;
  }

  .gallery-split__arrow {
    width: calc(70px * 0.66);
    height: calc(70px * 0.66);
  }

  .gallery-split__arrow-icon {
    width: calc(30px * 0.66);
    height: calc(30px * 0.66);
  }

  .gallery-split__arrow:hover {
    opacity: 1;
  }
}
</style>
