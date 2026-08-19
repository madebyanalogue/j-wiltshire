<template>
  <section v-if="items.length" :id="section.anchorId || undefined" class="section">
    <div class="wrapper testimonials">
      <blockquote v-for="item in items" :key="item._key || item.cite">
        <p>{{ item.quote }}</p>
        <cite v-if="item.cite">{{ item.cite }}</cite>
      </blockquote>
    </div>
  </section>
</template>

<script setup>
const props = defineProps({
  section: { type: Object, required: true },
})

const items = computed(() => props.section?.testimonialItems || [])
</script>

<style scoped>
.testimonials {
  display: grid;
  gap: 20px;
}

@media (min-width: 800px) {
  .testimonials {
    grid-template-columns: repeat(2, 1fr);
  }
}

blockquote {
  padding: 24px;
  border-radius: 18px;
  background: var(--cream);
}

cite {
  display: block;
  margin-top: 12px;
  font-style: normal;
  font-weight: 600;
}
</style>
