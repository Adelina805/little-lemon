import { describe, expect, it } from 'vitest'
import {
  cartReducer,
  CART_ACTIONS,
  getCartCount,
  initialCartState,
} from '../reducers/cartReducer'
import { sumCents } from '../utils/currency'

const sample = {
  id: 'loud-bird',
  name: 'The Loud Bird',
  priceCents: 1800,
  available: true,
}

describe('cartReducer', () => {
  it('adds items and updates quantity', () => {
    let state = cartReducer(initialCartState, { type: CART_ACTIONS.ADD, item: sample })
    expect(state.items).toHaveLength(1)
    state = cartReducer(state, { type: CART_ACTIONS.ADD, item: sample, quantity: 2 })
    expect(state.items[0].quantity).toBe(3)
  })

  it('removes items', () => {
    const seeded = cartReducer(initialCartState, { type: CART_ACTIONS.ADD, item: sample })
    const state = cartReducer(seeded, { type: CART_ACTIONS.REMOVE, id: sample.id })
    expect(state.items).toHaveLength(0)
  })

  it('updates quantity and clears on invalid qty', () => {
    const seeded = cartReducer(initialCartState, { type: CART_ACTIONS.ADD, item: sample })
    const updated = cartReducer(seeded, {
      type: CART_ACTIONS.SET_QTY,
      id: sample.id,
      quantity: 4,
    })
    expect(updated.items[0].quantity).toBe(4)
    const cleared = cartReducer(updated, {
      type: CART_ACTIONS.SET_QTY,
      id: sample.id,
      quantity: 0,
    })
    expect(cleared.items).toHaveLength(0)
  })

  it('calculates counts and subtotals accurately', () => {
    const state = {
      items: [
        { id: 'a', name: 'A', priceCents: 1000, quantity: 2 },
        { id: 'b', name: 'B', priceCents: 500, quantity: 1 },
      ],
    }
    expect(getCartCount(state.items)).toBe(3)
    expect(sumCents(state.items)).toBe(2500)
  })

  it('recovers from invalid hydrate payloads', () => {
    const state = cartReducer(initialCartState, { type: CART_ACTIONS.HYDRATE, payload: { items: null } })
    expect(state).toEqual(initialCartState)
  })

  it('ignores unavailable items on ADD', () => {
    const state = cartReducer(initialCartState, {
      type: CART_ACTIONS.ADD,
      item: { ...sample, available: false },
    })
    expect(state.items).toHaveLength(0)
  })
})
