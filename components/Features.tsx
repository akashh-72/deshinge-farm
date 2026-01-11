import React from 'react';

const FEATURES = [
  {
    icon: 'bx-shield-quarter',
    title: 'No Preservatives',
    desc: 'Our milk is 100% natural, free from any added preservatives.'
  },
  {
    icon: 'bx-cycling',
    title: 'Daily Delivery',
    desc: 'Milked fresh in the morning and delivered within hours.'
  },
  {
    icon: 'bx-test-tube',
    title: 'Lab Tested',
    desc: 'Regular quality checks to ensure high fat content.'
  },
  {
    icon: 'bx-heart',
    title: 'Rich & Creamy',
    desc: 'Perfect for tea, coffee, curd, and ghee.'
  }
];

export const Features: React.FC = () => {
  return (
    <section id="features" className="py-12 md:py-20 bg-white overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col lg:flex-row items-center gap-12 xl:gap-20">
          
          {/* Image Section - Placed first for mobile top view, left on desktop */}
          <div className="w-full lg:w-1/2 relative">
            <div className="absolute -top-4 -left-4 w-2/3 h-2/3 bg-green-50 rounded-3xl -z-10"></div>
            <div className="absolute -bottom-4 -right-4 w-2/3 h-2/3 bg-slate-50 rounded-3xl -z-10"></div>
            
            <div className="relative rounded-3xl overflow-hidden shadow-2xl h-[300px] md:h-[500px] group">
              <img 
                src="https://i.ibb.co/WNvQK2Wy/why-coose-us.jpg" 
                alt="Why Choose Deshinge" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
              
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <div className="flex items-center gap-2 mb-2">
                   <div className="w-8 h-8 rounded-full bg-brandGreen flex items-center justify-center shadow-lg">
                     <i className='bx bxs-check-shield'></i>
                   </div>
                   <span className="font-bold tracking-wider text-sm uppercase text-white shadow-sm">Trust & Purity</span>
                </div>
                <p className="text-white/90 text-sm font-medium">Every drop tells the story of our happy, free-grazing buffaloes.</p>
              </div>
            </div>
          </div>

          {/* Content Section */}
          <div className="w-full lg:w-1/2">
            <span className="text-brandGreen font-bold tracking-widest uppercase text-xs md:text-sm mb-2 block">The Deshinge Difference</span>
            <h2 className="text-3xl md:text-5xl font-bold text-slate-800 mb-6 leading-tight">Why Choose Our Milk?</h2>
            <p className="text-slate-500 mb-10 text-base md:text-lg leading-relaxed">
              We don't just sell milk; we deliver health, taste, and tradition in a bottle directly from our farm to your table.
            </p>

            {/* Grid Layout: grid-cols-2 ensures 2x2 on mobile, items-center ensures centered icons */}
            <div className="grid grid-cols-2 gap-x-4 gap-y-8 md:gap-x-8 md:gap-y-10">
              {FEATURES.map((feature, idx) => (
                <div key={idx} className="flex flex-col items-center text-center gap-3 group">
                  <div className="w-12 h-12 rounded-xl bg-[#F2F6F0] flex items-center justify-center text-brandGreen text-2xl transition-colors group-hover:bg-brandGreen group-hover:text-white shadow-sm duration-300">
                    <i className={`bx ${feature.icon}`}></i>
                  </div>
                  <div>
                    <h3 className="text-base md:text-xl font-bold text-slate-800 mb-2">{feature.title}</h3>
                    <p className="text-slate-500 text-xs md:text-sm leading-relaxed">{feature.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};