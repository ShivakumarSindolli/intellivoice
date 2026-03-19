import React, { useState } from 'react'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import Stats from '../components/Stats'
import Features from '../components/Features'
import DomainParams from '../components/DomainParams'
import HowItWorks from '../components/HowItWorks'
import SolutionsPreview from '../components/SolutionsPreview'
import DemoPreview from '../components/DemoPreview'
import DocsPreview from '../components/DocsPreview'
import AnalyticsCards from '../components/AnalyticsCards'
import Testimonials from '../components/Testimonials'
import CTASection from '../components/CTASection'
import PricingTeaser from '../components/PricingTeaser'
import Footer from '../components/Footer'
import OnboardingModal from '../components/OnboardingModal'
import ScrollProgress from '../components/ScrollProgress'

export default function Home() {
  const [showOnboarding, setShowOnboarding] = useState(false)

  return (
    <div className="min-h-screen bg-[#0b1220]">
      <ScrollProgress />
      <Navbar onGetStarted={() => setShowOnboarding(true)} />
      <Hero onGetStarted={() => setShowOnboarding(true)} />
      <Stats />
      <Features />
      <DomainParams />
      <SolutionsPreview />
      <HowItWorks />
      <DemoPreview />
      <DocsPreview />
      <AnalyticsCards />
      <Testimonials />
      <PricingTeaser />
      <CTASection onGetStarted={() => setShowOnboarding(true)} />
      <Footer />
      <OnboardingModal open={showOnboarding} onClose={() => setShowOnboarding(false)} />
    </div>
  )
}
