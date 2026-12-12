import { describe, expect, it, vi, beforeEach, afterEach } from 'vitest'
import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { BookingProvider } from '../context/BookingContext'
import BookingPage from '../pages/BookingPage'
import ConfirmedBooking from '../pages/ConfirmedBooking'
import * as bookingAPI from '../services/bookingAPI'
import { addDaysISO, getTodayISO } from '../utils/dates'

function renderBookingFlow(initialPath = '/reservations') {
  return render(
    <MemoryRouter initialEntries={[initialPath]}>
      <BookingProvider>
        <Routes>
          <Route path="/reservations" element={<BookingPage />} />
          <Route path="/confirmed" element={<ConfirmedBooking />} />
        </Routes>
      </BookingProvider>
    </MemoryRouter>,
  )
}

describe('BookingForm', () => {
  beforeEach(() => {
    vi.spyOn(bookingAPI, 'fetchAPI').mockReturnValue(['17:00', '18:00', '19:00'])
    vi.spyOn(bookingAPI, 'submitAPI').mockReturnValue(true)
    window.sessionStorage.clear()
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('renders required fields with accessible labels', () => {
    renderBookingFlow()
    expect(screen.getByLabelText(/reservation date/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/number of guests/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/occasion/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/first name/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/last name/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/^email$/i)).toBeInTheDocument()
  })

  it('sets date input constraints', () => {
    renderBookingFlow()
    const date = screen.getByLabelText(/reservation date/i)
    expect(date).toHaveAttribute('min', getTodayISO())
    expect(date).toHaveAttribute('max')
  })

  it('sets guest count constraints', () => {
    renderBookingFlow()
    const guests = screen.getByLabelText(/number of guests/i)
    expect(guests).toHaveAttribute('min', '1')
    expect(guests).toHaveAttribute('max', '10')
  })

  it('prevents submission when required fields are missing and does not call submitAPI', async () => {
    const user = userEvent.setup()
    renderBookingFlow()
    await user.click(screen.getByRole('button', { name: /confirm reservation/i }))
    expect(bookingAPI.submitAPI).not.toHaveBeenCalled()
    expect(await screen.findByRole('alert')).toBeInTheDocument()
  })

  it('rejects invalid emails without calling submitAPI', async () => {
    const user = userEvent.setup()
    renderBookingFlow()
    const future = addDaysISO(getTodayISO(), 3)

    fireEvent.change(screen.getByLabelText(/reservation date/i), { target: { value: future } })
    await user.click(screen.getByRole('radio', { name: /5:00 PM/i }))
    await user.type(screen.getByLabelText(/first name/i), 'Ada')
    await user.type(screen.getByLabelText(/last name/i), 'Lovelace')
    await user.type(screen.getByLabelText(/^email$/i), 'not-an-email')
    await user.click(screen.getByRole('button', { name: /confirm reservation/i }))

    expect(bookingAPI.submitAPI).not.toHaveBeenCalled()
    expect(await screen.findByRole('alert')).toBeInTheDocument()
    expect(screen.getAllByText(/valid email/i).length).toBeGreaterThan(0)
  })

  it('updates available times when the date changes', async () => {
    const user = userEvent.setup()
    bookingAPI.fetchAPI
      .mockReturnValueOnce(['17:00', '18:00'])
      .mockReturnValueOnce(['20:00', '21:00'])

    renderBookingFlow()
    const future = addDaysISO(getTodayISO(), 4)
    await user.clear(screen.getByLabelText(/reservation date/i))
    await user.type(screen.getByLabelText(/reservation date/i), future)

    await waitFor(() => {
      expect(bookingAPI.fetchAPI).toHaveBeenCalled()
    })
  })

  it('submits valid data and navigates to confirmation', async () => {
    const user = userEvent.setup()
    renderBookingFlow()
    const future = addDaysISO(getTodayISO(), 5)

    fireEvent.change(screen.getByLabelText(/reservation date/i), { target: { value: future } })
    await user.click(await screen.findByRole('radio', { name: /5:00 PM/i }))
    fireEvent.change(screen.getByLabelText(/number of guests/i), { target: { value: '2' } })
    await user.selectOptions(screen.getByLabelText(/occasion/i), 'birthday')
    await user.selectOptions(screen.getByLabelText(/seating preference/i), 'bar')
    await user.type(screen.getByLabelText(/first name/i), 'Ada')
    await user.type(screen.getByLabelText(/last name/i), 'Lovelace')
    await user.type(screen.getByLabelText(/^email$/i), 'ada@example.com')

    await user.click(screen.getByRole('button', { name: /confirm reservation/i }))

    await waitFor(() => {
      expect(bookingAPI.submitAPI).toHaveBeenCalled()
    })
    expect(await screen.findByText(/you.?re on the list/i)).toBeInTheDocument()
    expect(screen.getByText(/Ada Lovelace/i)).toBeInTheDocument()
  })

  it('shows an error and retains values when submitAPI fails', async () => {
    bookingAPI.submitAPI.mockReturnValue(false)
    const user = userEvent.setup()
    renderBookingFlow()
    const future = addDaysISO(getTodayISO(), 6)

    fireEvent.change(screen.getByLabelText(/reservation date/i), { target: { value: future } })
    await user.click(await screen.findByRole('radio', { name: /6:00 PM/i }))
    await user.type(screen.getByLabelText(/first name/i), 'Ada')
    await user.type(screen.getByLabelText(/last name/i), 'Lovelace')
    await user.type(screen.getByLabelText(/^email$/i), 'ada@example.com')
    await user.click(screen.getByRole('button', { name: /confirm reservation/i }))

    expect(await screen.findByText(/couldn.?t complete your reservation/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/first name/i)).toHaveValue('Ada')
    expect(screen.getByLabelText(/^email$/i)).toHaveValue('ada@example.com')
  })

  it('handles direct confirmation navigation without booking data', () => {
    renderBookingFlow('/confirmed')
    expect(screen.getByText(/no reservation on this ticket stub/i)).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /reserve a table/i })).toBeInTheDocument()
  })
})
