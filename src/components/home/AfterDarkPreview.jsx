import { Link } from 'react-router-dom'
import SectionHeading from '../ui/SectionHeading'
import { getUpcomingEvents } from '../../data/events'
import styles from './AfterDarkPreview.module.css'

export default function AfterDarkPreview() {
  const events = getUpcomingEvents({ weeks: 1 }).slice(0, 3)

  return (
    <section className={`section ${styles.section}`} aria-labelledby="after-dark-preview">
      <div className="container-wide">
        <SectionHeading
          number="03 / Nightlife"
          eyebrow="After Dark"
          title="When the kitchen gets louder."
          description="Dinner turns into a social lounge — house music, guest DJs, and late-night bites."
        />
        <h2 id="after-dark-preview" className="sr-only">
          After Dark preview
        </h2>
        <div className={styles.grid}>
          {events.map((event) => (
            <article
              key={event.occurrenceId}
              className={styles.poster}
              style={{ '--poster-accent': event.posterAccent }}
            >
              <p className={styles.genre}>{event.genre}</p>
              <h3>{event.title}</h3>
              <p className={styles.meta}>
                {event.dateLabel} · {event.time}
              </p>
              <p className={styles.desc}>{event.description}</p>
            </article>
          ))}
        </div>
        <Link to="/after-dark" className={styles.link}>
          Full After Dark schedule →
        </Link>
      </div>
    </section>
  )
}
