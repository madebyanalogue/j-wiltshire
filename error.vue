<template>
  <div class="wrapper page-error">
    <h1 class="h2">{{ statusCode === 404 ? '404' : 'Something went wrong' }}</h1>
    <p class="h6 subdued">{{ statusCode === 404 ? 'Page not found' : message }}</p>
    <NuxtLink to="/" class="button">Back to home</NuxtLink>
  </div>
</template>

<script setup>
const error = useError()
const pageTitle = useState('pageTitle', () => '')
const pageRobots = useState('pageRobots', () => '')
const statusCode = computed(() => error.value?.statusCode || 500)
const message = computed(() => error.value?.message || 'An unexpected error occurred')

pageTitle.value = statusCode.value === 404 ? '404' : 'Error'
pageRobots.value = 'noindex, nofollow'
</script>
