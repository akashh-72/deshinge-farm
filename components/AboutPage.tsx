import React, { useEffect } from 'react';
import { IMAGES, COMPANY_INFO } from '../constants';
import { Navbar } from './Navbar';
import { Footer } from './Footer';

interface Props {
  onNavigate: (view: string) => void;
}

export const AboutPage: React.FC<Props> = ({ onNavigate }) => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-white animate-fade-in-up">
      <Navbar onNavigate={onNavigate} activeView='about' />

      {/* Hero Section */}
      <div className="relative h-[60vh] md:h-[70vh] w-full overflow-hidden">
        <img 
          src={IMAGES.ABOUT_HERO} 
          alt="Deshinge Dairy Farm Team" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent"></div>
        <div className="absolute bottom-0 left-0 right-0 p-8 md:p-16 text-white container mx-auto">
          <span className="bg-brandGreen text-white px-4 py-1 rounded-full text-xs md:text-sm font-bold uppercase tracking-wider mb-4 inline-block">
            Est. 2015
          </span>
          <h1 className="text-4xl md:text-6xl font-bold mb-4 leading-tight">
            Rooted in Tradition,<br/> Committed to Purity.
          </h1>
          <p className="text-lg md:text-xl text-gray-200 max-w-2xl">
            The journey of Deshinge Dairy Farm from a humble village initiative to a trusted household name in Sangli.
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-16 md:py-24">
        
        {/* Our Story */}
        <div className="flex flex-col lg:flex-row gap-16 items-center mb-24">
          <div className="w-full lg:w-1/2">
             <h4 className="text-brandGreen font-bold uppercase tracking-widest mb-3">Our Origins</h4>
             <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-6">Born in the Heart of Kavathe Mahankal</h2>
             <div className="space-y-6 text-slate-600 text-lg leading-relaxed">
               <p>
                 Located in the serene landscapes of <strong>Deshinge village</strong>, our farm was established with a simple yet powerful vision: to bring back the authentic taste of real milk that has been lost in the age of industrial processing.
               </p>
               <p>
                 What started with just two buffaloes has now grown into a modern dairy farm, but our core values remain unchanged. We treat our cattle as family, ensuring they graze freely on natural green fodder, drink clean water, and live stress-free lives.
               </p>
               <p>
                 We realized that families in the city were craving the thick, sweet, and nutritious milk that is common in villages. Deshinge Dairy Farm bridges that gap.
               </p>
             </div>
          </div>
          <div className="w-full lg:w-1/2 grid grid-cols-2 gap-4">
             <div className="space-y-4 mt-8">
                <img src={IMAGES.HERO[1]} className="rounded-2xl shadow-lg w-full h-64 object-cover" alt="Farm Life" />
                <div className="bg-green-50 p-6 rounded-2xl text-center flex flex-col justify-center h-48 md:h-auto">
                   <h3 className="text-3xl font-bold text-brandGreen mb-1">500+</h3>
                   <p className="text-slate-600 font-medium">Happy Families Served</p>
                </div>
             </div>
             <div className="space-y-4">
                <div className="bg-slate-800 p-6 rounded-2xl text-center text-white flex flex-col justify-center h-48 md:h-auto">
                   <h3 className="text-3xl font-bold text-accent mb-1">100%</h3>
                   <p className="text-gray-300 font-medium">Preservative Free</p>
                </div>
                <img src={IMAGES.PRODUCT[1]} className="rounded-2xl shadow-lg w-full h-64 object-cover" alt="Milk Pouring" />
             </div>
          </div>
        </div>

        {/* Redesigned Farm to Doorstep Process */}
        <div className="mb-24 relative">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-brandGreen font-bold uppercase tracking-widest text-sm mb-2 block">Our Process</span>
            <h2 className="text-3xl md:text-5xl font-bold text-slate-800">Farm to Doorstep Journey</h2>
          </div>

          <div className="relative">
             {/* Connection Line (Desktop) */}
             <div className="hidden md:block absolute top-[3.5rem] left-0 w-full h-1 bg-gradient-to-r from-transparent via-gray-200 to-transparent z-0"></div>
             
             <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative z-10">
                {[
                  { icon: 'bx-leaf', title: 'Nutritious Feed', desc: 'Cattle graze on natural green fodder grown on our own land.' },
                  { icon: 'bx-droplet', title: 'Hygienic Milking', desc: 'Milking is done in clean environments at 4 AM daily.' },
                  { icon: 'bx-test-tube', title: 'Quality Testing', desc: 'Every batch is tested for fat and purity before packing.' },
                  { icon: 'bx-cycling', title: 'Express Delivery', desc: 'Bottled and delivered to your doorstep within 3 hours.' }
                ].map((step, idx) => (
                  <div key={idx} className="bg-white p-6 rounded-3xl shadow-xl border border-gray-50 flex flex-col items-center text-center group hover:-translate-y-2 transition-transform duration-300">
                     <div className="w-20 h-20 rounded-full bg-slate-900 text-white flex items-center justify-center text-3xl mb-6 shadow-xl shadow-slate-200 relative group-hover:bg-brandGreen transition-colors duration-300 z-10">
                        <i className={`bx ${step.icon}`}></i>
                        <div className="absolute -top-1 -right-1 w-8 h-8 rounded-full bg-accent border-4 border-white flex items-center justify-center font-bold text-sm text-slate-900">
                          {idx + 1}
                        </div>
                     </div>
                     <h3 className="text-xl font-bold text-slate-800 mb-3">{step.title}</h3>
                     <p className="text-slate-500 text-sm leading-relaxed">{step.desc}</p>
                  </div>
                ))}
             </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="bg-slate-900 rounded-3xl p-8 md:p-16 text-center text-white relative overflow-hidden">
           <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
           <div className="relative z-10">
             <h2 className="text-3xl md:text-5xl font-bold mb-6">Experience the Taste of Village Life</h2>
             <p className="text-gray-400 mb-8 max-w-2xl mx-auto text-lg">
               Join hundreds of families in Ichalkaranji who have switched to Deshinge Dairy Farm for their daily milk needs.
             </p>
             <button 
                onClick={() => onNavigate('home')}
                className="bg-brandGreen text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-green-600 transition-colors shadow-lg inline-flex items-center gap-2"
             >
                Order Trial Pack <i className='bx bx-right-arrow-alt'></i>
             </button>
           </div>
        </div>

      </div>

      <Footer />
    </div>
  );
};