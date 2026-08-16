import React from 'react';
import { MapPin, Phone, MessageSquare, Navigation, Star, Clock, CheckCircle2 } from 'lucide-react';

export default function BranchSelector() {
  const branches = [
    {
      id: 'sasaram',
      name: 'Sasaram Flagship Branch',
      tagline: 'Main Head Branch & Executive Store',
      isFlagship: true,
      address: 'Near Phal Mandi, GT Road, Sasaram, Bihar - 821115',
      phone: '6203114500',
      whatsappPhone: '916203114500',
      hours: '09:00 AM - 09:30 PM (Open 7 Days)',
      features: ['Largest Demo Zone', 'Instant Battery Testing Lab', 'Data Transfer Counter', 'Founder Desk (Faizan Saif)'],
      mapsUrl: 'https://maps.google.com/?q=Phal+Mandi+Sasaram+Bihar+iPhone+store'
    },
    {
      id: 'dehri',
      name: 'Dehri-on-Sone Branch',
      tagline: 'Branch 2 • Retail & Express Outlets',
      isFlagship: false,
      address: 'Main Market Road, Dehri-on-Sone, Rohtas, Bihar - 821305',
      phone: '8252556442',
      whatsappPhone: '918252556442',
      hours: '09:30 AM - 09:00 PM (Open 7 Days)',
      features: ['Grade-A Pre-owned Stock', 'Original MagSafe Gear', 'Instant Trade-In Counter', 'On-spot EMI Approval'],
      mapsUrl: 'https://maps.google.com/?q=Dehri-on-Sone+Bihar+iPhone+store'
    },
    {
      id: 'mohaniya',
      name: 'Mohaniya Branch',
      tagline: 'Branch 3 • Phone Experience Hub',
      isFlagship: false,
      address: 'GT Road Crossing, Mohaniya, Kaimur, Bihar - 821109',
      phone: '6203114500',
      whatsappPhone: '916203114500',
      hours: '09:30 AM - 09:00 PM (Open 7 Days)',
      features: ['Latest iPhone 16 Stock', 'Trade-In Evaluation', 'Accessories Desk', 'Fast Courier Pickups'],
      mapsUrl: 'https://maps.google.com/?q=Mohaniya+Bihar+iPhone+store'
    }
  ];

  return (
    <section id="branches" className="pt-24 pb-16 sm:pt-32 sm:pb-20 scroll-mt-24 bg-[#050508] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/5 border border-white/10 text-amber-300 text-xs font-semibold uppercase tracking-wider">
            <MapPin className="w-3.5 h-3.5 text-amber-400" />
            3 Physical Outlets in Bihar
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Our 3 Store Locations
          </h2>
          <p className="text-slate-300 text-xs sm:text-base">
            Walk into any iphones4u outlet for live battery diagnostics, data transfer, and original Apple billing.
          </p>
        </div>

        {/* 3 Branch Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {branches.map((branch) => {
            const waUrl = `https://wa.me/${branch.whatsappPhone}?text=${encodeURIComponent(`Hi iphones4u ${branch.name}! I am looking for store directions and iPhone stock.`)}`;

            return (
              <div
                key={branch.id}
                className={`rounded-2xl p-6 sm:p-7 border backdrop-blur-md flex flex-col justify-between transition-all duration-300 ${
                  branch.isFlagship
                    ? 'bg-gradient-to-b from-amber-500/10 via-white/5 to-white/5 border-amber-500/40 shadow-xl shadow-amber-500/10'
                    : 'bg-white/5 border-white/10 hover:border-purple-500/30'
                }`}
              >
                
                <div>
                  {/* Top Badge */}
                  <div className="flex items-center justify-between gap-2 mb-4">
                    {branch.isFlagship ? (
                      <span className="px-3 py-1 rounded-full text-xs font-extrabold bg-amber-500/20 text-amber-300 border border-amber-500/40 flex items-center gap-1.5">
                        <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                        Main Flagship Branch
                      </span>
                    ) : (
                      <span className="px-3 py-1 rounded-full text-xs font-semibold bg-white/5 text-purple-300 border border-white/10">
                        Official Store
                      </span>
                    )}

                    <span className="px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-[10px] font-bold">
                      Open Today
                    </span>
                  </div>

                  {/* Branch Name */}
                  <h3 className="text-xl sm:text-2xl font-extrabold text-white mb-1">
                    {branch.name}
                  </h3>
                  <p className="text-xs text-purple-300 font-medium mb-5">
                    {branch.tagline}
                  </p>

                  {/* Address & Info */}
                  <div className="space-y-3 text-xs sm:text-sm text-slate-300 mb-6">
                    <div className="flex items-start gap-2.5">
                      <MapPin className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
                      <span>{branch.address}</span>
                    </div>

                    <div className="flex items-center gap-2.5">
                      <Clock className="w-4 h-4 text-amber-400 shrink-0" />
                      <span>{branch.hours}</span>
                    </div>

                    <div className="flex items-center gap-2.5">
                      <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
                      <a href={`tel:${branch.phone}`} className="hover:underline text-white font-mono font-semibold">
                        +91 {branch.phone}
                      </a>
                    </div>
                  </div>

                  {/* In-Store Features */}
                  <div className="border-t border-white/10 pt-4 mb-6">
                    <div className="text-[11px] uppercase tracking-wider text-slate-400 font-bold mb-2">In-Store Services:</div>
                    <ul className="space-y-1.5">
                      {branch.features.map((feat, idx) => (
                        <li key={idx} className="flex items-center gap-2 text-xs text-slate-200">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Bottom Action Buttons */}
                <div className="space-y-2.5 pt-2 border-t border-white/10">
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-full py-2.5 rounded-xl font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all duration-300 ${
                      branch.isFlagship
                        ? 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-lg shadow-emerald-600/25'
                        : 'bg-purple-600 hover:bg-purple-500 text-white shadow-lg shadow-purple-600/25'
                    }`}
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>Chat with Branch</span>
                  </a>

                  <a
                    href={branch.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-2.5 rounded-xl text-xs font-semibold bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white border border-white/10 flex items-center justify-center gap-1.5 transition-all duration-300"
                  >
                    <Navigation className="w-3.5 h-3.5 text-blue-400" />
                    <span>Google Maps Directions</span>
                  </a>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
