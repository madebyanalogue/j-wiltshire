<template>
  <footer class="footer">
    <div class="wrapper">
      <div class="footer__inner">
        <div class="footer__legal">
          <SanityContent v-if="footerLegal.length" :blocks="footerLegal" />
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup>
const { footerLegal } = useSiteSettings()
</script>

<style scoped>
.footer {
  background: var(--color-forest);
  color: rgb(255 255 255 / 70%);
  border-top: 0;
}

.footer__inner {
  padding: 34px var(--section-module-padding);
}

.footer__legal {
  font-family: var(--font-mono);
  font-size: var(--text-sm);
  line-height: 1.5;
}

.footer__legal :deep(p) {
  margin: 0;
  color: inherit;
}
</style>
