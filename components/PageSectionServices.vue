<template>
  <section :id="section.anchorId || undefined" class="section" :class="sectionPaddingClasses">
    <div class="wrapper services">
      <div class="services__layout">
        <div class="services__copy">
          <div class="services__intro">
            <div v-if="section.servicesTitle?.length" class="services__title" :class="titleClass">
              <SanityContent :blocks="section.servicesTitle" />
            </div>
            <div v-if="section.servicesIntro?.length" class="services__description">
              <SanityContent :blocks="section.servicesIntro" />
            </div>
            <div v-if="links.length" class="services__actions">
              <a
                v-for="(link, index) in links"
                :key="link._key || link.linkTitle || index"
                :href="linkHref(link)"
                :class="isPhoneLink(link) ? 'services__phone' : ['button', buttonClass(link)]"
                @click="onMenuClick($event, linkHref(link))"
              >
                <template v-if="isPhoneLink(link)">
                  <svg
                    class="services__phone-icon"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path d="M6.62 10.79a15.05 15.05 0 006.59 6.59l2.2-2.2a1 1 0 011.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 011 1V20a1 1 0 01-1 1C10.07 21 3 13.93 3 5a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.46.57 3.58a1 1 0 01-.25 1.01l-2.2 2.2z" />
                  </svg>
                  {{ link.linkTitle?.trim() || telephoneDisplay }}
                </template>
                <template v-else>
                  {{ link.linkTitle }}
                </template>
              </a>
            </div>
          </div>

          <ul v-if="credentials.length" class="services__footer">
            <li
              v-for="(item, index) in credentials"
              :key="item.label"
              class="services__credential"
            >
              <div class="services__credential-icon" aria-hidden="true">
                <img
                  v-if="item.iconUrl"
                  :src="item.iconUrl"
                  alt=""
                  width="120"
                  height="120"
                >
                <svg
                  v-else
                  viewBox="0 0 120 120"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <template v-if="index === 0">
                    <path d="M60 14c-8 18-28 24-28 44 0 14 10 24 28 28 18-4 28-14 28-28 0-20-20-26-28-44Z" fill="none" stroke="currentColor" stroke-width="1.5" />
                    <path d="M60 86v20M48 106h24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
                    <path d="M42 38c6 8 12 10 18 10s12-2 18-10M38 52c8 10 16 12 22 12s14-2 22-12" fill="none" stroke="currentColor" stroke-width="1.2" />
                  </template>
                  <template v-else-if="index === 1">
                    <rect x="28" y="24" width="64" height="72" rx="4" fill="none" stroke="currentColor" stroke-width="1.5" />
                    <path d="M40 44h40M40 58h40M40 72h24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
                  </template>
                  <template v-else>
                    <path d="M60 24 92 44v32c0 18-14 30-32 36-18-6-32-18-32-36V44L60 24Z" fill="none" stroke="currentColor" stroke-width="1.5" />
                    <path d="M48 62l8 8 16-18" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                  </template>
                </svg>
              </div>
              <p class="services__credential-label">{{ item.label }}</p>
            </li>
          </ul>
        </div>

        <div
          ref="mediaEl"
          class="services__media"
          :class="{ 'is-dragging': isDragging }"
          aria-live="polite"
          @pointerdown="onPointerDown"
        >
          <div
            v-for="slide in visibleSlides"
            :key="slide.key"
            class="services__slide"
            :style="slideStyle(slide)"
          >
            <img
              class="services__image"
              :src="slide.image.src"
              :alt="slide.image.alt"
              :style="parallaxStyle(slide)"
              draggable="false"
            >
          </div>
          <div v-if="!images.length" class="services__placeholder" />

          <div v-if="images.length > 1" class="services__nav">
            <button
              type="button"
              class="services__arrow services__arrow--prev"
              aria-label="Previous image"
              @click="prevImage"
            >
              <svg class="services__arrow-icon" viewBox="0 0 24 24" aria-hidden="true" fill="none">
                <path d="M20 12H4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
                <path d="M10 6 4 12l6 6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </button>
            <button
              type="button"
              class="services__arrow services__arrow--next"
              aria-label="Next image"
              @click="nextImage"
            >
              <svg class="services__arrow-icon" viewBox="0 0 24 24" aria-hidden="true" fill="none">
                <path d="M4 12h16" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
                <path d="m14 6 6 6-6 6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { getPageOrUrlLinkUrl } from '~/utils/link'
