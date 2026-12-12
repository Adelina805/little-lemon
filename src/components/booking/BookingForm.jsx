import { useId } from 'react'
import { Link } from 'react-router-dom'
import { useBooking } from '../../context/BookingContext'
import {
  occasionOptions,
  seatingOptions,
  restaurant,
} from '../../data/restaurant'
import { getMaxBookingISO, getTodayISO } from '../../utils/dates'
import { BOOKING_FIELD_LIMITS } from '../../utils/validation'
import TimeSlots from './TimeSlots'
import Button from '../ui/Button'
import styles from './BookingForm.module.css'

export default function BookingForm() {
  const {
    form,
    errors,
    submitError,
    isSubmitting,
    availableTimes,
    setField,
    submitForm,
  } = useBooking()

  const formId = useId()
  const today = getTodayISO()
  const maxDate = getMaxBookingISO(today)
  const errorSummaryId = `${formId}-summary`
  const errorEntries = Object.entries(errors)

  return (
    <form
      className={styles.form}
      onSubmit={submitForm}
      noValidate
      aria-describedby={submitError || errorEntries.length ? errorSummaryId : undefined}
    >
      {(submitError || errorEntries.length > 0) && (
        <div
          id={errorSummaryId}
          className="form-error-summary"
          role="alert"
          tabIndex={-1}
        >
          <h2>Check your reservation details</h2>
          {submitError ? <p>{submitError}</p> : null}
          {errorEntries.length > 0 ? (
            <ul>
              {errorEntries.map(([field, message]) => (
                <li key={field}>
                  <a href={`#${formId}-${field}`}>{message}</a>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      )}

      <fieldset className={styles.fieldset}>
        <legend>When &amp; who</legend>
        <div className={styles.row}>
          <div className="field">
            <label htmlFor={`${formId}-date`}>Reservation date</label>
            <input
              id={`${formId}-date`}
              name="date"
              type="date"
              required
              min={today}
              max={maxDate}
              value={form.date}
              onChange={(e) => setField('date', e.target.value)}
              aria-invalid={Boolean(errors.date)}
              aria-describedby={errors.date ? `${formId}-date-error` : `${formId}-date-hint`}
            />
            <p id={`${formId}-date-hint`} className="field-hint">
              Times use {restaurant.timezoneLabel}. Book up to {restaurant.bookingWindowDays}{' '}
              days ahead.
            </p>
            {errors.date ? (
              <p id={`${formId}-date-error`} className="field-error">
                {errors.date}
              </p>
            ) : null}
          </div>

          <div className="field">
            <label htmlFor={`${formId}-guests`}>Number of guests</label>
            <input
              id={`${formId}-guests`}
              name="guests"
              type="number"
              required
              min={1}
              max={restaurant.maxOnlineGuests}
              step={1}
              value={form.guests}
              onChange={(e) => setField('guests', e.target.value)}
              aria-invalid={Boolean(errors.guests)}
              aria-describedby={
                errors.guests ? `${formId}-guests-error` : `${formId}-guests-hint`
              }
            />
            <p id={`${formId}-guests-hint`} className="field-hint">
              Parties larger than {restaurant.maxOnlineGuests}: see{' '}
              <Link to="/about?section=faq">private events on About Us</Link>.
            </p>
            {Number(form.guests) > restaurant.maxOnlineGuests ? (
              <p className="field-error" role="status">
                For groups larger than {restaurant.maxOnlineGuests}, see private event details on
                About Us instead of booking online.
              </p>
            ) : null}
            {errors.guests ? (
              <p id={`${formId}-guests-error`} className="field-error">
                {errors.guests}
              </p>
            ) : null}
          </div>
        </div>

        <div className="field">
          <span className={styles.labelLike} id={`${formId}-time-label`}>
            Available reservation time
          </span>
          <TimeSlots
            times={availableTimes}
            value={form.time}
            onChange={(time) => setField('time', time)}
            invalid={Boolean(errors.time)}
            errorId={errors.time ? `${formId}-time-error` : undefined}
          />
          {errors.time ? (
            <p id={`${formId}-time-error`} className="field-error">
              {errors.time}
            </p>
          ) : null}
        </div>

        <div className={styles.row}>
          <div className="field">
            <label htmlFor={`${formId}-occasion`}>Occasion</label>
            <select
              id={`${formId}-occasion`}
              name="occasion"
              required
              value={form.occasion}
              onChange={(e) => setField('occasion', e.target.value)}
              aria-invalid={Boolean(errors.occasion)}
              aria-describedby={errors.occasion ? `${formId}-occasion-error` : undefined}
            >
              {occasionOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            {errors.occasion ? (
              <p id={`${formId}-occasion-error`} className="field-error">
                {errors.occasion}
              </p>
            ) : null}
          </div>

          <div className="field">
            <label htmlFor={`${formId}-seating`}>Seating preference</label>
            <select
              id={`${formId}-seating`}
              name="seating"
              required
              value={form.seating}
              onChange={(e) => setField('seating', e.target.value)}
              aria-invalid={Boolean(errors.seating)}
              aria-describedby={errors.seating ? `${formId}-seating-error` : undefined}
            >
              {seatingOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            {errors.seating ? (
              <p id={`${formId}-seating-error`} className="field-error">
                {errors.seating}
              </p>
            ) : null}
          </div>
        </div>
      </fieldset>

      <fieldset className={styles.fieldset}>
        <legend>Your details</legend>
        <div className={styles.row}>
          <div className="field">
            <label htmlFor={`${formId}-firstName`}>First name</label>
            <input
              id={`${formId}-firstName`}
              name="firstName"
              type="text"
              autoComplete="given-name"
              required
              maxLength={BOOKING_FIELD_LIMITS.firstName}
              value={form.firstName}
              onChange={(e) => setField('firstName', e.target.value)}
              aria-invalid={Boolean(errors.firstName)}
              aria-describedby={errors.firstName ? `${formId}-firstName-error` : undefined}
            />
            {errors.firstName ? (
              <p id={`${formId}-firstName-error`} className="field-error">
                {errors.firstName}
              </p>
            ) : null}
          </div>
          <div className="field">
            <label htmlFor={`${formId}-lastName`}>Last name</label>
            <input
              id={`${formId}-lastName`}
              name="lastName"
              type="text"
              autoComplete="family-name"
              required
              maxLength={BOOKING_FIELD_LIMITS.lastName}
              value={form.lastName}
              onChange={(e) => setField('lastName', e.target.value)}
              aria-invalid={Boolean(errors.lastName)}
              aria-describedby={errors.lastName ? `${formId}-lastName-error` : undefined}
            />
            {errors.lastName ? (
              <p id={`${formId}-lastName-error`} className="field-error">
                {errors.lastName}
              </p>
            ) : null}
          </div>
        </div>

        <div className={styles.row}>
          <div className="field">
            <label htmlFor={`${formId}-email`}>Email</label>
            <input
              id={`${formId}-email`}
              name="email"
              type="email"
              autoComplete="email"
              required
              maxLength={BOOKING_FIELD_LIMITS.email}
              value={form.email}
              onChange={(e) => setField('email', e.target.value)}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={
                errors.email ? `${formId}-email-error` : `${formId}-email-hint`
              }
            />
            <p id={`${formId}-email-hint`} className="field-hint">
              Demo only. No confirmation email is sent.
            </p>
            {errors.email ? (
              <p id={`${formId}-email-error`} className="field-error">
                {errors.email}
              </p>
            ) : null}
          </div>
          <div className="field">
            <label htmlFor={`${formId}-phone`}>Phone (optional)</label>
            <input
              id={`${formId}-phone`}
              name="phone"
              type="tel"
              autoComplete="tel"
              maxLength={BOOKING_FIELD_LIMITS.phone}
              value={form.phone}
              onChange={(e) => setField('phone', e.target.value)}
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? `${formId}-phone-error` : undefined}
            />
            {errors.phone ? (
              <p id={`${formId}-phone-error`} className="field-error">
                {errors.phone}
              </p>
            ) : null}
          </div>
        </div>

        <div className="field">
          <label htmlFor={`${formId}-specialRequests`}>Special requests (optional)</label>
          <textarea
            id={`${formId}-specialRequests`}
            name="specialRequests"
            maxLength={BOOKING_FIELD_LIMITS.specialRequests}
            value={form.specialRequests}
            onChange={(e) => setField('specialRequests', e.target.value)}
            aria-invalid={Boolean(errors.specialRequests)}
            aria-describedby={
              errors.specialRequests
                ? `${formId}-specialRequests-error`
                : `${formId}-specialRequests-hint`
            }
          />
          <p id={`${formId}-specialRequests-hint`} className="field-hint">
            Dietary notes welcome. Allergen info on this site is illustrative only.
          </p>
          {errors.specialRequests ? (
            <p id={`${formId}-specialRequests-error`} className="field-error">
              {errors.specialRequests}
            </p>
          ) : null}
        </div>
      </fieldset>

      <Button type="submit" variant="primary" disabled={isSubmitting} className={styles.submit}>
        {isSubmitting ? 'Booking…' : 'Confirm reservation'}
      </Button>
    </form>
  )
}
