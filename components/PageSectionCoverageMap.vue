<template>
  <section
    :id="section.anchorId || undefined"
    class="section section--modules coverage-section"
    :class="[
      sectionPaddingClasses,
      { 'coverage-section--has-bg': Boolean(backgroundSrc) },
    ]"
  >
    <div
      v-if="backgroundSrc"
      class="coverage-section__bg"
      aria-hidden="true"
      :style="{ backgroundImage: `url(${backgroundSrc})` }"
    />

    <div class="wrapper">
      <div class="section-modules coverage">
        <div class="section-module section-module--square coverage__copy">
          <div class="coverage__intro">
            <p v-if="eyebrow" class="h5 coverage__label">{{ eyebrow }}</p>
            <div v-if="section.coverageTitle?.length" class="h2">
              <SanityContent :blocks="section.coverageTitle" />
            </div>
            <div v-if="section.coverageIntro?.length" class="coverage__description">
              <SanityContent :blocks="section.coverageIntro" />
            </div>
            <div class="coverage__actions">
              <a class="button" href="#contact-form">Get a quote</a>
            </div>
          </div>
        </div>

        <div class="section-module section-module--square coverage__map-shell">
          <div ref="mapEl" class="coverage__map" role="img" :aria-label="mapLabel" />
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { paddedHull, toLatLngPoints } from '~/utils/coverageMap'
import { CONTEXT_CITIES, COVERAGE_LOCATIONS } from '~/utils/coverageLocations'
import { resolveSanityAssetUrl } from '~/utils/sanity'
import { slugify } from '~/utils/slugify'

const props = defineProps({
  section: { type: Object, required: true },
})

const sectionPaddingClasses = useSectionPaddingClasses(() => props.section)

const eyebrow = computed(() => props.section?.coverageEyebrow?.trim() || '')

const backgroundSrc = computed(() => (
  resolveSanityAssetUrl(props.section?.coverageBackgroundImage?.asset) || ''
))

const mapEl = ref(null)
let map

const locations = computed(() => {
  const source = props.section?.coverageLocations?.length
    ? props.section.coverageLocations
    : COVERAGE_LOCATIONS
  return source.map((location) => ({
    ...location,
    slug: location.slug || slugify(location.name),
  }))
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
    attributionControl: false,
    zoomSnap: 0.5,
    zoomDelta: 0.5,
  })

  map.createPane('cityLabels')
  map.getPane('cityLabels').style.zIndex = 620
  map.getPane('cityLabels').style.pointerEvents = 'none'

  L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}', {
    attribution: '',
    maxZoom: 16,
  }).addTo(map)

  const cityLabels = CONTEXT_CITIES.filter((city) => (
    Number.isFinite(Number(city.latitude)) && Number.isFinite(Number(city.longitude))
  ))

  const fitMapToBounds = (bounds) => {
    map.fitBounds(bounds, { padding: [40, 40] })
  }

  const hull = paddedHull(points.value, Number(props.section?.coverageOutlinePadding) || 0.12)
  let mapBounds
  if (hull.length >= 3) {
    const polygon = L.polygon(hull.map((point) => [point.lat, point.lng]), {
      color: '#2c362c',
      weight: 2,
      fillColor: '#2c362c',
      fillOpacity: 0.12,
    }).addTo(map)
    mapBounds = polygon.getBounds()
    cityLabels.forEach((city) => {
      mapBounds.extend([city.latitude, city.longitude])
    })
    fitMapToBounds(mapBounds)
  }

  cityLabels.forEach((city) => {
    L.marker([city.latitude, city.longitude], {
      pane: 'cityLabels',
      interactive: false,
      keyboard: false,
      icon: L.divIcon({
        className: `coverage-city-label coverage-city-label--${city.rank || 'secondary'}`,
        html: `<span>${city.name}</span>`,
        iconSize: [168, 36],
        iconAnchor: [84, 18],
      }),
    }).addTo(map)
  })

  points.value.forEach((point) => {
    L.circleMarker([point.lat, point.lng], {
      radius: 5,
      color: '#2c362c',
      weight: 1,
      fillColor: '#ffffff',
      fillOpacity: 1,
    })
      .bindTooltip(point.name, {
        direction: 'top',
        offset: [0, -6],
        opacity: 1,
        className: 'coverage-map-tooltip',
      })
      .addTo(map)
  })

  setTimeout(() => {
    map?.invalidateSize()
    if (mapBounds) fitMapToBounds(mapBounds)
  }, 100)
})

onBeforeUnmount(() => {
  map?.remove()
})
</script>

<style scoped>
.coverage-section {
  position: relative;
  isolation: isolate;
}

.coverage-section__bg {
  position: absolute;
  inset: 0;
  z-index: 0;
  background-position: center;
  background-size: cover;
  background-repeat: no-repeat;
}

.coverage-section > .wrapper {
  position: relative;
  z-index: 1;
}

.coverage {
  background: transparent;
  border: 0;
}

.coverage__copy {
  justify-content: center;
  align-items: center;
  overflow: auto;
  padding: 0;
}

@media (max-width: 1199px) {
  .coverage__copy {
    padding-top: 48px;
    padding-bottom: 48px;
  }
}

/* Nested card treatment from 1200px up */
@media (min-width: 1200px) {
  .coverage {
    background: white;
    border: 1px solid #ddd;
  }

  .coverage-section--has-bg .coverage {
    border: 0;
  }

  .coverage__copy {
    padding: min(6vw, 60px);
  }
}

.coverage__intro {
  display: grid;
  gap: 20px;
  max-width: 25rem;
}

.coverage__label {
  margin: 0;
}

.coverage__description {
  max-width: 34rem;
  color: var(--color-muted);
}

.coverage__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 30px;
  align-items: center;
  margin-top: 30px;
}

.coverage__map-shell {
  position: relative;
  gap: 0;
  padding: 0;
  overflow: hidden;
  min-height: min(70vw, 28rem);
}

@media (min-width: 1200px) {
  .coverage__map-shell {
    min-height: 0;
  }
}

.coverage__map {
  position: absolute;
  inset: 0;
  z-index: 0;
  isolation: isolate;
  width: 100%;
  height: 100%;
}

:deep(.leaflet-container) {
  width: 100%;
  height: 100%;
  background: transparent;
  font: inherit;
}

:deep(.leaflet-control-attribution),
:deep(.leaflet-bottom),
:deep(.leaflet-right) {
  display: none !important;
}

:deep(.leaflet-tooltip.coverage-map-tooltip) {
  padding: 6px 8px;
  border: 0 !important;
  border-radius: 3px;
  background: var(--color-earth);
  color: var(--color-paper);
  box-shadow: none;
  outline: 0;
  font-size: var(--text-xs);
  line-height: 1.2;
}

:deep(.leaflet-tooltip.coverage-map-tooltip::before) {
  border: none;
  border-top-color: var(--color-earth);
}

:deep(.coverage-city-label) {
  display: flex;
  align-items: center;
  justify-content: center;
  pointer-events: none;
}

:deep(.coverage-city-label span) {
  padding: 2px 6px;
  background: color-mix(in srgb, var(--color-paper) 88%, transparent);
  color: var(--color-earth);
  font-family: var(--body-font);
  font-size: 11px;
  line-height: 1.2;
  letter-spacing: 0.02em;
  white-space: nowrap;
}

:deep(.coverage-city-label--primary span) {
  font-size: 13px;
  font-weight: 500;
}

:deep(.coverage-city-label--secondary span) {
  opacity: 0.85;
}
</style>
