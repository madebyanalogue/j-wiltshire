<template>
  <a
    v-if="whatsappEnabled && whatsappUrl"
    class="whatsapp"
    :href="whatsappUrl"
    target="_blank"
    rel="noopener"
    aria-label="WhatsApp"
  >
    WhatsApp
  </a>
</template>

<script setup>
const { whatsappEnabled, whatsappUrl } = useSiteSettings()
</script>

<style scoped>
.whatsapp {
  position: fixed;
  right: 18px;
  bottom: 18px;
  z-index: 30;
  padding: 12px 16px;
  border-radius: 999px;
  background: #25d366;
  color: #fff;
  font-weight: 600;
}
</style>
