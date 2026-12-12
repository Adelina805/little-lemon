import { Link } from 'react-router-dom'
import headMascot from '../../assets/brand/lime-mascot-head.svg'
import styles from './Logo.module.css'

export default function Logo({ compact = false, to = '/' }) {
  return (
    <Link
      to={to}
      className={`${styles.logo} ${compact ? styles.compact : ''}`}
      aria-label="Loud Lime home"
      onClick={() => {
        const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' })
      }}
    >
      <img src={headMascot} alt="" aria-hidden="true" className={styles.mark} width="42" height="42" />
      <span className={styles.wordmark} aria-hidden="true">
        <span>LOUD</span>
        <span>LIME</span>
      </span>
    </Link>
  )
}
