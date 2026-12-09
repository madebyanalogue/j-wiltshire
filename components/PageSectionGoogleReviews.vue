<template>
  <section
    :id="section.anchorId || undefined"
    class="section section--modules google-reviews"
    :class="sectionPaddingClasses"
  >
    <div class="wrapper">
      <div class="section-modules">
        <div class="section-module section-module--square google-reviews__badge">
          <GoogleReviewsBadge
            :rating="section.googleReviewsRating"
            :review-count="section.googleReviewsReviewCount"
            :source-url="section.googleReviewsUrl"
          />
        </div>

        <div class="section-module section-module--square google-reviews__copy">
          <p v-if="text" class="mono google-reviews__text">{{ text }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const props = defineProps({
  section: { type: Object, required: true },
})

const sectionPaddingClasses = useSectionPaddingClasses(() => props.section)

const text = computed(() => props.section?.googleReviewsText?.trim() || '')
</script>

<style scoped>
.google-reviews__badge,
.google-reviews__copy {
  align-items: center;
  justify-content: center;
}

@media (min-width: 900px) {
  .google-reviews__copy {
    border-left: 1px solid var(--border-colour);
  }
}

.google-reviews__text {
  margin: 0;
  max-width: 22rem;
  text-align: center;
  color: var(--color-text);
}
</style>
