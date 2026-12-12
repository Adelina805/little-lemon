import { useEffect } from 'react'
import Hero from '../components/home/Hero'
import FeaturedMenu from '../components/home/FeaturedMenu'
import StoryPreview from '../components/home/StoryPreview'
import AfterDarkPreview from '../components/home/AfterDarkPreview'
import DrinksSpotlight from '../components/home/DrinksSpotlight'
import ReservationCTA from '../components/home/ReservationCTA'

export default function HomePage() {
  useEffect(() => {
    document.title = 'Loud Lime · Good Food. Bad Volume.'
  }, [])

  return (
    <>
      <Hero />
      <FeaturedMenu />
      <StoryPreview />
      <AfterDarkPreview />
      <DrinksSpotlight />
      <ReservationCTA />
    </>
  )
}
