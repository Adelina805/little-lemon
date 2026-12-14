/**
 * Central menu data for Loud Lime.
 * Prices stored in cents for accurate arithmetic.
 * Allergen tags are illustrative for this educational demo.
 */
export const MENU_CATEGORIES = [
  { id: 'small-plates', label: 'Small Plates' },
  { id: 'mains', label: 'Mains' },
  { id: 'sides', label: 'Sides' },
  { id: 'desserts', label: 'Desserts' },
  { id: 'cocktails', label: 'Cocktails' },
  { id: 'zero-proof', label: 'Zero-Proof Drinks' },
]

export const menuItems = [
  {
    id: 'acid-trip-hummus',
    name: 'Acid Trip Hummus',
    description: 'Whipped chickpeas, lime oil, crispy chili, warm flatbread.',
    category: 'small-plates',
    priceCents: 1200,
    dietary: ['vegan', 'vegetarian'],
    allergens: ['sesame'],
    featured: true,
    available: true,
    image: 'hummus',
  },
  {
    id: 'crispy-halloumi',
    name: 'Crispy Halloumi',
    description: 'Pan-seared halloumi, hot honey, herbs, citrus zest.',
    category: 'small-plates',
    priceCents: 1400,
    dietary: ['vegetarian', 'gluten-free'],
    allergens: ['dairy'],
    featured: false,
    available: true,
    image: 'halloumi',
  },
  {
    id: 'backstage-olives',
    name: 'Backstage Olives',
    description: 'Warm Castelvetrano olives, citrus peel, chili, garlic.',
    category: 'small-plates',
    priceCents: 800,
    dietary: ['vegan', 'vegetarian', 'gluten-free'],
    allergens: [],
    featured: false,
    available: true,
    image: 'olives',
  },
  {
    id: 'hot-mic-falafel',
    name: 'Hot Mic Falafel',
    description: 'Herb falafel, pickled turnip, tahini, lime.',
    category: 'small-plates',
    priceCents: 1300,
    dietary: ['vegan', 'vegetarian'],
    allergens: ['sesame'],
    featured: true,
    available: true,
    image: 'falafel',
  },
  {
    id: 'citrus-shrimp',
    name: 'Static Shrimp',
    description: 'Charred shrimp, chili-lime butter, parsley, lemon.',
    category: 'small-plates',
    priceCents: 1600,
    dietary: ['gluten-free'],
    allergens: ['shellfish', 'dairy'],
    featured: false,
    available: true,
    image: 'shrimp',
  },
  {
    id: 'loud-bird',
    name: 'The Loud Bird',
    description: 'Harissa fried chicken, citrus slaw, garlic yogurt.',
    category: 'mains',
    priceCents: 1800,
    dietary: [],
    allergens: ['dairy', 'gluten'],
    featured: true,
    available: true,
    image: 'chicken',
  },
  {
    id: 'midnight-lamb',
    name: 'Midnight Lamb',
    description: 'Spiced lamb, charred pita, pickled onions, herb salad.',
    category: 'mains',
    priceCents: 2400,
    dietary: [],
    allergens: ['gluten'],
    featured: true,
    available: true,
    image: 'lamb',
  },
  {
    id: 'green-room-shawarma',
    name: 'Green Room Shawarma',
    description: 'Marinated chicken, garlic sauce, pickles, soft wrap.',
    category: 'mains',
    priceCents: 1900,
    dietary: [],
    allergens: ['gluten', 'dairy'],
    featured: false,
    available: true,
    image: 'shawarma',
  },
  {
    id: 'bassline-cauliflower',
    name: 'Bassline Cauliflower',
    description: 'Roasted cauliflower steak, tahini, pomegranate, herbs.',
    category: 'mains',
    priceCents: 1700,
    dietary: ['vegan', 'vegetarian', 'gluten-free'],
    allergens: ['sesame'],
    featured: false,
    available: true,
    image: 'cauliflower',
  },
  {
    id: 'afterparty-burger',
    name: 'The Afterparty Burger',
    description: 'Smash patty, lime aioli, pickles, American cheese, soft bun.',
    category: 'mains',
    priceCents: 1800,
    dietary: [],
    allergens: ['dairy', 'gluten', 'egg'],
    featured: false,
    available: true,
    image: 'burger',
  },
  {
    id: 'sea-bass-signal',
    name: 'Sea Bass Signal',
    description: 'Pan-roasted bass, citrus beurre blanc, charred greens.',
    category: 'mains',
    priceCents: 2600,
    dietary: ['gluten-free'],
    allergens: ['fish', 'dairy'],
    featured: false,
    available: true,
    image: 'fish',
  },
  {
    id: 'green-room-fries',
    name: 'Green Room Fries',
    description: "Za'atar fries, lime aioli, herbs.",
    category: 'sides',
    priceCents: 900,
    dietary: ['vegetarian'],
    allergens: ['gluten', 'egg'],
    featured: true,
    available: true,
    image: 'fries',
  },
  {
    id: 'charred-broccolini',
    name: 'Charred Broccolini',
    description: 'Lemon, chili flake, olive oil, sea salt.',
    category: 'sides',
    priceCents: 900,
    dietary: ['vegan', 'vegetarian', 'gluten-free'],
    allergens: [],
    featured: false,
    available: true,
    image: 'broccolini',
  },
  {
    id: 'citrus-slaw',
    name: 'Citrus Slaw',
    description: 'Shredded cabbage, lime, herbs, black pepper.',
    category: 'sides',
    priceCents: 700,
    dietary: ['vegan', 'vegetarian', 'gluten-free'],
    allergens: [],
    featured: false,
    available: true,
    image: 'slaw',
  },
  {
    id: 'lime-after-lime',
    name: 'Lime After Lime Pie',
    description: 'Tart citrus curd, toasted meringue, short crust.',
    category: 'desserts',
    priceCents: 1100,
    dietary: ['vegetarian'],
    allergens: ['dairy', 'egg', 'gluten'],
    featured: true,
    available: true,
    image: 'pie',
  },
  {
    id: 'midnight-baklava',
    name: 'Midnight Baklava',
    description: 'Pistachio baklava, orange blossom, dark chocolate drizzle.',
    category: 'desserts',
    priceCents: 1000,
    dietary: ['vegetarian'],
    allergens: ['nuts', 'gluten', 'dairy'],
    featured: false,
    available: true,
    image: 'baklava',
  },
  {
    id: 'feedback-brownie',
    name: 'Feedback Brownie',
    description: 'Salted chocolate brownie, olive oil ice cream.',
    category: 'desserts',
    priceCents: 1100,
    dietary: ['vegetarian'],
    allergens: ['dairy', 'egg', 'gluten'],
    featured: false,
    available: true,
    image: 'brownie',
  },
  {
    id: 'the-screamer',
    name: 'The Screamer',
    description: 'Gin, lime, chartreuse, soda, crushed ice.',
    category: 'cocktails',
    priceCents: 1400,
    dietary: ['vegan', 'gluten-free'],
    allergens: [],
    featured: true,
    available: true,
    image: 'cocktail-screamer',
  },
  {
    id: 'green-noise',
    name: 'Green Noise',
    description: 'Tequila, cilantro, cucumber, lime, serrano.',
    category: 'cocktails',
    priceCents: 1400,
    dietary: ['vegan', 'gluten-free'],
    allergens: [],
    featured: false,
    available: true,
    image: 'cocktail-green',
  },
  {
    id: 'last-call',
    name: 'Last Call',
    description: 'Bourbon, amaro, citrus bitters, orange oil.',
    category: 'cocktails',
    priceCents: 1500,
    dietary: ['vegan', 'gluten-free'],
    allergens: [],
    featured: false,
    available: true,
    image: 'cocktail-last',
  },
  {
    id: 'limewire',
    name: 'Limewire',
    description: 'Vodka, yuzu, lime cordial, tonic.',
    category: 'cocktails',
    priceCents: 1300,
    dietary: ['vegan', 'gluten-free'],
    allergens: [],
    featured: false,
    available: true,
    image: 'cocktail-limewire',
  },
  {
    id: 'chicago-static',
    name: 'Chicago Static',
    description: 'Mezcal, grapefruit, chili salt, lime.',
    category: 'cocktails',
    priceCents: 1500,
    dietary: ['vegan', 'gluten-free'],
    allergens: [],
    featured: true,
    available: true,
    image: 'cocktail-static',
  },
  {
    id: 'silent-disco',
    name: 'Silent Disco',
    description: 'Seedlip Grove, lime, soda, mint.',
    category: 'zero-proof',
    priceCents: 900,
    dietary: ['vegan', 'gluten-free'],
    allergens: [],
    featured: false,
    available: true,
    image: 'zero-silent',
  },
  {
    id: 'soft-volume',
    name: 'Soft Volume',
    description: 'Hibiscus, citrus, ginger, sparkling water.',
    category: 'zero-proof',
    priceCents: 800,
    dietary: ['vegan', 'gluten-free'],
    allergens: [],
    featured: false,
    available: true,
    image: 'zero-soft',
  },
  {
    id: 'citrus-frequency',
    name: 'Citrus Frequency',
    description: 'Fresh lime, orange blossom, tonic, bitters-free.',
    category: 'zero-proof',
    priceCents: 800,
    dietary: ['vegan', 'gluten-free'],
    allergens: [],
    featured: true,
    available: true,
    image: 'zero-citrus',
  },
  {
    id: 'no-hangover-club',
    name: 'No Hangover Club',
    description: 'Pineapple, coconut water, lime, chili rim.',
    category: 'zero-proof',
    priceCents: 900,
    dietary: ['vegan', 'gluten-free'],
    allergens: [],
    featured: false,
    available: true,
    image: 'zero-club',
  },
]

