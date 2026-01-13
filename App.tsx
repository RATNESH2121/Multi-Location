import React from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Locations } from './components/Locations';
import { Services } from './components/Services';
import { Doctors } from './components/Doctors';
import { Footer } from './components/Footer';
import { InsuranceInfo } from './components/InsuranceInfo';
import { WhatsAppButton } from './components/WhatsAppButton';
import { ShieldCheck, Star } from 'lucide-react';
import { TESTIMONIALS } from './constants';

function App() {
   return (
      <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
         <Header />

         <main>
            <Hero />

            {/* Why Choose Us Bar */}
            <section className="bg-corporate-900 py-12 text-white">
               <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-4 gap-8 text-center md:text-left">
                  <div className="space-y-2">
                     <h4 className="font-bold text-xl text-corporate-secondary">15+ Years</h4>
                     <p className="text-slate-400 text-sm">Of Excellence in Care</p>
                  </div>
                  <div className="space-y-2">
                     <h4 className="font-bold text-xl text-corporate-secondary">50+ Clinics</h4>
                     <p className="text-slate-400 text-sm">Across Major Metros</p>
                  </div>
                  <div className="space-y-2">
                     <h4 className="font-bold text-xl text-corporate-secondary">100% Digital</h4>
                     <p className="text-slate-400 text-sm">Records & Imaging</p>
                  </div>
                  <div className="space-y-2">
                     <h4 className="font-bold text-xl text-corporate-secondary">24/7 Support</h4>
                     <p className="text-slate-400 text-sm">Emergency Assistance</p>
                  </div>
               </div>
            </section>

            <InsuranceInfo />

            <Locations />
            <Services />
            <Doctors />

            {/* Reviews Section */}
            <section id="reviews" className="py-20 bg-slate-100">
               <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                  <h2 className="text-3xl font-serif font-bold text-center text-corporate-900 mb-12">Patient Trust & Safety</h2>
                  <div className="grid md:grid-cols-3 gap-8">
                     {TESTIMONIALS.map((t) => (
                        <div key={t.id} className="bg-white p-8 rounded-xl shadow-sm border border-slate-200">
                           <div className="flex text-yellow-400 mb-4">
                              {[...Array(t.rating)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
                           </div>
                           <p className="text-slate-600 italic mb-6">"{t.text}"</p>
                           <div>
                              <p className="font-bold text-corporate-900">{t.author}</p>
                              <p className="text-xs text-slate-500">{t.role}</p>
                           </div>
                        </div>
                     ))}
                  </div>

                  {/* Accreditation */}
                  <div className="mt-16 border-t border-slate-200 pt-8 flex flex-wrap justify-center gap-8 opacity-50 grayscale hover:grayscale-0 transition-all">
                     {/* Simulated Logos */}
                     <div className="flex items-center gap-2 font-bold text-slate-600"><ShieldCheck /> IDA Member</div>
                     <div className="flex items-center gap-2 font-bold text-slate-600"><ShieldCheck /> NABH Accredited</div>
                     <div className="flex items-center gap-2 font-bold text-slate-600"><ShieldCheck /> ISO 9001:2015</div>
                  </div>
               </div>
            </section>

            {/* CTA Section */}
            <section className="bg-corporate-primary py-16">
               <div className="max-w-4xl mx-auto text-center px-4">
                  <h2 className="text-3xl font-bold text-white mb-4">Ready to prioritize your smile?</h2>
                  <p className="text-blue-100 mb-8 text-lg">Join the thousands of patients across India who trust Apex Dental Group for their oral healthcare needs.</p>
                  <button className="bg-white text-corporate-primary font-bold py-3 px-8 rounded-full shadow-lg hover:bg-slate-100 transition-colors transform hover:-translate-y-1">
                     Book Your Appointment Now
                  </button>
               </div>
            </section>
         </main>

         <Footer />
         <WhatsAppButton />
      </div>
   );
}

export default App;