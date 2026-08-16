import React from 'react';

export default function CTASection() {
  return (
    <section className="py-28 md:py-36 lg:py-40 bg-[#030012] relative overflow-hidden text-center z-10">
      {/* Subtle Radial Purple Glow Behind Heading */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-purple-600/10 rounded-full blur-[140px] pointer-events-none"></div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-7 reveal">
        
        {/* Small Eyebrow */}
        <div className="text-xs font-mono font-bold uppercase tracking-[0.25em] text-purple-400">
          READY WHEN YOU ARE
        </div>

        {/* Large Keynote Heading */}
        <h2 className="text-4xl sm:text-6xl md:text-7xl font-extrabold text-white tracking-tight leading-[1.1]">
          Find your next iPhone.
        </h2>

        {/* Short Description */}
        <p className="text-slate-300 text-base sm:text-lg max-w-xl mx-auto leading-relaxed">
          Visit our physical store outlets in Sasaram, Dehri-on-Sone, and Mohaniya for live stock, trade-ins and transparent in-store battery diagnostics.
        </p>

      </div>
    </section>
  );
}
