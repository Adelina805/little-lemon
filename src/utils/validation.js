import { occasionOptions, seatingOptions, restaurant } from '../data/restaurant'
import {
  compareISODates,
  getMaxBookingISO,
  getTodayISO,
  isValidISODate,
} from './dates'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const PHONE_RE = /^[+]?[\d\s().-]{7,20}$/
const NAME_RE = /^[\p{L}\p{M}'’\-\s]{1,60}$/u

export const BOOKING_FIELD_LIMITS = {
  firstName: 60,
  lastName: 60,
  email: 120,
  phone: 20,
  specialRequests: 280,
}

/**
 * Validate booking form values.
 * Returns `{ valid, errors }` where errors is a map of field → message.
 */
export function validateBookingForm(values, availableTimes = []) {
  const errors = {}
  const today = getTodayISO()
  const maxDate = getMaxBookingISO(today)

  if (!values.date) {
    errors.date = 'Choose a reservation date.'
  } else if (!isValidISODate(values.date)) {
    errors.date = 'Enter a valid reservation date.'
  } else if (compareISODates(values.date, today) < 0) {
    errors.date = 'That date has already passed.'
  } else if (compareISODates(values.date, maxDate) > 0) {
    errors.date = `Reservations can be made up to ${restaurant.bookingWindowDays} days ahead.`
  }

  if (!values.time) {
    errors.time = 'Select an available time.'
  } else if (availableTimes.length === 0) {
    errors.time = 'No times are available for this date. Please choose another day.'
  } else if (!availableTimes.includes(values.time)) {
    errors.time = 'That time is no longer available. Please choose another.'
  }

  const guests = Number(values.guests)
  if (!Number.isInteger(guests) || guests < 1 || guests > restaurant.maxOnlineGuests) {
    errors.guests = `Reservations are available for 1–${restaurant.maxOnlineGuests} guests.`
  }

  const occasionValues = occasionOptions.map((o) => o.value)
  if (!values.occasion || !occasionValues.includes(values.occasion)) {
    errors.occasion = 'Select an occasion.'
  }

  const seatingValues = seatingOptions.map((s) => s.value)
  if (!values.seating || !seatingValues.includes(values.seating)) {
    errors.seating = 'Select a seating preference.'
  }

  if (!values.firstName?.trim()) {
    errors.firstName = 'Enter your first name.'
  } else if (!NAME_RE.test(values.firstName.trim())) {
    errors.firstName = 'Enter a valid first name.'
  }

  if (!values.lastName?.trim()) {
    errors.lastName = 'Enter your last name.'
  } else if (!NAME_RE.test(values.lastName.trim())) {
    errors.lastName = 'Enter a valid last name.'
  }

  if (!values.email?.trim()) {
    errors.email = 'Enter a valid email address.'
  } else if (!EMAIL_RE.test(values.email.trim()) || values.email.length > BOOKING_FIELD_LIMITS.email) {
    errors.email = 'Enter a valid email address.'
  }

  if (values.phone?.trim()) {
    const digits = values.phone.replace(/\D/g, '')
    if (!PHONE_RE.test(values.phone.trim()) || digits.length < 7 || digits.length > 15) {
      errors.phone = 'Enter a valid phone number, or leave it blank.'
    }
  }

  if (values.specialRequests && values.specialRequests.length > BOOKING_FIELD_LIMITS.specialRequests) {
    errors.specialRequests = `Keep special requests under ${BOOKING_FIELD_LIMITS.specialRequests} characters.`
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  }
}

export function validateEmail(email) {
  return Boolean(email?.trim() && EMAIL_RE.test(email.trim()))
}
