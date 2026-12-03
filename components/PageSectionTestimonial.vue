<template>
  <section
    v-if="items.length || hasRating"
    :id="section.anchorId || undefined"
    class="section section--modules testimonials"
    :class="sectionPaddingClasses"
  >
    <div
      class="testimonials__bg"
      aria-hidden="true"
      :style="{ backgroundImage: `url(${backgroundSrc})` }"
    />

    <div class="wrapper">
      <div class="section-modules">
        <div class="section-module section-module--square testimonials__aside">
          <a
            class="google-badge"
            :href="badgeUrl"
            target="_blank"
            rel="noopener noreferrer"
            :aria-label="badgeAriaLabel"
          >
            <div class="google-badge__header">
              <span class="google-badge__logo" aria-hidden="true">
                <svg viewBox="0 0 48 48" width="28" height="28" xmlns="http://www.w3.org/2000/svg">
                  <path fill="#FFC107" d="M43.6 20.1H42V20H24v8h11.3C33.7 32.7 29.3 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34.2 6.1 29.4 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.7-.4-3.9Z" />
                  <path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 16.1 19 13 24 13c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34.2 6.1 29.4 4 24 4 16.3 4 9.7 8.3 6.3 14.7Z" />
                  <path fill="#4CAF50" d="M24 44c5.2 0 10-2 13.6-5.2l-6.3-5.3C29.3 35.3 26.8 36 24 36c-5.3 0-9.7-3.3-11.3-8l-6.5 5C9.6 39.6 16.2 44 24 44Z" />
                  <path fill="#1976D2" d="M43.6 20.1H42V20H24v8h11.3c-.8 2.2-2.2 4.1-4.1 5.5l.1.1 6.3 5.3C39.1 37.2 44 33 44 24c0-1.3-.1-2.7-.4-3.9Z" />
                </svg>
              </span>
              <span class="google-badge__title">Google Reviews</span>
            </div>

            <div class="google-badge__stars" aria-hidden="true">
              <span
                v-for="index in 5"
                :key="index"
                class="google-badge__star"
                :class="{ 'google-badge__star--empty': index > Math.round(displayRating || 0) }"
              >★</span>
            </div>

            <p class="google-badge__meta">
              <span>{{ ratingText }} Stars</span>
              <span class="google-badge__sep" aria-hidden="true">|</span>
              <span>{{ reviewCountText }} reviews</span>
            </p>
          </a>
        </div>

        <div class="section-module section-module--square testimonials__main">
          <div v-if="activeItem" class="testimonials__card">
            <blockquote class="testimonials__quote">
              <p class="h6">{{ activeItem.quote }}</p>
            </blockquote>

            <div class="testimonials__footer">
              <cite class="h3 testimonials__cite">{{ activeItem.name }}</cite>
              <div v-if="items.length > 1" class="testimonials__nav">
                <button
                  type="button"
                  class="testimonials__arrow testimonials__arrow--prev"
                  aria-label="Previous review"
                  @click="prev"
                >
                  <svg class="testimonials__arrow-icon" viewBox="0 0 24 24" aria-hidden="true" fill="none">
                    <path d="M20 12H4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
                    <path d="M10 6 4 12l6 6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                  </svg>
                </button>
                <button
                  type="button"
                  class="testimonials__arrow testimonials__arrow--next"
                  aria-label="Next review"
                  @click="next"
                >
                  <svg class="testimonials__arrow-icon" viewBox="0 0 24 24" aria-hidden="true" fill="none">
                    <path d="M4 12h16" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
                    <path d="m14 6 6 6-6 6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { resolveSanityAssetUrl } from '~/utils/sanity'

const DEFAULT_BG = '/images/testimonials-bg.png'
const DEFAULT_MAPS_URL = 'https://www.google.com/maps/place/J+Wiltshire+Tree+Care+Ltd/@53.742958,-1.2846819,17z/data=!4m6!3m5!1s0x4879599b471d3f2b:0xf01e58438936cd89!8m2!3d53.742958!4d-1.2846819!16s%2Fg%2F11lgdwz_kt'

const props = defineProps({
  section: { type: Object, required: true },
})

const sectionPaddingClasses = useSectionPaddingClasses(() => props.section)

const activeIndex = ref(0)

const { data: googleReviews } = await useFetch('/api/google-reviews', {
  key: 'google-reviews-badge',
  default: () => ({
    live: false,
    rating: null,
    reviewCount: null,
    url: DEFAULT_MAPS_URL,
  }),
})

function citeName(cite) {
  const value = cite?.trim() || ''
  if (!value) return ''
  return value.split(/\s+[—–-]\s+/)[0].trim() || value
}

const items = computed(() => (props.section?.testimonialItems || [])
  .map((item) => ({
    _key: item._key,
    quote: item.quote?.trim() || '',
    name: citeName(item.cite),
  }))
  .filter((item) => item.quote))

const activeItem = computed(() => items.value[activeIndex.value] || items.value[0] || null)

