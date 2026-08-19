<template>
  <header class="header">
    <div class="header__inner wrapper">
      <NuxtLink to="/" class="header__logo" aria-label="J Wiltshire Tree Care home">
        <span class="header__mark" aria-hidden="true" />
        <span class="header__name">J Wiltshire <em>Tree Care</em></span>
      </NuxtLink>

      <nav v-if="items.length" class="header__nav" aria-label="Main">
        <ul>
          <li v-for="item in items" :key="item._key || item.text">
            <a
              :href="getMenuItemUrl(item)"
              :class="{ button: item.isButton }"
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
const { mainMenu } = useSiteSettings()
const { getMenuItemUrl, onMenuClick } = useMenuLinks()

const items = computed(() => (mainMenu.value?.items || []).filter((item) => item?.itemType !== 'divider' && item?.itemType !== 'spacer'))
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

@media (max-width: 700px) {
  .header__nav a:not(.button) {
    display: none;
  }
}
</style>
