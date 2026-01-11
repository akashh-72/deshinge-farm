import React, { useState } from 'react';
import { TopBar } from './components/TopBar';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { RunningText } from './components/RunningText';
import { About } from './components/About';
import { Features } from './components/Features';
import { ProductSection } from './components/ProductSection';
import { Testimonials } from './components/Testimonials';
import { DeliveryAreas } from './components/DeliveryAreas';
import { Footer } from './components/Footer';
import { OrderModal } from './components/OrderModal';
import { ProductDetailsPage } from './components/ProductDetailsPage';
import { AboutPage } from './components/AboutPage';
import { ContactPage } from './components/ContactPage'; // Import new Contact Page
import { COMPANY_INFO } from './constants';

type ViewState = 'home' | 'product-details' | 'about' | 'contact';

const App: React.FC = () => {
  const [isOrderModalOpen, setIsOrderModalOpen] = useState(false);
  const [view, setView] = useState<ViewState>('home');

  const navigateTo = (newView: string) => {
    // Type guard handling
    if (newView === 'home' || newView === 'product-details' || newView === 'about' || newView === 'contact') {
        setView(newView as ViewState);
        window.scrollTo(0, 0);
    }
  };

  const commonProps = {
    onNavigate: navigateTo
  };

  // Render Logic
  const renderContent = () => {
    switch (view) {
      case 'product-details':
        return (
          <>
            <TopBar />
            <ProductDetailsPage 
              onBack={() => navigateTo('home')} 
              onOrder={() => setIsOrderModalOpen(true)} 
            />
          </>
        );
      case 'about':
        return (
          <>
            <TopBar />
            <AboutPage onNavigate={navigateTo} />
          </>
        );
      case 'contact':
        return (
          <>
            <TopBar />
            <ContactPage onNavigate={navigateTo} />
          </>
        );
      default: // 'home'
        return (
          <>
            <TopBar />
            <Navbar onNavigate={navigateTo} activeView='home' />
            <main>
              <Hero />
              <RunningText />
              <ProductSection 
                onOrderClick={() => setIsOrderModalOpen(true)} 
                onViewDetails={() => navigateTo('product-details')}
              />
              <Features />
              {/* We keep the section about on home as a teaser */}
              <Testimonials />
              <DeliveryAreas />
            </main>
            <Footer />
          </>
        );
    }
  };

  return (
    <div className="min-h-screen relative">
      {renderContent()}

      {/* Floating Action Button (WhatsApp) - Global */}
      <a
        href={`https://wa.me/${COMPANY_INFO.WHATSAPP}`}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 w-14 h-14 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-2xl hover:bg-[#1faa53] transition-all hover:scale-110 z-40"
        aria-label="Chat on WhatsApp"
      >
        <i className='bx bxl-whatsapp text-4xl'></i>
      </a>

      {/* Global Order Modal */}
      <OrderModal isOpen={isOrderModalOpen} onClose={() => setIsOrderModalOpen(false)} />
    </div>
  );
};

export default App;