/** Explicit home Featured grid order (last slot = bottom right). */
export const HOME_FEATURED_IDS = [
  'acid-trip-hummus',
  'loud-bird',
  'midnight-lamb',
  'green-room-fries',
  'lime-after-lime',
  'hot-mic-falafel',
]

export function getMenuItemById(id) {
  return menuItems.find((item) => item.id === id) ?? null
}

export function getFeaturedItems(limit = 4) {
  return menuItems.filter((item) => item.featured).slice(0, limit)
}

export function getHomeFeaturedItems() {
  return HOME_FEATURED_IDS.map((id) => getMenuItemById(id)).filter(Boolean)
}

export function getItemsByCategory(categoryId) {
  return menuItems.filter((item) => item.category === categoryId)
}

export function filterMenuItems({
  category = 'all',
  query = '',
  vegetarian = false,
  vegan = false,
  glutenFree = false,
} = {}) {
  const q = query.trim().toLowerCase()
  return menuItems.filter((item) => {
    if (category !== 'all' && item.category !== category) return false
    if (vegetarian && !item.dietary.includes('vegetarian') && !item.dietary.includes('vegan')) {
      return false
    }
    if (vegan && !item.dietary.includes('vegan')) return false
    if (glutenFree && !item.dietary.includes('gluten-free')) return false
    if (!q) return true
    const haystack = `${item.name} ${item.description} ${item.category}`.toLowerCase()
    return haystack.includes(q)
  })
}

export function groupFilteredMenuItems(items, categoryFilter = 'all', categories = MENU_CATEGORIES) {
  if (categoryFilter !== 'all') {
    const cat = categories.find((c) => c.id === categoryFilter)
    return [{ id: categoryFilter, label: cat?.label || categoryFilter, items }]
  }
  return categories
    .map((cat) => ({
      ...cat,
      items: items.filter((item) => item.category === cat.id),
    }))
    .filter((group) => group.items.length > 0)
}
