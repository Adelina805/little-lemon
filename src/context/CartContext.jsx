import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  useState,
} from 'react'
import {
  CART_ACTIONS,
  cartReducer,
  getCartCount,
  initialCartState,
} from '../reducers/cartReducer'
import { sumCents } from '../utils/currency'
import { readJSON, writeJSON } from '../utils/storage'

const CartContext = createContext(null)
const CART_STORAGE_KEY = 'loudlime.cart'

function loadCart() {
  const stored = readJSON(CART_STORAGE_KEY, null)
  if (!stored || !Array.isArray(stored.items)) return initialCartState
  const items = stored.items.filter(
    (item) =>
      item &&
      typeof item.id === 'string' &&
      typeof item.name === 'string' &&
      Number.isInteger(item.priceCents) &&
      Number.isInteger(item.quantity) &&
      item.quantity > 0,
  )
  return { items }
}

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, undefined, loadCart)
  const [isOpen, setIsOpen] = useState(false)
  const [lastOrder, setLastOrder] = useState(null)

  useEffect(() => {
    writeJSON(CART_STORAGE_KEY, { items: state.items })
  }, [state.items])

  const addItem = useCallback((item, quantity = 1) => {
    dispatch({ type: CART_ACTIONS.ADD, item, quantity })
  }, [])

  const removeItem = useCallback((id) => {
    dispatch({ type: CART_ACTIONS.REMOVE, id })
  }, [])

  const setQuantity = useCallback((id, quantity) => {
    dispatch({ type: CART_ACTIONS.SET_QTY, id, quantity })
  }, [])

  const clearCart = useCallback(() => {
    dispatch({ type: CART_ACTIONS.CLEAR })
  }, [])

  const placeDemoOrder = useCallback(
    (pickupInfo) => {
      if (state.items.length === 0) return null
      const order = {
        id: `ORD-${Date.now().toString(36).toUpperCase()}`,
        items: state.items,
        subtotalCents: sumCents(state.items),
        pickupInfo,
        createdAt: new Date().toISOString(),
        demo: true,
      }
      setLastOrder(order)
      dispatch({ type: CART_ACTIONS.CLEAR })
      setIsOpen(false)
      return order
    },
    [state.items],
  )

  const value = useMemo(
    () => ({
      items: state.items,
      count: getCartCount(state.items),
      subtotalCents: sumCents(state.items),
      isOpen,
      lastOrder,
      openCart: () => setIsOpen(true),
      closeCart: () => setIsOpen(false),
      toggleCart: () => setIsOpen((v) => !v),
      addItem,
      removeItem,
      setQuantity,
      clearCart,
      placeDemoOrder,
      clearLastOrder: () => setLastOrder(null),
    }),
    [
      state.items,
      isOpen,
      lastOrder,
      addItem,
      removeItem,
      setQuantity,
      clearCart,
      placeDemoOrder,
    ],
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}
