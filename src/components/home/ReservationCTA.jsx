import Button from '../ui/Button'
import LimeMascot from '../brand/LimeMascot'
import styles from './ReservationCTA.module.css'

const DEFAULT_BODY =
  "You've got good taste. And hopefully a table. Book dinner before the room turns into After Dark."

export default function ReservationCTA({
  title = 'Table for trouble?',
  titleId = 'reserve-cta-title',
  children,
  to = '/reservations',
  buttonLabel = 'Reserve a Table',
  variant = 'default',
  showMascot = true,
  compact = false,
}) {
  const inverted = variant === 'inverted'
  const body = children ?? DEFAULT_BODY
  const sectionClass = [
    styles.section,
    inverted ? styles.inverted : '',
    compact ? styles.compact : '',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <section className={sectionClass} aria-labelledby={titleId}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.copy}>
          <div className={styles.text}>
            <h2 id={titleId}>{title}</h2>
            {typeof body === 'string' ? <p>{body}</p> : body}
          </div>
          <Button
            to={to}
            variant={inverted ? 'primary' : 'secondary'}
            className={styles.btn}
          >
            {buttonLabel}
          </Button>
        </div>
        {showMascot ? <LimeMascot variant="full" className={styles.mascot} wiggle /> : null}
      </div>
    </section>
  )
}
