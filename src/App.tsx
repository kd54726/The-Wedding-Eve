import LoadingScreen from './components/LoadingScreen';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import TrustSection from './components/TrustSection';

import JourneySection from './components/JourneySection';
import PortfolioSection from './components/PortfolioSection';
import WhyChooseSection from './components/WhyChooseSection';
import DestinationsSection from './components/DestinationsSection';
import CTABanner from './components/CTABanner';
import TestimonialsSection from './components/TestimonialsSection';
import FounderSection from './components/FounderSection';
import SocialGallery from './components/SocialGallery';
import ConsultationSection from './components/ConsultationSection';
import Footer from './components/Footer';
import MobileCTA from './components/MobileCTA';

export default function App() {
  return (
    <div className="min-h-screen bg-ivory">
      <LoadingScreen />
      <Navbar />
      <HeroSection />
      <TrustSection />

      <JourneySection />
      {/* <PortfolioSection /> */}

      <WhyChooseSection />
      <DestinationsSection />
      <CTABanner />
      <TestimonialsSection />
      <FounderSection />
      <SocialGallery />
      <ConsultationSection />
      <Footer />
      <MobileCTA />
    </div>
  );
}
