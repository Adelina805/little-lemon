import { useEffect } from 'react'
import BookingForm from '../components/booking/BookingForm'
import BookingSummary from '../components/booking/BookingSummary'
import LimeMascot from '../components/brand/LimeMascot'
import PageBanner from '../components/ui/PageBanner'
import { useBooking } from '../context/BookingContext'
import { siteImages } from '../data/images'
import styles from './BookingPage.module.css'

export default function BookingPage() {
  const { form } = useBooking()

  useEffect(() => {
    document.title = 'Reserve a Table · Loud Lime'
  }, [])

  return (
    <div className={`page ${styles.page}`}>
      <PageBanner
        image={siteImages.interior}
        alt="Dim restaurant dining room with banquettes and warm lighting"
        title="You bring the crew. We'll bring the noise."
        lede="Pick a date, grab an open time, and lock in your table. Demo availability changes by day."
        objectPosition="center 45%"
      />

      <div className={`container ${styles.layout}`}>
        <div className={styles.formCol}>
          <BookingForm />
        </div>
        <div className={styles.side}>
          <BookingSummary form={form} />
          <LimeMascot variant="full" className={styles.mascot} wiggle />
        </div>
      </div>
    </div>
  )
}
