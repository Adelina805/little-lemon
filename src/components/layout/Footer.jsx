import { Link } from 'react-router-dom'
import Logo from '../brand/Logo'
import Button from '../ui/Button'
import { restaurant } from '../../data/restaurant'
import styles from './Footer.module.css'

const LINKS = [
  { to: '/menu', label: 'Menu' },
  { to: '/after-dark', label: 'After Dark' },
  { to: '/about', label: 'Our Story' },
  { to: '/visit', label: 'Visit Us' },
  { to: '/order', label: 'Order Online' },
  { to: '/reservations', label: 'Reservations' },
]

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container-wide ${styles.grid}`}>
        <div className={styles.brand}>
          <Logo />
          <p className={styles.tagline}>{restaurant.tagline}</p>
          <p className={styles.meta}>
            {restaurant.neighborhood}, {restaurant.city}
          </p>
          <Button to="/reservations" variant="primary">
            Reserve a Table
          </Button>
        </div>

        <div>
          <h2 className={styles.heading}>Navigate</h2>
          <ul className={styles.list}>
            {LINKS.map((link) => (
              <li key={link.to}>
                <Link to={link.to}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className={styles.heading}>Hours</h2>
          <ul className={styles.list}>
            {restaurant.hours.dinner.map((row) => (
              <li key={row.days} className={styles.hours}>
                <span>{row.days}</span>
                <span>{row.time}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className={styles.heading}>Contact</h2>
          <p className={styles.meta}>{restaurant.phone}</p>
          <p className={styles.meta}>{restaurant.email}</p>
          <p className={styles.note}>{restaurant.locationNote}</p>
        </div>
      </div>

      <div className={`container-wide ${styles.bottom}`}>
        <p>{restaurant.demoDisclaimer}</p>
        <p>
          © {new Date().getFullYear()} Loud Lime demo ·{' '}
          <Link to="/visit">Visit info</Link> ·{' '}
          <a href="https://github.com/Adelina805/little-lemon/blob/main/ASSET_CREDITS.md">
            Asset credits
          </a>
        </p>
      </div>
    </footer>
  )
}
