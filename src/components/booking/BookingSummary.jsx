import { formatDisplayDate, formatTime12h } from '../../utils/dates'
import { occasionOptions, seatingOptions, restaurant } from '../../data/restaurant'
import styles from './BookingSummary.module.css'

export default function BookingSummary({ form }) {
  const occasion =
    occasionOptions.find((o) => o.value === form.occasion)?.label || '—'
  const seating =
    seatingOptions.find((s) => s.value === form.seating)?.label || '—'

  return (
    <aside className={styles.ticket} aria-label="Booking summary">
      <p className={styles.eyebrow}>Your table ticket</p>
      <h2 className={styles.title}>Loud Lime</h2>
      <dl className={styles.meta}>
        <div>
          <dt>Date</dt>
          <dd>{form.date ? formatDisplayDate(form.date) : 'Select a date'}</dd>
        </div>
        <div>
          <dt>Time</dt>
          <dd>{form.time ? formatTime12h(form.time) : 'Select a time'}</dd>
        </div>
        <div>
          <dt>Guests</dt>
          <dd>{form.guests || '—'}</dd>
        </div>
        <div>
          <dt>Occasion</dt>
          <dd>{occasion}</dd>
        </div>
        <div>
          <dt>Seating</dt>
          <dd>{seating}</dd>
        </div>
        <div>
          <dt>Zone</dt>
          <dd>{restaurant.timezoneLabel}</dd>
        </div>
      </dl>
      <p className={styles.note}>Demo reservation · not a real booking</p>
    </aside>
  )
}
