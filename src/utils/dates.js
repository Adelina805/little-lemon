import { restaurant } from '../data/restaurant'

/** Chicago IANA timezone used for restaurant availability. */
export const RESTAURANT_TZ = restaurant.timezone

/**
 * Format a Date as YYYY-MM-DD in a specific timezone.
 * Avoids UTC-shift bugs from date-only string parsing.
 */
export function formatDateInTimeZone(date, timeZone = RESTAURANT_TZ) {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(date)

  const year = parts.find((p) => p.type === 'year')?.value
  const month = parts.find((p) => p.type === 'month')?.value
  const day = parts.find((p) => p.type === 'day')?.value
  return `${year}-${month}-${day}`
}

/** Today's date string in Chicago local time. */
export function getTodayISO(timeZone = RESTAURANT_TZ) {
  return formatDateInTimeZone(new Date(), timeZone)
}

/** Add calendar days to a YYYY-MM-DD string without UTC conversion surprises. */
export function addDaysISO(isoDate, days) {
  const [y, m, d] = isoDate.split('-').map(Number)
  const utc = new Date(Date.UTC(y, m - 1, d + days))
  const year = utc.getUTCFullYear()
  const month = String(utc.getUTCMonth() + 1).padStart(2, '0')
  const day = String(utc.getUTCDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

export function getMaxBookingISO(fromISO = getTodayISO(), windowDays = restaurant.bookingWindowDays) {
  return addDaysISO(fromISO, windowDays)
}

export function isValidISODate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value || '')) return false
  const [y, m, d] = value.split('-').map(Number)
  const check = new Date(Date.UTC(y, m - 1, d))
  return (
    check.getUTCFullYear() === y &&
    check.getUTCMonth() === m - 1 &&
    check.getUTCDate() === d
  )
}

export function compareISODates(a, b) {
  if (a === b) return 0
  return a < b ? -1 : 1
}

export function formatDisplayDate(isoDate, timeZone = RESTAURANT_TZ) {
  if (!isValidISODate(isoDate)) return ''
  const [y, m, d] = isoDate.split('-').map(Number)
  // Noon UTC keeps the calendar day stable across US timezones for formatting
  const date = new Date(Date.UTC(y, m - 1, d, 12))
  return new Intl.DateTimeFormat('en-US', {
    timeZone,
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  }).format(date)
}

/** Convert 24h "HH:MM" to readable 12-hour time. */
export function formatTime12h(time24) {
  if (!time24 || !/^\d{2}:\d{2}$/.test(time24)) return time24 || ''
  const [h, m] = time24.split(':').map(Number)
  const period = h >= 12 ? 'PM' : 'AM'
  const hour12 = h % 12 || 12
  return `${hour12}:${String(m).padStart(2, '0')} ${period}`
}

/**
 * Current HH:MM in Chicago — used to filter elapsed slots on the current day.
 */
export function getNowTime24InChicago() {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: RESTAURANT_TZ,
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).formatToParts(new Date())
  const hour = parts.find((p) => p.type === 'hour')?.value ?? '00'
  const minute = parts.find((p) => p.type === 'minute')?.value ?? '00'
  // en-GB can return "24" for midnight in some engines — normalize
  const h = hour === '24' ? '00' : hour
  return `${h}:${minute}`
}

export function isPastTimeOnDate(isoDate, time24, todayISO = getTodayISO()) {
  if (isoDate !== todayISO) return false
  return time24 <= getNowTime24InChicago()
}
