import { useHomeContent } from '../../hooks/useHomeContent'
import CategoryStrip from '../../components/home/CategoryStrip'
import FeaturedMenu from '../../components/home/FeaturedMenu'
import HeroSection from '../../components/home/HeroSection'
import StorySection from '../../components/home/StorySection'
import VisitSection from '../../components/home/VisitSection'

export default function HomePage() {
  const { categories, featuredItems, status, error } = useHomeContent()

  return (
    <main>
      <HeroSection />
      <CategoryStrip categories={categories} status={status} error={error} />
      <FeaturedMenu items={featuredItems} status={status} error={error} />
      <StorySection />
      <VisitSection />
    </main>
  )
}
