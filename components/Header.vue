<template>
  <header class="header" :class="{ 'header--over-hero': overHero }">
    <div class="header__inner wrapper">
      <nav class="header__nav header__nav--left" aria-label="Main">
        <ul>
          <li v-for="item in linkItems" :key="item._key || item.text">
            <a
              :href="getMenuItemUrl(item)"
              @click="onMenuClick($event, getMenuItemUrl(item))"
            >
              {{ item.text }}
            </a>
          </li>
        </ul>
      </nav>

      <NuxtLink
        to="/"
        class="header__logo"
        aria-label="J Wiltshire Tree Care home"
        @click="onLogoClick"
      >
        <SiteLogo class="header__mark" :height="38" />
      </NuxtLink>

      <div class="header__actions">
        <a
          v-if="telephoneHref"
          class="header__phone"
          :href="telephoneHref"
        >
          <svg
            class="header__phone-icon"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path d="M6.62 10.79a15.05 15.05 0 006.59 6.59l2.2-2.2a1 1 0 011.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 011 1V20a1 1 0 01-1 1C10.07 21 3 13.93 3 5a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.46.57 3.58a1 1 0 01-.25 1.01l-2.2 2.2z" />
          </svg>
          {{ telephoneDisplay }}
        </a>
        <div class="header__ctas">
          <a
            v-for="item in buttonItems"
            :key="item._key || item.text"
            :href="getMenuItemUrl(item)"
            class="button"
            @click="onMenuClick($event, getMenuItemUrl(item))"
          >
            {{ item.text }}
          </a>
          <a
            v-if="whatsappUrl"
            class="button button--whatsapp"
            :href="whatsappUrl"
            target="_blank"
            rel="noopener"
          >
            WhatsApp
          </a>
        </div>
      </div>
    </div>
  </header>
</template>

<script setup>
const { mainMenu, business, whatsappUrl } = useSiteSettings()
const { getMenuItemUrl, onMenuClick } = useMenuLinks()
const { overHero } = useHeroNav()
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
  color: var(--color-text);
  background: color-mix(in srgb, var(--color-white) 92%, transparent);
  backdrop-filter: blur(14px);
  border-bottom: 1px solid var(--border-colour);
  transition:
    color 180ms ease,
    background 180ms ease,
    border-color 180ms ease,
    backdrop-filter 180ms ease;
}

.header--over-hero {
  color: var(--color-white);
  background: transparent;
  backdrop-filter: none;
  border-bottom-color: transparent;
}

.header__inner {
  position: relative;
  min-height: var(--header-height);
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  gap: 20px;
}

.header__nav--left {
  justify-self: start;
}

.header__nav ul,
.header__actions {
  gap: 36px;
}

.header__nav ul {
  display: flex;
  align-items: center;
  list-style: none;
}

.header__nav a {
  font-family: var(--nav-font);
  font-size: var(--nav-size);
  font-weight: var(--nav-weight);
  line-height: var(--nav-leading);
  letter-spacing: var(--nav-tracking);
  text-transform: var(--nav-transform);
}

.header__phone {
  font-family: var(--nav-font);
  font-size: var(--nav-size);
  font-weight: var(--nav-weight);
  line-height: var(--nav-leading);
  letter-spacing: var(--nav-tracking);
}

.header__ctas {
  display: flex;
  align-items: center;
  gap: 12px;
}

.header__actions .button {
  min-height: var(--button-height);
  padding: var(--button-padding-top) 24px 0;
}

.header__logo {
  justify-self: center;
  display: flex;
  align-items: center;
}

.header__mark {
  height: 38px;
  width: auto;
}

.header--over-hero .header__mark {
  color: var(--color-white);
}

.header__actions {
  justify-self: end;
  display: flex;
  align-items: center;
}

.header__phone {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  white-space: nowrap;
}

.header__phone-icon {
  width: 18px;
  height: 18px;
  flex-shrink: 0;
  fill: currentColor;
}


@media (max-width: 700px) {
  .header__inner {
    grid-template-columns: 1fr auto;
  }

  .header__nav--left {
    display: none;
  }

  .header__logo {
    position: absolute;
    left: 50%;
    transform: translateX(-50%);
  }

  .header__mark {
    height: 28px;
  }

  .header__actions {
    grid-column: 2;
  }
}
</style>
