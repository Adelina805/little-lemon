import { describe, expect, it } from 'vitest'
import { validateBookingForm } from '../utils/validation'
import { getTodayISO, addDaysISO } from '../utils/dates'

describe('validateBookingForm', () => {
  const today = getTodayISO()
  const times = ['17:00', '18:00', '19:00']

  const valid = {
    date: addDaysISO(today, 2),
    time: '18:00',
    guests: 2,
    occasion: 'casual',
    seating: 'main',
    firstName: 'Ada',
    lastName: 'Lovelace',
    email: 'ada@example.com',
    phone: '',
    specialRequests: '',
  }

  it('accepts a complete valid booking', () => {
    const result = validateBookingForm(valid, times)
    expect(result.valid).toBe(true)
    expect(result.errors).toEqual({})
  })

  it('requires a date', () => {
    const result = validateBookingForm({ ...valid, date: '' }, times)
    expect(result.valid).toBe(false)
    expect(result.errors.date).toMatch(/date/i)
  })

  it('rejects past dates', () => {
    const result = validateBookingForm({ ...valid, date: addDaysISO(today, -1) }, times)
    expect(result.errors.date).toMatch(/passed/i)
  })

  it('rejects times not in availability', () => {
    const result = validateBookingForm({ ...valid, time: '23:00' }, times)
    expect(result.errors.time).toMatch(/no longer available/i)
  })

  it('rejects invalid guest counts', () => {
    expect(validateBookingForm({ ...valid, guests: 0 }, times).errors.guests).toBeTruthy()
    expect(validateBookingForm({ ...valid, guests: 11 }, times).errors.guests).toBeTruthy()
    expect(validateBookingForm({ ...valid, guests: 2.5 }, times).errors.guests).toBeTruthy()
  })

  it('rejects invalid emails', () => {
    const result = validateBookingForm({ ...valid, email: 'not-an-email' }, times)
    expect(result.errors.email).toMatch(/email/i)
  })

  it('requires names', () => {
    const result = validateBookingForm({ ...valid, firstName: '', lastName: '' }, times)
    expect(result.errors.firstName).toBeTruthy()
    expect(result.errors.lastName).toBeTruthy()
  })
})
