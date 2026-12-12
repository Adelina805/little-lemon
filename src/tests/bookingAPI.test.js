import { describe, expect, it } from 'vitest'
import { fetchAPI, submitAPI, createReservationReference } from '../services/bookingAPI'

describe('fetchAPI', () => {
  it('returns an array of HH:MM strings for a valid date', () => {
    const times = fetchAPI('2026-12-12')
    expect(Array.isArray(times)).toBe(true)
    times.forEach((time) => {
      expect(time).toMatch(/^\d{2}:\d{2}$/)
    })
  })

  it('is deterministic for the same date', () => {
    expect(fetchAPI('2026-12-18')).toEqual(fetchAPI('2026-12-18'))
  })

  it('returns empty array for invalid dates', () => {
    expect(fetchAPI('not-a-date')).toEqual([])
    expect(fetchAPI('2026-13-40')).toEqual([])
  })
})

describe('submitAPI', () => {
  const valid = {
    date: '2026-12-20',
    time: '19:00',
    firstName: 'Ada',
    email: 'ada@example.com',
  }

  it('returns true for valid booking payloads', () => {
    expect(submitAPI(valid)).toBe(true)
  })

  it('returns false when forceFail is set', () => {
    expect(submitAPI({ ...valid, forceFail: true })).toBe(false)
  })

  it('returns false for incomplete payloads', () => {
    expect(submitAPI({ date: '2026-12-20' })).toBe(false)
  })
})

describe('createReservationReference', () => {
  it('returns a Loud Lime styled reference', () => {
    expect(createReservationReference('2026-12-20')).toMatch(/^LL-\d{6}$/)
  })
})
