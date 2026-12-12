/** Primary site navigation, shared by Header, MobileNavigation, and Footer. */
export const NAV_ITEMS = [
  { to: '/', label: 'Home', end: true },
  { to: '/menu', label: 'Menu' },
  { to: '/after-dark', label: 'After Dark' },
  { to: '/about', label: 'About' },
  { to: '/visit', label: 'Visit Us' },
]

/** Paths where sticky bottom bars (reserve / cart) should be hidden. */
export const BOTTOM_BAR_HIDDEN_PATHS = ['/reservations', '/confirmed']
