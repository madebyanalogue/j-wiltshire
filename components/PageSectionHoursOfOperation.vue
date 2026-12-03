<template>
  <section
    v-if="rows.length"
    :id="section.anchorId || undefined"
    class="section"
    :class="sectionPaddingClasses"
  >
    <div class="wrapper hours">
      <h2 class="h2 hours__title">Hours of operation</h2>
      <ul class="hours__list h6">
        <li
          v-for="row in rows"
          :key="row.day"
          class="hours__row"
          :class="{ 'hours__row--closed': row.closed }"
        >
          <span class="hours__day">{{ row.day }}</span>
          <span class="hours__time">{{ row.hours }}</span>
        </li>
      </ul>
    </div>
  </section>
</template>

<script setup>
import { formatOfficeHoursRows } from '~/utils/officeHours'

const props = defineProps({
  section: { type: Object, required: true },
})

const sectionPaddingClasses = useSectionPaddingClasses(() => props.section)
const { officeHours } = useSiteSettings()

const rows = computed(() => formatOfficeHoursRows(officeHours.value))
</script>

<style scoped>
.hours {
  display: grid;
  gap: clamp(28px, 4vw, 48px);
  max-width: 720px;
}

.hours__list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  border-top: 1px solid var(--border-colour);
}

.hours__row {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  gap: 16px;
  align-items: baseline;
  padding: 16px 0;
  border-bottom: 1px solid var(--border-colour);
}

.hours__day {
  font-weight: 400;
}

.hours__time {
  text-align: right;
  white-space: nowrap;
}

</style>
