<template>
  <section
    :id="section.anchorId || undefined"
    class="section cta"
    :style="{
      background: `var(--${section.ctaBackgroundColor || 'canopy'})`,
      color: `var(--${section.ctaTextColor || 'cream'})`,
    }"
  >
    <div class="wrapper cta__inner">
      <div v-if="section.ctaTitle?.length" class="h2">
        <SanityContent :blocks="section.ctaTitle" />
      </div>
      <div v-if="section.ctaDescription?.length">
        <SanityContent :blocks="section.ctaDescription" />
      </div>
      <div class="cta__actions">
        <a
          v-for="link in section.ctaLinks || []"
          :key="link._key || link.linkTitle"
          :href="getPageOrUrlLinkUrl(link, whatsappUrl)"
          class="button button--on-dark"
          @click="onMenuClick($event, getPageOrUrlLinkUrl(link, whatsappUrl))"
        >
          {{ link.linkTitle }}
        </a>
      </div>
    </div>
  </section>
</template>

<script setup>
import { getPageOrUrlLinkUrl } from '~/utils/link'

defineProps({
  section: { type: Object, required: true },
})

const { whatsappUrl } = useSiteSettings()
const { onMenuClick } = useMenuLinks()
</script>

<style scoped>
.cta__inner {
  display: grid;
  gap: 16px;
  max-width: 720px;
}

.cta__actions {
  display: flex;
  gap: 12px;
}

.button--on-dark {
  background: var(--cream);
  color: var(--canopy);
  border-color: var(--cream);
}
</style>