import { resolveSanityAssetUrl } from '~/utils/sanity'

const DEFAULT_CREDENTIALS = [
  { label: 'Arborist' },
  { label: 'NPTC Qualified' },
  { label: 'Insured to £5m' },
]

const props = defineProps({
  section: { type: Object, required: true },
})

const sectionPaddingClasses = useSectionPaddingClasses(() => props.section)
const { business, whatsappUrl } = useSiteSettings()
const { onMenuClick } = useMenuLinks()

const titleClass = computed(() => (
  props.section?.servicesTitleStyle === 'h1' ? 'h1' : 'h2'
))

const telephone = computed(() => business.value?.telephone?.trim() || '')
const telephoneHref = computed(() => {
  const digits = telephone.value.replace(/[^\d+]/g, '')
  return digits ? `tel:${digits}` : ''
})
const telephoneDisplay = computed(() => {
  const digits = telephone.value.replace(/\D/g, '')
  if (digits.length === 11 && digits.startsWith('07')) {
    return `${digits.slice(0, 5)} ${digits.slice(5)}`
  }
  return telephone.value
})

const links = computed(() => (props.section?.servicesLinks || []).filter((link) => {
  if (isPhoneLink(link)) return Boolean(telephoneHref.value || link?.url || link?.linkTitle?.trim())
  return Boolean(link?.linkTitle?.trim())
}))

function isPhoneLink(link) {
  return link?.style === 'phone' || link?.type === 'phone'
}

function linkHref(link) {
  if (isPhoneLink(link)) {
    if (link?.url?.startsWith('tel:')) return link.url
    return telephoneHref.value || getPageOrUrlLinkUrl(link, whatsappUrl.value)
  }
  return getPageOrUrlLinkUrl(link, whatsappUrl.value)
}

function buttonClass(link) {
  const style = link?.style || (link?.type === 'whatsapp' ? 'whatsapp' : 'primary')
  if (style === 'secondary') return 'button--secondary'
  if (style === 'whatsapp') return 'button--whatsapp'
  if (style === 'tertiary') return 'button--tertiary'
  if (style === 'underline') return 'button--underline'
  return undefined
}

function normalizeCredential(item) {
  if (typeof item === 'string') {
    return {
      label: item,
      iconUrl: '',
    }
  }

  return {
    label: item?.label?.trim() || '',
    iconUrl: resolveSanityAssetUrl(item?.icon?.asset) || '',
  }
}

const credentials = computed(() => {
  const source = props.section?.servicesIdentifiers || []
  const items = source.length ? source : DEFAULT_CREDENTIALS
  return items
    .map(normalizeCredential)
    .filter((item) => item.label)
})

const position = ref(0)
const direction = ref(1)
const isDragging = ref(false)
const dragOffsetPct = ref(0)
const mediaEl = ref(null)
const PARALLAX_SHIFT = 18
const DRAG_THRESHOLD_PCT = 18

let dragOrigin = null

const images = computed(() => {
  const source = props.section?.servicesImages || []
  const fromArray = source
    .map((item, index) => ({
      _key: item._key || `services-image-${index}`,
      src: resolveSanityAssetUrl(item?.image?.asset) || item?.src || '',
      alt: item?.alt?.trim() || item?.image?.alt?.trim() || 'Tree surgery work',
    }))
    .filter((item) => item.src)

  if (fromArray.length) return fromArray

  const legacySrc = resolveSanityAssetUrl(props.section?.servicesImage?.asset) || ''
  if (!legacySrc) return []

  return [{
    _key: 'services-image-legacy',
    src: legacySrc,
    alt: props.section?.servicesImage?.alt?.trim() || 'Tree surgery work',
  }]
})

