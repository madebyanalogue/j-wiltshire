<template>
  <header class="header">
    <div class="header__inner wrapper">
      <NuxtLink
        to="/"
        class="header__logo"
        aria-label="J Wiltshire Tree Care home"
        @click="onLogoClick"
      >
        <img
          v-if="headerLogoUrl"
          class="header__mark header__mark--image"
          :src="headerLogoUrl"
          alt=""
          width="40"
          height="40"
        >
        <span
          v-else
          class="header__mark"
          aria-hidden="true"
        />
        <span class="header__name">J Wiltshire <em>Tree Care</em></span>
      </NuxtLink>

      <nav class="header__nav" aria-label="Main">
        <ul>
          <li v-for="item in linkItems" :key="item._key || item.text">
            <a
              :href="getMenuItemUrl(item)"
              @click="onMenuClick($event, getMenuItemUrl(item))"
            >
              {{ item.text }}
            </a>
          </li>
          <li v-if="telephoneHref">
            <a class="header__phone" :href="telephoneHref">{{ telephoneDisplay }}</a>
          </li>
          <li v-for="item in buttonItems" :key="item._key || item.text">
            <a
              :href="getMenuItemUrl(item)"
              class="button"
              @click="onMenuClick($event, getMenuItemUrl(item))"
            >
              {{ item.text }}
            </a>
          </li>
        </ul>
      </nav>
    </div>
  </header>
</template>

<script setup>
const { mainMenu, headerLogoUrl, business } = useSiteSettings()
const { getMenuItemUrl, onMenuClick } = useMenuLinks()
const route = useRoute()

const items = computed(() => (mainMenu.value?.items || []).filter((item) => {
  if (item?.itemType === 'divider' || item?.itemType === 'spacer') return false
  const url = getMenuItemUrl(item)
  return !String(url || '').startsWith('tel:')
}))
const linkItems = computed(() => items.value.filter((item) => !item.isButton))
const buttonItems = computed(() => items.value.filter((item) => item.isButton))

const telephone = computed(() => business.value?.telephone?.trim() || '')
const telephoneHref = computed(() => {
  const digits = telephone.value.replace(/[^\d+]/g, '')
  return digits ? `tel:${digits}` : ''
})
const telephoneDisplay = computed(() => {
  const digits = telephone.value.replace(/\D/g, '')
  if (digits.length === 11 && digits.startsWith('07')) {
    return `${digits.slice(0, 5)} ${digits.slice(5)}`
  }
  return telephone.value
})

function onLogoClick(event) {
  if (route.path !== '/') return
  event.preventDefault()
  if (window.location.hash) {
    history.replaceState(null, '', '/')
  }
  window.scrollTo({ top: 0, behavior: 'smooth' })
}
</script>

<style scoped>
.header {
  position: fixed;
  inset: 0 0 auto;
  z-index: 20;
  background: color-mix(in srgb, var(--paper) 88%, transparent);
  backdrop-filter: blur(14px);
  border-bottom: 1px solid var(--border-colour);
}

.header__inner {
  min-height: var(--header-height);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
}

.header__logo {
  display: flex;
  align-items: center;
  gap: 10px;
  font-weight: 600;
}

.header__mark {
  width: 28px;
  height: 28px;
  border-radius: 8px;
  background:
    radial-gradient(circle at 50% 38%, var(--moss) 0 7px, transparent 8px),
    var(--canopy);
}

.header__mark--image {
  width: 40px;
  height: 40px;
  border-radius: 0;
  background: transparent;
  object-fit: contain;
}

.header__name em {
  font-family: var(--serif-font);
  font-style: italic;
  font-weight: 500;
}

.header__nav ul {
  display: flex;
  align-items: center;
  gap: 22px;
  list-style: none;
}

.header__phone {
  font-weight: 600;
  white-space: nowrap;
  color: var(--canopy);
}

@media (max-width: 700px) {
  .header__nav a:not(.button):not(.header__phone) {
    display: none;
  }
}
</style>
