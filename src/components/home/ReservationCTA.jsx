import Button from '../ui/Button'
import LimeMascot from '../brand/LimeMascot'
import styles from './ReservationCTA.module.css'

export default function ReservationCTA() {
  return (
    <section className={styles.section} aria-labelledby="reserve-cta-title">
      <div className={`container-wide ${styles.inner}`}>
        <div className={styles.copy}>
          <p className={styles.eyebrow}>Reservations</p>
          <h2 id="reserve-cta-title">Table for trouble?</h2>
          <p>
            You&apos;ve got good taste. And hopefully a table. Book dinner before the room turns
            into After Dark.
          </p>
          <Button to="/reservations" variant="secondary" className={styles.btn}>
            Reserve a Table
          </Button>
        </div>
        <LimeMascot variant="full" className={styles.mascot} wiggle />
      </div>
    </section>
  )
}
