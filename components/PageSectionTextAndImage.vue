<template>
  <section :id="section.anchorId || undefined" class="section">
    <div class="wrapper text-image" :class="{ 'text-image--reverse': section.textAndImageReverseOrder }">
      <div class="text-image__media">
        <img
          v-if="imageUrl"
          :src="imageUrl"
          :alt="section.textAndImageImage?.alt || ''"
        >
        <div v-else class="text-image__placeholder" />
      </div>
      <div class="text-image__copy">
        <div v-if="section.textAndImageTitle?.length" class="h2">
          <SanityContent :blocks="section.textAndImageTitle" />
        </div>
        <div v-if="section.textAndImageDescription?.length">
          <SanityContent :blocks="section.textAndImageDescription" />
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { resolveSanityAssetUrl } from '~/utils/sanity'

const props = defineProps({
  section: { type: Object, required: true },
})

const imageUrl = computed(() => resolveSanityAssetUrl(props.section?.textAndImageImage?.asset) || '')
</script>

<style scoped>
.text-image {
  display: grid;
  gap: 32px;
  align-items: center;
}

@media (min-width: 900px) {
  .text-image {
    grid-template-columns: 1fr 1fr;
  }

  .text-image--reverse .text-image__copy {
    order: -1;
  }
}

.text-image__copy {
  display: grid;
  gap: 16px;
}

.text-image__placeholder,
.text-image__media img {
  width: 100%;
  min-height: 280px;
  border-radius: 24px;
  object-fit: cover;
  background: transparent;
}

.text-image__placeholder {
  background:
    linear-gradient(160deg, var(--leaf), var(--canopy) 55%, var(--bark));
}
</style>
