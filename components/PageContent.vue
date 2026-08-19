<template>
  <div class="page-content">
    <div v-if="hasRichText" class="wrapper section">
      <h1 class="h2">{{ page.title }}</h1>
      <SanityContent :blocks="page.richText" />
    </div>
    <PageSections :sections="sections" />
  </div>
</template>

<script setup>
const props = defineProps({
  page: {
    type: Object,
    required: true,
  },
})

const pageTitle = useState('pageTitle', () => '')
watchEffect(() => {
  pageTitle.value = props.page?.title || ''
})

const hasRichText = computed(() => (props.page?.richText?.length ?? 0) > 0)
const sections = computed(() => (props.page?.sections || []).filter(Boolean))
</script>
