import React from 'react';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-cream">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row items-center gap-12 lg:gap-20">
          
          <div className="w-full md:w-1/2 relative">
            <div className="absolute top-[-20px] left-[-20px] w-24 h-24 bg-accent/20 rounded-full -z-10"></div>
            <div className="absolute bottom-[-20px] right-[-20px] w-32 h-32 bg-secondary/10 rounded-full -z-10"></div>
            <img 
              src="https://images.unsplash.com/photo-1500595046743-cd271d694d30?q=80&w=2074&auto=format&fit=crop" 
              alt="Cattle farming" 
              className="rounded-2xl shadow-2xl w-full h-[400px] object-cover"
            />
            <div className="absolute bottom-6 right-6 bg-white p-4 rounded-xl shadow-lg max-w-[200px]">
              <div className="flex items-center gap-2 mb-1">
                <i className='bx bxs-award text-accent text-2xl'></i>
                <span className="font-bold text-slate-800">100% Organic</span>
              </div>
              <p className="text-xs text-slate-500">Certified farm practices for the healthiest milk.</p>
            </div>
          </div>

          <div className="w-full md:w-1/2">
            <h4 className="text-secondary font-bold uppercase tracking-wider mb-2">Our Story</h4>
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-6">Traditional Farming,<br/>Modern Purity.</h2>
            <p className="text-slate-600 mb-6 leading-relaxed">
              At <strong className="text-primary">Deshinge Dairy Farm</strong>, we believe that milk should be exactly as nature intended—wholesome, rich, and untouched by chemicals. Located in the serene landscapes of Kavathe Mahankal, our farm is home to happy, grass-fed buffaloes.
            </p>
            <p className="text-slate-600 mb-8 leading-relaxed">
              We prioritize the health of our cattle and the quality of their diet, ensuring the milk you receive is packed with essential nutrients and a creamy texture that processed milk simply cannot match.
            </p>
            
            <div className="grid grid-cols-2 gap-6">
              <div className="flex flex-col gap-2">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center text-secondary text-2xl">
                  <i className='bx bx-leaf'></i>
                </div>
                <h5 className="font-bold text-slate-800">Natural Feed</h5>
                <p className="text-sm text-slate-500">Green fodder & natural grazing.</p>
              </div>
              <div className="flex flex-col gap-2">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 text-2xl">
                  <i className='bx bx-droplet'></i>
                </div>
                <h5 className="font-bold text-slate-800">Hygienic Milking</h5>
                <p className="text-sm text-slate-500">Zero-touch automated process.</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};