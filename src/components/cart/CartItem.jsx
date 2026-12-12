import { formatUSD } from '../../utils/currency'
import styles from './CartItem.module.css'

export default function CartItem({ item, onQuantity, onRemove }) {
  return (
    <li className={styles.item}>
      <div>
        <p className={styles.name}>{item.name}</p>
        <p className={styles.price}>{formatUSD(item.priceCents)}</p>
      </div>
      <div className={styles.controls}>
        <label>
          <span className="sr-only">Quantity for {item.name}</span>
          <input
            type="number"
            min={1}
            max={99}
            value={item.quantity}
            onChange={(e) => onQuantity(item.id, Number(e.target.value))}
          />
        </label>
        <button type="button" onClick={() => onRemove(item.id)}>
          Remove
        </button>
      </div>
    </li>
  )
}
