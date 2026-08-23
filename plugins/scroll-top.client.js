export default defineNuxtPlugin(() => {
  if (!import.meta.client) return

  history.scrollRestoration = 'manual'

  const navigation = performance.getEntriesByType?.('navigation')?.[0]
  const isReload = navigation?.type === 'reload'

  if (isReload) {
    if (window.location.hash) {
      history.replaceState(null, '', `${window.location.pathname}${window.location.search}`)
    }
    window.scrollTo(0, 0)
  }
})
