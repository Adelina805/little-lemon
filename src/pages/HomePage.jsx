import Hero from '../components/home/Hero'
import FeaturedMenu from '../components/home/FeaturedMenu'
import StoryPreview from '../components/home/StoryPreview'
import AfterDarkPreview from '../components/home/AfterDarkPreview'
import DrinksSpotlight from '../components/home/DrinksSpotlight'
import ReservationCTA from '../components/home/ReservationCTA'
import useDocumentMeta from '../hooks/useDocumentMeta'

export default function HomePage() {
  useDocumentMeta(
    'Loud Lime · Little Lemon Meta Front-End Developer Capstone',
    'Loud Lime is a creative reinterpretation of Little Lemon for the Meta Front-End Developer Capstone: a fictional Chicago restaurant demo with Mediterranean plates, citrus-forward flavors, and a React reservation workflow.',
  )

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
