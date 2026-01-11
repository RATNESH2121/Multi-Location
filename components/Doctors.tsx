import React from 'react';
import { DOCTORS } from '../constants';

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

        <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {DOCTORS.map((doctor) => (
            <li key={doctor.id} className="col-span-1 flex flex-col text-center bg-slate-50 rounded-lg shadow divide-y divide-slate-200 overflow-hidden hover:shadow-lg transition-shadow">
              <div className="flex-1 flex flex-col p-8">
                <img className="w-32 h-32 flex-shrink-0 mx-auto rounded-full object-cover border-4 border-white shadow-md" src={doctor.image} alt={doctor.name} />
                <h3 className="mt-6 text-gray-900 text-lg font-medium">{doctor.name}</h3>
                <dl className="mt-1 flex-grow flex flex-col justify-between">
                  <dt className="sr-only">Title</dt>
                  <dd className="text-corporate-secondary text-sm font-semibold">{doctor.specialty}</dd>
                  <dt className="sr-only">Credentials</dt>
                  <dd className="mt-3 text-slate-500 text-xs space-y-1">
                      {doctor.credentials.map((cred, i) => <div key={i}>{cred}</div>)}
                  </dd>
                </dl>
              </div>
              <div>
                <div className="-mt-px flex divide-x divide-slate-200">
                  <div className="w-0 flex-1 flex">
                    <a href="#" className="relative -mr-px w-0 flex-1 inline-flex items-center justify-center py-4 text-sm text-gray-700 font-medium border border-transparent hover:text-gray-500">
                      View Profile
                    </a>
                  </div>
                  <div className="-ml-px w-0 flex-1 flex">
                    <a href="#" className="relative w-0 flex-1 inline-flex items-center justify-center py-4 text-sm text-gray-700 font-medium border border-transparent hover:text-gray-500">
                      Book Now
                    </a>
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};