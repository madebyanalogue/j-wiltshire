<template>
  <header
    class="header"
    :class="{
      'header--over-hero': overHero,
      'header--menu-open': menuOpen,
    }"
  >
    <div class="header__inner wrapper">
      <button
        type="button"
        class="header__toggle"
        :aria-expanded="menuOpen ? 'true' : 'false'"
        aria-controls="mobile-menu"
        :aria-label="menuOpen ? 'Close menu' : 'Open menu'"
        @click="toggleMenu"
      >
        <span class="header__toggle-bars" aria-hidden="true">
          <span />
          <span />
          <span />
        </span>
      </button>

      <NuxtLink
        to="/"
        class="header__logo"
        aria-label="J Wiltshire Tree Care home"
        @click="onLogoClick"
      >
        <SiteLogo class="header__mark" height="clamp(28px, 3vw, 38px)" />
      </NuxtLink>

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
          <span class="header__phone-text">{{ telephoneDisplay }}</span>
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

    <div
      id="mobile-menu"
      class="header__panel"
      :class="{ 'header__panel--open': menuOpen }"
      :aria-hidden="menuOpen ? 'false' : 'true'"
    >
      <nav class="header__panel-nav" aria-label="Mobile">
        <ul>
          <li v-for="item in linkItems" :key="`m-${item._key || item.text}`">
            <a
              :href="getMenuItemUrl(item)"
              @click="onMobileMenuClick($event, getMenuItemUrl(item))"
            >
              {{ item.text }}
            </a>
          </li>
        </ul>
      </nav>

      <div class="header__panel-actions">
        <a
          v-if="telephoneHref"
          class="header__panel-phone"
          :href="telephoneHref"
          @click="closeMenu"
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
        <a
          v-for="item in buttonItems"
          :key="`m-btn-${item._key || item.text}`"
          :href="getMenuItemUrl(item)"
          class="button"
          @click="onMobileMenuClick($event, getMenuItemUrl(item))"
        >
          {{ item.text }}
        </a>
        <a
          v-if="whatsappUrl"
          class="button button--whatsapp"
          :href="whatsappUrl"
          target="_blank"
          rel="noopener"
          @click="closeMenu"
        >
          WhatsApp
        </a>
      </div>
    </div>
  </header>
</template>

<script setup>
const { mainMenu, business, whatsappUrl } = useSiteSettings()
const { getMenuItemUrl, onMenuClick } = useMenuLinks()
const { overHero } = useHeroNav()
const route = useRoute()

const menuOpen = ref(false)
const MOBILE_BREAKPOINT = 1200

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

function setBodyScrollLock(locked) {
  if (!import.meta.client) return
  document.body.style.overflow = locked ? 'hidden' : ''
}

function closeMenu() {
  menuOpen.value = false
}

function toggleMenu() {
  menuOpen.value = !menuOpen.value
}

function onLogoClick(event) {
  closeMenu()
  if (route.path !== '/') return
  event.preventDefault()
  if (window.location.hash) {
    history.replaceState(null, '', '/')
  }
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

async function onMobileMenuClick(event, href) {
  closeMenu()
  await onMenuClick(event, href)
}

function onKeydown(event) {
  if (event.key === 'Escape' && menuOpen.value) closeMenu()
}

function onResize() {
  if (window.innerWidth >= MOBILE_BREAKPOINT && menuOpen.value) {
    closeMenu()
  }
}

watch(menuOpen, (open) => {
  setBodyScrollLock(open)
})

watch(() => route.fullPath, () => {
  closeMenu()
})

onMounted(() => {
  window.addEventListener('keydown', onKeydown)
  window.addEventListener('resize', onResize)
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKeydown)
  window.removeEventListener('resize', onResize)
  setBodyScrollLock(false)
})
</script>

<style scoped>
.header {
  position: fixed;
  inset: 0 0 auto;
  z-index: 100;
  color: var(--color-text);
  background: var(--color-white);
  border-bottom: 1px solid var(--border-colour);
  transition:
    color 180ms ease,
    background 180ms ease,
    border-color 180ms ease;
}

.header--over-hero {
  color: var(--color-text);
  background: var(--color-white);
  border-bottom-color: var(--border-colour);
}

.header--over-hero.header--menu-open {
  color: var(--color-text);
  background: var(--color-white);
  border-bottom-color: var(--border-colour);
}

.header__inner {
  position: relative;
  min-height: var(--header-height);
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  gap: 20px;
}

.header__toggle {
  display: none;
  width: 44px;
  height: 44px;
  margin: 0;
  margin-left: -11px;
  margin-right: 6px;
  padding: 0;
  border: 0;
  background: transparent;
  color: inherit;
  cursor: pointer;
  align-items: center;
  justify-content: center;
}

