/**
 * Recurring After Dark events.
 * Dates are computed relative to "today" so demos never look permanently expired.
 */

const EVENT_TEMPLATES = [
  {
    id: 'citrus-frequencies',
    title: 'Citrus Frequencies',
    weekday: 4, // Thursday
    time: '10:00 PM – 1:00 AM',
    genre: 'House',
    description:
      'Warm house sets, citrus cocktails, and late-night small plates. The week’s soft open for the dancefloor.',
    posterAccent: '#C6FF00',
  },
  {
    id: 'green-room',
    title: 'Green Room',
    weekday: 5, // Friday
    time: '10:00 PM – 2:00 AM',
    genre: 'Underground House',
    description:
      'Low lights, deep grooves, and the kitchen still sending out fries until last call.',
    posterAccent: '#39FF14',
  },
  {
    id: 'full-volume',
    title: 'Full Volume',
    weekday: 6, // Saturday
    time: '10:00 PM – 2:00 AM',
    genre: 'Guest DJs',
    description:
      'Rotating guest selectors, louder energy, and Chicago nights that refuse to stay seated.',
    posterAccent: '#FF3988',
  },
  {
    id: 'the-come-down',
    title: 'The Come Down',
    weekday: 0, // Sunday
    time: '9:00 PM – 12:00 AM',
    genre: 'Chill / Downtempo',
    description:
      'Softer selections, dessert specials, and a slower exit from the weekend.',
    posterAccent: '#A0A89E',
  },
]

/** Next occurrence of a weekday (0=Sun…6=Sat) on or after `from` in local calendar terms. */
function nextWeekdayDate(from, weekday) {
  const date = new Date(from.getFullYear(), from.getMonth(), from.getDate())
  const delta = (weekday - date.getDay() + 7) % 7
  date.setDate(date.getDate() + delta)
  return date
}

function formatEventDate(date) {
  return date.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  })
}

function toISODateLocal(date) {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

/**
 * Returns upcoming event instances for the next N weeks.
 * Uses the visitor's local calendar day as the anchor (UI labels Chicago timezone separately).
 */
export function getUpcomingEvents({ weeks = 2, from = new Date() } = {}) {
  const events = []
  for (let week = 0; week < weeks; week += 1) {
    const anchor = new Date(from.getFullYear(), from.getMonth(), from.getDate() + week * 7)
    for (const template of EVENT_TEMPLATES) {
      const date = nextWeekdayDate(anchor, template.weekday)
      // Skip past occurrences within the first week window
      const today = new Date(from.getFullYear(), from.getMonth(), from.getDate())
      if (date < today) continue
      events.push({
        ...template,
        occurrenceId: `${template.id}-${toISODateLocal(date)}`,
        dateISO: toISODateLocal(date),
        dateLabel: formatEventDate(date),
        recurring: `Every ${['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'][template.weekday]}`,
      })
    }
  }
  return events.sort((a, b) => a.dateISO.localeCompare(b.dateISO))
}

export function getEventTemplates() {
  return EVENT_TEMPLATES.map((event) => ({
    ...event,
    recurring: `Every ${['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'][event.weekday]}`,
  }))
}
