import React, { useState, useEffect } from 'react';

const REVIEWS = [
  {
    name: "Priya Sharma",
    role: "Home Maker",
    location: "Ichalkaranji",
    text: "The quality of milk is exceptional. The curd sets so thick and sweet, just like my grandmother used to make in the village. My children absolutely love the taste.",
    stars: 5
  },
  {
    name: "Rahul Patil",
    role: "Fitness Enthusiast",
    location: "Sangli Naka",
    text: "I've tried many brands, but Deshinge's buffalo milk is by far the purest. It's a great natural protein source for my diet and recovery. Highly recommended!",
    stars: 5
  },
  {
    name: "Anita Desai",
    role: "Regular Customer",
    location: "Rajwada",
    text: "Reliable delivery and amazing taste. I love that it's chemical-free and delivered fresh every morning. The cream layer is incredibly thick.",
    stars: 5
  },
  {
    name: "Suresh Mane",
    role: "Business Owner",
    location: "Station Road",
    text: "Since switching to Deshinge Dairy, my family's health has improved. The taste is authentic and reminds me of my childhood days in the farm.",
    stars: 5
  }
];

export const Testimonials: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Auto-slide effect
  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % REVIEWS.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [isPaused]);

  const nextReview = () => {
    setActiveIndex((prev) => (prev + 1) % REVIEWS.length);
  };

  const prevReview = () => {
    setActiveIndex((prev) => (prev - 1 + REVIEWS.length) % REVIEWS.length);
  };

  return (
    <section className="py-20 bg-slate-50 overflow-hidden relative">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-brandGreen/5 rounded-full -translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent/5 rounded-full translate-x-1/3 translate-y-1/3 pointer-events-none"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-12 md:mb-16">
          <span className="text-brandGreen font-bold tracking-widest uppercase text-xs md:text-sm mb-2 block">Customer Stories</span>
          <h2 className="text-3xl md:text-5xl font-bold text-slate-800">Trusted by Families</h2>
          <div className="w-20 h-1 bg-slate-800 mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Carousel Window */}
        <div 
          className="max-w-5xl mx-auto"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div className="relative overflow-hidden p-4">
            {/* Slider Track */}
            <div 
              className="flex transition-transform duration-700 ease-out"
              style={{ transform: `translateX(-${activeIndex * 100}%)` }}
            >
              {REVIEWS.map((review, idx) => (
                <div key={idx} className="w-full flex-shrink-0 px-2 md:px-8">
                  <div className="bg-white rounded-3xl p-8 md:p-12 shadow-xl border border-gray-100 flex flex-col md:flex-row gap-8 items-center md:items-start text-center md:text-left transform transition-transform hover:scale-[1.01] duration-300">
                    
                    {/* Visual / Icon Side */}
                    <div className="flex-shrink-0 flex flex-col items-center gap-4">
                      <div className="w-20 h-20 bg-gradient-to-br from-brandGreen to-green-600 rounded-full flex items-center justify-center text-white text-4xl shadow-lg ring-4 ring-green-50">
                        <i className='bx bxs-quote-alt-left'></i>
                      </div>
                      <div className="flex text-amber-400 text-xl gap-1">
                        {[...Array(review.stars)].map((_, i) => (
                          <i key={i} className='bx bxs-star'></i>
                        ))}
                      </div>
                    </div>

                    {/* Content Side */}
                    <div className="flex-1">
                      <p className="text-slate-600 text-lg md:text-2xl italic leading-relaxed mb-6 font-light">
                        "{review.text}"
                      </p>
                      
                      <div className="border-t border-gray-100 pt-6 mt-auto w-full">
                        <h4 className="text-xl font-bold text-slate-800 mb-1">{review.name}</h4>
                        <div className="flex flex-col md:flex-row gap-1 md:gap-3 text-sm text-slate-500 font-medium justify-center md:justify-start">
                           <span>{review.role}</span>
                           <span className="hidden md:inline text-gray-300">•</span>
                           <span className="text-brandGreen flex items-center justify-center md:justify-start gap-1">
                             <i className='bx bxs-map'></i> {review.location}
                           </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center justify-center gap-8 mt-10">
            <button 
              onClick={prevReview}
              className="w-14 h-14 rounded-full bg-white border border-gray-200 text-slate-600 hover:bg-slate-800 hover:text-white hover:border-slate-800 transition-all flex items-center justify-center shadow-lg group"
              aria-label="Previous Review"
            >
              <i className='bx bx-left-arrow-alt text-3xl group-hover:-translate-x-1 transition-transform'></i>
            </button>
            
            <div className="flex gap-3">
              {REVIEWS.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveIndex(idx)}
                  className={`h-3 rounded-full transition-all duration-500 ease-out ${
                    idx === activeIndex 
                      ? 'bg-brandGreen w-10 shadow-md shadow-green-200' 
                      : 'bg-gray-300 w-3 hover:bg-gray-400'
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>

            <button 
              onClick={nextReview}
              className="w-14 h-14 rounded-full bg-white border border-gray-200 text-slate-600 hover:bg-slate-800 hover:text-white hover:border-slate-800 transition-all flex items-center justify-center shadow-lg group"
              aria-label="Next Review"
            >
              <i className='bx bx-right-arrow-alt text-3xl group-hover:translate-x-1 transition-transform'></i>
            </button>
          </div>

        </div>
      </div>
    </section>
  );
};