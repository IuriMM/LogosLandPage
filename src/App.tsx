import { useState } from 'react';
import { GlowingBackground } from './components/GlowingBackground';
import { InteractiveWizard } from './components/InteractiveWizard';
import { Navbar } from './sections/Navbar';
import { Hero } from './sections/Hero';
import { About } from './sections/About';
import { Services } from './sections/Services';
import { Testimonials } from './sections/Testimonials';
import { FAQ } from './sections/FAQ';
import { Footer } from './sections/Footer';

export default function Landpage() {
  const [isWizardOpen, setIsWizardOpen] = useState(false);

  return (
    <div className="relative min-h-screen bg-[#030303] text-white selection:bg-brand-green selection:text-black antialiased">
      {/* Dynamic Glowing particles & Ambient Orbs Background */}
      <GlowingBackground />

      <div className="relative z-10">
        <Navbar onOpenWizard={() => setIsWizardOpen(true)} />
        <Hero onOpenWizard={() => setIsWizardOpen(true)} />
        <About />
        <Services />
        <Testimonials />
        <FAQ onOpenWizard={() => setIsWizardOpen(true)} />
        <Footer />
      </div>

      {/* Interactive Modal Wizard */}
      <InteractiveWizard 
        isOpen={isWizardOpen} 
        onClose={() => setIsWizardOpen(false)} 
      />
    </div>
  );
}

