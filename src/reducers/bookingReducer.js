import { fetchAPI } from '../services/bookingAPI'
import { addDaysISO, getTodayISO } from '../utils/dates'

export const BOOKING_ACTIONS = {
  SET_TIMES: 'SET_TIMES',
  UPDATE_TIMES: 'UPDATE_TIMES',
}

/**
 * initializeTimes — course-required initializer.
 * Seeds available times for the current valid reservation date via fetchAPI.
 * If today has no remaining slots (evening / empty mock day), advance to the next
 * date within a short window that still has availability.
 */
export function initializeTimes(date = getTodayISO()) {
  let selectedDate = date
  let times = fetchAPI(selectedDate)

  if (!Array.isArray(times) || times.length === 0) {
    for (let offset = 1; offset <= 7; offset += 1) {
      const candidate = addDaysISO(date, offset)
      const candidateTimes = fetchAPI(candidate)
      if (Array.isArray(candidateTimes) && candidateTimes.length > 0) {
        selectedDate = candidate
        times = candidateTimes
        break
      }
    }
  }

  return {
    selectedDate,
    availableTimes: Array.isArray(times) ? times : [],
  }
}

/**
 * updateTimes — pure reducer for available booking times.
 * Responds to date changes; preserves state for unsupported actions.
 */
export function updateTimes(state, action) {
  switch (action.type) {
    case BOOKING_ACTIONS.UPDATE_TIMES: {
      const date = action.date
      if (!date) return state
      const times = fetchAPI(date)
      return {
        ...state,
        selectedDate: date,
        availableTimes: Array.isArray(times) ? times : [],
      }
    }
    case BOOKING_ACTIONS.SET_TIMES: {
      return {
        ...state,
        availableTimes: Array.isArray(action.times) ? action.times : state.availableTimes,
      }
    }
    default:
      return state
  }
}

export function createUpdateTimesAction(date) {
  return { type: BOOKING_ACTIONS.UPDATE_TIMES, date }
}