.header__nav--left {
  grid-column: 1;
  grid-row: 1;
  justify-self: start;
}

.header__logo {
  grid-column: 2;
  grid-row: 1;
  justify-self: center;
  display: flex;
  align-items: center;
}

.header__actions {
  grid-column: 3;
  grid-row: 1;
  justify-self: end;
  display: flex;
  align-items: center;
}

.header__toggle-bars {
  position: relative;
  display: block;
  width: 22px;
  height: 14px;
}

.header__toggle-bars span {
  position: absolute;
  left: 0;
  display: block;
  width: 100%;
  height: 1.5px;
  background: currentColor;
  transition:
    transform 200ms ease,
    opacity 160ms ease,
    top 200ms ease;
}

.header__toggle-bars span:nth-child(1) { top: 0; }
.header__toggle-bars span:nth-child(2) { top: 6px; }
.header__toggle-bars span:nth-child(3) { top: 12px; }

.header--menu-open .header__toggle-bars span:nth-child(1) {
  top: 6px;
  transform: rotate(45deg);
}

.header--menu-open .header__toggle-bars span:nth-child(2) {
  opacity: 0;
}

.header--menu-open .header__toggle-bars span:nth-child(3) {
  top: 6px;
  transform: rotate(-45deg);
}

.header__nav ul,
.header__actions {
  gap: clamp(16px, 1.75vw, 36px);
}

.header__nav ul {
  display: flex;
  flex-wrap: nowrap;
  align-items: center;
  list-style: none;
  white-space: nowrap;
}

.header__nav a {
  font-family: var(--nav-font);
  font-size: var(--nav-size);
  font-weight: var(--nav-weight);
  line-height: var(--nav-leading);
  letter-spacing: var(--nav-tracking);
  text-transform: var(--nav-transform);
  white-space: nowrap;
}

.header__actions {
  flex-wrap: nowrap;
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
  gap: 18px;
}

.header__actions .button {
  min-height: 0;
  padding: 0.7em 1.3em 0.6em;
}

.header__mark {
  height: clamp(28px, 3vw, 38px) !important;
  width: auto;
}

.header--over-hero .header__mark,
.header--over-hero.header--menu-open .header__mark {
  color: var(--color-text);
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

.header__panel {
  display: none;
}

@media (max-width: 1199px) {
  .header__inner {
    grid-template-columns: auto auto 1fr;
    gap: 12px;
  }

  .header__toggle {
    display: inline-flex;
    grid-column: 1;
    grid-row: 1;
  }

  .header__logo {
    grid-column: 2;
    grid-row: 1;
    justify-self: start;
  }

  .header__nav--left {
    display: none;
  }

  .header__actions {
    grid-column: 3;
    grid-row: 1;
    justify-self: end;
  }

  .header__ctas {
    display: none;
  }

  .header__panel {
    display: grid;
    gap: 28px;
    max-height: 0;
    overflow: hidden;
    opacity: 0;
    pointer-events: none;
    padding: 0 var(--wrapper-padding);
    border-bottom: 1px solid transparent;
    background: var(--color-white);
    transition:
      max-height 280ms ease,
      opacity 200ms ease,
      padding 280ms ease,
      border-color 200ms ease;
  }

  .header__panel--open {
    max-height: calc(100dvh - var(--header-height));
    overflow-y: auto;
    opacity: 1;
    pointer-events: auto;
    padding: 8px var(--wrapper-padding) 32px;
    border-bottom-color: var(--border-colour);
  }

  .header__panel-nav ul {
    display: grid;
    gap: 4px;
    list-style: none;
  }

  .header__panel-nav a {
    display: block;
    padding: 12px 0;
    font-family: var(--nav-font);
    font-size: 28px;
    font-weight: var(--nav-weight);
    line-height: 1.25;
    letter-spacing: var(--nav-tracking);
    text-transform: var(--nav-transform);
    color: var(--color-text);
  }

  .header__panel-actions {
    display: grid;
    gap: 12px;
    justify-items: start;
    padding-top: 8px;
  }

  .header__panel-phone {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 4px;
    font-family: var(--nav-font);
    font-size: var(--nav-size);
    font-weight: var(--nav-weight);
    line-height: var(--nav-leading);
    letter-spacing: var(--nav-tracking);
    color: var(--color-text);
  }

  .header__panel-actions .button {
    width: 100%;
    max-width: 280px;
  }
}

@media (max-width: 700px) {
  .header__phone-text {
    display: none;
  }
}
</style>