const visibleSlides = computed(() => {
  const list = images.value
  const total = list.length
  if (!total) return []
  if (total === 1) {
    return [{
      key: '0',
      virtualIndex: 0,
      image: list[0],
    }]
  }

  return [-1, 0, 1].map((delta) => {
    const virtualIndex = position.value + delta
    const imageIndex = ((virtualIndex % total) + total) % total
    return {
      key: String(virtualIndex),
      virtualIndex,
      image: list[imageIndex],
    }
  })
})

function slideOffset(slide) {
  return slide.virtualIndex - position.value
}

function slideStyle(slide) {
  const offset = slideOffset(slide) + (dragOffsetPct.value / 100)
  const incoming = (direction.value > 0 && offset >= 0) || (direction.value < 0 && offset <= 0)
  return {
    transform: `translate3d(${offset * 100}%, 0, 0)`,
    zIndex: incoming ? 20 - Math.abs(offset) : 10 - Math.abs(offset),
    transition: isDragging.value ? 'none' : undefined,
  }
}

function parallaxStyle(slide) {
  const offset = slideOffset(slide) + (dragOffsetPct.value / 100)
  return {
    transform: `translate3d(${offset * -PARALLAX_SHIFT}%, 0, 0) scale(1.15)`,
    transition: isDragging.value ? 'none' : undefined,
  }
}

const AUTO_ROTATE_MS = 6000
let autoRotateTimer = null

const autoRotateEnabled = computed(() => props.section?.servicesAutoRotate !== false)

function clearAutoRotate() {
  if (!autoRotateTimer) return
  clearInterval(autoRotateTimer)
  autoRotateTimer = null
}

function advance(dir) {
  if (images.value.length < 2) return
  direction.value = dir
  position.value += dir
}

function startAutoRotate() {
  clearAutoRotate()
  if (!autoRotateEnabled.value || images.value.length < 2) return
  autoRotateTimer = setInterval(() => {
    advance(1)
  }, AUTO_ROTATE_MS)
}

function prevImage() {
  advance(-1)
  startAutoRotate()
}

function nextImage() {
  advance(1)
  startAutoRotate()
}

function mediaWidth() {
  return mediaEl.value?.clientWidth || 1
}

function onPointerDown(event) {
  if (event.button != null && event.button !== 0) return
  if (images.value.length < 2) return
  if (event.target instanceof HTMLElement && event.target.closest('button, a')) return

  clearAutoRotate()
  isDragging.value = true
  dragOffsetPct.value = 0
  dragOrigin = {
    startX: event.clientX,
    startY: event.clientY,
    pointerId: event.pointerId,
    locked: false,
  }

  event.currentTarget?.setPointerCapture?.(event.pointerId)
  window.addEventListener('pointermove', onPointerMove)
  window.addEventListener('pointerup', onPointerUp)
  window.addEventListener('pointercancel', onPointerUp)
}

function onPointerMove(event) {
  if (!dragOrigin) return

  const dx = event.clientX - dragOrigin.startX
  const dy = event.clientY - dragOrigin.startY

  if (!dragOrigin.locked) {
    if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return
    if (Math.abs(dy) > Math.abs(dx)) {
      endDrag(false)
      return
    }
    dragOrigin.locked = true
  }

  event.preventDefault()
  dragOffsetPct.value = (dx / mediaWidth()) * 100
}

function endDrag(commit) {
  if (!dragOrigin && !isDragging.value) return

  const offset = dragOffsetPct.value
  isDragging.value = false
  dragOffsetPct.value = 0
  dragOrigin = null
  window.removeEventListener('pointermove', onPointerMove)
  window.removeEventListener('pointerup', onPointerUp)
  window.removeEventListener('pointercancel', onPointerUp)

  if (commit && Math.abs(offset) >= DRAG_THRESHOLD_PCT) {
    if (offset < 0) nextImage()
    else prevImage()
  } else {
    startAutoRotate()
  }
}

function onPointerUp() {
  endDrag(true)
}

