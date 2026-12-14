import { Printer, CalendarPlus } from 'lucide-react'
import ReservationTicket from '../components/booking/ReservationTicket'
import EmptyState from '../components/ui/EmptyState'
import Button from '../components/ui/Button'
import { useBooking } from '../context/BookingContext'
import useDocumentMeta from '../hooks/useDocumentMeta'
import { downloadICS } from '../utils/calendar'
import styles from './ConfirmedBooking.module.css'

export default function ConfirmedBooking() {
  const { confirmation } = useBooking()

  useDocumentMeta(
    confirmation ? `You're on the list · Loud Lime` : 'No reservation found · Loud Lime',
    confirmation
      ? 'Your Loud Lime demo reservation is confirmed. Download a calendar file or print your ticket stub.'
      : 'No Loud Lime demo reservation found on this page. Start a new booking from Reservations.',
  )

  if (!confirmation) {
    return (
      <div className={`page container ${styles.empty}`}>
        <EmptyState
          title="No reservation on this ticket stub"
          description="It looks like you opened the confirmation page without completing a booking. Start a reservation and you'll land here with your demo ticket."
          actionLabel="Reserve a Table"
          actionTo="/reservations"
        />
      </div>
    )
  }

  return (
    <div className={`page ${styles.page}`}>
      <div className={`container ${styles.hero}`}>
        <h1 className="neon-flicker">You&apos;re on the list.</h1>
        <p className="lede">
          Your demo reservation is locked in for this browser session. Download a calendar file or
          print your ticket stub. No confirmation email is sent.
        </p>
      </div>

      <div className="container">
        <ReservationTicket booking={confirmation} />
        <div className={styles.actions}>
          <Button
            type="button"
            variant="primary"
            onClick={() => downloadICS(confirmation)}
          >
            <CalendarPlus size={18} aria-hidden="true" />
            Download calendar (.ics)
          </Button>
          <Button type="button" variant="secondary" onClick={() => window.print()}>
            <Printer size={18} aria-hidden="true" />
            Print reservation
          </Button>
          <Button to="/menu" variant="ghost">
            Explore the Menu
          </Button>
          <Button to="/" variant="ghost">
            Return Home
          </Button>
        </div>
      </div>
    </div>
  )
}
