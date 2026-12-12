import { useLocation } from 'react-router-dom'
import Button from '../ui/Button'
import styles from './MobileReserveBar.module.css'

const HIDDEN_PATHS = ['/reservations', '/confirmed']

export default function MobileReserveBar() {
  const { pathname } = useLocation()
  if (HIDDEN_PATHS.some((path) => pathname.startsWith(path))) return null

  return (
    <div className={styles.bar}>
      <Button to="/reservations" variant="primary" className={styles.btn}>
        Reserve a Table
      </Button>
    </div>
  )
}
