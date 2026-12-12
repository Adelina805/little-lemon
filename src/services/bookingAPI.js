/**
 * Booking API adapter for the Meta Front-End Developer Capstone.
 *
 * The official Coursera course ships a browser script (`fetchAPI` / `submitAPI`)
 * that was not present in this repository. This module implements a documented,
 * deterministic mock with the same interface so peer reviewers can evaluate the
 * required reservation workflow without mistaking simulated slots for a live
 * restaurant system.
 *
 * Interface:
 *   fetchAPI(date)  → string[] of available "HH:MM" times
 *   submitAPI(formData) → boolean success
 */

import { getTodayISO, isPastTimeOnDate, isValidISODate } from '../utils/dates'

const BASE_SLOTS = [
  '17:00',
  '17:30',
  '18:00',
  '18:30',
  '19:00',
  '19:30',
  '20:00',
  '20:30',
  '21:00',
  '21:30',
  '22:00',
]

/** Seeded hash so the same date always yields the same availability pattern. */
function dateSeed(isoDate) {
  let hash = 0
  for (let i = 0; i < isoDate.length; i += 1) {
    hash = (hash * 31 + isoDate.charCodeAt(i)) >>> 0
  }
  return hash
}

/**
 * Deterministic availability for a YYYY-MM-DD date string.
 * Some dates intentionally return empty lists (e.g. seed % 11 === 0) so the UI
 * can demonstrate the "no times available" edge case.
 */
export function fetchAPI(date) {
  // Prefer window.fetchAPI if the official course script is ever injected.
  if (typeof window !== 'undefined' && typeof window.fetchAPI === 'function') {
    try {
      const result = window.fetchAPI(date instanceof Date ? date : new Date(`${date}T12:00:00`))
      if (Array.isArray(result)) {
        return filterElapsedSlots(normalizeDateInput(date), result)
      }
    } catch {
      // Fall through to mock
    }
  }

  const iso = normalizeDateInput(date)
  if (!isValidISODate(iso)) return []

  const seed = dateSeed(iso)

  // Roughly 1 in 13 future-pattern dates has no availability — useful for empty-state demos.
  // Skip the "forced empty" pattern for "today" so evening visitors still see remaining slots when any exist.
  const today = getTodayISO()
  if (iso !== today && seed % 13 === 0) return []

  const slots = BASE_SLOTS.filter((_, index) => {
    // Vary which slots are open based on the date seed
    const bit = (seed >> (index % 8)) & 1
    const skip = seed % 7 === index % 7 && index % 3 === 0
    return bit === 1 || !skip
  })

  // Ensure at least a couple of slots on most days before filtering elapsed times
  const ensured = slots.length >= 2 ? slots : BASE_SLOTS.filter((_, i) => i % 3 === seed % 3)

  return filterElapsedSlots(iso, ensured)
}

function normalizeDateInput(date) {
  if (typeof date === 'string') return date
  if (date instanceof Date && !Number.isNaN(date.getTime())) {
    const y = date.getFullYear()
    const m = String(date.getMonth() + 1).padStart(2, '0')
    const d = String(date.getDate()).padStart(2, '0')
    return `${y}-${m}-${d}`
  }
  return ''
}

function filterElapsedSlots(isoDate, slots) {
  const today = getTodayISO()
  return slots.filter((time) => !isPastTimeOnDate(isoDate, time, today))
}

/**
 * Simulated reservation submission.
 * Returns true on success. Pass `{ forceFail: true }` in tests to exercise failure UI.
 * Also fails when `formData.__forceFail` is set (test hook).
 */
export function submitAPI(formData) {
  if (typeof window !== 'undefined' && typeof window.submitAPI === 'function') {
    try {
      return Boolean(window.submitAPI(formData))
    } catch {
      // Fall through to mock
    }
  }

  if (!formData || formData.__forceFail || formData.forceFail) {
    return false
  }

  // Minimal shape check — detailed validation happens in the form layer.
  if (!formData.date || !formData.time || !formData.firstName || !formData.email) {
    return false
  }

  return true
}

/** Generate a human-friendly demo reservation reference. */
export function createReservationReference(dateISO) {
  const seed = dateSeed(dateISO || getTodayISO())
  const code = (seed % 900000) + 100000
  return `LL-${code}`
}
