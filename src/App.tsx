import { MotionConfig } from 'framer-motion';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { WorkSection } from './components/WorkSection';
import { ProcessSection } from './components/ProcessSection';
import { ShowreelSection } from './components/ShowreelSection';
import { ServicesSection } from './components/ServicesSection';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { FloatingDock } from './components/FloatingDock';

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#080808] text-[#F5F2EA]">
        <a
          href="#work"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[120] focus:rounded-full focus:bg-[#D4AF37] focus:px-5 focus:py-2.5 focus:text-xs focus:font-semibold focus:uppercase focus:text-[#080808]"
        >
          Skip to selected works
        </a>

        <div className="grain-overlay" aria-hidden="true" />
        <CustomCursor />
        <Navbar />

        <main>
          <HeroSection />
          <WorkSection />
          <ProcessSection />
          <ShowreelSection />
          <ServicesSection />
          <AboutSection />
          <ContactSection />
        </main>

        <Footer />
        <FloatingDock />
      </div>
    </MotionConfig>
  );
}

export default App;
