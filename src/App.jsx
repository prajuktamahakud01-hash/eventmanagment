import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import StatsCounter from './components/StatsCounter';
import About from './components/About';
import Services from './components/Services';
import Recognitions from './components/Recognitions';
import MomentsCreated from './components/MomentsCreated';
import TeamShowcase from './components/TeamShowcase';
import ClientsMarquee from './components/ClientsMarquee';
import Testimonials from './components/Testimonials';
import Blog from './components/Blog';
import BrochureCta from './components/BrochureCta';
import Contact from './components/Contact';
import Footer from './components/Footer';
import QuoteModal from './components/QuoteModal';
import LightboxModal from './components/LightboxModal';
import FloatingActions from './components/FloatingActions';

export default function App() {
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [quoteInitialData, setQuoteInitialData] = useState(null);
  const [lightboxItem, setLightboxItem] = useState(null);

  const handleOpenQuote = (customData = null) => {
    setQuoteInitialData(customData);
    setQuoteOpen(true);
  };

  const handleSelectService = (serviceTitle) => {
    handleOpenQuote({
      eventType: serviceTitle,
      services: `Full Management & Production for ${serviceTitle}`,
    });
  };

  return (
    <div className="app-root">
      {/* Sticky Navigation */}
      <Navbar onOpenQuote={() => handleOpenQuote()} />

      {/* Main Content */}
      <main>
        <Hero onOpenQuote={() => handleOpenQuote()} />
        <StatsCounter />
        <About onOpenQuote={() => handleOpenQuote()} />
        <Services onSelectService={handleSelectService} />
        <Recognitions onOpenLightbox={(item) => setLightboxItem(item)} />
        <MomentsCreated onOpenLightbox={(item) => setLightboxItem(item)} />
        <TeamShowcase />
        <ClientsMarquee />
        <Testimonials />
        <Blog />
        <BrochureCta onOpenQuote={() => handleOpenQuote()} />
        <Contact />
      </main>

      {/* Footer */}
      <Footer />

      {/* Floating Actions (WhatsApp & Instant Proposal) */}
      <FloatingActions onOpenQuote={() => handleOpenQuote()} />

      {/* Modals */}
      <QuoteModal
        isOpen={quoteOpen}
        onClose={() => setQuoteOpen(false)}
        initialData={quoteInitialData}
      />

      <LightboxModal
        item={lightboxItem}
        onClose={() => setLightboxItem(null)}
      />
    </div>
  );
}
