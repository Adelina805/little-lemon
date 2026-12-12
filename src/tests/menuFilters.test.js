import { describe, expect, it } from 'vitest'
import { filterMenuItems, groupFilteredMenuItems } from '../data/menu'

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

describe('groupFilteredMenuItems', () => {
  it('returns a single labeled group when a category is selected', () => {
    const items = filterMenuItems({ category: 'mains' })
    const grouped = groupFilteredMenuItems(items, 'mains')
    expect(grouped).toHaveLength(1)
    expect(grouped[0].id).toBe('mains')
    expect(grouped[0].label).toBe('Mains')
    expect(grouped[0].items).toEqual(items)
  })

  it('groups all categories and drops empty ones', () => {
    const items = filterMenuItems({ vegan: true })
    const grouped = groupFilteredMenuItems(items, 'all')
    expect(grouped.length).toBeGreaterThan(0)
    expect(grouped.every((group) => group.items.length > 0)).toBe(true)
  })
})
