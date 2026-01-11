import React, { useState } from 'react';
import { CLINICS } from '../constants';
import { Button } from './Button';
import { MapPin, Phone, Clock, Navigation } from 'lucide-react';

export const Locations: React.FC = () => {
  const [selectedCity, setSelectedCity] = useState<string>('All');
  
  const cities = ['All', ...Array.from(new Set(CLINICS.map(c => c.city)))];
  
  const filteredClinics = selectedCity === 'All' 
    ? CLINICS 
    : CLINICS.filter(c => c.city === selectedCity);

  return (
    <section id="locations" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-base text-corporate-primary font-semibold tracking-wide uppercase">Our Network</h2>
          <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-corporate-900 sm:text-4xl font-serif">
            Find a Location Near You
          </p>
          <p className="mt-4 max-w-2xl text-xl text-slate-500 mx-auto">
            Conveniently located in major metropolitan areas with extended hours to fit your schedule.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex justify-center mb-10 flex-wrap gap-2">
          {cities.map((city) => (
            <button
              key={city}
              onClick={() => setSelectedCity(city)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                selectedCity === city
                  ? 'bg-corporate-900 text-white shadow-lg transform scale-105'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {city}
            </button>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-8 h-[600px]">
          {/* List View */}
          <div className="space-y-4 overflow-y-auto pr-2 custom-scrollbar">
            {filteredClinics.map((clinic) => (
              <div 
                key={clinic.id} 
                className="bg-white border border-slate-200 rounded-xl p-6 hover:border-corporate-primary transition-colors shadow-sm group"
              >
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-lg font-bold text-corporate-900 group-hover:text-corporate-primary transition-colors">
                      {clinic.name}
                    </h3>
                    <p className="text-slate-500 text-sm mt-1">{clinic.address}</p>
                    
                    <div className="mt-4 space-y-2">
                      <div className="flex items-center text-sm text-slate-600">
                        <Phone size={16} className="mr-2 text-corporate-secondary" />
                        {clinic.phone}
                      </div>
                      <div className="flex items-center text-sm text-slate-600">
                        <Clock size={16} className="mr-2 text-corporate-secondary" />
                        {clinic.hours}
                      </div>
                    </div>
                  </div>
                  <div className="hidden sm:block">
                     <img src={clinic.image} alt={clinic.name} className="w-24 h-24 object-cover rounded-lg" />
                  </div>
                </div>
                
                <div className="mt-6 flex gap-3">
                  <Button size="sm" variant="outline" className="flex-1">
                    <Navigation size={14} className="mr-2" />
                    Directions
                  </Button>
                  <Button size="sm" className="flex-1">
                    Book Here
                  </Button>
                </div>
              </div>
            ))}
            {filteredClinics.length === 0 && (
                <p className="text-center text-slate-500 py-10">No clinics found in this area.</p>
            )}
          </div>

          {/* Map Placeholder (Simulation) */}
          <div className="relative rounded-2xl overflow-hidden shadow-inner bg-slate-100 border border-slate-200 hidden lg:block">
             {/* Static map simulation */}
             <div 
               className="absolute inset-0 bg-cover bg-center opacity-80 grayscale hover:grayscale-0 transition-all duration-700"
               style={{ backgroundImage: `url('https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=800&q=80')` }}
             ></div>
             
             {/* Map Pins Simulation */}
             {filteredClinics.map((clinic, index) => (
                <div 
                  key={clinic.id}
                  className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer group"
                  style={{ 
                    top: `${40 + (index * 10)}%`, 
                    left: `${30 + (index * 15)}%` 
                  }}
                >
                    <div className="relative flex items-center justify-center">
                       <span className="w-4 h-4 bg-corporate-primary rounded-full animate-ping absolute opacity-75"></span>
                       <MapPin className="text-corporate-900 drop-shadow-md relative z-10 hover:text-red-500 transition-colors" size={32} fill="white" />
                    </div>
                    
                    {/* Tooltip */}
                    <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 w-48 bg-white p-2 rounded shadow-xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none text-center">
                        <p className="text-xs font-bold text-slate-900">{clinic.name}</p>
                        <p className="text-[10px] text-slate-500">{clinic.city}</p>
                    </div>
                </div>
             ))}

             <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded text-xs font-mono">
                Interactive Map Integration
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};