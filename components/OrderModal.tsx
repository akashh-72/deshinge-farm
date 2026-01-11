import React, { useState } from 'react';
import { COMPANY_INFO } from '../constants';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export const OrderModal: React.FC<Props> = ({ isOpen, onClose }) => {
  const [quantity, setQuantity] = useState(1);
  
  if (!isOpen) return null;

  const handleWhatsappOrder = () => {
    const message = `Hello, I would like to order ${quantity} Liters of Buffalo Milk from Deshinge Dairy.`;
    const url = `https://wa.me/${COMPANY_INFO.WHATSAPP}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      <div 
        className="absolute inset-0 bg-black/70 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      ></div>
      <div className="bg-white rounded-2xl p-8 w-full max-w-md relative z-10 shadow-2xl animate-fade-in-up">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-800 text-2xl"
        >
          <i className='bx bx-x'></i>
        </button>
        
        <h3 className="text-2xl font-bold text-slate-800 mb-2">Place Your Order</h3>
        <p className="text-slate-500 mb-6">Fresh Buffalo Milk • ₹80/Liter</p>

        <div className="mb-8">
          <label className="block text-sm font-semibold mb-3">Quantity (Liters)</label>
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setQuantity(Math.max(1, quantity - 0.5))}
              className="w-10 h-10 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-xl font-bold text-slate-700"
            >
              -
            </button>
            <span className="text-2xl font-bold w-12 text-center">{quantity}</span>
            <button 
              onClick={() => setQuantity(quantity + 0.5)}
              className="w-10 h-10 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-xl font-bold text-slate-700"
            >
              +
            </button>
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex justify-between text-slate-600">
            <span>Subtotal</span>
            <span>₹{quantity * 80}</span>
          </div>
           <div className="flex justify-between font-bold text-lg text-slate-800 border-t pt-3 mb-6">
            <span>Total</span>
            <span>₹{quantity * 80}</span>
          </div>
        </div>

        <button 
          onClick={handleWhatsappOrder}
          className="w-full py-4 bg-[#25D366] hover:bg-[#1faa53] text-white font-bold rounded-xl flex items-center justify-center gap-2 transition-colors shadow-lg shadow-green-200"
        >
          <i className='bx bxl-whatsapp text-2xl'></i> Order on WhatsApp
        </button>
        <p className="text-xs text-center text-slate-400 mt-4">We will confirm delivery time upon ordering.</p>
      </div>
    </div>
  );
};