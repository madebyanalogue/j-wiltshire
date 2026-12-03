<template>
  <article class="local-page">
    <section class="section local-page__hero">
      <div class="wrapper local-page__hero-inner">
        <p class="eyebrow">{{ eyebrow }}</p>
        <h1 class="h1">{{ page.headline }}</h1>
        <p class="local-page__intro">{{ page.intro }}</p>
        <div class="local-page__actions">
          <NuxtLink to="/#contact-form" class="button">Get a quote</NuxtLink>
          <a
            v-if="businessPhoneTel"
            class="button button--ghost"
            :href="`tel:${businessPhoneTel}`"
          >
            Call {{ businessPhoneDisplay }}
          </a>
        </div>
      </div>
    </section>

    <section class="section section--border">
      <div class="wrapper local-page__body">
        <p v-for="(paragraph, index) in page.body" :key="index">
          {{ paragraph }}
        </p>
      </div>
    </section>

    <section v-if="page.services?.length" class="section section--border">
      <div class="wrapper">
        <h2 class="h2">{{ page.type === 'service' ? 'Related services' : 'Services in this area' }}</h2>
        <ul class="local-page__list">
          <li v-for="service in page.services" :key="service.slug || service.title">
            <NuxtLink :to="`/services/${service.slug}`">{{ service.title }}</NuxtLink>
            <span v-if="service.description" class="local-page__muted"> — {{ service.description }}</span>
          </li>
        </ul>
      </div>
    </section>

    <section v-if="page.areas?.length" class="section section--border">
      <div class="wrapper">
        <h2 class="h2">{{ page.type === 'area' ? 'Nearby areas' : 'Areas we cover' }}</h2>
        <ul class="local-page__chips">
          <li v-for="area in page.areas" :key="area.slug || area.name || area">
            <NuxtLink
              v-if="area.slug && isPriorityAreaSlug(area.slug)"
              :to="`/areas/${area.slug}`"
            >
              {{ area.name }}
            </NuxtLink>
            <span v-else>{{ area.name || area }}</span>
          </li>
        </ul>
        <p class="local-page__muted local-page__back">
          <NuxtLink to="/#coverage">See the full coverage map</NuxtLink>
        </p>
      </div>
    </section>

    <section class="section section--border">
      <div class="wrapper local-page__cta">
        <h2 class="h2">Ready to talk through the job?</h2>
        <p>NPTC qualified, insured for up to £5 million, based in Fairburn.</p>
        <div class="local-page__actions">
          <NuxtLink to="/#contact-form" class="button">Send a message</NuxtLink>
          <NuxtLink to="/" class="button button--ghost">Back to home</NuxtLink>
        </div>
      </div>
    </section>
  </article>
</template>

<script setup>
import { isPriorityAreaSlug } from '~/utils/localPages'

const props = defineProps({
  page: { type: Object, required: true },
})

const {
  businessPhoneDisplay,
  businessPhoneTel,
} = useSiteSettings()

const eyebrow = computed(() => (
  props.page.type === 'service'
    ? 'Tree surgery services'
    : 'Local tree surgeon'
))
</script>

<style scoped>
.local-page__hero {
  padding-top: calc(var(--header-height) + var(--section-padding-sm));
}

.local-page__hero-inner {
  display: grid;
  gap: var(--gap-lg);
  max-width: 820px;
}

.local-page__intro,
.local-page__body {
  font-size: var(--text-body);
  line-height: var(--leading-body);
  max-width: 720px;
}

.local-page__body {
  display: grid;
  gap: 1rem;
}

.local-page__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.local-page__list {
  list-style: none;
  margin-top: 20px;
  display: grid;
  gap: 12px;
  max-width: 760px;
}

.local-page__chips {
  list-style: none;
  margin-top: 20px;
  display: flex;
  flex-wrap: wrap;
  gap: 10px 18px;
}

.local-page__muted {
  color: var(--color-muted);
}

.local-page__back {
  margin-top: 20px;
}

.local-page__cta {
  display: grid;
  gap: 16px;
  max-width: 640px;
}

.button--ghost {
  background: transparent;
  color: var(--color-text);
  border: 1px solid var(--border-colour);
}
</style>
