<template>
  <footer
    class="footer"
    :style="{
      background: `var(--${footerBackgroundColor})`,
      color: `var(--${footerTextColor})`,
    }"
  >
    <div class="wrapper footer__grid">
      <div>
        <p class="eyebrow">{{ business?.name || siteTitle }}</p>
        <p class="h3 footer__legal-name">{{ business?.legalName }}</p>
        <address class="footer__address">
          <span v-if="business?.address?.streetAddress">{{ business.address.streetAddress }}</span>
          <span>{{ localityLine }}</span>
          <span v-if="business?.address?.postalCode">{{ business.address.postalCode }}</span>
        </address>
        <p v-if="business?.companyNumber">Company number {{ business.companyNumber }}</p>
        <p v-if="business?.telephone">
          <a :href="`tel:${business.telephone}`">{{ business.telephone }}</a>
        </p>
        <p v-if="business?.email">
          <a :href="`mailto:${business.email}`">{{ business.email }}</a>
        </p>
      </div>

      <div>
        <p class="eyebrow">Services</p>
        <ul class="footer__list">
          <li v-for="service in services" :key="service">{{ service }}</li>
        </ul>
      </div>

      <div>
        <p class="eyebrow">Areas covered</p>
        <ul class="footer__list footer__list--areas">
          <li v-for="area in areas" :key="area">{{ area }}</li>
        </ul>
      </div>
    </div>

    <div class="wrapper footer__bottom">
      <SanityContent v-if="footerLegal.length" :blocks="footerLegal" />
      <nav v-if="footerItems.length" aria-label="Footer">
        <a
          v-for="item in footerItems"
          :key="item._key || item.text"
          :href="getMenuItemUrl(item)"
          @click="onMenuClick($event, getMenuItemUrl(item))"
        >
          {{ item.text }}
        </a>
      </nav>
    </div>
  </footer>
</template>

<script setup>
const {
  siteTitle,
  business,
  footerLegal,
  footerMenu,
  footerBackgroundColor,
  footerTextColor,
} = useSiteSettings()
const { getMenuItemUrl, onMenuClick } = useMenuLinks()

const services = computed(() => business.value?.services || [])
const areas = computed(() => business.value?.areasServed || [])
const footerItems = computed(() => (footerMenu.value?.items || []).filter((item) => item?.itemType === 'link'))
const localityLine = computed(() => [
  business.value?.address?.addressLocality,
  business.value?.address?.addressRegion,
].filter(Boolean).join(', '))
</script>

<style scoped>
.footer {
  padding: 72px 0 36px;
}

.footer__grid {
  display: grid;
  gap: 36px;
}

@media (min-width: 900px) {
  .footer__grid {
    grid-template-columns: 1.1fr 0.8fr 1.4fr;
  }
}

.footer__legal-name {
  margin: 10px 0 16px;
}

.footer__address {
  font-style: normal;
  display: grid;
  gap: 4px;
  margin-bottom: 12px;
}

.footer__list {
  list-style: none;
  margin-top: 12px;
  display: grid;
  gap: 6px;
}

.footer__list--areas {
  grid-template-columns: 1fr 1fr;
}

.footer__bottom {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 16px;
  margin-top: 48px;
  padding-top: 24px;
  border-top: 1px solid color-mix(in srgb, currentColor 18%, transparent);
  font-size: 0.88rem;
  opacity: 0.86;
}

.footer__bottom nav {
  display: flex;
  gap: 16px;
}
</style>
