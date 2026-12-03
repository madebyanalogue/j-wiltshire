<template>
  <span
    class="site-logo"
    :style="sizeStyle"
    aria-hidden="true"
  >
    <slot>
      <span
        v-if="resolvedMarkup"
        class="site-logo__svg"
        v-html="resolvedMarkup"
      />
    </slot>
  </span>
</template>

<script setup>
import { DEFAULT_LOGO_SVG, normalizeLogoSvg } from '~/utils/siteLogo'

const props = defineProps({
  svg: {
    type: String,
    default: '',
  },
  height: {
    type: [Number, String],
    default: 38,
  },
  width: {
    type: [Number, String],
    default: '',
  },
})

const { siteLogoSvg } = useSiteSettings()

const resolvedMarkup = computed(() => {
  const source = props.svg?.trim() || siteLogoSvg.value || DEFAULT_LOGO_SVG
  return normalizeLogoSvg(source)
})

function toCssLength(value) {
  return typeof value === 'number' ? `${value}px` : value
}

const sizeStyle = computed(() => ({
  height: toCssLength(props.height),
  width: props.width ? toCssLength(props.width) : 'auto',
}))
</script>

<style scoped>
.site-logo {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  color: inherit;
}

.site-logo__svg,
.site-logo :deep(svg) {
  display: block;
  width: 100%;
  height: 100%;
}

.site-logo :deep(svg),
.site-logo :deep(svg *) {
  fill: currentColor;
}

.site-logo :deep(svg [fill="none"]) {
  fill: none;
}

.site-logo :deep(svg [stroke]:not([stroke="none"])) {
  stroke: currentColor;
}
</style>
