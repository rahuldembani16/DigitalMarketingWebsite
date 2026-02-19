import Navbar from './components/Navbar'
import HeroSection from './sections/HeroSection'
import ShowcaseVideo from './sections/ShowcaseVideo'
import LogoBar from './sections/LogoBar'
import AboutSection from './sections/AboutSection'
import MissionSection from './sections/MissionSection'
import WorkSection from './sections/WorkSection'
import ProcessSection from './sections/ProcessSection'
import ServicesSection from './sections/ServicesSection'
import PricingSection from './sections/PricingSection'
import TestimonialsSection from './sections/TestimonialsSection'
import BlogSection from './sections/BlogSection'
import CTASection from './sections/CTASection'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-cream">
      <Navbar />
      <main>
        <HeroSection />
        <ShowcaseVideo />
        <LogoBar />
        <AboutSection />
        <MissionSection />
        <WorkSection />
        <ProcessSection />
        <ServicesSection />
        <PricingSection />
        <TestimonialsSection />
        <BlogSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  )
}

export default App
