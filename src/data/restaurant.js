/** Fictional restaurant details for Loud Lime (educational demo). */
export const restaurant = {
  name: 'Loud Lime',
  legalName: 'Loud Lime Chicago (Demo)',
  tagline: 'GOOD FOOD. BAD VOLUME.',
  secondaryTagline: 'A little louder after dark.',
  phrases: [
    'Chicago nights. Citrus bites.',
    'Turn up the taste.',
    'Stay out. Eat loud.',
    'Not your average squeeze.',
    'Dinner with a side of decibels.',
    'Fresh plates. Late nights.',
    'The good kind of loud.',
    'Table for trouble?',
    "You've got good taste. And a table.",
  ],
  neighborhood: 'West Loop / Fulton Market',
  city: 'Chicago',
  state: 'IL',
  timezone: 'America/Chicago',
  timezoneLabel: 'Central Time (Chicago)',
  // Intentionally non-specific — fictional educational project
  locationNote:
    'Fictional destination inspired by Chicago’s West Loop warehouse-restaurant corridor. Not a real address.',
  phone: '(312) 555-0199',
  email: 'hello@loudlime.demo',
  hours: {
    dinner: [
      { days: 'Tue–Thu', time: '5:00 PM – 10:00 PM' },
      { days: 'Fri–Sat', time: '5:00 PM – 11:00 PM' },
      { days: 'Sun', time: '4:00 PM – 9:00 PM' },
      { days: 'Mon', time: 'Closed' },
    ],
    afterDark: [
      { days: 'Thu', time: '10:00 PM – 1:00 AM · Citrus Frequencies' },
      { days: 'Fri', time: '10:00 PM – 2:00 AM · Green Room' },
      { days: 'Sat', time: '10:00 PM – 2:00 AM · Full Volume' },
      { days: 'Sun', time: '9:00 PM – 12:00 AM · The Come Down' },
    ],
  },
  founders: [
    {
      name: 'Mario',
      role: 'Kitchen lead',
      blurb:
        'Grew up on Mediterranean family recipes and refuses to plate anything that doesn’t make noise on the tongue.',
    },
    {
      name: 'Adrian',
      role: 'Floor & late-night',
      blurb:
        'Chicago nightlife veteran who believes dinner should segue into something louder without losing the food.',
    },
  ],
  accessibility:
    'Step-free entrance from the sidewalk, accessible restrooms, and high-contrast signage. Staff can seat parties near quieter zones on request.',
  parking:
    'Street parking and nearby public garages typical of the West Loop. We do not operate a dedicated lot.',
  transit:
    'Near CTA Green/Pink Line stations serving the West Loop / Fulton Market area. Rideshare drop-off recommended after 10 PM.',
  maxOnlineGuests: 10,
  bookingWindowDays: 90,
  demoDisclaimer:
    'Loud Lime is a fictional restaurant created for the Meta Front-End Developer Capstone. Reservations and orders are demonstrations only — no real bookings, payments, or emails are processed.',
}

export const seatingOptions = [
  { value: 'main', label: 'Main dining room' },
  { value: 'bar', label: 'Bar seating' },
  { value: 'lounge', label: 'Lounge seating' },
  { value: 'none', label: 'No preference' },
]

export const occasionOptions = [
  { value: 'casual', label: 'Casual dinner' },
  { value: 'birthday', label: 'Birthday' },
  { value: 'anniversary', label: 'Anniversary' },
  { value: 'date', label: 'Date night' },
  { value: 'celebration', label: 'Celebration' },
  { value: 'other', label: 'Other' },
]
