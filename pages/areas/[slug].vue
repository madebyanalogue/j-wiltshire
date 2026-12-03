<template>
  <div class="page-root">
    <LocalLandingPage v-if="page" :page="page" />
  </div>
</template>

<script setup>
import { getAreaLandingPage, isPriorityAreaSlug } from '~/utils/localPages'
import { slugify } from '~/utils/slugify'

definePageMeta({
  validate(route) {
    return isPriorityAreaSlug(slugify(route.params.slug))
  },
})

const route = useRoute()
const page = computed(() => getAreaLandingPage(slugify(route.params.slug)))

useLandingPageSeo(page)
</script>
