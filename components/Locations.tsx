import React, { useState } from 'react';
import { CLINICS } from '../constants';
import { Button } from './Button';
import { MapPin, Phone, Clock, Navigation, Search, Crosshair } from 'lucide-react';

export const Locations: React.FC = () => {
  const [selectedCity, setSelectedCity] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTags, setActiveTags] = useState<string[]>([]);

  const cities = ['All', ...Array.from(new Set(CLINICS.map(c => c.city)))];
  const FILTER_TAGS = ['Open Now', 'Emergency', 'Braces', 'Implants'];

  const toggleTag = (tag: string) => {
    setActiveTags(prev =>
      prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]
    );
  };

  const handleUseLocation = () => {
    // Simulation of geolocation
    alert("Locating nearest clinic... (Simulated: Setting to Mumbai)");
    setSelectedCity('Mumbai');
  };

  const filteredClinics = CLINICS.filter(clinic => {
    const matchesCity = selectedCity === 'All' || clinic.city === selectedCity;
    const matchesSearch =
      clinic.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      clinic.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
      clinic.address.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesTags = activeTags.length === 0 || activeTags.every(tag => clinic.tags?.includes(tag));

    return matchesCity && matchesSearch && matchesTags;
  });

  return (
    <section id="locations" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h2 className="text-base text-corporate-primary font-semibold tracking-wide uppercase">Our Network</h2>
          <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-corporate-900 sm:text-4xl font-serif">
            Find a Location Near You
          </p>
        </div>

        {/* Search & Filter Section */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-12 border border-slate-100">
          <div className="flex flex-col md:flex-row gap-4 mb-6">
            <div className="relative flex-1">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-slate-400" />
              </div>
              <input
                type="text"
                className="block w-full pl-10 pr-3 py-3 border border-slate-300 rounded-lg leading-5 bg-white placeholder-slate-500 focus:outline-none focus:placeholder-slate-400 focus:ring-1 focus:ring-corporate-primary focus:border-corporate-primary sm:text-sm transition-shadow shadow-sm"
                placeholder="Search by city, area, or clinic name..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <button
              onClick={handleUseLocation}
              className="flex items-center justify-center px-6 py-3 border border-slate-300 shadow-sm text-sm font-medium rounded-lg text-slate-700 bg-white hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-corporate-primary transition-colors"
            >
              <Crosshair className="mr-2 h-5 w-5 text-corporate-secondary" />
              Use my location
            </button>
          </div>

          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            {/* City Tabs */}
            <div className="flex flex-wrap gap-2 justify-center sm:justify-start">
              {cities.map((city) => (
                <button
                  key={city}
                  onClick={() => setSelectedCity(city)}
                  className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all ${selectedCity === city
                      ? 'bg-corporate-900 text-white shadow'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                >
                  {city}
                </button>
              ))}
            </div>

            {/* Filter Tags */}
            <div className="flex flex-wrap gap-2 justify-center sm:justify-end">
              {FILTER_TAGS.map(tag => (
                <button
                  key={tag}
                  onClick={() => toggleTag(tag)}
                  className={`px-3 py-1 rounded border text-xs font-semibold transition-colors ${activeTags.includes(tag)
                      ? 'bg-green-50 border-green-200 text-green-700'
                      : 'bg-white border-slate-200 text-slate-500 hover:border-slate-300'
                    }`}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 h-[600px]">
          {/* List View */}
          <div className="space-y-4 overflow-y-auto pr-2 custom-scrollbar">
            {filteredClinics.map((clinic) => (
              <div
                key={clinic.id}
                className="bg-white border border-slate-200 rounded-xl p-6 hover:border-corporate-primary transition-all shadow-sm group relative overflow-hidden"
              >
                {/* Active Tags Display */}
                <div className="absolute top-0 right-0 p-2 flex gap-1">
                  {clinic.tags?.map(tag => (
                    <span key={tag} className="bg-blue-50 text-blue-700 text-[10px] px-2 py-0.5 rounded-bl-lg font-medium">{tag}</span>
                  ))}
                </div>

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
                    <img src={clinic.image} alt={clinic.name} className="w-24 h-24 object-cover rounded-lg shadow-sm" />
                  </div>
                </div>

                <div className="mt-6 flex gap-3">
                  <Button size="sm" variant="outline" className="flex-1">
                    <Navigation size={14} className="mr-2" />
                    Directions
                  </Button>
                  <Button size="sm" className="flex-1 bg-corporate-primary hover:bg-corporate-secondary">
                    Book Appointment
                  </Button>
                </div>
              </div>
            ))}
            {filteredClinics.length === 0 && (
              <div className="text-center py-16 bg-white rounded-xl border border-dashed border-slate-300">
                <p className="text-slate-500">No clinics found matching your criteria.</p>
                <button onClick={() => { setSelectedCity('All'); setSearchQuery(''); setActiveTags([]); }} className="mt-2 text-corporate-primary text-sm hover:underline">Clear all filters</button>
              </div>
            )}
          </div>

          {/* Map Placeholder (Simulation) */}
          <div className="relative rounded-2xl overflow-hidden shadow-inner bg-slate-100 border border-slate-200 hidden lg:block">
            <div
              className="absolute inset-0 bg-cover bg-center transition-all duration-700 filter contrast-100"
              style={{ backgroundImage: `url('https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=800&q=80')` }}
            ></div>

            {filteredClinics.map((clinic, index) => (
              <div
                key={clinic.id}
                className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer group"
                style={{
                  top: `${40 + (index * 8)}%`,
                  left: `${30 + (index * 12)}%`
                }}
              >
                <div className="relative flex items-center justify-center">
                  <span className="w-4 h-4 bg-corporate-primary rounded-full animate-ping absolute opacity-75"></span>
                  <MapPin className="text-corporate-900 drop-shadow-lg relative z-10 hover:text-red-600 transition-colors transform hover:-translate-y-1" size={36} fill="white" />
                </div>

                <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 w-56 bg-white p-3 rounded-lg shadow-xl opacity-0 group-hover:opacity-100 transition-all pointer-events-none text-center z-20 border border-slate-100">
                  <p className="text-sm font-bold text-slate-900">{clinic.name}</p>
                  <p className="text-xs text-slate-500">{clinic.address}</p>
                </div>
              </div>
            ))}

            <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur px-4 py-2 rounded-lg text-xs font-mono shadow-lg border border-slate-200">
              Live Network Status
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};