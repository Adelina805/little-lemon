import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { X } from 'lucide-react'
import { useCart } from '../../context/CartContext'
import { formatUSD } from '../../utils/currency'
import CartItem from './CartItem'
import Button from '../ui/Button'
import styles from './CartDrawer.module.css'

export default function CartDrawer() {
  const {
    isOpen,
    closeCart,
    items,
    subtotalCents,
    setQuantity,
    removeItem,
    clearCart,
    openCheckout,
  } = useCart()
  const closeRef = useRef(null)

  useEffect(() => {
    if (!isOpen) return undefined
    closeRef.current?.focus()
    const onKey = (e) => {
      if (e.key === 'Escape') closeCart()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [isOpen, closeCart])

  if (!isOpen) return null

  return (
    <>
      <div className={styles.backdrop} onClick={closeCart} aria-hidden="true" />
      <aside
        className={styles.drawer}
        role="dialog"
        aria-modal="true"
        aria-label="Shopping cart"
      >
        <div className={styles.top}>
          <h2>Cart</h2>
          <button
            ref={closeRef}
            type="button"
            onClick={closeCart}
            aria-label="Close cart"
            className={styles.close}
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        {items.length === 0 ? (
          <p className={styles.empty}>Your cart is empty. Add something loud from the menu.</p>
        ) : (
          <>
            <ul className={styles.list}>
              {items.map((item) => (
                <CartItem
                  key={item.id}
                  item={item}
                  onQuantity={setQuantity}
                  onRemove={removeItem}
                />
              ))}
            </ul>
            <div className={styles.footer}>
              <p className={styles.subtotal}>
                Subtotal <strong>{formatUSD(subtotalCents)}</strong>
              </p>
              <Button
                type="button"
                variant="primary"
                onClick={() => {
                  closeCart()
                  openCheckout()
                }}
              >
                Checkout demo
              </Button>
              <div className={styles.actions}>
                <button type="button" className={styles.clear} onClick={clearCart}>
                  Clear cart
                </button>
                <Link to="/menu" onClick={closeCart} className={styles.link}>
                  Continue browsing
                </Link>
              </div>
            </div>
          </>
        )}
      </aside>
    </>
  )
}
