/** Format integer cents as USD currency string. */
export function formatUSD(cents) {
  const value = (Number(cents) || 0) / 100
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(value)
}

export function sumCents(items) {
  return items.reduce((total, item) => total + (item.priceCents || 0) * (item.quantity || 0), 0)
}
