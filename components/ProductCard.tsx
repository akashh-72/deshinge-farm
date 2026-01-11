import React from 'react';
import { COMPANY_INFO } from '../constants';

interface ProductCardProps {
  image: string;
  title: string;
  description: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  tag?: string;
  onOrder: () => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  image, title, description, price, originalPrice, rating, reviewCount, tag, onOrder
}) => {
  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 relative group overflow-hidden">
      {tag && (
        <div className="absolute top-0 left-0 bg-brandGreen text-white text-[10px] font-bold px-3 py-1.5 uppercase rounded-tl-xl rounded-br-xl z-10 tracking-wider">
          {tag}
        </div>
      )}
      
      {/* Image Container */}
      <div className="relative aspect-[4/5] overflow-hidden bg-gray-50">
        <img 
          src={image} 
          alt={title} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute bottom-4 left-0 right-0 flex justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
             <button 
                onClick={onOrder}
                className="bg-white text-brandGreen hover:bg-brandGreen hover:text-white border border-brandGreen px-6 py-2 rounded-full text-sm font-semibold shadow-lg transition-colors"
             >
                Quick View
             </button>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="font-bold text-slate-800 text-lg mb-1">{title}</h3>
        <p className="text-slate-500 text-xs mb-3 line-clamp-2">{description}</p>
        
        <div className="flex items-center gap-2 mb-3">
          <div className="flex text-amber-400 text-sm">
            {[...Array(5)].map((_, i) => (
              <i key={i} className={`bx ${i < Math.floor(rating) ? 'bxs-star' : 'bx-star'}`}></i>
            ))}
          </div>
          <span className="text-xs text-slate-400">({reviewCount})</span>
        </div>

        <div className="flex items-center justify-between mt-2">
          <div className="flex items-baseline gap-2">
            <span className="text-xl font-bold text-slate-800">₹{price}</span>
            {originalPrice && (
              <span className="text-sm text-slate-400 line-through">₹{originalPrice}</span>
            )}
          </div>
          <button 
            onClick={onOrder}
            className="w-10 h-10 rounded-full bg-brandGreen text-white flex items-center justify-center hover:bg-green-700 transition-colors shadow-md"
          >
            <i className='bx bxl-whatsapp text-2xl'></i>
          </button>
        </div>
      </div>
    </div>
  );
};