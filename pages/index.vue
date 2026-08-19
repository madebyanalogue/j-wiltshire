<template>
  <div class="page-root">
    <div v-if="showLoading" class="wrapper page-loading">Loading...</div>
    <div v-else-if="error" class="wrapper page-loading">Error: {{ error.message }}</div>
    <PageContent v-else-if="page" :page="page" />
  </div>
</template>

<script setup>
const pageTitle = useState('pageTitle', () => '')
const { data: page, pending, error } = useHomePage()
const showLoading = computed(() => pending.value && !page.value)

watchEffect(() => {
  pageTitle.value = page.value?.title || ''
})

usePageColor(page)
usePageSeo(page)
</script>
