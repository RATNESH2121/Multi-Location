import React from 'react';
import { Button } from './Button';
import { CheckCircle2 } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section className="relative bg-slate-50 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="relative z-10 pb-8 bg-slate-50 sm:pb-16 md:pb-20 lg:max-w-2xl lg:w-full lg:pb-28 xl:pb-32">
          
          <main className="mt-10 mx-auto max-w-7xl px-4 sm:mt-12 sm:px-6 md:mt-16 lg:mt-20 lg:px-8 xl:mt-28">
            <div className="sm:text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-semibold uppercase tracking-wide mb-6">
                <span className="w-2 h-2 rounded-full bg-blue-600"></span>
                Now accepting new patients in 4 cities
              </div>
              <h1 className="text-4xl tracking-tight font-extrabold text-corporate-900 sm:text-5xl md:text-6xl font-serif">
                <span className="block xl:inline">Trusted Dental Care</span>{' '}
                <span className="block text-corporate-primary xl:inline">Across the Nation</span>
              </h1>
              <p className="mt-3 text-base text-slate-500 sm:mt-5 sm:text-lg sm:max-w-xl sm:mx-auto md:mt-5 md:text-xl lg:mx-0">
                Experience enterprise-grade healthcare with a personal touch. From routine checkups to complex oral surgery, Apex Dental Group provides standardized excellence at every location.
              </p>
              
              <div className="mt-6 flex flex-wrap gap-y-2 gap-x-6 sm:justify-center lg:justify-start text-sm text-slate-600">
                 <div className="flex items-center gap-1"><CheckCircle2 size={16} className="text-green-500" /> Top Rated Specialists</div>
                 <div className="flex items-center gap-1"><CheckCircle2 size={16} className="text-green-500" /> Latest Technology</div>
                 <div className="flex items-center gap-1"><CheckCircle2 size={16} className="text-green-500" /> Unified Records</div>
              </div>

              <div className="mt-8 sm:mt-10 sm:flex sm:justify-center lg:justify-start gap-4">
                <Button size="lg" className="w-full sm:w-auto">
                  Find a Clinic
                </Button>
                <Button variant="secondary" size="lg" className="w-full sm:w-auto mt-3 sm:mt-0">
                  Book Appointment
                </Button>
              </div>
            </div>
          </main>
        </div>
      </div>
      <div className="lg:absolute lg:inset-y-0 lg:right-0 lg:w-1/2">
        <img
          className="h-56 w-full object-cover sm:h-72 md:h-96 lg:w-full lg:h-full"
          src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=1200&q=80"
          alt="Modern dental clinic consultation"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-50 to-transparent lg:via-slate-50/20"></div>
      </div>
    </section>
  );
};