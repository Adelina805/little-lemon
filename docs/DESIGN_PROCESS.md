# Loud Lime: UX/UI design process

## Project overview

Loud Lime is an original creative reinterpretation of Little Lemon for the Meta Front-End Developer Capstone. It preserves the course-required React reservation workflow while exploring an independent visual identity inspired by Chicago nightlife, Mediterranean street food, and underground music poster culture.

## Writing rule

**Do not use em dashes (—) in sentences.** Prefer commas, periods, colons, parentheses, or a short rewrite. This applies to UI copy, design docs, README text, and code comments.

## Target audience

- Coursera peer reviewers evaluating reservation functionality, accessibility, and code quality
- Portfolio visitors looking for distinctive front-end craft
- Fictional diners aged roughly 25–40 who want dinner that can turn into a night out

## Primary user needs

1. Understand what Loud Lime is in seconds
2. Browse a believable menu
3. Reserve a table with clear availability and validation
4. Confirm the booking and keep a record (calendar / print)
5. Learn hours, location context, and After Dark programming

## Persona (fictional composite)

**Name:** Jordan Lee  
**Age:** 29  
**Context:** Lives in Chicago, plans dinners that might become late nights. Needs mobile-friendly booking, dietary filters, and confidence that times are still available.

This persona is a design tool, not the result of conducted interviews.

## Reservation user journey

1. Discover restaurant (homepage hero)
2. Select **Reserve a Table**
3. Choose date and party size
4. Choose available time (dynamic by date)
5. Enter reservation details
6. Review ticket-style summary and submit
7. Receive confirmation ticket + optional `.ics` download

## Sitemap

- `/` Home
- `/menu` Menu (browse + demo ordering)
- `/reservations` Booking
- `/confirmed` Confirmation
- `/after-dark` Nightlife
- `/about` About Us (story, visit info, FAQ)
- `/visit` Redirects to `/about?section=visit`
- `/order` Redirects to `/menu`
- `/*` Custom 404

## Wireframes

See `docs/wireframes/`:

- `home-desktop.svg`
- `home-mobile.svg`
- `reservations-desktop.svg`
- `reservations-mobile.svg`
- `confirmation.svg`

## Design system

### Color

Midnight black surfaces with acid lime as the dominant accent and hot pink used sparingly for stickers/events. Bone white text on dark backgrounds; black text on acid-lime CTAs for contrast.

### Typography

- **Anton**: poster-scale display headings
- **Space Grotesk**: body and UI
- **Space Mono**: prices, labels, ticket metadata

### Components

Custom buttons, filters, time-slot radios, accordion FAQ, ticket summary, cart drawer, and mascot variants. No large UI kit; components stay brand-specific.

## Accessibility considerations

- Semantic landmarks and heading hierarchy
- Skip link, focus styles, keyboard-operable nav/cart/accordion
- Form labels, `aria-invalid`, `aria-describedby`, alert summaries
- `prefers-reduced-motion` disables marquee/entrance animations
- Decorative SVGs hidden from assistive tech

**Self-evaluation note:** Accessibility was checked via keyboard walkthrough of the reservation flow, lint/test coverage of labels, and contrast-conscious token choices. This is not a formal WCAG audit.

## Heuristic usability evaluation (self-conducted)

Based on Nielsen’s heuristics:

| Heuristic | Observation | Improvement made |
| --- | --- | --- |
| Visibility of system status | Submit could feel silent | Disabled submitting state + confirmation route |
| Match between system & real world | Times in 24h felt technical | Display 12-hour labels; keep 24h values internally |
| User control | Date change left stale times | Clear selected time when date/availability changes |
| Consistency | Mixed CTA styles | Shared `Button` variants + tokens |
| Error prevention | Past dates possible | `min`/`max` + app validation |
| Recognition | Availability rules opaque | Hints for Chicago TZ and booking window |
| Flexibility | Large parties blocked quietly | Explicit private-events message for >10 guests |
| Aesthetic & minimalist design | Risk of neon overload | Glow reserved for hero/CTAs |
| Error recovery | API failure wiped trust | Retain form values + actionable message |
| Help & documentation | Demo confusion risk | Demo banners + README disclaimer |

## Known limitations

- Booking API is a documented deterministic mock (course script not in repo)
- No real email, payments, or restaurant operations
- Photography is licensed stock, not original restaurant shoots
- Accessibility reviewed via self-evaluation, not third-party audit
