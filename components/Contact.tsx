import React, { useState } from 'react';
import { COMPANY_INFO } from '../constants';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', phone: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form submission
    setStatus('success');
    setTimeout(() => {
      setStatus('idle');
      setFormData({ name: '', phone: '', message: '' });
      alert("Thank you! We will contact you shortly.");
    }, 1000);
  };

  return (
    <section id="contact" className="py-20 bg-primary text-white">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row gap-16">
          
          <div className="w-full lg:w-1/2">
            <h2 className="text-4xl font-bold mb-6">Get in Touch</h2>
            <p className="text-slate-400 mb-10 text-lg">
              Have questions or want to subscribe for monthly delivery? Fill out the form or contact us directly.
            </p>

            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center text-2xl flex-shrink-0 text-accent">
                  <i className='bx bx-map'></i>
                </div>
                <div>
                  <h5 className="font-bold text-lg mb-1">Our Farm</h5>
                  <p className="text-slate-300">{COMPANY_INFO.ADDRESS}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center text-2xl flex-shrink-0 text-accent">
                  <i className='bx bx-phone'></i>
                </div>
                <div>
                  <h5 className="font-bold text-lg mb-1">Phone</h5>
                  <p className="text-slate-300">{COMPANY_INFO.PHONE}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center text-2xl flex-shrink-0 text-accent">
                  <i className='bx bx-envelope'></i>
                </div>
                <div>
                  <h5 className="font-bold text-lg mb-1">Email</h5>
                  <p className="text-slate-300">{COMPANY_INFO.EMAIL}</p>
                </div>
              </div>
            </div>
            
            <div className="mt-12">
               <h5 className="font-bold text-lg mb-4">Follow Us</h5>
               <div className="flex gap-4">
                 <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent transition-colors"><i className='bx bxl-facebook'></i></a>
                 <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent transition-colors"><i className='bx bxl-instagram'></i></a>
                 <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent transition-colors"><i className='bx bxl-whatsapp'></i></a>
               </div>
            </div>
          </div>

          <div className="w-full lg:w-1/2 bg-white rounded-3xl p-8 text-slate-800 shadow-2xl">
            <h3 className="text-2xl font-bold mb-6">Send Message</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold mb-2">Your Name</label>
                <input 
                  type="text" 
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:border-secondary focus:ring-1 focus:ring-secondary outline-none transition-all"
                  placeholder="John Doe"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2">Phone Number</label>
                <input 
                  type="tel" 
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:border-secondary focus:ring-1 focus:ring-secondary outline-none transition-all"
                  placeholder="+91 00000 00000"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2">Message</label>
                <textarea 
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:border-secondary focus:ring-1 focus:ring-secondary outline-none transition-all h-32 resize-none"
                  placeholder="I want to order..."
                ></textarea>
              </div>
              <button 
                type="submit" 
                className="w-full py-4 bg-secondary text-white font-bold rounded-lg hover:bg-green-700 transition-colors shadow-lg"
              >
                Send Message
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
};