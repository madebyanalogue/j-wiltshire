<template>
  <footer class="footer">
    <div class="wrapper footer__grid">
      <div>
        <p class="eyebrow">{{ business?.name || siteTitle }}</p>
        <p class="h3 footer__legal-name">{{ business?.legalName }}</p>
        <address v-if="localityLine" class="footer__address">
          <span>{{ localityLine }}</span>
        </address>
        <p v-if="business?.companyNumber">Company number {{ business.companyNumber }}</p>
        <p v-if="businessPhoneTel">
          <a :href="`tel:${businessPhoneTel}`">{{ businessPhoneDisplay }}</a>
        </p>
        <p v-if="business?.email">
          <a :href="`mailto:${business.email}`">{{ business.email }}</a>
        </p>
      </div>

      <div>
        <p class="eyebrow">Services</p>
        <ul class="footer__list">
          <li v-for="service in serviceLinks" :key="service.slug || service.title">
            <NuxtLink v-if="service.slug" :to="`/services/${service.slug}`">
              {{ service.title }}
            </NuxtLink>
            <span v-else>{{ service.title }}</span>
          </li>
        </ul>
      </div>

      <div>
        <p class="eyebrow">Areas covered</p>
        <ul class="footer__list footer__list--areas">
          <li v-for="area in areaLinks" :key="area.slug || area.name">
            <NuxtLink
              v-if="area.slug && area.priority"
              :to="`/areas/${area.slug}`"
            >
              {{ area.name }}
            </NuxtLink>
            <span v-else>{{ area.name }}</span>
          </li>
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
import { COVERAGE_LOCATIONS, SERVICES } from '~/utils/coverageLocations'
import { isPriorityAreaSlug } from '~/utils/localPages'
import { slugify } from '~/utils/slugify'

const {
  siteTitle,
  business,
  footerLegal,
  footerMenu,
  businessPhoneDisplay,
  businessPhoneTel,
} = useSiteSettings()
const { getMenuItemUrl, onMenuClick } = useMenuLinks()

const serviceLinks = computed(() => {
  const fromBusiness = (business.value?.services || []).map((title) => {
    const match = SERVICES.find((service) => service.title === title)
    return {
      title,
      slug: match?.slug || slugify(title),
    }
  })
  return fromBusiness.length
    ? fromBusiness
    : SERVICES.map((service) => ({ title: service.title, slug: service.slug }))
})

const areaLinks = computed(() => {
  const names = business.value?.areasServed?.length
    ? business.value.areasServed
    : COVERAGE_LOCATIONS.map((location) => location.name)

  return names.map((name) => {
    const match = COVERAGE_LOCATIONS.find((location) => location.name === name)
    const slug = match?.slug || slugify(name)
    return {
      name,
      slug,
      priority: isPriorityAreaSlug(slug),
    }
  })
})

const footerItems = computed(() => (footerMenu.value?.items || []).filter((item) => item?.itemType === 'link'))
const localityLine = computed(() => [
  business.value?.address?.addressLocality,
  business.value?.address?.addressRegion,
].filter(Boolean).join(', '))
</script>

<style scoped>
.footer {
  padding: 72px 0 36px;
  background: var(--background-color);
  color: var(--color-text);
  border-top: 1px solid var(--border-colour);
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
  border-top: 1px solid var(--border-colour);
  font-size: var(--text-sm);
  color: var(--color-muted);
}

.footer__bottom nav {
  display: flex;
  flex-wrap: wrap;
  gap: 12px 18px;
}
</style>
