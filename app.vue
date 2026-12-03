<template>
  <div id="app">
    <Header />
    <main>
      <NuxtPage />
    </main>
    <Footer />
    <WhatsAppButton />
  </div>
</template>

<script setup>
const {
  seoTitle,
  seoDescription,
  facebookShareImage,
  faviconUrl,
  faviconType,
  googleTagManagerId,
} = useSiteSettings()

const pageTitle = useState('pageTitle', () => '')
const pageSeoTitle = useState('pageSeoTitle', () => '')
const pageSeoDescription = useState('pageSeoDescription', () => '')
const pageSeoImage = useState('pageSeoImage', () => '')
const pageCanonicalPath = useState('pageCanonicalPath', () => '')
const pageRobots = useState('pageRobots', () => '')

const canonicalUrl = useCanonicalUrl(pageCanonicalPath)
useSiteJsonLd()

const fullTitle = computed(() => pageSeoTitle.value || seoTitle.value || 'J Wiltshire Tree Care')

const activeDescription = computed(() => pageSeoDescription.value || seoDescription.value)
const activeShareImage = computed(() => pageSeoImage.value || facebookShareImage.value)

useHead(() => {
  const gtmId = googleTagManagerId.value
  if (!gtmId || !/^GTM-[A-Z0-9]+$/i.test(gtmId)) return {}
  const gtmScript = `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${gtmId}');`
  return {
    script: [{ key: 'gtm', type: 'text/javascript', innerHTML: gtmScript }],
    noscript: [{
      key: 'gtm-noscript',
      tagPosition: 'bodyOpen',
      innerHTML: `<iframe src="https://www.googletagmanager.com/ns.html?id=${gtmId}" height="0" width="0" style="display:none;visibility:hidden"></iframe>`,
    }],
  }
})

useHead(() => {
  const meta = []
  const link = []
  const docTitle = fullTitle.value

  if (activeDescription.value) meta.push({ name: 'description', content: activeDescription.value })
  if (pageRobots.value) meta.push({ name: 'robots', content: pageRobots.value })

  meta.push(
    { property: 'og:title', content: docTitle },
    { property: 'og:type', content: 'website' },
    { property: 'og:site_name', content: seoTitle.value || 'J Wiltshire Tree Care' },
    { property: 'og:locale', content: 'en_GB' },
  )

  if (canonicalUrl.value) {
    meta.push({ property: 'og:url', content: canonicalUrl.value })
    link.push({ key: 'canonical', rel: 'canonical', href: canonicalUrl.value })
  }

  if (activeDescription.value) meta.push({ property: 'og:description', content: activeDescription.value })
  if (activeShareImage.value) {
    meta.push(
      { property: 'og:image', content: activeShareImage.value },
      { property: 'og:image:width', content: '1200' },
      { property: 'og:image:height', content: '630' },
    )
  }

  meta.push(
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:title', content: docTitle },
  )
  if (activeDescription.value) meta.push({ name: 'twitter:description', content: activeDescription.value })
  if (activeShareImage.value) meta.push({ name: 'twitter:image', content: activeShareImage.value })

  return { title: docTitle, meta, link }
})

useHead(() => {
  if (!faviconUrl.value) return {}
  return {
    link: [{
      key: 'favicon',
      rel: 'icon',
      type: faviconType.value,
      href: faviconUrl.value,
    }],
  }
})

useHead(() => ({
  htmlAttrs: { lang: 'en-GB' },
}))
</script>
