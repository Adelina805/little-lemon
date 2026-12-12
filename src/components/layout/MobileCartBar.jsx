import { useLocation } from 'react-router-dom'
import { useCart } from '../../context/CartContext'
import { formatUSD } from '../../utils/currency'
import { BOTTOM_BAR_HIDDEN_PATHS } from './navItems'
import styles from './MobileCartBar.module.css'

export default function MobileCartBar() {
  const { pathname } = useLocation()
  const { count, subtotalCents, openCart } = useCart()

  if (count === 0) return null
  if (BOTTOM_BAR_HIDDEN_PATHS.some((path) => pathname.startsWith(path))) return null

  return (
    <div className={styles.bar}>
      <button type="button" className={styles.btn} onClick={openCart}>
        <span>View cart · {count}</span>
        <span className={styles.total}>{formatUSD(subtotalCents)}</span>
      </button>
    </div>
  )
}
