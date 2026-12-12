import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import ReservationCTA from '../components/home/ReservationCTA'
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
    <>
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
            <h1 className="neon-flicker">When the kitchen gets louder.</h1>
            <p className="lede">
              Dinner stays. The volume rises. Recurring sessions, late plates, and a lounge built for
              Chicago nights.
            </p>
          </div>
        </section>

        <div className={`container ${styles.content}`}>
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
        </div>
      </div>

      <ReservationCTA
        title="Private events"
        titleId="private-events"
        to="/about?section=faq"
        buttonLabel="Private event info"
        variant="inverted"
        showMascot={false}
        compact
      >
        For buyouts and groups larger than 10, see the About Us FAQs for private event details. No
        real inquiries are processed through this site.
      </ReservationCTA>

      <ReservationCTA title="Late-night bites" titleId="late-bites">
        Green Room Fries, Acid Trip Hummus, The Screamer, and Soft Volume keep the room fed after
        the dinner rush.
      </ReservationCTA>
    </>
  )
}
