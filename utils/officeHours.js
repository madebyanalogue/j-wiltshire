/** Default public enquiry hours for local SEO / schema (edit in Sanity). */
export const DEFAULT_OFFICE_HOURS = {
  schedule: [
    { day: 'monday', open: '08:00', close: '18:00', closed: false },
    { day: 'tuesday', open: '08:00', close: '18:00', closed: false },
    { day: 'wednesday', open: '08:00', close: '18:00', closed: false },
    { day: 'thursday', open: '08:00', close: '18:00', closed: false },
    { day: 'friday', open: '08:00', close: '18:00', closed: false },
    { day: 'saturday', open: '', close: '', closed: true },
    { day: 'sunday', open: '', close: '', closed: true },
  ],
}

const DAY_LABELS = {
  monday: 'Monday',
  tuesday: 'Tuesday',
  wednesday: 'Wednesday',
  thursday: 'Thursday',
  friday: 'Friday',
  saturday: 'Saturday',
  sunday: 'Sunday',
}

function formatClock(value) {
  const match = String(value || '').trim().match(/^(\d{1,2}):(\d{2})$/)
  if (!match) return value || ''
  const hours = Number(match[1])
  const minutes = match[2]
  const suffix = hours >= 12 ? 'pm' : 'am'
  const hour12 = hours % 12 || 12
  return minutes === '00' ? `${hour12}${suffix}` : `${hour12}:${minutes}${suffix}`
}

export function formatOfficeHoursRows(officeHours) {
  const schedule = officeHours?.schedule
  if (!Array.isArray(schedule) || !schedule.length) return []

  return schedule
    .filter((day) => day && DAY_LABELS[day.day])
    .map((day) => {
      const label = DAY_LABELS[day.day]
      if (day.closed || !day.open || !day.close) {
        return { day: label, hours: 'Closed', closed: true }
      }
      return {
        day: label,
        hours: `${formatClock(day.open)}–${formatClock(day.close)}`,
        closed: false,
      }
    })
}

export function formatOfficeHoursLines(officeHours) {
  return formatOfficeHoursRows(officeHours).map((row) => `${row.day}: ${row.hours}`)
}
