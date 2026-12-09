<template>
  <section
    v-if="items.length"
    :id="section.anchorId || undefined"
    class="section gallery-section"
    :class="sectionPaddingClasses"
  >
    <div class="wrapper gallery">
      <div v-if="sectionTitleBlocks.length || sectionTitleText" class="gallery__heading">
        <div v-if="sectionTitleBlocks.length" class="gallery__section-title h3">
          <SanityContent :blocks="sectionTitleBlocks" />
        </div>
        <p v-else class="gallery__section-title h3">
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

const trackEl = ref(null)
const isDragging = ref(false)

const FRICTION = 0.965
const MIN_VELOCITY = 0.35
const MAX_VELOCITY = 110
const FLICK_BOOST = 1.35

let dragOrigin = null
let velocity = 0
let moveSamples = []
let inertiaFrame = 0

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

function sizeFor(index) {
  return SIZES[index % SIZES.length]
}

function cardStyle(index) {
  const size = sizeFor(index)
  return {
    width: `calc(var(--gallery-cell) * ${size.cols})`,
    '--gallery-frame-h': `calc(var(--gallery-cell) * ${size.rows})`,
  }
}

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
  align-items: flex-start;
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
  gap: calc(var(--gallery-cell) * 0.35);
  justify-items: stretch;
  flex: 0 0 auto;
  pointer-events: none;
}

.gallery__frame {
  width: 100%;
  height: var(--gallery-frame-h);
  overflow: hidden;
}

.gallery__media {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
  pointer-events: none;
}

.gallery__caption {
  margin: 0;
  justify-self: start;
  width: auto;
  max-width: 100%;
  text-align: left;
  color: var(--color-earth);
  font-size: var(--text-sm);
  line-height: var(--leading-sm);
}
</style>