const fallbackRating = computed(() => {
  const value = Number(props.section?.testimonialRating)
  return Number.isFinite(value) ? value : 5
})

const fallbackReviewCount = computed(() => {
  const value = Number(props.section?.testimonialReviewCount)
  return Number.isFinite(value) && value > 0 ? Math.round(value) : 25
})

const displayRating = computed(() => {
  const raw = googleReviews.value?.rating
  if (raw == null || raw === '') return fallbackRating.value
  const live = Number(raw)
  return Number.isFinite(live) ? live : fallbackRating.value
})

const displayReviewCount = computed(() => {
  const raw = googleReviews.value?.reviewCount
  if (raw == null || raw === '') return fallbackReviewCount.value
  const live = Number(raw)
  return Number.isFinite(live) && live > 0 ? Math.round(live) : fallbackReviewCount.value
})

const hasRating = computed(() => displayRating.value != null)

const ratingText = computed(() => {
  if (displayRating.value == null) return '—'
  return Number.isInteger(displayRating.value)
    ? String(displayRating.value)
    : displayRating.value.toFixed(1)
})

const reviewCountText = computed(() => {
  if (displayReviewCount.value == null) return '—'
  return displayReviewCount.value.toLocaleString('en-GB')
})

const badgeUrl = computed(() => (
  googleReviews.value?.url
  || props.section?.testimonialSourceUrl?.trim()
  || DEFAULT_MAPS_URL
))

const badgeAriaLabel = computed(() => (
  `J Wiltshire Tree Care Ltd Google Reviews, ${ratingText.value} stars from ${reviewCountText.value} reviews`
))

const backgroundSrc = computed(() => (
  resolveSanityAssetUrl(props.section?.testimonialBackgroundImage?.asset)
  || DEFAULT_BG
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
  if (activeIndex.value >= list.length) activeIndex.value = 0
})
</script>

<style scoped>
.testimonials {
  position: relative;
  isolation: isolate;
  color: var(--color-earth);
}

.testimonials__bg {
  position: absolute;
  inset: 0;
  z-index: 0;
  background-color: #152609;
  background-position: center top;
  background-size: cover;
  background-repeat: no-repeat;
}

.testimonials__bg::after {
  content: '';
  position: absolute;
  inset: 0;
  background: rgb(21 38 9 / 10%);
}

.testimonials > .wrapper {
  position: relative;
  z-index: 1;
}

.testimonials__aside,
.testimonials__main {
  align-items: center;
  justify-content: center;
}

.google-badge {
  display: grid;
  gap: 14px;
  justify-items: center;
  width: 312px;
  max-width: 100%;
  padding: 28px 24px 24px;
  border: 1px solid #dadce0;
  background: var(--color-white);
  color: #5f6368;
  text-align: center;
  text-decoration: none;
  transition: opacity 160ms ease;
}

.google-badge:hover {
  opacity: 0.92;
}

.google-badge__header {
  display: inline-flex;
  align-items: center;
  gap: 10px;
}

.google-badge__logo {
  display: inline-flex;
  flex-shrink: 0;
}

.google-badge__title {
  font-family: var(--font-ui);
  font-size: 20px;
  font-weight: 500;
  line-height: 1.2;
  color: #5f6368;
}

.google-badge__stars {
  display: inline-flex;
  gap: 4px;
  color: #fabb05;
  font-size: 28px;
  line-height: 1;
  letter-spacing: 0.04em;
}

.google-badge__star--empty {
  color: #dadce0;
}

.google-badge__meta {
  margin: 0;
  font-family: var(--font-ui);
  font-size: 15px;
  font-weight: 400;
  line-height: 1.3;
  color: #5f6368;
}

.google-badge__sep {
  margin: 0 0.35em;
}

.testimonials__card {
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 32px;
  width: 100%;
  min-height: min(100%, 420px);
  padding: clamp(32px, 4vw, 48px);
  padding-bottom: 60px;
  background: var(--color-white);
}

.testimonials__quote {
  margin: 0;
}

.testimonials__quote p {
  margin: 0;
  color: var(--color-earth);
}

.testimonials__footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}

.testimonials__cite {
  margin: 0;
  font-style: normal;
  text-align: left;
}

.testimonials__nav {
  position: absolute;
  right: 0;
  bottom: 0;
  display: flex;
  align-items: center;
  gap: 0;
}

.testimonials__arrow {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 70px;
  height: 70px;
  padding: 0;
  background: transparent;
  color: var(--color-forest);
  line-height: 1;
  cursor: pointer;
}

.testimonials__arrow--prev {
  border: 1px solid #bbb;
  border-bottom: 0;
}

.testimonials__arrow--next {
  border: 0;
  border-top: 1px solid #bbb;
}

.testimonials__arrow-icon {
  width: 30px;
  height: 30px;
}

.testimonials__arrow:hover {
  opacity: 0.7;
}
</style>
