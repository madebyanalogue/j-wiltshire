<template>
  <a
    class="google-badge"
    :href="badgeUrl"
    target="_blank"
    rel="noopener noreferrer"
    :aria-label="badgeAriaLabel"
  >
    <svg
      class="google-badge__svg"
      viewBox="0 0 280 150"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-hidden="true"
    >
      <g transform="translate(34 12)">
        <path
          d="M8 1.4h13.5A6.6 6.6 0 0 1 28.1 8v3.4L34 15l-5.9 3.6V22A6.6 6.6 0 0 1 21.5 28.6H8A6.6 6.6 0 0 1 1.4 22V8A6.6 6.6 0 0 1 8 1.4Z"
          fill="#fff"
          stroke="#dadce0"
          stroke-width="1.35"
          stroke-linejoin="round"
        />
        <g transform="translate(5.4 5.2) scale(0.7)">
          <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
          <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
          <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
          <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
        </g>
        <text class="google-badge__title" x="46" y="21" font-size="20" font-weight="500" fill="#5f6368">Google Reviews</text>
      </g>

      <g transform="translate(68 64)">
        <path
          v-for="index in 5"
          :key="index"
          :transform="`translate(${(index - 1) * 30} 0)`"
          d="M12 1.6l3.35 6.79 7.5 1.09-5.42 5.29 1.28 7.46L12 18.7l-6.71 3.53 1.28-7.46L1.15 9.48l7.5-1.09L12 1.6z"
          :fill="index <= Math.round(displayRating || 0) ? '#fbbc05' : '#dadce0'"
        />
      </g>

      <text class="google-badge__meta" x="140" y="130" text-anchor="middle" font-size="15" fill="#5f6368">
        <tspan font-weight="700">{{ ratingText }}</tspan>
        <tspan font-weight="400"> Stars</tspan>
        <tspan font-weight="400"> | </tspan>
        <tspan font-weight="700">{{ reviewCountText }}</tspan>
        <tspan font-weight="400"> reviews</tspan>
      </text>
    </svg>
  </a>
</template>

<script setup>
const DEFAULT_MAPS_URL = 'https://www.google.com/maps/place/J+Wiltshire+Tree+Care+Ltd/@53.742958,-1.2846819,17z/data=!4m6!3m5!1s0x4879599b471d3f2b:0xf01e58438936cd89!8m2!3d53.742958!4d-1.2846819!16s%2Fg%2F11lgdwz_kt'

const props = defineProps({
  rating: { type: Number, default: null },
  reviewCount: { type: Number, default: null },
  sourceUrl: { type: String, default: '' },
})

const { data: googleReviews } = await useFetch('/api/google-reviews', {
  key: 'google-reviews-badge',
  default: () => ({
    live: false,
    rating: null,
    reviewCount: null,
    url: DEFAULT_MAPS_URL,
  }),
})

const fallbackRating = computed(() => {
  const value = Number(props.rating)
  return Number.isFinite(value) ? value : 5
})

const fallbackReviewCount = computed(() => {
  const value = Number(props.reviewCount)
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
  || props.sourceUrl?.trim()
  || DEFAULT_MAPS_URL
))

const badgeAriaLabel = computed(() => (
  `J Wiltshire Tree Care Ltd Google Reviews, ${ratingText.value} stars from ${reviewCountText.value} reviews`
))
</script>

<style scoped>
.google-badge {
  display: block;
  width: 312px;
  max-width: 100%;
  padding: 18px 16px 14px;
  border: 1px solid #dadce0;
  background: var(--color-white);
  text-decoration: none;
  transition: opacity 160ms ease;
}

.google-badge:hover {
  opacity: 0.92;
}

.google-badge__svg {
  display: block;
  width: 100%;
  height: auto;
}

.google-badge__title,
.google-badge__meta {
  font-family: 'Google Sans', sans-serif;
}
</style>
