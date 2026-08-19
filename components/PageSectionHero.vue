<template>
  <section :id="section.anchorId || undefined" class="section hero">
    <div class="wrapper hero__grid">
      <p v-if="section.heroEyebrow" class="eyebrow">{{ section.heroEyebrow }}</p>
      <div v-if="section.heroTitle?.length" class="h1">
        <SanityContent :blocks="section.heroTitle" />
      </div>
      <div v-if="section.heroDescription?.length" class="hero__copy">
        <SanityContent :blocks="section.heroDescription" />
      </div>
      <ul v-if="identifiers.length" class="hero__ids">
        <li v-for="item in identifiers" :key="item">{{ item }}</li>
      </ul>
      <div class="hero__actions">
        <a
          v-for="(link, index) in section.heroLinks || []"
          :key="link._key || link.linkTitle"
          :href="getPageOrUrlLinkUrl(link, whatsappUrl)"
          class="button"
          :class="{ 'button--ghost': index > 0 }"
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

const props = defineProps({
  section: { type: Object, required: true },
})

const { whatsappUrl } = useSiteSettings()
const { onMenuClick } = useMenuLinks()
const identifiers = computed(() => props.section?.heroIdentifiers || [])
</script>

<style scoped>
.hero__grid {
  display: grid;
  gap: 22px;
  max-width: 860px;
}

.hero__copy {
  font-size: 1.08rem;
  max-width: 62ch;
}

.hero__ids {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  list-style: none;
}

.hero__ids li {
  padding: 6px 12px;
  border-radius: 999px;
  border: 1px solid var(--border-colour);
  font-size: 0.82rem;
  font-weight: 600;
}

.hero__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}
</style>
