import { useNavigate } from 'react-router-dom'
import Button from '../ui/Button'
import EmptyState from '../ui/EmptyState'
import { useCart } from '../../context/CartContext'
import useDocumentMeta from '../../hooks/useDocumentMeta'
import { formatUSD } from '../../utils/currency'
import styles from './DemoOrderConfirm.module.css'

export default function DemoOrderConfirm() {
  const { lastOrder, clearLastOrder } = useCart()
  const navigate = useNavigate()

  useDocumentMeta(
    lastOrder ? 'Order received · Loud Lime' : 'No order found · Loud Lime',
    lastOrder
      ? 'Your Loud Lime demo pickup order was received. Educational Capstone checkout only: no payment was taken.'
      : 'No Loud Lime demo order found on this page. Add items from the menu and check out to land here.',
  )

  if (!lastOrder) {
    return (
      <div className={`page container ${styles.confirm}`}>
        <EmptyState
          title="No demo order on this stub"
          description="It looks like you opened the order confirmation page without placing a demo order. Add something from the menu and check out to land here."
          actionLabel="Browse the menu"
          actionTo="/menu"
        />
      </div>
    )
  }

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
      <Button
        type="button"
        variant="primary"
        onClick={() => {
          clearLastOrder()
          navigate('/menu')
        }}
      >
        Place another demo order
      </Button>
    </div>
  )
}
