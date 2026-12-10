<template>
  <section
    v-if="items.length || !isSplit"
    :id="section.anchorId || undefined"
    class="section section--modules testimonials"
    :class="[
      sectionPaddingClasses,
      isSplit ? 'testimonials--split' : 'testimonials--overlay',
    ]"
  >
    <!-- Overlay: photo stage keeps background behind testimonials -->
    <div v-if="!isSplit" class="testimonials__stage">
      <div
        class="testimonials__bg"
        aria-hidden="true"
        :style="{ backgroundImage: `url(${imageSrc})` }"
      />

      <div class="wrapper">
        <div class="section-modules">
          <div class="section-module section-module--square testimonials__aside">
            <GoogleReviewsBadge />
          </div>

          <div class="section-module section-module--square testimonials__main">
            <div v-if="items.length" class="testimonials__stack">
              <div
                v-for="(item, index) in items"
                :key="item._key || index"
                class="testimonials__card"
                :class="{ 'is-active': index === activeIndex }"
                :aria-hidden="index !== activeIndex"
              >
                <blockquote class="testimonials__quote">
                  <p class="h6">{{ item.quote }}</p>
                </blockquote>

                <div class="testimonials__footer">
                  <cite class="h3 testimonials__cite">{{ item.name }}</cite>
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
      </div>
    </div>

    <!-- Overlay mobile: Google reviews on white with border-top -->
    <div v-if="!isSplit" class="testimonials__reviews-band">
      <div class="wrapper testimonials__reviews-band-inner">
        <GoogleReviewsBadge />
      </div>
    </div>

    <!-- Split layout -->
    <div v-else class="wrapper">
      <div class="section-modules">
        <div class="section-module section-module--square testimonials__main">
          <div v-if="items.length" class="testimonials__stack">
            <div
              v-for="(item, index) in items"
              :key="item._key || index"
              class="testimonials__card"
              :class="{ 'is-active': index === activeIndex }"
              :aria-hidden="index !== activeIndex"
            >
              <blockquote class="testimonials__quote">
                <p class="h6">{{ item.quote }}</p>
              </blockquote>

              <div class="testimonials__footer">
                <cite class="h3 testimonials__cite">{{ item.name }}</cite>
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

        <div class="section-module section-module--square testimonials__media">
          <img
            v-if="imageSrc"
            class="testimonials__image"
            :src="imageSrc"
            :alt="imageAlt"
          >
          <div v-else class="testimonials__placeholder" aria-hidden="true" />
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { resolveSanityAssetUrl } from '~/utils/sanity'

const DEFAULT_BG = '/images/testimonials-bg.png'

const props = defineProps({
  section: { type: Object, required: true },
})

const sectionPaddingClasses = useSectionPaddingClasses(() => props.section)

const activeIndex = ref(0)

const isSplit = computed(() => props.section?.testimonialLayout === 'split')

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

const imageSrc = computed(() => (
  resolveSanityAssetUrl(props.section?.testimonialBackgroundImage?.asset)
  || DEFAULT_BG
))

const imageAlt = computed(() => (
  props.section?.testimonialBackgroundImage?.alt?.trim()
  || 'Tree surgery work'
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

.testimonials--split {
  background: var(--color-forest);
}

.testimonials__stage {
  position: relative;
  isolation: isolate;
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

.testimonials__stage > .wrapper,
.testimonials--split > .wrapper {
  position: relative;
  z-index: 1;
}

.testimonials--split > .wrapper {
  max-width: 1840px;
  padding-left: 0;
  padding-right: 0;
}

.testimonials__aside,
.testimonials__main {
  align-items: center;
  justify-content: center;
}

.testimonials__reviews-band {
  display: none;
  background: var(--color-white);
  border-top: 1px solid var(--border-colour);
}

.testimonials__reviews-band-inner {
  display: flex;
  align-items: center;
  justify-content: center;
  padding-block: 48px;
}

.testimonials__stack {
  position: relative;
  display: grid;
  width: 100%;
}

.testimonials__card {
  grid-area: 1 / 1;
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 32px;
  width: 100%;
  min-height: min(100%, 420px);
  padding: clamp(32px, 4vw, 60px);
  background: var(--color-white);
  visibility: hidden;
  pointer-events: none;
}

@media (min-width: 900px) {
  .testimonials__card {
    gap: 42px;
    padding-bottom: clamp(32px, 4vw, 40px);
  }
}

.testimonials__card.is-active {
  visibility: visible;
  pointer-events: auto;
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
  min-height: 70px;
}

.testimonials__cite {
  margin: 0;
  font-style: normal;
  text-align: left;
  min-width: 0;
}

.testimonials__nav {
  display: flex;
  align-items: center;
  flex-shrink: 0;
  gap: 0;
  margin: -20px -20px -20px 0;
}

.testimonials__arrow {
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
}

.testimonials__arrow--prev {
  border-right: 0;
}

.testimonials__arrow-icon {
  width: 30px;
  height: 30px;
}

.testimonials__arrow:hover {
  opacity: 0.7;
}

@media (max-width: 1199px) {
  .testimonials--overlay .testimonials__aside {
    display: none;
  }

  .testimonials--overlay .testimonials__reviews-band {
    display: block;
  }

  .testimonials--overlay .section-modules {
    grid-template-columns: minmax(0, 1fr);
  }

  .testimonials__main.section-module--square {
    aspect-ratio: auto;
  }

  .testimonials__card {
    min-height: 0;
    padding-bottom: 18px;
  }

  .testimonials__footer {
    min-height: calc(70px * 0.66);
  }

  .testimonials__nav {
    margin: -12px -12px -12px 0;
  }

  .testimonials__arrow {
    width: calc(70px * 0.66);
    height: calc(70px * 0.66);
  }

  .testimonials__arrow-icon {
    width: calc(30px * 0.66);
    height: calc(30px * 0.66);
  }

  .testimonials__arrow:hover {
    opacity: 1;
  }
}

.testimonials__media {
  position: relative;
  gap: 0;
  padding: 0;
  overflow: hidden;
  min-height: min(70vw, 28rem);
}

@media (min-width: 1200px) {
  .testimonials__media {
    min-height: 0;
  }
}

.testimonials__image,
.testimonials__placeholder {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  display: block;
  object-fit: cover;
  object-position: center;
}

.testimonials__placeholder {
  background: color-mix(in srgb, var(--color-paper) 18%, transparent);
}
</style>
