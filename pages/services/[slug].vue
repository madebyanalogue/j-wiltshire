<template>
  <div class="page-root">
    <LocalLandingPage v-if="page" :page="page" />
  </div>
</template>

<script setup>
import { getServiceLandingPage } from '~/utils/localPages'
import { slugify } from '~/utils/slugify'

definePageMeta({
  validate(route) {
    return Boolean(getServiceLandingPage(slugify(route.params.slug)))
  },
})

const route = useRoute()
const page = computed(() => getServiceLandingPage(slugify(route.params.slug)))

useLandingPageSeo(page)
</script>
