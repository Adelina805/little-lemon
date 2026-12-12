import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import Button from '../components/ui/Button'
import { getEventTemplates, getUpcomingEvents } from '../data/events'
import { siteImages } from '../data/images'
import styles from './AfterDarkPage.module.css'

export default function AfterDarkPage() {
  const [genre, setGenre] = useState('all')
  const upcoming = useMemo(() => getUpcomingEvents({ weeks: 2 }), [])
  const templates = getEventTemplates()

  useEffect(() => {
    document.title = 'After Dark · Loud Lime'
  }, [])

  const filtered = upcoming.filter((event) => genre === 'all' || event.genre === genre)
  const genres = ['all', ...new Set(templates.map((e) => e.genre))]

  return (
    <div className={`page ${styles.page}`}>
      <section className={styles.hero}>
        <img
          src={siteImages.nightlife}
          alt="Concert crowd under colorful stage lights"
          width={1400}
          height={933}
          className={styles.heroImg}
        />
        <div className={styles.heroOverlay} />
        <div className={`container ${styles.heroCopy}`}>
          <p className="eyebrow">Nightlife</p>
          <h1 className="neon-flicker">When the kitchen gets louder.</h1>
          <p className="lede">
            Dinner stays. The volume rises. Recurring sessions, late plates, and a lounge built for
            Chicago nights.
          </p>
        </div>
      </section>

      <div className={`container ${styles.content}`}>
        <p className="demo-banner">
          Events are fictional recurring demos with dynamic future dates. There is no real ticket
          purchase or live availability system.
        </p>

        <div className={styles.filters} role="toolbar" aria-label="Filter events by genre">
          {genres.map((g) => (
            <button
              key={g}
              type="button"
              className={genre === g ? styles.active : undefined}
              onClick={() => setGenre(g)}
            >
              {g === 'all' ? 'All genres' : g}
            </button>
          ))}
        </div>

        <div className={styles.grid}>
          {filtered.map((event) => (
            <article
              key={event.occurrenceId}
              className={styles.poster}
              style={{ '--accent-local': event.posterAccent }}
            >
              <p className={styles.genre}>{event.genre}</p>
              <h2>{event.title}</h2>
              <p className={styles.meta}>
                {event.dateLabel}
                <br />
                {event.time}
              </p>
              <p>{event.description}</p>
              <p className={styles.recurring}>{event.recurring}</p>
              <Link
                className={styles.reserve}
                to={`/reservations?occasion=celebration&note=${encodeURIComponent(event.title)}`}
              >
                Reserve for the night →
              </Link>
            </article>
          ))}
        </div>

        <section className={styles.late} aria-labelledby="late-bites">
          <h2 id="late-bites">Late-night bites</h2>
          <p>
            Green Room Fries, Acid Trip Hummus, The Screamer, and Soft Volume keep the room fed after
            the dinner rush.
          </p>
          <Button to="/reservations" variant="primary">
            Reserve a Table
          </Button>
        </section>

        <section className={styles.private} aria-labelledby="private-events">
          <h2 id="private-events">Private events</h2>
          <p>
            For buyouts and groups larger than 10, use the Visit Us page for demo contact details.
            No real inquiries are processed through this site.
          </p>
          <Button to="/visit" variant="secondary">
            Private event info
          </Button>
        </section>
      </div>
    </div>
  )
}
