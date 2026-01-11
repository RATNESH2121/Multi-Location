import React from 'react';
import { SERVICES } from '../constants';
import * as LucideIcons from 'lucide-react';

export const Services: React.FC = () => {
  return (
    <section id="services" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-base text-corporate-primary font-semibold tracking-wide uppercase">Specialties</h2>
          <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-corporate-900 sm:text-4xl font-serif">
            Comprehensive Care Standards
          </p>
          <p className="mt-4 max-w-2xl text-xl text-slate-500 mx-auto">
            Our unified protocols ensure you receive the same high-quality treatment at every Apex location.
          </p>
        </div>

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => {
            const IconComponent = (LucideIcons as any)[service.iconName];
            return (
              <div 
                key={service.id} 
                className="relative bg-white pt-8 px-6 pb-8 rounded-xl border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >
                <div className="absolute top-0 -translate-y-1/2 bg-corporate-primary rounded-lg p-3 shadow-lg">
                  {IconComponent && <IconComponent className="h-6 w-6 text-white" aria-hidden="true" />}
                </div>
                <h3 className="mt-4 text-xl font-medium text-corporate-900 tracking-tight">{service.title}</h3>
                <p className="mt-4 text-base text-slate-500">
                  {service.description}
                </p>
                <a href="#" className="mt-6 inline-flex items-center text-corporate-secondary hover:text-corporate-primary font-medium text-sm">
                  Learn more &rarr;
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};