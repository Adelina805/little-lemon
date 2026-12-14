import { Link } from 'react-router-dom'
import Accordion from '../components/ui/Accordion'
import PageBanner from '../components/ui/PageBanner'
import ReservationCTA from '../components/home/ReservationCTA'
import { siteImages } from '../data/images'
import { restaurant } from '../data/restaurant'
import useDocumentMeta from '../hooks/useDocumentMeta'
import useSectionScroll from '../hooks/useSectionScroll'
import styles from './AboutPage.module.css'

const FAQ = [
  {
    question: 'Do I need a reservation?',
    answer:
      'Reservations are recommended for dinner, especially Thu–Sat. Walk-ins are welcome in the dining room and bar when tables are open. After Dark lounge seating can fill quickly on weekends.',
  },
  {
    question: 'Can I book for a large group?',
    answer: `Online booking supports 1–${restaurant.maxOnlineGuests} guests. Larger parties and buyouts are treated as private events in this demo. No real inquiries are processed through the site.`,
  },
  {
    question: 'What about dietary requirements?',
    answer:
      'Vegetarian and vegan options are on the menu, with tags and filters to find them fast. Add special requests when you book. Allergen notes here are illustrative for this educational demo.',
  },
  {
    question: 'What is After Dark?',
    answer: (
      <p>
        Our late-night lounge program with recurring DJ sessions and late bites after dinner
        service. See the{' '}
        <Link to="/after-dark">After Dark</Link> page for the current lineup.
      </p>
    ),
  },
  {
    question: 'Is there a dress code?',
    answer: 'Come as you are. Stylish casual fits the room. No formal dress code.',
  },
  {
    question: 'Is the restaurant accessible?',
    answer: restaurant.accessibility,
  },
  {
    question: 'Can I change my reservation?',
    answer:
      'In this demo, start a new reservation. A real restaurant would provide manage-booking links by email.',
  },
  {
    question: 'Is Loud Lime a real restaurant?',
    answer:
      'No. Loud Lime is a fictional Chicago concept built as a Meta Front-End Developer Capstone project, reinterpreting the Little Lemon reservation brief with an original nightlife identity. Nothing here processes real bookings or payments.',
  },
]

export default function AboutPage() {
  useSectionScroll()
  useDocumentMeta(
    'About Us · Loud Lime · Little Lemon Capstone',
    'About Loud Lime: a Meta Front-End Developer Capstone reinterpretation of Little Lemon. Story, West Loop visit info, FAQ, and educational demo disclaimer.',
  )

  return (
    <>
      <div className={`page ${styles.page}`}>
        <PageBanner
          image={siteImages.founders}
          alt="Shared plates on a restaurant table under warm lighting"
          title="Never good at being quiet."
          lede="Mediterranean recipes that refused to stay polite: citrus forward, herb bright, built for Chicago nights."
          objectPosition="center calc(45% - 100px)"
        />

        <section className={`container ${styles.story}`} aria-labelledby="story-title">
          <h2 id="story-title" className="sr-only">
            Our story
          </h2>
          <div className={styles.storyGrid}>
            <div className={styles.storyCopy}>
              <p>
                Loud Lime grew out of Mediterranean family recipes that refused to stay polite: citrus
                forward, herb bright, meant to be shared. In Chicago&apos;s West Loop, that table
                became a dinner room that treats weeknights like occasions.
              </p>
              <p>
                Mario runs the kitchen with the same stubborn standards he grew up with: nothing leaves
                the pass unless it makes noise on the tongue. Adrian shapes the floor and the late
                night, so dinner slides into After Dark without losing the food: warehouse bones, loud
                music, and plates built for last call.
              </p>
              <p>
                This site is an educational portfolio demo for the Meta Front-End Developer Capstone:
                an original creative reinterpretation of the Little Lemon restaurant brief, not a real
                restaurant.
              </p>
            </div>
            <div className={styles.storyMedia}>
              <img
                src={siteImages.kitchen}
                alt="Mario plating citrus-forward Mediterranean dishes in the Loud Lime kitchen"
                width={1152}
                height={864}
                loading="lazy"
              />
            </div>
          </div>
        </section>

        <section
          id="visit"
          className={`container ${styles.visit}`}
          aria-labelledby="visit-title"
        >
          <h2 id="visit-title" className="neon-flicker">
            Find the noise.
          </h2>
          <div className={styles.visitGrid}>
            <div className={styles.visitLocation}>
              <p className={styles.mono}>
                {restaurant.neighborhood}, {restaurant.city}, {restaurant.state}
              </p>
              <p className={styles.visitNote}>
                Mediterranean plates, citrus-forward cooking, and a dining room that tips into
                After Dark when the night gets louder.
              </p>
              <figure className={styles.photo}>
                <img
                  src={siteImages.chicagoNight}
                  alt="Chicago city skyline at night, West Loop / Fulton Market area atmosphere"
                  width={1400}
                  height={933}
                  loading="lazy"
                />
              </figure>
            </div>

            <div className={styles.visitDetails}>
              <div>
                <h3 className={styles.sub}>Dinner</h3>
                <ul className={styles.hours}>
                  {restaurant.hours.dinner.map((row) => (
                    <li key={row.days}>
                      <span>{row.days}</span>
                      <span>{row.time}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className={styles.sub}>After Dark</h3>
                <ul className={styles.hours}>
                  {restaurant.hours.afterDark.map((row) => (
                    <li key={row.days}>
                      <span>{row.days}</span>
                      <span>{row.time}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className={styles.practical}>
                <h3 className={styles.sub}>Getting here</h3>
                <p>{restaurant.transit}</p>
                <p>{restaurant.parking}</p>
              </div>
            </div>
          </div>
        </section>

        <section id="faq" className={`container ${styles.faq}`} aria-labelledby="faq-title">
          <h2 id="faq-title">FAQ</h2>
          <Accordion items={FAQ} />
        </section>
      </div>

      <ReservationCTA title="See you tonight." titleId="cta-title">
        The West Loop table is waiting. Book dinner before the room tips into After Dark.
      </ReservationCTA>
    </>
  )
}
