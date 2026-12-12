import { formatTime12h } from '../../utils/dates'
import styles from './TimeSlots.module.css'

export default function TimeSlots({
  times,
  value,
  onChange,
  name = 'time',
  errorId,
  invalid,
}) {
  if (!times.length) {
    return (
      <p className={styles.empty} role="status">
        No reservation times are available for this date. Try another day — some
        dates intentionally show empty availability in this demo API.
      </p>
    )
  }

  return (
    <div
      className={styles.grid}
      role="radiogroup"
      aria-label="Available reservation times"
      aria-describedby={errorId}
      aria-invalid={invalid || undefined}
    >
      {times.map((time) => {
        const selected = value === time
        return (
          <label key={time} className={`${styles.slot} ${selected ? styles.selected : ''}`}>
            <input
              type="radio"
              name={name}
              value={time}
              checked={selected}
              onChange={() => onChange(time)}
            />
            <span>{formatTime12h(time)}</span>
          </label>
        )
      })}
    </div>
  )
}
