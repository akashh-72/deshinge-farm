import React from 'react';
import { COMPANY_INFO } from '../constants';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-400 py-8 border-t border-slate-800">
      <div className="container mx-auto px-4 text-center">
        <p className="text-sm">
          &copy; {new Date().getFullYear()} {COMPANY_INFO.NAME}. All rights reserved.
        </p>
        <p className="text-xs mt-2">
          Designed with <i className='bx bxs-heart text-red-500'></i> for Farmers.
        </p>
      </div>
    </footer>
  );
};