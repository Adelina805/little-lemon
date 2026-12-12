import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  useState,
} from 'react'
import { useNavigate } from 'react-router-dom'
import {
  createUpdateTimesAction,
  initializeTimes,
  updateTimes,
} from '../reducers/bookingReducer'
import { createReservationReference, submitAPI } from '../services/bookingAPI'
import { occasionOptions, seatingOptions } from '../data/restaurant'
import { validateBookingForm } from '../utils/validation'
import { writeSessionJSON, removeSessionKey, readSessionJSON } from '../utils/storage'

const BookingContext = createContext(null)

export const CONFIRMATION_STORAGE_KEY = 'loudlime.confirmation'

const emptyForm = {
  date: '',
  time: '',
  guests: 2,
  occasion: 'casual',
  seating: 'none',
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  specialRequests: '',
}

export function BookingProvider({ children }) {
  const navigate = useNavigate()
  const [timesState, dispatchTimes] = useReducer(updateTimes, undefined, initializeTimes)
  const [form, setForm] = useState(() => ({
    ...emptyForm,
    date: timesState.selectedDate,
  }))
  const [errors, setErrors] = useState({})
  const [submitError, setSubmitError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [confirmation, setConfirmation] = useState(() =>
    readSessionJSON(CONFIRMATION_STORAGE_KEY, null),
  )

  const setField = useCallback(
    (name, value) => {
      setForm((prev) => {
        const next = { ...prev, [name]: value }
        if (name === 'date') {
          dispatchTimes(createUpdateTimesAction(value))
          // Clear time when date changes — availability may no longer include it
          next.time = ''
        }
        return next
      })
      setErrors((prev) => {
        if (!prev[name]) return prev
        const next = { ...prev }
        delete next[name]
        return next
      })
      setSubmitError('')
    },
    [],
  )

  const availableTimes = timesState.availableTimes

  // If selected time disappears from availability, clear it
  useEffect(() => {
    if (form.time && !availableTimes.includes(form.time)) {
      setForm((prev) => ({ ...prev, time: '' }))
    }
  }, [availableTimes, form.time])

  const submitForm = useCallback(
    async (event) => {
      event?.preventDefault?.()
      if (isSubmitting) return false

      const { valid, errors: nextErrors } = validateBookingForm(form, availableTimes)
      setErrors(nextErrors)
      if (!valid) {
        setSubmitError('Please fix the highlighted fields before submitting.')
        return false
      }

      setIsSubmitting(true)
      setSubmitError('')

      try {
        const payload = {
          date: form.date,
          time: form.time,
          guests: Number(form.guests),
          occasion: form.occasion,
          seating: form.seating,
          firstName: form.firstName.trim(),
          lastName: form.lastName.trim(),
          email: form.email.trim(),
          phone: form.phone.trim(),
          specialRequests: form.specialRequests.trim(),
        }

        const success = submitAPI(payload)
        if (!success) {
          setSubmitError(
            "We couldn't complete your reservation. Your details are still here — please try again.",
          )
          return false
        }

        const occasionLabel =
          occasionOptions.find((o) => o.value === payload.occasion)?.label || payload.occasion
        const seatingLabel =
          seatingOptions.find((s) => s.value === payload.seating)?.label || payload.seating

        const record = {
          ...payload,
          occasionLabel,
          seatingLabel,
          reference: createReservationReference(payload.date),
          createdAt: new Date().toISOString(),
        }

        // Session-scoped only — avoid persisting personal contact details in localStorage
        writeSessionJSON(CONFIRMATION_STORAGE_KEY, record)
        setConfirmation(record)
        navigate('/confirmed')
        return true
      } catch {
        setSubmitError(
          "We couldn't complete your reservation. Your details are still here — please try again.",
        )
        return false
      } finally {
        setIsSubmitting(false)
      }
    },
    [availableTimes, form, isSubmitting, navigate],
  )

  const clearConfirmation = useCallback(() => {
    removeSessionKey(CONFIRMATION_STORAGE_KEY)
    setConfirmation(null)
  }, [])

  const value = useMemo(
    () => ({
      form,
      errors,
      submitError,
      isSubmitting,
      availableTimes,
      selectedDate: timesState.selectedDate,
      confirmation,
      setField,
      submitForm,
      clearConfirmation,
      setForm,
      setErrors,
      setSubmitError,
    }),
    [
      form,
      errors,
      submitError,
      isSubmitting,
      availableTimes,
      timesState.selectedDate,
      confirmation,
      setField,
      submitForm,
      clearConfirmation,
    ],
  )

  return <BookingContext.Provider value={value}>{children}</BookingContext.Provider>
}

export function useBooking() {
  const ctx = useContext(BookingContext)
  if (!ctx) {
    throw new Error('useBooking must be used within BookingProvider')
  }
  return ctx
}
