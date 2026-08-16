import React from 'react';
import { MapPin, Phone, ArrowRight } from 'lucide-react';

export default function Branches() {
  const branches = [
    {
      id: 'sasaram',
      tag: 'MAIN FLAGSHIP',
      name: 'SASARAM',
      subname: 'Main Flagship Store',
      address: 'Near Phal Mandi, GT Road, Sasaram, Bihar - 821115',
      phone: '+91 6203114500',
      hours: '9:00 AM – 9:30 PM',
      mapsUrl: 'https://maps.google.com/?q=Phal+Mandi+Sasaram+Bihar+iPhone+store'
    },
    {
      id: 'dehri',
      tag: 'BRANCH 02',
      name: 'DEHRI',
      subname: 'Branch 2 • Main Market',
      address: 'Main Market Road, Dehri-on-Sone, Rohtas, Bihar - 821305',
      phone: '+91 8252556442',
      hours: '9:30 AM – 9:00 PM',
      mapsUrl: 'https://maps.google.com/?q=Dehri-on-Sone+Bihar+iPhone+store'
    },
    {
      id: 'mohaniya',
      tag: 'BRANCH 03',
      name: 'MOHANIYA',
      subname: 'Branch 3 • GT Road',
      address: 'GT Road Crossing, Mohaniya, Kaimur, Bihar - 821109',
      phone: '+91 6203114500',
      hours: '9:30 AM – 9:00 PM',
      mapsUrl: 'https://maps.google.com/?q=Mohaniya+Bihar+iPhone+store'
    }
  ];

  return (
    <section id="branches" className="w-full pt-16 pb-20 md:pt-20 md:pb-24 bg-[#030012] relative overflow-hidden z-10 border-t border-white/5">
      {/* Subtle Radial Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[650px] bg-purple-600/10 rounded-full blur-[150px] pointer-events-none"></div>

      {/* 1. Full-Width Independent Section Header (Centered) */}
      <div className="w-full flex flex-col items-center justify-center text-center px-4 mb-10 md:mb-12 relative z-10 reveal">
        <div className="text-xs font-mono font-bold uppercase tracking-[0.25em] text-purple-400 mb-3">
          VISIT US
        </div>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-3.5">
          Our Stores
        </h2>
        <p className="text-slate-300 text-base sm:text-lg max-w-xl mx-auto leading-relaxed">
          Three locations across Bihar. One trusted iPhone experience.
        </p>
      </div>

      {/* 2. Wide Centered Responsive Store Grid */}
      <div className="page-container relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-7 w-full reveal">
          {branches.map((b) => (
            <div
              key={b.id}
              className="bg-[#080814] border border-white/10 hover:border-purple-500/40 rounded-3xl p-6.5 sm:p-7 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lg hover:shadow-purple-500/10 group h-full relative space-y-4"
            >
              <div>
                {/* Top Row: Tag & Status Badge */}
                <div className="flex items-center justify-between gap-3 text-xs mb-4">
                  <span className="text-purple-400 font-mono text-[11px] font-bold uppercase tracking-wider shrink-0">
                    {b.tag}
                  </span>
                  <span className="flex items-center gap-1.5 text-emerald-400 font-semibold text-xs whitespace-nowrap shrink-0">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shrink-0"></span>
                    <span>Open Today</span>
                  </span>
                </div>

                {/* City Name & Store Subtitle */}
                <h3 className="text-2xl sm:text-3xl font-black text-white tracking-tight mb-1.5 group-hover:text-purple-300 transition-colors">
                  {b.name}
                </h3>
                <div className="text-xs text-slate-400 font-medium mb-4">
                  {b.subname}
                </div>

                {/* Address, Phone, Hours */}
                <div className="space-y-3 text-xs text-slate-300 mb-6">
                  <div className="flex items-start gap-2.5 leading-relaxed">
                    <MapPin className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
                    <span className="leading-relaxed">{b.address}</span>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <Phone className="w-4 h-4 text-slate-400 shrink-0" />
                    <a href={`tel:${b.phone.replace(/\s+/g, '')}`} className="hover:underline font-mono text-white font-semibold">
                      {b.phone}
                    </a>
                  </div>

                  <div className="flex items-center gap-2.5 text-slate-400 text-xs font-mono">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0"></span>
                    <span>{b.hours}</span>
                  </div>
                </div>
              </div>

              {/* Get Directions Action CTA */}
              <div className="pt-4 border-t border-white/10 flex items-center justify-end mt-auto">
                <a
                  href={b.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4.5 py-2 rounded-full text-xs font-bold bg-white/5 hover:bg-white/10 text-white border border-white/15 transition-all duration-300 group-hover:border-purple-500/50 shrink-0"
                >
                  <span>Get Directions</span>
                  <ArrowRight className="w-3.5 h-3.5 text-purple-400 group-hover:translate-x-1.5 transition-transform duration-300" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>

    </section>
  );
}
