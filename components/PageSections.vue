<template>
  <template v-for="(section, index) in resolvedSections" :key="section._id || index">
    <div class="page-section" :class="{ 'section--border': section.borderTop }">
      <PageSectionHero v-if="section.sectionType === 'hero'" :section="section" />
      <PageSectionServices v-else-if="section.sectionType === 'services'" :section="section" />
      <PageSectionTextAndImage v-else-if="section.sectionType === 'textAndImage'" :section="section" />
      <PageSectionGallery v-else-if="section.sectionType === 'gallery'" :section="section" />
      <PageSectionCoverageMap v-else-if="section.sectionType === 'coverageMap'" :section="section" />
      <PageSectionTestimonial v-else-if="section.sectionType === 'testimonial'" :section="section" />
      <PageSectionCta v-else-if="section.sectionType === 'cta'" :section="section" />
      <PageSectionContactForm v-else-if="section.sectionType === 'contactForm'" :section="section" />
    </div>
  </template>
</template>

<script setup>
const props = defineProps({
  sections: {
    type: Array,
    default: () => [],
  },
})

const resolvedSections = computed(() => (props.sections || []).filter(Boolean))
</script>
