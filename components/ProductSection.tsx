import React, { useState } from 'react';
import { IMAGES } from '../constants';

interface Props {
  onOrderClick: () => void;
  onViewDetails?: () => void;
}

export const ProductSection: React.FC<Props> = ({ onOrderClick, onViewDetails }) => {
  const [selectedImageIdx, setSelectedImageIdx] = useState(0);
  const [zoomStyle, setZoomStyle] = useState<React.CSSProperties>({ 
    transform: 'scale(1)',
    transition: 'transform 0.3s ease-out'
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLImageElement>) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;
    
    setZoomStyle({
      transformOrigin: `${x}% ${y}%`,
      transform: 'scale(2)',
      transition: 'transform 0.05s linear' 
    });
  };

  const handleMouseLeave = () => {
    setZoomStyle({
      transformOrigin: 'center center',
      transform: 'scale(1)',
      transition: 'transform 0.3s ease-out'
    });
  };

  return (
    <section id="product" className="py-12 md:py-20 bg-gradient-to-b from-white to-slate-50">
      <div className="container mx-auto px-4 md:px-6">
        
        {/* Section Header */}
        <div className="text-center mb-10 md:mb-16">
          <span className="text-brandGreen font-bold tracking-widest uppercase text-xs md:text-sm mb-2 block">Premium Quality</span>
          <h2 className="text-3xl md:text-5xl font-bold text-slate-800">Our Signature Milk</h2>
          <div className="w-16 md:w-20 h-1 bg-slate-800 mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Single Product Card */}
        <div className="max-w-6xl mx-auto bg-white rounded-3xl md:rounded-[2.5rem] shadow-xl md:shadow-2xl overflow-hidden border border-gray-100 relative">
          
          {/* Badge */}
          <div className="absolute top-0 right-0 bg-brandGreen text-white px-5 py-2 md:px-8 md:py-3 rounded-bl-2xl md:rounded-bl-[2.5rem] font-bold z-30 text-xs md:text-lg shadow-lg tracking-wide uppercase">
            Best Seller
          </div>

          <div className="flex flex-col md:flex-row items-stretch">
            
            {/* Left: Visuals - Full Coverage */}
            <div className="w-full md:w-1/2 bg-[#F2F6F0] relative overflow-hidden min-h-[450px] md:min-h-[600px] group">
               
               {/* Main Image - Absolute Full Fill */}
               <div 
                  key={selectedImageIdx} 
                  className="absolute inset-0 w-full h-full z-10 animate-fade-in-up"
               >
                 <img 
                   src={IMAGES.PRODUCT[selectedImageIdx]} 
                   alt="Buffalo Milk Bottle" 
                   onMouseMove={handleMouseMove}
                   onMouseLeave={handleMouseLeave}
                   style={zoomStyle}
                   className="w-full h-full object-cover object-center cursor-zoom-in"
                 />
               </div>
               
               {/* Overlay Gradient for Thumbnails Visibility */}
               <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black/20 to-transparent z-20 pointer-events-none"></div>

               {/* Thumbnails - Floating at bottom */}
               <div className="absolute bottom-6 md:bottom-8 left-0 right-0 flex justify-center gap-3 md:gap-4 z-30 px-4">
                 {IMAGES.PRODUCT.map((img, idx) => (
                    <div 
                      key={idx} 
                      onClick={() => setSelectedImageIdx(idx)}
                      className={`w-14 h-14 md:w-20 md:h-20 rounded-xl border-2 shadow-lg overflow-hidden bg-white cursor-pointer transition-all hover:-translate-y-1 ${
                        selectedImageIdx === idx 
                          ? 'border-brandGreen ring-2 ring-brandGreen/20 scale-110' 
                          : 'border-white hover:border-brandGreen'
                      }`}
                    >
                        <img src={img} className="w-full h-full object-cover" alt={`view-${idx}`}/>
                    </div>
                 ))}
               </div>
            </div>

            {/* Right: Details */}
            <div className="w-full md:w-1/2 p-6 md:p-14 lg:p-20 flex flex-col justify-center bg-white relative z-10">
              
              <div className="flex items-center gap-2 mb-3 md:mb-5">
                <div className="flex text-amber-400 text-sm md:text-xl">
                  <i className='bx bxs-star'></i>
                  <i className='bx bxs-star'></i>
                  <i className='bx bxs-star'></i>
                  <i className='bx bxs-star'></i>
                  <i className='bx bxs-star-half'></i>
                </div>
                <span className="text-slate-400 text-xs md:text-base font-medium tracking-wide">(120+ Verified Reviews)</span>
              </div>

              <h1 className="text-3xl md:text-5xl font-bold text-slate-800 mb-2 md:mb-3 leading-tight">Deshinge Buffalo Milk</h1>
              <p className="text-slate-500 text-base md:text-xl mb-6 md:mb-8 font-medium">100% Raw & Unpasteurized • Farm Fresh</p>

              <div className="flex items-baseline gap-2 md:gap-3 mb-8 md:mb-10 pb-6 md:pb-8 border-b border-gray-100">
                <span className="text-4xl md:text-6xl font-bold text-slate-800">₹80</span>
                <span className="text-base md:text-2xl text-slate-400 font-medium">/ Liter</span>
              </div>

              <p className="text-slate-600 text-sm md:text-lg leading-relaxed mb-8 md:mb-10 text-justify">
                Experience the authentic taste of village dairy. Our buffalo milk is sourced daily from free-grazing cattle, ensuring maximum nutrition, thicker cream, and a naturally sweet taste that packaged milk can never match.
              </p>

              {/* Key Features Icons */}
              <div className="grid grid-cols-2 gap-y-4 gap-x-4 md:gap-x-8 mb-8 md:mb-12">
                {[
                  { icon: 'bx-check-shield', text: 'Antibiotic Free' },
                  { icon: 'bx-leaf', text: 'Grass Fed' },
                  { icon: 'bx-time-five', text: '4hr Delivery' },
                  { icon: 'bx-test-tube', text: 'Lab Tested' }
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-green-50 flex items-center justify-center text-brandGreen flex-shrink-0">
                      <i className={`bx ${item.icon} text-lg md:text-xl`}></i>
                    </div>
                    <span className="text-slate-700 font-semibold text-xs md:text-base">{item.text}</span>
                  </div>
                ))}
              </div>

              {/* Actions */}
              <div className="flex flex-col gap-4">
                <div className="flex flex-col md:flex-row gap-4">
                    <button 
                      onClick={onOrderClick}
                      className="flex-1 px-6 py-4 md:py-5 bg-slate-900 text-white rounded-xl font-bold text-base md:text-xl hover:bg-slate-800 transition-all shadow-xl hover:shadow-2xl flex items-center justify-center gap-3 transform hover:-translate-y-0.5"
                    >
                      <i className='bx bxl-whatsapp text-2xl md:text-3xl'></i> Order Now
                    </button>
                    {onViewDetails && (
                        <button 
                            onClick={onViewDetails}
                            className="px-6 py-4 md:py-5 border-2 border-slate-200 text-slate-700 rounded-xl font-bold text-base md:text-xl hover:border-slate-800 hover:text-slate-800 transition-all flex items-center justify-center gap-2"
                        >
                            View Full Details
                        </button>
                    )}
                </div>
                <p className="text-[10px] md:text-sm text-slate-400 text-center flex items-center justify-center gap-1">
                  <i className='bx bx-info-circle'></i> Available for daily subscription in selected areas.
                </p>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};