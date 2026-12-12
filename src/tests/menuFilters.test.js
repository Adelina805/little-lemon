import { describe, expect, it } from 'vitest'
import { filterMenuItems } from '../data/menu'

describe('filterMenuItems', () => {
  it('filters by category', () => {
    const items = filterMenuItems({ category: 'cocktails' })
    expect(items.length).toBeGreaterThan(0)
    expect(items.every((item) => item.category === 'cocktails')).toBe(true)
  })

  it('filters by search query', () => {
    const items = filterMenuItems({ query: 'hummus' })
    expect(items.some((item) => item.name.toLowerCase().includes('hummus'))).toBe(true)
  })

  it('filters vegan items', () => {
    const items = filterMenuItems({ vegan: true })
    expect(items.every((item) => item.dietary.includes('vegan'))).toBe(true)
  })

  it('returns empty results when nothing matches', () => {
    const items = filterMenuItems({ query: 'zzzz-not-a-dish' })
    expect(items).toEqual([])
  })
})
