<template>
  <section :id="section.anchorId || 'services'" class="section">
    <div class="wrapper">
      <div class="services__intro">
        <div v-if="section.servicesTitle?.length" class="h2">
          <SanityContent :blocks="section.servicesTitle" />
        </div>
        <div v-if="section.servicesIntro?.length" class="subdued">
          <SanityContent :blocks="section.servicesIntro" />
        </div>
      </div>

      <ul class="grid-services">
        <li v-for="item in section.servicesItems || []" :key="item._key || item.title" class="service-card">
          <h3 class="h3">{{ item.title }}</h3>
          <p>{{ item.description }}</p>
        </li>
      </ul>
    </div>
  </section>
</template>

<script setup>
defineProps({
  section: { type: Object, required: true },
})
</script>

<style scoped>
.services__intro {
  display: grid;
  gap: 14px;
  max-width: 720px;
  margin-bottom: 36px;
}

.service-card {
  list-style: none;
  padding: 22px;
  border: 1px solid var(--border-colour);
  border-radius: 18px;
  background: color-mix(in srgb, var(--cream) 55%, var(--paper));
}

.service-card p {
  margin-top: 8px;
}
</style>
