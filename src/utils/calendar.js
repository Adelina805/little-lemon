import { restaurant } from '../data/restaurant'
import { formatDisplayDate, formatTime12h } from './dates'

/**
 * Build a valid .ics calendar event for a reservation.
 * Uses floating local time labeled with Chicago TZID (no email/server required).
 */
export function buildReservationICS(booking) {
  const [y, m, d] = booking.date.split('-').map(Number)
  const [hh, mm] = booking.time.split(':').map(Number)
  const start = `${y}${String(m).padStart(2, '0')}${String(d).padStart(2, '0')}T${String(hh).padStart(2, '0')}${String(mm).padStart(2, '0')}00`
  // Default 90-minute reservation window
  const endDate = new Date(Date.UTC(y, m - 1, d, hh, mm + 90))
  const end = `${endDate.getUTCFullYear()}${String(endDate.getUTCMonth() + 1).padStart(2, '0')}${String(endDate.getUTCDate()).padStart(2, '0')}T${String(endDate.getUTCHours()).padStart(2, '0')}${String(endDate.getUTCMinutes()).padStart(2, '0')}00`

  const summary = `Loud Lime reservation — ${booking.firstName} ${booking.lastName}`
  const description = [
    `Demo reservation at Loud Lime (educational project).`,
    `Guests: ${booking.guests}`,
    `Occasion: ${booking.occasionLabel || booking.occasion}`,
    `Seating: ${booking.seatingLabel || booking.seating}`,
    `Reference: ${booking.reference}`,
    `Timezone: ${restaurant.timezoneLabel}`,
  ].join('\\n')

  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Loud Lime//Reservation Demo//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:${booking.reference}@loudlime.demo`,
    `DTSTAMP:${formatStamp(new Date())}`,
    `DTSTART;TZID=${restaurant.timezone}:${start}`,
    `DTEND;TZID=${restaurant.timezone}:${end}`,
    `SUMMARY:${escapeICS(summary)}`,
    `DESCRIPTION:${escapeICS(description)}`,
    `LOCATION:${escapeICS('Loud Lime — West Loop / Fulton Market, Chicago (fictional)')}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ]

  return `${lines.join('\r\n')}\r\n`
}

function formatStamp(date) {
  return date.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z')
}

function escapeICS(value) {
  return String(value)
    .replace(/\\/g, '\\\\')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,')
    .replace(/\n/g, '\\n')
}

export function downloadICS(booking) {
  const content = buildReservationICS(booking)
  const blob = new Blob([content], { type: 'text/calendar;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = `loud-lime-reservation-${booking.reference}.ics`
  document.body.appendChild(link)
  link.click()
  link.remove()
  URL.revokeObjectURL(url)
}

export function bookingSummaryLines(booking) {
  return {
    date: formatDisplayDate(booking.date),
    time: formatTime12h(booking.time),
  }
}
