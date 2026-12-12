import { describe, expect, it, vi, beforeEach, afterEach } from 'vitest'
import {
  initializeTimes,
  updateTimes,
  BOOKING_ACTIONS,
  createUpdateTimesAction,
} from '../reducers/bookingReducer'
import * as bookingAPI from '../services/bookingAPI'

describe('initializeTimes', () => {
  beforeEach(() => {
    vi.spyOn(bookingAPI, 'fetchAPI').mockReturnValue(['17:00', '18:00', '19:00'])
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('returns availability for the provided date via fetchAPI', () => {
    const state = initializeTimes('2026-12-15')
    expect(bookingAPI.fetchAPI).toHaveBeenCalledWith('2026-12-15')
    expect(state.selectedDate).toBe('2026-12-15')
    expect(state.availableTimes).toEqual(['17:00', '18:00', '19:00'])
  })

  it('handles empty availability', () => {
    bookingAPI.fetchAPI.mockReturnValue([])
    const state = initializeTimes('2026-12-20')
    expect(state.availableTimes).toEqual([])
  })
})

describe('updateTimes', () => {
  beforeEach(() => {
    vi.spyOn(bookingAPI, 'fetchAPI').mockImplementation((date) => {
      if (date === '2026-12-16') return ['18:30', '20:00']
      return ['17:00']
    })
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  const base = { selectedDate: '2026-12-15', availableTimes: ['17:00'] }

  it('updates availability for the selected date', () => {
    const next = updateTimes(base, createUpdateTimesAction('2026-12-16'))
    expect(bookingAPI.fetchAPI).toHaveBeenCalledWith('2026-12-16')
    expect(next).toEqual({
      selectedDate: '2026-12-16',
      availableTimes: ['18:30', '20:00'],
    })
  })

  it('handles unsupported actions safely', () => {
    const next = updateTimes(base, { type: 'NOPE' })
    expect(next).toBe(base)
  })

  it('handles empty availability correctly', () => {
    bookingAPI.fetchAPI.mockReturnValue([])
    const next = updateTimes(base, { type: BOOKING_ACTIONS.UPDATE_TIMES, date: '2026-12-22' })
    expect(next.availableTimes).toEqual([])
  })

  it('preserves state when date is missing', () => {
    const next = updateTimes(base, { type: BOOKING_ACTIONS.UPDATE_TIMES })
    expect(next).toBe(base)
  })
})
