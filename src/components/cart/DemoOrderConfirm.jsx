import { useEffect } from 'react'
import Button from '../ui/Button'
import { useCart } from '../../context/CartContext'
import { formatUSD } from '../../utils/currency'
import styles from './DemoOrderConfirm.module.css'

export default function DemoOrderConfirm() {
  const { lastOrder, clearLastOrder } = useCart()

  useEffect(() => {
    if (!lastOrder) return undefined
    document.title = 'Order received · Loud Lime'
    return () => {
      document.title = 'Loud Lime'
    }
  }, [lastOrder])

  if (!lastOrder) return null

  return (
    <div className={`page container ${styles.confirm}`}>
      <h1 className="neon-flicker">Order received (demo).</h1>
      <p className="lede">
        Reference {lastOrder.id}. Subtotal {formatUSD(lastOrder.subtotalCents)}. No payment was
        processed and no food will be prepared.
      </p>
      <ul className={styles.orderItems}>
        {lastOrder.items.map((item) => (
          <li key={item.id}>
            {item.quantity}× {item.name} - {formatUSD(item.priceCents * item.quantity)}
          </li>
        ))}
      </ul>
      <Button type="button" variant="primary" onClick={clearLastOrder}>
        Place another demo order
      </Button>
    </div>
  )
}
