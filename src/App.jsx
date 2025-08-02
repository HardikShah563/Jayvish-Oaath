import './styles/App.css'

import TopNavigation from './components/TopNavigation'
import HeroSection from './components/HeroSection'
import MarqueeBar from './components/MarqueeBar'
import SocialBar from './components/SocialBar'
import CollectionSection from './components/CollectionSection'
import TabFilter from './components/TabFilter'
import ProductGrid from './components/ProductGrid'
import FeatureSection from './components/FeatureSection'
import FooterSection from './components/Footer'
import FullWinters from './components/FullWinters'
import NewsLetter from './components/NewsLetter'
function App() {
  return (
    <div className="min-h-screen bg-white">
      {/* Top Navigation */}
      <TopNavigation />

      {/* Hero Section */}
      <HeroSection />

      {/* Social Media Bar */}
      <SocialBar />

      {/* Marquee */}
      <MarqueeBar />

      {/* Our Collection */}
      <CollectionSection />

      {/* Tab Filter */}
      <TabFilter />

      {/* Product Grid */}
      <ProductGrid />

      {/* Feature Section */}
      <FeatureSection />

      {/* Full Winters Section */}
      <FullWinters />

      {/*newsletter section */}
      <NewsLetter/>



      {/* Footer */}
      <FooterSection />
    </div>
  );
}

export default App
