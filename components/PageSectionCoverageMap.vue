<template>
  <section :id="section.anchorId || 'coverage'" class="section">
    <div class="wrapper coverage">
      <div class="coverage__intro">
        <div v-if="section.coverageTitle?.length" class="h2">
          <SanityContent :blocks="section.coverageTitle" />
        </div>
        <div v-if="section.coverageIntro?.length" class="subdued">
          <SanityContent :blocks="section.coverageIntro" />
        </div>
      </div>

      <div ref="mapEl" class="coverage__map" role="img" :aria-label="mapLabel" />

      <ul class="coverage__areas">
        <li v-for="location in locations" :key="location.name">{{ location.name }}</li>
      </ul>
    </div>
  </section>
</template>

<script setup>
import { paddedHull, toLatLngPoints } from '~/utils/coverageMap'
import { COVERAGE_LOCATIONS } from '~/utils/coverageLocations'

const props = defineProps({
  section: { type: Object, required: true },
})

const mapEl = ref(null)
let map

const locations = computed(() => {
  const source = props.section?.coverageLocations?.length
    ? props.section.coverageLocations
    : COVERAGE_LOCATIONS
  return source
})

const points = computed(() => toLatLngPoints(locations.value))
const mapLabel = computed(() => `Map of tree surgery coverage including ${locations.value.map((item) => item.name).join(', ')}`)

onMounted(async () => {
  await nextTick()
  if (!import.meta.client || !mapEl.value || !points.value.length) return

  const leaflet = await import('leaflet')
  const L = leaflet.default || leaflet

  map = L.map(mapEl.value, {
    scrollWheelZoom: false,
    attributionControl: true,
  })

  L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
    attribution: '&copy; OpenStreetMap &copy; CARTO',
  }).addTo(map)

  const hull = paddedHull(points.value, Number(props.section?.coverageOutlinePadding) || 0.12)
  if (hull.length >= 3) {
    const polygon = L.polygon(hull.map((point) => [point.lat, point.lng]), {
      color: '#173528',
      weight: 2,
      fillColor: '#2f6b45',
      fillOpacity: 0.18,
    }).addTo(map)
    map.fitBounds(polygon.getBounds(), { padding: [28, 28] })
  }

  points.value.forEach((point) => {
    L.circleMarker([point.lat, point.lng], {
      radius: 5,
      color: '#173528',
      weight: 1,
      fillColor: '#efe8d8',
      fillOpacity: 1,
    })
      .bindTooltip(point.name, { direction: 'top' })
      .addTo(map)
  })
})

onBeforeUnmount(() => {
  map?.remove()
})
</script>

<style scoped>
.coverage {
  display: grid;
  gap: 28px;
}

.coverage__intro {
  display: grid;
  gap: 12px;
  max-width: 720px;
}

.coverage__map {
  position: relative;
  z-index: 0;
  isolation: isolate;
  height: min(68vh, 620px);
  min-height: 360px;
  border-radius: 24px;
  overflow: hidden;
  border: 1px solid var(--border-colour);
}

.coverage__map--fallback {
  background: var(--cream);
}

.coverage__areas {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  list-style: none;
}

.coverage__areas li {
  padding: 6px 12px;
  border-radius: 999px;
  background: var(--cream);
  font-size: 0.88rem;
}

:deep(.leaflet-container) {
  height: 100%;
  font-family: var(--body-font);
}
</style>
