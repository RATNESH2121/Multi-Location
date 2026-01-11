import React, { useState } from 'react';
import { Menu, X, Phone, MapPin } from 'lucide-react';
import { Button } from './Button';

export const Header: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm">
      {/* Top Bar (Enterprise Detail) */}
      <div className="bg-corporate-900 text-slate-300 text-xs py-2 hidden md:block">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <div className="flex gap-6">
            <span className="flex items-center gap-1 hover:text-white cursor-pointer transition-colors"><Phone size={12} /> Toll Free: 1800-200-APEX</span>
            <span className="flex items-center gap-1 hover:text-white cursor-pointer transition-colors"><MapPin size={12} /> 4 Premium Locations in India</span>
          </div>
          <div className="flex gap-4">
            <a href="#" className="hover:text-white transition-colors">Patient Portal</a>
            <a href="#" className="hover:text-white transition-colors">Careers</a>
            <a href="#" className="hover:text-white transition-colors">Franchise Opportunities</a>
          </div>
        </div>
      </div>

      {/* Main Nav */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center gap-2 cursor-pointer">
            <div className="w-10 h-10 bg-corporate-primary rounded-lg flex items-center justify-center transform rotate-3">
              <span className="text-white font-bold text-2xl">A</span>
            </div>
            <div className="flex flex-col">
              <span className="font-serif font-bold text-xl text-corporate-900 leading-none">APEX</span>
              <span className="text-[0.65rem] tracking-widest uppercase text-corporate-primary font-bold">Dental Group India</span>
            </div>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex space-x-8 items-center">
            {['About', 'Services', 'Locations', 'Doctors', 'Reviews'].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`}
                className="text-slate-600 hover:text-corporate-primary font-medium text-sm transition-colors"
              >
                {item}
              </a>
            ))}
            <Button size="sm">Book Appointment</Button>
          </nav>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-slate-600 hover:text-corporate-900 p-2"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-slate-100 absolute w-full shadow-lg">
          <div className="px-4 pt-2 pb-6 space-y-1">
            {['About', 'Services', 'Locations', 'Doctors', 'Reviews', 'Careers'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="block px-3 py-3 rounded-md text-base font-medium text-slate-700 hover:text-corporate-primary hover:bg-slate-50"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {item}
              </a>
            ))}
            <div className="pt-4 px-3">
              <Button className="w-full">Book Appointment</Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};