watch(images, () => {
  position.value = 0
  direction.value = 1
  if (import.meta.client) startAutoRotate()
})

watch(autoRotateEnabled, () => {
  if (import.meta.client) startAutoRotate()
})

onMounted(() => {
  startAutoRotate()
})

onBeforeUnmount(() => {
  clearAutoRotate()
  endDrag(false)
})
</script>

<style scoped>
.services__layout {
  display: grid;
  gap: var(--gap-lg);
  align-items: stretch;
  background: transparent;
  border: 0;
}

.services__copy {
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: var(--section-module-gap);
  padding: 0;
  min-height: 100%;
}

@media (min-width: 1200px) {
  .services__layout {
    grid-template-columns: repeat(2, 1fr);
    gap: 0;
  }
}

@media (max-width: 1199px) {
  .services__copy {
    padding-top: 48px;
    padding-bottom: 48px;
  }
}

/* Nested card treatment from 1200px up */
@media (min-width: 1200px) {
  .services__layout {
    background: white;
    border: 1px solid #ddd;
  }

  .services__copy {
    padding: min(6vw, 140px);
  }
}

.services__intro {
  display: grid;
  gap: var(--gap-lg);
  max-width: 47rem;
}

.services__title {
  padding-top: 0;
}

.services__description {
  max-width: 32rem;
  color: var(--color-text);
}

.services__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
  align-items: center;
  margin-top: 10px;
}

.services__phone {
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

.services__phone-icon {
  width: 18px;
  height: 18px;
  flex-shrink: 0;
  fill: currentColor;
}

.services__footer {
  display: none;
  flex-wrap: wrap;
  gap: clamp(20px, 4vw, 48px);
  list-style: none;
  margin-top: auto;
}

.services__credential {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 145px;
  gap: 15px;
}

.services__credential-icon {
  width: 145px;
  aspect-ratio: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  color: var(--color-text);
}

.services__credential-icon img,
.services__credential-icon svg {
  width: 100%;
  height: 100%;
  display: block;
  object-fit: contain;
}

.services__credential-label {
  width: 100%;
  text-align: center;
  font-size: var(--text-body);
  line-height: var(--leading-sm);
  font-family: 'HW Left';
}

.services__media {
  position: relative;
  z-index: 0;
  isolation: isolate;
  width: 100%;
  aspect-ratio: 1;
  overflow: hidden;
  cursor: grab;
  touch-action: pan-y;
  user-select: none;
}

.services__media.is-dragging {
  cursor: grabbing;
}

.services__slide {
  position: absolute;
  inset: 0;
  overflow: hidden;
  will-change: transform;
  transition: transform 700ms cubic-bezier(0.4, 0, 0.2, 1);
  pointer-events: none;
}

.services__media.is-dragging .services__slide,
.services__media.is-dragging .services__image {
  transition: none;
}

.services__image {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
  border-radius: 0;
  transform-origin: center;
  will-change: transform;
  transition: transform 700ms cubic-bezier(0.4, 0, 0.2, 1);
  pointer-events: none;
}

.services__placeholder {
  position: absolute;
  inset: 0;
  border-radius: 0;
  background: var(--color-border);
}

.services__nav {
  position: absolute;
  right: 0;
  bottom: 0;
  z-index: 30;
  display: flex;
  align-items: center;
  gap: 0;
  pointer-events: auto;
}

.services__arrow {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 70px;
  height: 70px;
  padding: 0;
  border: 0;
  background: white;
  color: var(--color-forest);
  line-height: 1;
  cursor: pointer;
}

.services__arrow--prev {
  border-right: 1px solid color-mix(in srgb, var(--color-forest) 12%, transparent);
}

.services__arrow-icon {
  width: 30px;
  height: 30px;
}

@media (max-width: 899px) {
  .services__arrow {
    width: calc(70px * 0.66);
    height: calc(70px * 0.66);
  }

  .services__arrow-icon {
    width: calc(30px * 0.66);
    height: calc(30px * 0.66);
  }
}
</style>
