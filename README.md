# LOUD LIME

**GOOD FOOD. BAD VOLUME.**

Loud Lime is an original creative reinterpretation of Little Lemon, developed for the Meta Front-End Developer Capstone. It preserves the course's required React reservation workflow while exploring an independent visual identity inspired by Chicago nightlife.

> Educational / portfolio demo, not a real restaurant. Reservations and orders are simulated. No payments, emails, or live availability.

## Writing rule

**Do not use em dashes (—) in sentences.** Prefer commas, periods, colons, parentheses, or a short rewrite. This applies to UI copy, README text, docs, and code comments.

## Live site

**Live site:** [https://adelina805.github.io/little-lemon/](https://adelina805.github.io/little-lemon/)

Verified after successful GitHub Actions deployment (lint + tests + build + Pages).

## Routes

HashRouter links for every screen (and redirects). Local: `http://localhost:5173/#/...`

| Page | Live link |
| --- | --- |
| Home | [/#/](https://adelina805.github.io/little-lemon/#/) |
| Menu | [/#/menu](https://adelina805.github.io/little-lemon/#/menu) |
| Reservations | [/#/reservations](https://adelina805.github.io/little-lemon/#/reservations) |
| Confirmation | [/#/confirmed](https://adelina805.github.io/little-lemon/#/confirmed) |
| Order received | [/#/order-received](https://adelina805.github.io/little-lemon/#/order-received) |
| After Dark | [/#/after-dark](https://adelina805.github.io/little-lemon/#/after-dark) |
| About Us | [/#/about](https://adelina805.github.io/little-lemon/#/about) |
| About · Visit | [/#/about?section=visit](https://adelina805.github.io/little-lemon/#/about?section=visit) |
| About · FAQ | [/#/about?section=faq](https://adelina805.github.io/little-lemon/#/about?section=faq) |
| 404 | [/#/not-a-page](https://adelina805.github.io/little-lemon/#/not-a-page) |
| Redirect: booking → reservations | [/#/booking](https://adelina805.github.io/little-lemon/#/booking) |
| Redirect: visit → about visit | [/#/visit](https://adelina805.github.io/little-lemon/#/visit) |
| Redirect: order → menu | [/#/order](https://adelina805.github.io/little-lemon/#/order) |

## Screenshots

Add screenshots after local visual QA / deployment:

- `docs/screenshots/home-desktop.png`
- `docs/screenshots/home-mobile.png`
- `docs/screenshots/reservations.png`
- `docs/screenshots/confirmation.png`

## Features

- Immersive branded homepage (hero, featured dishes, After Dark preview, drinks, reservation CTA)
- Combined Menu with search, dietary filters, and inline demo ordering
- Course-compatible table reservation system (`initializeTimes`, `updateTimes`, `fetchAPI`, `submitAPI`)
- Confirmation ticket with `.ics` download and print
- After Dark nightlife page with dynamic future event dates
- About Us (story, visit info, FAQ accordion, fictional West Loop context)
- Demo cart (localStorage, no payments) with checkout from the global cart drawer
- Custom 404 with confused lime mascot
- Accessibility-minded markup and keyboard flows
- Vitest + React Testing Library coverage for booking/core logic
- GitHub Actions → GitHub Pages deployment

## Tech stack

React · Vite · React Router (HashRouter) · CSS Modules · Vitest · Testing Library · ESLint · Lucide · Fontsource · GitHub Actions / Pages

## Getting started

```bash
npm install
npm run dev
```

### Commands

```bash
npm run dev            # local development
npm test               # unit tests
npm run test:coverage  # coverage report
npm run lint           # ESLint
npm run build          # production build to dist/
npm run preview        # preview production build
```

## Project structure

```text
src/
  assets/brand|images   # SVG mascot/logo + local photography
  components/           # layout, brand, booking, menu, cart, home, ui
  context/              # BookingContext, CartContext
  data/                 # menu, events, restaurant, images
  pages/                # route-level screens
  reducers/             # booking + cart reducers
  services/bookingAPI.js
  styles/               # tokens, reset, typography, motion
  tests/                # Vitest suites
  utils/                # dates, validation, calendar, currency, storage
docs/                   # UX process + wireframes
.github/workflows/      # Pages deploy
```

## Booking architecture

| Piece | Role |
| --- | --- |
| `BookingPage` | Reservation route |
| `BookingForm` | Accessible validated form |
| `ConfirmedBooking` | Success / empty-state confirmation |
| `BookingContext` | Shared form + times state |
| `initializeTimes` | Seed times via `fetchAPI` |
| `updateTimes` | Pure reducer on date change |
| `fetchAPI(date)` | Deterministic mock availability (or course script if injected) |
| `submitAPI(formData)` | Simulated submit success/failure |
| `submitForm` | Validate → submit → navigate only on success |

Availability uses **America/Chicago**. Past dates and elapsed same-day slots are blocked. Some dates intentionally return no times so empty availability can be reviewed.

The official Coursera `fetchAPI`/`submitAPI` browser script was not present in this repository, so a documented deterministic mock with the same interface is used.

## Accessibility

- Semantic landmarks, skip link, page titles
- Labeled inputs, `aria-invalid`, `aria-describedby`, alert summaries
- Keyboard support for nav drawer, cart drawer, accordion, time radios
- Reduced-motion support for marquee/entrance animations
- Self-evaluated against WCAG 2.2 AA goals (not a formal audit). See `docs/DESIGN_PROCESS.md`

## UX/UI process

See [`docs/DESIGN_PROCESS.md`](docs/DESIGN_PROCESS.md) and wireframes in [`docs/wireframes/`](docs/wireframes/).

## Asset credits

See [`ASSET_CREDITS.md`](ASSET_CREDITS.md).

## Deployment

1. Push to `main`
2. Enable GitHub Pages → **GitHub Actions** as source
3. Workflow `.github/workflows/deploy.yml` runs lint, tests, build, and deploys `dist/`
4. Vite `base` is `/little-lemon/` for this project Pages URL
5. HashRouter avoids GitHub Pages deep-link 404s

## Grading rubric mapping

| Assignment criterion | Implementation | Relevant files | How to verify |
| --- | --- | --- | --- |
| Follow UX/UI design process | Persona, journey, wireframes, heuristics | `docs/DESIGN_PROCESS.md`, `docs/wireframes/*` | Open docs in repo |
| Accessibility tags/attributes | Labels, ARIA, landmarks, skip link, focus | Booking form, Layout, Accordion, Header | Keyboard-only reservation flow |
| Meaningful unit tests | Reducer, API, validation, form, cart, menu | `src/tests/*` | `npm test` |
| Functional booking form + validation | Required + extra fields, errors, edge cases | `BookingForm.jsx`, `validation.js` | `/#/reservations` |
| Semantic HTML + responsive design | Landmarks, fluid type, breakpoints | pages + CSS modules | Resize 320–1920 |
| Commit to Git repository | Project history on GitHub | this repo | `git log` |
| Clear maintainable structure + comments | Layered folders, API/date comments | `services/`, `reducers/`, `utils/` | Browse source |
| Edge cases + meaningful errors | Empty times, API fail, past dates, confirmation empty | booking tests + UI copy | Fail submit / empty date seed |
| Clear README + setup | This file | `README.md` | Follow install steps |

## Known limitations

- Mock booking API (deterministic demo data)
- No real email confirmations or payments
- Fictional restaurant content
- Screenshots may be added after deployment verification

## Suggested Coursera submission title

**Loud Lime: Meta Front-End Developer Capstone: Restaurant Reservation Experience**
