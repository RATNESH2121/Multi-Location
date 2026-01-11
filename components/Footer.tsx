import React from 'react';
import { Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-corporate-900 text-slate-300">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:py-16 lg:px-8">
        <div className="xl:grid xl:grid-cols-3 xl:gap-8">
          <div className="space-y-8 xl:col-span-1">
            <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-corporate-primary rounded flex items-center justify-center">
                    <span className="text-white font-bold text-lg">A</span>
                </div>
                <span className="text-white text-xl font-serif font-bold">APEX</span>
            </div>
            <p className="text-slate-400 text-base">
              Providing enterprise-grade dental care across the nation. Committed to excellence, hygiene, and patient comfort.
            </p>
            <div className="flex space-x-6">
              <a href="#" className="text-slate-400 hover:text-white">
                <span className="sr-only">Facebook</span>
                <Facebook className="h-6 w-6" />
              </a>
              <a href="#" className="text-slate-400 hover:text-white">
                <span className="sr-only">Instagram</span>
                <Instagram className="h-6 w-6" />
              </a>
              <a href="#" className="text-slate-400 hover:text-white">
                <span className="sr-only">Twitter</span>
                <Twitter className="h-6 w-6" />
              </a>
              <a href="#" className="text-slate-400 hover:text-white">
                <span className="sr-only">LinkedIn</span>
                <Linkedin className="h-6 w-6" />
              </a>
            </div>
          </div>
          <div className="mt-12 grid grid-cols-2 gap-8 xl:mt-0 xl:col-span-2">
            <div className="md:grid md:grid-cols-2 md:gap-8">
              <div>
                <h3 className="text-sm font-semibold text-slate-100 tracking-wider uppercase">Services</h3>
                <ul className="mt-4 space-y-4">
                  <li><a href="#" className="text-base hover:text-white">General Dentistry</a></li>
                  <li><a href="#" className="text-base hover:text-white">Cosmetic</a></li>
                  <li><a href="#" className="text-base hover:text-white">Orthodontics</a></li>
                  <li><a href="#" className="text-base hover:text-white">Surgery</a></li>
                </ul>
              </div>
              <div className="mt-12 md:mt-0">
                <h3 className="text-sm font-semibold text-slate-100 tracking-wider uppercase">Patients</h3>
                <ul className="mt-4 space-y-4">
                  <li><a href="#" className="text-base hover:text-white">Patient Portal</a></li>
                  <li><a href="#" className="text-base hover:text-white">Insurance & Financing</a></li>
                  <li><a href="#" className="text-base hover:text-white">Safety Protocols</a></li>
                  <li><a href="#" className="text-base hover:text-white">FAQs</a></li>
                </ul>
              </div>
            </div>
            <div className="md:grid md:grid-cols-2 md:gap-8">
              <div>
                <h3 className="text-sm font-semibold text-slate-100 tracking-wider uppercase">Corporate</h3>
                <ul className="mt-4 space-y-4">
                  <li><a href="#" className="text-base hover:text-white">About Us</a></li>
                  <li><a href="#" className="text-base hover:text-white">Careers</a></li>
                  <li><a href="#" className="text-base hover:text-white">Investors</a></li>
                  <li><a href="#" className="text-base hover:text-white">Press</a></li>
                </ul>
              </div>
              <div className="mt-12 md:mt-0">
                <h3 className="text-sm font-semibold text-slate-100 tracking-wider uppercase">Legal</h3>
                <ul className="mt-4 space-y-4">
                  <li><a href="#" className="text-base hover:text-white">Privacy</a></li>
                  <li><a href="#" className="text-base hover:text-white">Terms</a></li>
                  <li><a href="#" className="text-base hover:text-white">HIPAA Notice</a></li>
                </ul>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-12 border-t border-slate-700 pt-8">
          <p className="text-base text-slate-400 xl:text-center">
            &copy; 2024 Apex Dental Group. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};