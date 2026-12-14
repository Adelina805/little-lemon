import LimeMascot from '../brand/LimeMascot'
import { formatDisplayDate, formatTime12h } from '../../utils/dates'
import { restaurant } from '../../data/restaurant'
import styles from './ReservationTicket.module.css'

export default function ReservationTicket({ booking }) {
  return (
    <article className={`${styles.ticket} ticket-reveal`} aria-label="Reservation confirmation ticket">
      <div className={styles.top}>
        <div>
          <p className={styles.brand}>LOUD LIME</p>
          <p className={styles.sub}>Admission to dinner · decorative barcode only</p>
        </div>
        <LimeMascot variant="head" className={styles.mascot} wiggle />
      </div>

      <h2 className={styles.ref}>{booking.reference}</h2>

      <div className={styles.perforation} aria-hidden="true" />

      <dl className={styles.grid}>
        <div>
          <dt>Guest</dt>
          <dd>
            {booking.firstName} {booking.lastName}
          </dd>
        </div>
        <div>
          <dt>Date</dt>
          <dd>{formatDisplayDate(booking.date)}</dd>
        </div>
        <div>
          <dt>Time</dt>
          <dd>{formatTime12h(booking.time)}</dd>
        </div>
        <div>
          <dt>Guests</dt>
          <dd>{booking.guests}</dd>
        </div>
        <div>
          <dt>Seating</dt>
          <dd>{booking.seatingLabel || booking.seating}</dd>
        </div>
        <div>
          <dt>Occasion</dt>
          <dd>{booking.occasionLabel || booking.occasion}</dd>
        </div>
        <div>
          <dt>Restaurant</dt>
          <dd>{restaurant.name}</dd>
        </div>
        <div>
          <dt>Timezone</dt>
          <dd>{restaurant.timezoneLabel}</dd>
        </div>
      </dl>

      <div className={styles.barcode} aria-hidden="true">
        {Array.from({ length: 42 }).map((_, i) => (
          <span key={i} style={{ width: `${(i % 3) + 1}px` }} />
        ))}
      </div>
      <p className={styles.demo}>Demonstration reservation. No email was sent.</p>
    </article>
  )
}
