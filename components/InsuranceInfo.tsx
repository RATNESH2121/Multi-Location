import React from 'react';
import { CreditCard, ShieldCheck, Briefcase } from 'lucide-react';

export const InsuranceInfo: React.FC = () => {
    return (
        <section className="bg-slate-50 border-y border-slate-200 py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid md:grid-cols-3 gap-6">

                    <div className="flex items-center p-6 bg-white rounded-xl shadow-sm border border-slate-100">
                        <div className="p-3 bg-blue-50 text-blue-600 rounded-lg mr-4">
                            <CreditCard size={28} />
                        </div>
                        <div>
                            <h3 className="font-bold text-slate-900 text-lg">0% EMI Available</h3>
                            <p className="text-sm text-slate-500">Flexible payment plans for all treatments.</p>
                        </div>
                    </div>

                    <div className="flex items-center p-6 bg-white rounded-xl shadow-sm border border-slate-100">
                        <div className="p-3 bg-green-50 text-green-600 rounded-lg mr-4">
                            <ShieldCheck size={28} />
                        </div>
                        <div>
                            <h3 className="font-bold text-slate-900 text-lg">Cashless Insurance</h3>
                            <p className="text-sm text-slate-500">Tie-ups with all major insurance providers.</p>
                        </div>
                    </div>

                    <div className="flex items-center p-6 bg-white rounded-xl shadow-sm border border-slate-100">
                        <div className="p-3 bg-purple-50 text-purple-600 rounded-lg mr-4">
                            <Briefcase size={28} />
                        </div>
                        <div>
                            <h3 className="font-bold text-slate-900 text-lg">Corporate Packages</h3>
                            <p className="text-sm text-slate-500">Exclusive annual plans for employees.</p>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};
