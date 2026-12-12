import { useEffect } from 'react'
import BookingForm from '../components/booking/BookingForm'
import BookingSummary from '../components/booking/BookingSummary'
import LimeMascot from '../components/brand/LimeMascot'
import { useBooking } from '../context/BookingContext'
import { restaurant } from '../data/restaurant'
import styles from './BookingPage.module.css'

export default function BookingPage() {
  const { form } = useBooking()

  useEffect(() => {
    document.title = 'Reserve a Table · Loud Lime'
  }, [])

  return (
    <div className={`page ${styles.page}`}>
      <div className={`container ${styles.hero}`}>
        <p className="eyebrow">Reservations · {restaurant.timezoneLabel}</p>
        <h1 className="neon-flicker">You bring the crew. We&apos;ll bring the noise.</h1>
        <p className="lede">
          Pick a date, grab an open time, and lock in your table. Availability changes by day —
          powered by the course-compatible booking API (deterministic demo data).
        </p>
        <p className="demo-banner">{restaurant.demoDisclaimer}</p>
      </div>

      <div className={`container ${styles.layout}`}>
        <div className={styles.formCol}>
          <BookingForm />
        </div>
        <div className={styles.side}>
          <BookingSummary form={form} />
          <LimeMascot variant="full" className={styles.mascot} wiggle />
        </div>
      </div>
    </div>
  )
}
