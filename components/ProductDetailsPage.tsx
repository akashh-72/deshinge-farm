import React, { useState, useEffect } from 'react';
import { IMAGES } from '../constants';
import { Navbar } from './Navbar';
import { Footer } from './Footer';

interface Props {
  onBack: () => void;
  onOrder: () => void;
}

const TABS = ['Description', 'Nutrition Facts', 'Storage & Usage', 'FAQ'];

export const ProductDetailsPage: React.FC<Props> = ({ onBack, onOrder }) => {
  const [activeTab, setActiveTab] = useState(0);
  const [selectedImage, setSelectedImage] = useState(0);
  const [zoomStyle, setZoomStyle] = useState<React.CSSProperties>({ transform: 'scale(1)' });

  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLImageElement>) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;
    setZoomStyle({
      transformOrigin: `${x}% ${y}%`,
      transform: 'scale(2)',
    });
  };

  const handleMouseLeave = () => {
    setZoomStyle({ transform: 'scale(1)', transition: 'transform 0.2s ease-out' });
  };

  return (
    <div className="bg-white min-h-screen animate-fade-in-up">
      {/* Reusing Navbar for consistency, though we could simplify it */}
      <Navbar />
      
      {/* Breadcrumb / Back Navigation */}
      <div className="bg-slate-50 border-b border-gray-200 sticky top-[72px] z-30">
        <div className="container mx-auto px-4 py-3 flex items-center gap-2 text-sm text-slate-500">
          <button onClick={onBack} className="hover:text-brandGreen flex items-center gap-1">
            <i className='bx bx-home'></i> Home
          </button>
          <span>/</span>
          <span className="text-slate-800 font-medium">Buffalo Milk</span>
        </div>
      </div>

      <main className="container mx-auto px-4 py-8 md:py-12">
        <div className="flex flex-col lg:flex-row gap-10 xl:gap-16">
          
          {/* Left Column: Images */}
          <div className="w-full lg:w-1/2">
            {/* Image Container: Removed padding, added overflow-hidden and size constraints */}
            <div className="bg-[#F2F6F0] rounded-3xl mb-4 relative overflow-hidden group border border-gray-100 h-[400px] md:h-[550px] flex items-center justify-center">
              <img 
                src={IMAGES.PRODUCT[selectedImage]} 
                alt="Product View" 
                className="w-full h-full object-cover object-center drop-shadow-2xl cursor-zoom-in transition-transform duration-100"
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                style={zoomStyle}
              />
              <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs text-slate-500 pointer-events-none z-20">
                <i className='bx bx-zoom-in'></i> Hover to Zoom
              </div>
            </div>
            <div className="flex gap-4 overflow-x-auto pb-2">
              {IMAGES.PRODUCT.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(idx)}
                  className={`w-20 h-20 flex-shrink-0 rounded-xl border-2 overflow-hidden ${selectedImage === idx ? 'border-brandGreen' : 'border-gray-100 hover:border-gray-300'}`}
                >
                  <img src={img} className="w-full h-full object-cover" alt={`thumb-${idx}`} />
                </button>
              ))}
            </div>
          </div>

          {/* Right Column: Info */}
          <div className="w-full lg:w-1/2">
            <div className="mb-2 flex items-center gap-2">
              <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-bold uppercase tracking-wider">In Stock</span>
              <span className="px-3 py-1 bg-amber-100 text-amber-700 rounded-full text-xs font-bold uppercase tracking-wider">Farm Fresh</span>
            </div>
            
            <h1 className="text-3xl md:text-5xl font-bold text-slate-900 mb-4 leading-tight">Deshinge Pure Buffalo Milk</h1>
            
            <div className="flex items-center gap-4 mb-6">
              <div className="flex text-amber-400 text-lg">
                <i className='bx bxs-star'></i><i className='bx bxs-star'></i><i className='bx bxs-star'></i><i className='bx bxs-star'></i><i className='bx bxs-star'></i>
              </div>
              <span className="text-slate-500 text-sm border-l border-gray-300 pl-4">120+ Reviews</span>
            </div>

            <div className="flex items-baseline gap-2 mb-8">
              <span className="text-5xl font-bold text-slate-900">₹80</span>
              <span className="text-xl text-slate-500 font-medium">/ Liter</span>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4 flex-col sm:flex-row mb-8">
              <button 
                onClick={onOrder}
                className="flex-1 bg-slate-900 text-white py-4 rounded-xl font-bold text-lg hover:bg-slate-800 transition-all shadow-xl hover:shadow-2xl flex items-center justify-center gap-2 transform active:scale-95"
              >
                <i className='bx bxl-whatsapp text-2xl'></i> Order Now
              </button>
            </div>

            {/* Reassurance / Product Highlights Section */}
            <div className="bg-slate-50 rounded-2xl p-6 md:p-8 border border-slate-100">
               <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2 text-lg">
                  <i className='bx bxs-badge-check text-brandGreen text-xl'></i> Pure & Natural Promise
               </h3>
               <p className="text-slate-600 leading-relaxed mb-6">
                 Sourced directly from our free-grazing buffaloes in Kavathe Mahankal. Unprocessed, unpasteurized, and delivered within hours of milking. Enjoy the thickest cream layer and naturally sweet taste.
               </p>

               <div className="grid grid-cols-2 gap-4">
                 {[
                   'Antibiotic Free',
                   'No Preservatives',
                   'High Fat Content',
                   'Lab Tested'
                 ].map((item, idx) => (
                   <div key={idx} className="flex items-center gap-3">
                     <div className="w-6 h-6 rounded-full bg-white border border-gray-200 flex items-center justify-center text-brandGreen flex-shrink-0">
                       <i className='bx bx-check font-bold'></i>
                     </div>
                     <span className="text-sm md:text-base font-medium text-slate-700">{item}</span>
                   </div>
                 ))}
               </div>
            </div>

          </div>
        </div>

        {/* Detailed Tabs Section */}
        <div className="mt-20">
          <div className="flex flex-wrap gap-8 border-b border-gray-200 mb-8">
            {TABS.map((tab, idx) => (
              <button
                key={idx}
                onClick={() => setActiveTab(idx)}
                className={`pb-4 text-lg font-medium transition-colors relative ${
                  activeTab === idx 
                    ? 'text-brandGreen' 
                    : 'text-slate-400 hover:text-slate-600'
                }`}
              >
                {tab}
                {activeTab === idx && (
                  <div className="absolute bottom-0 left-0 w-full h-1 bg-brandGreen rounded-t-full"></div>
                )}
              </button>
            ))}
          </div>

          <div className="min-h-[300px]">
            {/* Description Tab */}
            {activeTab === 0 && (
              <div className="animate-fade-in-up space-y-6 max-w-4xl">
                <p className="text-slate-600 leading-relaxed">
                  Our buffalo milk is more than just a drink; it's a superfood. Unlike commercial packet milk which undergoes heavy processing (pasteurization and homogenization), our milk is <strong>Raw</strong>. This means all the natural enzymes, good bacteria, and vitamins are intact.
                </p>
                <h3 className="text-xl font-bold text-slate-800">Why Buffalo Milk?</h3>
                <ul className="space-y-3">
                   <li className="flex gap-3">
                     <i className='bx bxs-circle text-[8px] mt-2 text-brandGreen'></i>
                     <span className="text-slate-600"><strong>Better Sleep:</strong> High in tryptophan, which helps induce sleep.</span>
                   </li>
                   <li className="flex gap-3">
                     <i className='bx bxs-circle text-[8px] mt-2 text-brandGreen'></i>
                     <span className="text-slate-600"><strong>Heart Health:</strong> Lower cholesterol compared to many commercial dairy products due to natural sourcing.</span>
                   </li>
                   <li className="flex gap-3">
                     <i className='bx bxs-circle text-[8px] mt-2 text-brandGreen'></i>
                     <span className="text-slate-600"><strong>Rich Texture:</strong> Ideal for making Tea (Chai), Coffee, Curd, Paneer, and Ghee at home.</span>
                   </li>
                </ul>
              </div>
            )}

            {/* Nutrition Tab */}
            {activeTab === 1 && (
              <div className="animate-fade-in-up">
                <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden max-w-2xl">
                  <table className="w-full text-left">
                    <thead className="bg-slate-50 border-b border-gray-200">
                      <tr>
                        <th className="p-4 text-slate-800 font-bold">Nutrient</th>
                        <th className="p-4 text-slate-800 font-bold">Amount per 100ml</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      <tr><td className="p-4 text-slate-600">Energy</td><td className="p-4 font-medium text-slate-800">97 Kcal</td></tr>
                      <tr><td className="p-4 text-slate-600">Total Fat</td><td className="p-4 font-medium text-slate-800">7.0g - 8.5g</td></tr>
                      <tr><td className="p-4 text-slate-600">Protein</td><td className="p-4 font-medium text-slate-800">3.8g</td></tr>
                      <tr><td className="p-4 text-slate-600">Carbohydrates</td><td className="p-4 font-medium text-slate-800">5.2g</td></tr>
                      <tr><td className="p-4 text-slate-600">Calcium</td><td className="p-4 font-medium text-slate-800">410mg</td></tr>
                    </tbody>
                  </table>
                </div>
                <p className="mt-4 text-xs text-slate-400">*Approximate values based on regular lab tests.</p>
              </div>
            )}

            {/* Storage Tab */}
            {activeTab === 2 && (
              <div className="animate-fade-in-up space-y-6 max-w-3xl">
                <div className="flex gap-6 items-start">
                  <div className="w-12 h-12 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center text-2xl flex-shrink-0">
                    <i className='bx bx-wind'></i>
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800 text-lg">Immediate Refrigeration</h4>
                    <p className="text-slate-600 mt-1">Since this is raw milk, it is highly sensitive to temperature. Please refrigerate immediately upon delivery if you are not boiling it right away.</p>
                  </div>
                </div>

                <div className="flex gap-6 items-start">
                  <div className="w-12 h-12 rounded-full bg-orange-50 text-orange-600 flex items-center justify-center text-2xl flex-shrink-0">
                    <i className='bx bxs-flame'></i>
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800 text-lg">Boiling Instructions</h4>
                    <p className="text-slate-600 mt-1">Boil the milk within 2-3 hours of delivery. For best results, boil on medium heat and stir occasionally to prevent sticking. Once boiled, it can stay fresh for 24-48 hours.</p>
                  </div>
                </div>
              </div>
            )}

            {/* FAQ Tab */}
            {activeTab === 3 && (
              <div className="animate-fade-in-up grid grid-cols-1 md:grid-cols-2 gap-6">
                {[
                  { q: "Is this milk pasteurized?", a: "No, we deliver 100% raw milk. We believe in retaining the natural goodness, so we filter it but do not process it." },
                  { q: "What do the buffaloes eat?", a: "Our cattle graze freely on green pastures and are fed organic fodder. We strictly avoid hormone injections." },
                  { q: "Can I get a sample?", a: "Yes! You can order a 1-liter trial pack via WhatsApp before subscribing to a monthly plan." },
                  { q: "What time is delivery?", a: "We milk at 4 AM and start deliveries by 6 AM. You will receive your bottle between 7:00 AM - 9:00 AM." },
                ].map((faq, i) => (
                  <div key={i} className="bg-gray-50 p-6 rounded-2xl border border-gray-100 hover:border-brandGreen/30 transition-colors">
                    <h4 className="font-bold text-slate-800 mb-2">{faq.q}</h4>
                    <p className="text-slate-600 text-sm">{faq.a}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};