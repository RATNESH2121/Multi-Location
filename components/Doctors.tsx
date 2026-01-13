import React from 'react';
import { DOCTORS, CLINICS } from '../constants';
import { Calendar } from 'lucide-react';

export const Doctors: React.FC = () => {

  return (
    <section id="doctors" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="md:flex md:justify-between md:items-end mb-12">
          <div>
            <h2 className="text-3xl font-extrabold text-corporate-900 font-serif">Meet Our Specialists</h2>
            <p className="mt-4 text-lg text-slate-500 max-w-2xl">
              Board-certified experts leading the field in oral healthcare.
            </p>
          </div>
          <div className="mt-4 md:mt-0">
            <a href="#" className="text-corporate-primary font-semibold hover:underline">View all 150+ doctors &rarr;</a>
          </div>
        </div>

        <ul className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {DOCTORS.map((doctor) => {
            const clinic = CLINICS.find(c => c.id === doctor.locationId);

            return (
              <li key={doctor.id} className="col-span-1 flex flex-col items-center text-center bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden hover:shadow-xl hover:border-corporate-primary transition-all duration-300 group">
                <div className="w-full p-6 pb-0 flex flex-col items-center">
                  <div className="relative">
                    <img className="w-40 h-40 rounded-full object-cover border-4 border-slate-50 shadow-md group-hover:scale-105 transition-transform duration-300" src={doctor.image} alt={doctor.name} />
                    <span className="absolute bottom-2 right-2 bg-green-100 text-green-700 text-[10px] font-bold px-2 py-0.5 rounded-full border border-green-200">
                      {doctor.experience}
                    </span>
                  </div>

                  <h3 className="mt-6 text-slate-900 text-lg font-bold">{doctor.name}</h3>
                  <p className="text-slate-500 text-sm font-medium">{clinic?.city || 'India'}</p>

                  <div className="mt-4 flex flex-col items-center space-y-1 w-full">
                    <span className="text-corporate-secondary text-sm font-bold uppercase tracking-wider">{doctor.specialty}</span>
                    <div className="text-slate-400 text-xs text-center px-4 h-10 overflow-hidden">
                      {doctor.credentials.join(' • ')}
                    </div>
                  </div>
                </div>

                <div className="w-full p-6 mt-auto">
                  <button className="w-full flex items-center justify-center gap-2 py-3 px-4 border border-transparent text-sm font-bold rounded-xl text-white bg-corporate-900 hover:bg-corporate-primary transition-colors shadow-lg shadow-corporate-900/10">
                    <Calendar size={16} />
                    Book Now
                  </button>
                  <button className="mt-3 w-full text-xs text-slate-500 font-medium hover:text-corporate-primary">
                    View Profile
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
};