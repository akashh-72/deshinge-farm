import React, { useState, useEffect } from 'react';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { COMPANY_INFO } from '../constants';

interface Props {
  onNavigate: (view: string) => void;
}

export const ContactPage: React.FC<Props> = ({ onNavigate }) => {
  const [formData, setFormData] = useState({ name: '', phone: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'success'>('idle');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('success');
    // Simulate API call
    setTimeout(() => {
      setStatus('idle');
      setFormData({ name: '', phone: '', message: '' });
      alert("Thank you! We will contact you shortly.");
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-white animate-fade-in-up">
      <Navbar onNavigate={onNavigate} activeView='contact' />

      {/* Hero Section */}
      <div className="bg-slate-900 text-white py-20 md:py-28 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1559854036-2409f22a918a?q=80&w=2574&auto=format&fit=crop')] bg-cover bg-center opacity-20"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent"></div>
        <div className="container mx-auto px-4 relative z-10 text-center">
          <span className="text-brandGreen font-bold tracking-widest uppercase text-sm mb-4 block">We'd Love to Hear From You</span>
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Get in Touch</h1>
          <p className="text-slate-300 text-lg max-w-2xl mx-auto">
            Whether you have a question about our farming practices, want to start a subscription, or just want to say hello, we are here to help.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16 md:py-24 -mt-16 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Contact Info Cards */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white p-8 rounded-2xl shadow-xl border border-gray-100 flex flex-col gap-4 group hover:-translate-y-1 transition-transform">
              <div className="w-12 h-12 bg-green-50 rounded-full flex items-center justify-center text-brandGreen text-2xl group-hover:bg-brandGreen group-hover:text-white transition-colors">
                <i className='bx bx-map'></i>
              </div>
              <div>
                <h3 className="font-bold text-slate-800 text-lg">Visit Farm</h3>
                <p className="text-slate-500 mt-2 text-sm leading-relaxed">{COMPANY_INFO.ADDRESS}</p>
              </div>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-xl border border-gray-100 flex flex-col gap-4 group hover:-translate-y-1 transition-transform">
              <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center text-blue-600 text-2xl group-hover:bg-blue-600 group-hover:text-white transition-colors">
                <i className='bx bx-phone'></i>
              </div>
              <div>
                <h3 className="font-bold text-slate-800 text-lg">Call Us</h3>
                <p className="text-slate-500 mt-2 text-sm">Mon-Sun: 8am - 8pm</p>
                <a href={`tel:${COMPANY_INFO.PHONE}`} className="text-slate-800 font-bold hover:text-blue-600 transition-colors">{COMPANY_INFO.PHONE}</a>
              </div>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-xl border border-gray-100 flex flex-col gap-4 group hover:-translate-y-1 transition-transform">
              <div className="w-12 h-12 bg-green-50 rounded-full flex items-center justify-center text-[#25D366] text-2xl group-hover:bg-[#25D366] group-hover:text-white transition-colors">
                <i className='bx bxl-whatsapp'></i>
              </div>
              <div>
                <h3 className="font-bold text-slate-800 text-lg">WhatsApp</h3>
                <p className="text-slate-500 mt-2 text-sm">Instant support for orders.</p>
                <a href={`https://wa.me/${COMPANY_INFO.WHATSAPP}`} target="_blank" className="text-slate-800 font-bold hover:text-[#25D366] transition-colors">Chat Now</a>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-2 bg-white rounded-3xl shadow-xl border border-gray-100 p-8 md:p-12">
            <h2 className="text-3xl font-bold text-slate-800 mb-2">Send us a Message</h2>
            <p className="text-slate-500 mb-8">Fill up the form and our team will get back to you within 24 hours.</p>

            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="col-span-1">
                <label className="block text-sm font-semibold mb-2 text-slate-700">Full Name</label>
                <input 
                  type="text" 
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full px-4 py-4 rounded-xl bg-gray-50 border border-gray-200 focus:border-brandGreen focus:ring-1 focus:ring-brandGreen outline-none transition-all"
                  placeholder="John Doe"
                />
              </div>
              <div className="col-span-1">
                <label className="block text-sm font-semibold mb-2 text-slate-700">Phone Number</label>
                <input 
                  type="tel" 
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  className="w-full px-4 py-4 rounded-xl bg-gray-50 border border-gray-200 focus:border-brandGreen focus:ring-1 focus:ring-brandGreen outline-none transition-all"
                  placeholder="+91 99999 99999"
                />
              </div>
              <div className="col-span-1 md:col-span-2">
                <label className="block text-sm font-semibold mb-2 text-slate-700">Message</label>
                <textarea 
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  className="w-full px-4 py-4 rounded-xl bg-gray-50 border border-gray-200 focus:border-brandGreen focus:ring-1 focus:ring-brandGreen outline-none transition-all h-40 resize-none"
                  placeholder="I am interested in..."
                ></textarea>
              </div>
              <div className="col-span-1 md:col-span-2">
                <button 
                  type="submit" 
                  disabled={status === 'success'}
                  className={`w-full py-5 rounded-xl font-bold text-lg shadow-lg transition-all flex items-center justify-center gap-2 ${
                    status === 'success' 
                    ? 'bg-green-600 text-white cursor-default' 
                    : 'bg-brandGreen text-white hover:bg-green-700 hover:shadow-green-200 hover:-translate-y-1'
                  }`}
                >
                  {status === 'success' ? (
                    <>
                      <i className='bx bx-check-circle text-2xl'></i> Message Sent
                    </>
                  ) : (
                    'Send Message'
                  )}
                </button>
              </div>
            </form>
          </div>

        </div>

        {/* Map Section */}
        <div className="mt-16 md:mt-24">
          <div className="text-center mb-10">
             <h2 className="text-3xl font-bold text-slate-800">Locate Us</h2>
             <p className="text-slate-500 mt-2">Visit our farm to see our happy cattle and hygienic process.</p>
          </div>
          <div className="w-full h-[400px] md:h-[500px] bg-slate-100 rounded-3xl overflow-hidden shadow-lg border border-gray-200 relative group">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3820.730386763428!2d74.4534!3d16.7405!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTbCsDQ0JzI1LjgiTiA3NMKwMjcnMTIuMiJF!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin"
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Farm Location"
              className="grayscale group-hover:grayscale-0 transition-all duration-700"
            ></iframe>
            {/* Overlay for specific location details if needed, for now map covers it */}
          </div>
          <div className="text-center mt-6">
             <a 
               href="https://www.google.com/maps/search/?api=1&query=QFFC%2B9Q7%2C+Tamdalage+bypass+road%2C+Hatkanangle%2C+Maharashtra+416101" 
               target="_blank" 
               rel="noopener noreferrer"
               className="inline-flex items-center gap-2 text-brandGreen font-bold hover:underline"
             >
               <i className='bx bx-directions'></i> Get Directions on Google Maps
             </a>
          </div>
        </div>

      </div>

      <Footer />
    </div>
  );
};