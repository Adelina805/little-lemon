import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Accordion from '../components/ui/Accordion'

describe('Accordion', () => {
  it('toggles panels with accessible expanded state', async () => {
    const user = userEvent.setup()
    render(
      <Accordion
        items={[
          { question: 'Do I need a reservation?', answer: 'Recommended on weekends.' },
          { question: 'Is there a dress code?', answer: 'Stylish casual.' },
        ]}
      />,
    )

    const trigger = screen.getByRole('button', { name: /do i need a reservation/i })
    expect(trigger).toHaveAttribute('aria-expanded', 'false')
    await user.click(trigger)
    expect(trigger).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getByText(/recommended on weekends/i)).toBeVisible()
  })
})
