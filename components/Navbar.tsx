import React, { useState } from 'react';
import { IMAGES, COMPANY_INFO } from '../constants';

interface Props {
  onNavigate?: (view: string) => void;
  activeView?: string;
}

export const Navbar: React.FC<Props> = ({ onNavigate, activeView = 'home' }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Helper to handle navigation clicks
  const handleNavClick = (viewOrId: string) => {
    setIsMobileMenuOpen(false);

    if (viewOrId.startsWith('#')) {
      // It's an anchor on the homepage
      if (activeView !== 'home' && onNavigate) {
        // If not on home, go to home first
        onNavigate('home');
        // We need to wait for render to scroll, but simple hash nav might fail if component isn't mounted.
        // A simple timeout helps in basic React apps without router
        setTimeout(() => {
          const element = document.querySelector(viewOrId);
          element?.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      } else {
        // Already on home, just scroll
        const element = document.querySelector(viewOrId);
        element?.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      // It's a page navigation (e.g., 'about', 'home', 'contact')
      if (onNavigate) {
        onNavigate(viewOrId);
      }
    }
  };

  const navItems = [
    { label: 'Home', action: 'home' },
    { label: 'About', action: 'about' },
    { label: 'Our Milk', action: '#product' },
    { label: 'Process', action: '#features' },
    { label: 'Contact', action: 'contact' }, // Changed from #contact to contact
  ];

  return (
    <nav className="sticky top-0 w-full z-50 bg-white shadow-sm border-b border-gray-100">
      <div className="container mx-auto px-4 md:px-6 py-4 flex justify-between items-center">
        {/* Mobile Toggle */}
        <button
          className="md:hidden text-2xl text-slate-800"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          <i className={`bx ${isMobileMenuOpen ? 'bx-x' : 'bx-menu'}`}></i>
        </button>

        {/* Logo */}
        <button onClick={() => handleNavClick('home')} className="flex items-center gap-2 group mx-auto md:mx-0">
          <img 
            src={IMAGES.LOGO} 
            alt={COMPANY_INFO.NAME} 
            className="h-10 md:h-12 w-auto object-contain" 
          />
        </button>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <button
              key={item.label}
              onClick={() => handleNavClick(item.action)}
              className={`text-sm font-medium tracking-wide transition-colors uppercase ${
                (activeView === item.action || (activeView === 'home' && item.action === 'home'))
                ? 'text-brandGreen font-bold' 
                : 'text-slate-600 hover:text-brandGreen'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Icons / Action */}
        <div className="flex items-center gap-4 text-slate-600">
          <button className="text-2xl hover:text-brandGreen transition-colors hidden sm:block">
            <i className='bx bx-search'></i>
          </button>
          <button onClick={() => handleNavClick('contact')} className="text-2xl hover:text-brandGreen transition-colors">
             <i className='bx bx-user'></i>
          </button>
          <button onClick={() => handleNavClick('#product')} className="text-2xl hover:text-brandGreen transition-colors relative">
            <i className='bx bx-shopping-bag'></i>
            <span className="absolute -top-1 -right-1 bg-brandGreen text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">1</span>
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <div
        className={`md:hidden fixed inset-0 bg-white z-40 transform transition-transform duration-300 ease-in-out ${
          isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
        style={{ top: '0' }}
      >
         <button
          className="absolute top-6 right-6 text-3xl text-slate-800"
          onClick={() => setIsMobileMenuOpen(false)}
        >
          <i className='bx bx-x'></i>
        </button>

        <div className="flex flex-col items-center gap-8 p-12 mt-10">
          {navItems.map((item) => (
            <button
              key={item.label}
              onClick={() => handleNavClick(item.action)}
              className="text-xl font-medium text-slate-800 hover:text-brandGreen uppercase"
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
};