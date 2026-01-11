import React, { useState, useEffect } from 'react';
import { IMAGES, COMPANY_INFO } from '../constants';

export const Hero: React.FC = () => {
  const [currentImageIdx, setCurrentImageIdx] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIdx((prev) => (prev + 1) % IMAGES.HERO.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    // Mobile: Use aspect ratio of the image (1500/636 ≈ 2.35) to show full image content perfectly.
    // Desktop: Use fixed height for immersive feel.
    <section id="home" className="relative w-full aspect-[2.35/1] md:aspect-auto md:h-[85vh] overflow-hidden bg-slate-900 group">
      {/* Background Carousel */}
      {IMAGES.HERO.map((img, index) => (
        <div
          key={img}
          className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ease-in-out ${
            index === currentImageIdx ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <img
            src={img}
            alt={`Farm Hero ${index + 1}`}
            className="w-full h-full object-cover"
          />
          {/* Subtle overlay */}
          <div className="absolute inset-0 bg-black/10 md:bg-black/20"></div>
        </div>
      ))}

      {/* Carousel Dots */}
      <div className="absolute bottom-2 md:bottom-6 left-1/2 transform -translate-x-1/2 flex gap-2 md:gap-3 z-20">
        {IMAGES.HERO.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentImageIdx(index)}
            className={`transition-all duration-300 rounded-full shadow-md ${
              index === currentImageIdx 
                ? 'w-4 h-1.5 md:w-8 md:h-2.5 bg-white' 
                : 'w-1.5 h-1.5 md:w-2.5 md:h-2.5 bg-white/50 hover:bg-white/80'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      {/* Navigation Arrows (Desktop Only) */}
      <button 
        onClick={() => setCurrentImageIdx((prev) => (prev - 1 + IMAGES.HERO.length) % IMAGES.HERO.length)}
        className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity hidden md:flex"
      >
        <i className='bx bx-chevron-left text-3xl'></i>
      </button>
      <button 
        onClick={() => setCurrentImageIdx((prev) => (prev + 1) % IMAGES.HERO.length)}
        className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity hidden md:flex"
      >
        <i className='bx bx-chevron-right text-3xl'></i>
      </button>
    </section>
  );
};