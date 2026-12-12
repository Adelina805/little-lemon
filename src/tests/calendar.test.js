import { describe, expect, it } from 'vitest'
import { buildReservationICS } from '../utils/calendar'

describe('buildReservationICS', () => {
  it('generates a valid ICS document with Chicago TZID', () => {
    const ics = buildReservationICS({
      reference: 'LL-123456',
      firstName: 'Ada',
      lastName: 'Lovelace',
      date: '2026-12-20',
      time: '19:00',
      guests: 2,
      occasion: 'birthday',
      seating: 'main',
    })

    expect(ics).toContain('BEGIN:VCALENDAR')
    expect(ics).toContain('BEGIN:VEVENT')
    expect(ics).toContain('TZID=America/Chicago')
    expect(ics).toContain('UID:LL-123456@loudlime.demo')
    expect(ics).toContain('END:VCALENDAR')
  })
})
