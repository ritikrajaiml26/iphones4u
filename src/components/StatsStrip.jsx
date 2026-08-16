import React from 'react';

export default function StatsStrip() {
  return (
    <section className="py-16 md:py-20 bg-[#07051a] border-y border-white/10 relative overflow-hidden z-10">
      <div className="page-container">
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center reveal">
          
          {/* Stat 1 */}
          <div className="space-y-1.5">
            <div className="text-4xl sm:text-5xl font-black tracking-tight text-gradient-gold">
              03
            </div>
            <div className="text-sm sm:text-base font-extrabold text-white">Retail Outlets</div>
            <div className="text-xs text-slate-400 font-medium">
              Sasaram (Phal Mandi) • Dehri-on-Sone • Mohaniya
            </div>
          </div>

          {/* Stat 2 */}
          <div className="space-y-1.5 md:border-x border-white/10 md:px-6">
            <div className="text-4xl sm:text-5xl font-black tracking-tight text-gradient-purple">
              100%
            </div>
            <div className="text-sm sm:text-base font-extrabold text-white">Genuine Apple Stock</div>
            <div className="text-xs text-slate-400 font-medium">
              GST Billed Invoice (<span className="font-mono text-purple-300">10DEEPA1347F129</span>) & Warranty
            </div>
          </div>

          {/* Stat 3 */}
          <div className="space-y-1.5">
            <div className="text-4xl sm:text-5xl font-black tracking-tight text-gradient-cyan">
              Same Day
            </div>
            <div className="text-sm sm:text-base font-extrabold text-white">Express Service</div>
            <div className="text-xs text-slate-400 font-medium">
              Instant Live Battery Diagnostics & Data Transfer
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
