import React, { useState } from 'react';
import { COMPANY_INFO } from '../constants';

const AREAS = [
  "Shahapur", "Rajwada", "Station Road", "Jawaharnagar", 
  "Kabnur", "Korochi", "Decospine Road", "Sangli Naka",
  "Panchganga Factory", "Thorat Chowk", "Laxmi Market"
];

// Common pincodes for Ichalkaranji
const VALID_PINCODES = ['416115', '416116', '416121'];

export const DeliveryAreas: React.FC = () => {
  const [pincode, setPincode] = useState('');
  const [status, setStatus] = useState<'idle' | 'success' | 'fail'>('idle');

  const handleCheck = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pincode) return;
    
    // Check if pincode is valid or if user typed 'ichalkaranji'
    if (VALID_PINCODES.includes(pincode.trim()) || pincode.toLowerCase().includes('ichalkaranji')) {
      setStatus('success');
    } else {
      setStatus('fail');
    }
  };

  return (
    <section className="py-20 bg-white border-t border-gray-100">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="text-brandGreen font-bold tracking-widest uppercase text-xs md:text-sm mb-2 block">Coverage Area</span>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-800">Where We Deliver</h2>
          <div className="w-20 h-1 bg-slate-800 mx-auto mt-4 rounded-full"></div>
          <p className="mt-4 text-slate-500 max-w-2xl mx-auto">
            We are currently operating exclusively in <strong>Ichalkaranji City</strong>. 
            Enjoy fresh buffalo milk delivered to your doorstep every morning.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-start">
          
          {/* Map Container */}
          <div className="w-full lg:w-2/3 h-[400px] lg:h-[500px] bg-slate-100 rounded-[2rem] overflow-hidden shadow-lg relative border border-gray-200">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d61102.16279314813!2d74.42582705!3d16.69209585!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc0e213b3e215f9%3A0x63390d4025d50328!2sIchalkaranji%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1716300000000!5m2!1sen!2sin" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Ichalkaranji Map"
              className="w-full h-full grayscale hover:grayscale-0 transition-all duration-700"
            ></iframe>
            
            {/* Overlay Card on Map (Desktop) */}
            <div className="hidden md:block absolute bottom-6 left-6 bg-white/90 backdrop-blur-md p-4 rounded-xl shadow-lg border border-white/50 max-w-xs">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center text-green-600 flex-shrink-0">
                  <i className='bx bx-map-pin text-2xl'></i>
                </div>
                <div>
                  <h4 className="font-bold text-slate-800">Ichalkaranji HQ</h4>
                  <p className="text-xs text-slate-500">Delivering within 10km radius of city center.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Checker Side */}
          <div className="w-full lg:w-1/3">
            <div className="bg-slate-50 rounded-[2rem] p-8 border border-gray-100">
              <h3 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
                <i className='bx bx-search-alt text-brandGreen'></i> Check Availability
              </h3>

              <form onSubmit={handleCheck} className="mb-6 relative">
                <input 
                  type="text" 
                  className="w-full px-5 py-4 pr-12 rounded-xl border border-gray-200 focus:border-brandGreen focus:ring-1 focus:ring-brandGreen outline-none shadow-sm text-slate-700 bg-white placeholder:text-slate-400"
                  placeholder="Enter Pincode (e.g. 416115)"
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value)}
                />
                <button 
                  type="submit" 
                  className="absolute right-2 top-2 bottom-2 w-10 bg-slate-800 text-white rounded-lg flex items-center justify-center hover:bg-slate-700 transition-colors"
                >
                  <i className='bx bx-right-arrow-alt text-2xl'></i>
                </button>
              </form>

              {status === 'success' && (
                <div className="mb-8 p-4 bg-green-100 border border-green-200 rounded-xl text-green-800 flex items-start gap-3 animate-fade-in-up">
                  <i className='bx bxs-check-circle text-xl mt-0.5'></i>
                  <div>
                    <p className="font-bold text-sm">Great News!</p>
                    <p className="text-xs mt-1">We are delivering in your area.</p>
                  </div>
                </div>
              )}

              {status === 'fail' && (
                <div className="mb-8 p-4 bg-red-50 border border-red-100 rounded-xl text-red-800 flex items-start gap-3 animate-fade-in-up">
                  <i className='bx bxs-error-circle text-xl mt-0.5'></i>
                  <div>
                    <p className="font-bold text-sm">Not Available Yet</p>
                    <p className="text-xs mt-1">We currently only serve Ichalkaranji (416115, 416116).</p>
                  </div>
                </div>
              )}

              <div className="border-t border-gray-200 pt-6">
                <h4 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-4">Popular Areas</h4>
                <div className="flex flex-wrap gap-2">
                  {AREAS.map((area) => (
                    <span key={area} className="px-3 py-1.5 bg-white border border-gray-200 rounded-lg text-xs font-medium text-slate-600 shadow-sm">
                      {area}
                    </span>
                  ))}
                  <span className="px-3 py-1.5 bg-gray-100 border border-transparent rounded-lg text-xs font-medium text-slate-400">
                    + more
                  </span>
                </div>
              </div>
            </div>
            
            <div className="mt-6 bg-brandGreen/10 rounded-2xl p-6 border border-brandGreen/20">
               <div className="flex items-center gap-3 mb-2">
                  <i className='bx bxl-whatsapp text-2xl text-green-600'></i>
                  <h4 className="font-bold text-slate-800 text-sm">Unsure about your location?</h4>
               </div>
               <p className="text-xs text-slate-600 mb-3">Send us your live location on WhatsApp and we will confirm instantly.</p>
               <a href={`https://wa.me/${COMPANY_INFO.WHATSAPP}`} target="_blank" className="text-xs font-bold text-brandGreen hover:underline">Chat with us &rarr;</a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};