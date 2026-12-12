export const CART_ACTIONS = {
  ADD: 'ADD',
  REMOVE: 'REMOVE',
  SET_QTY: 'SET_QTY',
  CLEAR: 'CLEAR',
  HYDRATE: 'HYDRATE',
}

export const initialCartState = {
  items: [],
}

export function cartReducer(state, action) {
  switch (action.type) {
    case CART_ACTIONS.HYDRATE: {
      if (!action.payload || !Array.isArray(action.payload.items)) {
        return initialCartState
      }
      return { items: action.payload.items }
    }
    case CART_ACTIONS.ADD: {
      const { item, quantity = 1 } = action
      if (!item?.id || !item.available) return state
      const existing = state.items.find((entry) => entry.id === item.id)
      if (existing) {
        return {
          items: state.items.map((entry) =>
            entry.id === item.id
              ? { ...entry, quantity: Math.min(99, entry.quantity + quantity) }
              : entry,
          ),
        }
      }
      return {
        items: [
          ...state.items,
          {
            id: item.id,
            name: item.name,
            priceCents: item.priceCents,
            quantity: Math.min(99, quantity),
          },
        ],
      }
    }
    case CART_ACTIONS.REMOVE:
      return { items: state.items.filter((entry) => entry.id !== action.id) }
    case CART_ACTIONS.SET_QTY: {
      const qty = Number(action.quantity)
      if (!Number.isInteger(qty) || qty < 1) {
        return { items: state.items.filter((entry) => entry.id !== action.id) }
      }
      return {
        items: state.items.map((entry) =>
          entry.id === action.id ? { ...entry, quantity: Math.min(99, qty) } : entry,
        ),
      }
    }
    case CART_ACTIONS.CLEAR:
      return initialCartState
    default:
      return state
  }
}

export function getCartCount(items) {
  return items.reduce((sum, item) => sum + item.quantity, 0)
}
