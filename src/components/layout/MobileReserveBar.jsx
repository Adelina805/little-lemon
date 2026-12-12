import { useLocation } from 'react-router-dom'
import Button from '../ui/Button'
import { useCart } from '../../context/CartContext'
import { BOTTOM_BAR_HIDDEN_PATHS } from './navItems'
import styles from './MobileReserveBar.module.css'

export default function MobileReserveBar() {
  const { pathname } = useLocation()
  const { count } = useCart()

  if (count > 0) return null
  if (BOTTOM_BAR_HIDDEN_PATHS.some((path) => pathname.startsWith(path))) return null

  return (
    <div className={styles.bar}>
      <Button to="/reservations" variant="primary" className={styles.btn}>
        Reserve a Table
      </Button>
    </div>
  )
}
