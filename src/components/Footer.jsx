import React from 'react';
import { Smartphone, ShieldCheck, Instagram, Code2, Phone } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#020108] border-t border-white/10 py-12 md:py-14 text-slate-400 text-xs relative z-10">
      <div className="page-container space-y-6">
        
        {/* Minimal Footer Main Grid */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-6 border-b border-white/10">
          
          {/* Brand Info & GSTIN */}
          <div className="space-y-2 max-w-md">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-purple-600 flex items-center justify-center text-white font-bold shadow-md shadow-purple-600/30">
                <Smartphone className="w-4 h-4" />
              </div>
              <span className="text-xl font-extrabold text-white tracking-tight">
                iphones<span className="text-purple-400">4u</span>
              </span>
            </div>
            <p className="text-slate-400 text-xs leading-relaxed">
              Premium Apple retail store by <strong className="text-slate-200">Faizan Saif</strong>. 100% genuine Apple billing, transparent battery diagnostics, and certified pre-owned stock.
            </p>
            <div className="text-xs text-amber-400 font-mono font-semibold pt-0.5">
              GSTIN: 10DEEPA1347F129
            </div>
          </div>

          {/* Social Links & Trust Notes */}
          <div className="flex flex-wrap items-center gap-6 text-xs text-slate-300">
            <a
              href="https://www.instagram.com/iphones__4_u/?hl=en"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-pink-400 flex items-center gap-2 transition-colors font-semibold"
            >
              <Instagram className="w-4 h-4 text-pink-500" />
              <span>@iphones__4_u</span>
            </a>

            <span className="flex items-center gap-2 font-semibold text-slate-300">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Verified Apple Warranty</span>
            </span>
          </div>

        </div>

        {/* Bottom Copyright & Developer Credit */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-slate-400 text-xs pt-1">
          <div>
            © {new Date().getFullYear()} iphones4u by Faizan Saif. All rights reserved.
          </div>

          {/* Developer Credit Tag */}
          <div className="flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-[11px] text-slate-300 shadow-md">
            <Code2 className="w-4 h-4 text-purple-400 shrink-0" />
            <span>Designed & Developed by <strong className="text-white font-bold">Ritik Raj</strong></span>
            <span className="text-white/20">•</span>
            <a href="tel:7643904539" className="text-purple-300 font-mono font-semibold hover:underline flex items-center gap-1">
              <Phone className="w-3 h-3 text-emerald-400 shrink-0" />
              <span>+91 7643904539</span>
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
}
