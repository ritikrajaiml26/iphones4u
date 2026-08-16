import React, { useState, useEffect } from 'react';
import { Smartphone, Menu, X, Video, Camera, User, MapPin, ShieldCheck, BatteryCharging, Zap, ChevronRight, Plus, Minus } from 'lucide-react';

export default function Navbar() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [openAccordion, setOpenAccordion] = useState(null); // null | 'visit' | 'services'

  // Close drawer on ESC key press & lock body scroll
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };

    if (drawerOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [drawerOpen]);

  // Exclusive Accordion Toggle Logic (Only 1 open at a time)
  const toggleAccordion = (name) => {
    setOpenAccordion((prev) => (prev === name ? null : name));
  };

  return (
    <>
      {/* Sticky Desktop & Mobile Navbar Header (Takes natural 80px height in document flow) */}
      <header className="sticky top-0 left-0 right-0 z-40 glass-header h-20 flex items-center">
        <div className="page-container w-full">
          <div className="flex items-center justify-between h-20">
            
            {/* Logo on Left */}
            <a href="#hero" className="flex items-center gap-3 group">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-purple-600 via-indigo-500 to-blue-500 p-[1px] shadow-lg shadow-purple-500/20 group-hover:shadow-purple-500/40 transition-all">
                <div className="w-full h-full bg-[#030012] rounded-[11px] flex items-center justify-center">
                  <Smartphone className="w-5 h-5 text-purple-400 group-hover:scale-110 transition-transform duration-300" />
                </div>
              </div>
              <div className="flex flex-col">
                <span className="text-lg font-extrabold tracking-tight text-white flex items-center gap-1.5">
                  iphones<span className="text-purple-400">4u</span>
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                </span>
                <span className="text-[9px] uppercase tracking-widest text-slate-400 font-medium">
                  By Faizan Saif • Bihar
                </span>
              </div>
            </a>

            {/* Desktop Navigation Links */}
            <nav className="hidden md:flex items-center gap-8 text-xs font-semibold tracking-wide text-slate-300">
              <a href="#video" className="hover:text-purple-400 transition-colors flex items-center gap-1.5">
                <Video className="w-3.5 h-3.5 text-purple-400/80" />
                Store Experience
              </a>
              <a href="#gallery" className="hover:text-purple-400 transition-colors flex items-center gap-1.5">
                <Camera className="w-3.5 h-3.5 text-purple-400/80" />
                Stock Gallery
              </a>
              <a href="#founder" className="hover:text-purple-400 transition-colors flex items-center gap-1.5">
                <User className="w-3.5 h-3.5 text-purple-400/80" />
                Founder Story
              </a>
            </nav>

            {/* Right Action: Premium [ ☰ MENU ] Pill Button */}
            <div className="flex items-center gap-3">
              <button
                onClick={() => setDrawerOpen(!drawerOpen)}
                className="px-4 py-2 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 hover:border-purple-500/50 text-slate-200 hover:text-white flex items-center gap-2 transition-all duration-300 shadow-md hover:shadow-purple-500/20 group"
                aria-label="Toggle Navigation Drawer"
              >
                {drawerOpen ? (
                  <X className="w-4 h-4 text-purple-400 transition-transform duration-300" />
                ) : (
                  <Menu className="w-4 h-4 text-purple-400 group-hover:scale-110 transition-transform duration-300" />
                )}
                <span className="text-xs font-bold tracking-widest text-slate-200 font-mono">MENU</span>
              </button>
            </div>

          </div>
        </div>
      </header>

      {/* Slide-over Right Navigation Accordion Drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          
          {/* Dark Translucent Backdrop Blur Overlay */}
          <div
            onClick={() => setDrawerOpen(false)}
            className="fixed inset-0 bg-black/75 backdrop-blur-md transition-opacity duration-300 animate-in fade-in"
          ></div>

          {/* Slide-over Accordion Panel Container */}
          <div className="fixed inset-y-0 right-0 z-50 w-[88vw] sm:w-[420px] bg-[#070514]/95 backdrop-blur-3xl border-l border-white/10 shadow-2xl flex flex-col justify-between p-6 sm:p-7 overflow-y-auto animate-in slide-in-from-right duration-300">
            
            {/* Drawer Top Header */}
            <div>
              <div className="flex items-center justify-between pb-5 border-b border-white/10">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-purple-600 to-blue-500 p-[1px]">
                    <div className="w-full h-full bg-[#030012] rounded-[11px] flex items-center justify-center">
                      <Smartphone className="w-4 h-4 text-purple-400" />
                    </div>
                  </div>
                  <span className="text-base font-extrabold text-white">
                    iphones<span className="text-purple-400">4u</span>
                  </span>
                </div>

                {/* Close Button */}
                <button
                  onClick={() => setDrawerOpen(false)}
                  className="p-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 hover:text-white transition-colors"
                  aria-label="Close Drawer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Navigation Items Organized in Categorized Accordion Sections */}
              <nav className="mt-6 space-y-5">
                
                {/* SECTION 1: EXPLORE (Always Expanded & Compact) */}
                <div className="space-y-1">
                  <div className="text-[10px] font-mono font-bold text-purple-400 uppercase tracking-widest mb-2 px-1">
                    EXPLORE
                  </div>

                  <a
                    href="#hero"
                    onClick={() => setDrawerOpen(false)}
                    className="flex items-center justify-between p-2.5 rounded-xl hover:bg-white/5 text-slate-200 hover:text-white transition-colors group"
                  >
                    <div className="flex items-center gap-3">
                      <Smartphone className="w-4 h-4 text-purple-400/80 shrink-0" />
                      <div>
                        <div className="text-sm font-semibold text-white">Home</div>
                        <div className="text-[11px] text-slate-400">Back to top</div>
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-purple-400 group-hover:translate-x-1 transition-all" />
                  </a>

                  <a
                    href="#video"
                    onClick={() => setDrawerOpen(false)}
                    className="flex items-center justify-between p-2.5 rounded-xl hover:bg-white/5 text-slate-200 hover:text-white transition-colors group"
                  >
                    <div className="flex items-center gap-3">
                      <Video className="w-4 h-4 text-purple-400/80 shrink-0" />
                      <div>
                        <div className="text-sm font-semibold text-white">Store Experience</div>
                        <div className="text-[11px] text-slate-400">See our live store</div>
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-purple-400 group-hover:translate-x-1 transition-all" />
                  </a>

                  <a
                    href="#gallery"
                    onClick={() => setDrawerOpen(false)}
                    className="flex items-center justify-between p-2.5 rounded-xl hover:bg-white/5 text-slate-200 hover:text-white transition-colors group"
                  >
                    <div className="flex items-center gap-3">
                      <Camera className="w-4 h-4 text-purple-400/80 shrink-0" />
                      <div>
                        <div className="text-sm font-semibold text-white">Stock Gallery</div>
                        <div className="text-[11px] text-slate-400">Real store photos</div>
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-purple-400 group-hover:translate-x-1 transition-all" />
                  </a>

                  <a
                    href="#founder"
                    onClick={() => setDrawerOpen(false)}
                    className="flex items-center justify-between p-2.5 rounded-xl hover:bg-white/5 text-slate-200 hover:text-white transition-colors group"
                  >
                    <div className="flex items-center gap-3">
                      <User className="w-4 h-4 text-purple-400/80 shrink-0" />
                      <div>
                        <div className="text-sm font-semibold text-white">Founder Story</div>
                        <div className="text-[11px] text-slate-400">Meet Faizan Saif</div>
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-purple-400 group-hover:translate-x-1 transition-all" />
                  </a>
                </div>

                <div className="border-b border-white/10"></div>

                {/* SECTION 2: VISIT US (Accordion Toggle) */}
                <div>
                  <button
                    onClick={() => toggleAccordion('visit')}
                    className="w-full flex items-center justify-between py-2 px-1 text-[10px] font-mono font-bold text-purple-400 uppercase tracking-widest hover:text-purple-300 transition-colors group"
                  >
                    <span>VISIT US</span>
                    <div className="w-5 h-5 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-purple-400 group-hover:border-purple-500/40">
                      {openAccordion === 'visit' ? <Minus className="w-3 h-3" /> : <Plus className="w-3 h-3" />}
                    </div>
                  </button>

                  <div className={`space-y-1.5 overflow-hidden transition-all duration-300 ${openAccordion === 'visit' ? 'max-h-80 opacity-100 mt-2' : 'max-h-0 opacity-0'}`}>
                    <a
                      href="#branches"
                      onClick={() => setDrawerOpen(false)}
                      className="flex items-center justify-between p-2.5 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 text-slate-200 hover:text-white transition-all group pl-3"
                    >
                      <div className="flex items-center gap-3">
                        <MapPin className="w-4 h-4 text-amber-400 shrink-0" />
                        <div>
                          <div className="text-sm font-bold text-white">Sasaram</div>
                          <div className="text-[11px] text-slate-400">Near Phal Mandi, GT Road</div>
                        </div>
                      </div>
                      <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-purple-400 group-hover:translate-x-1 transition-all" />
                    </a>

                    <a
                      href="#branches"
                      onClick={() => setDrawerOpen(false)}
                      className="flex items-center justify-between p-2.5 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 text-slate-200 hover:text-white transition-all group pl-3"
                    >
                      <div className="flex items-center gap-3">
                        <MapPin className="w-4 h-4 text-purple-400 shrink-0" />
                        <div>
                          <div className="text-sm font-bold text-white">Dehri-on-Sone</div>
                          <div className="text-[11px] text-slate-400">Main Market Road</div>
                        </div>
                      </div>
                      <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-purple-400 group-hover:translate-x-1 transition-all" />
                    </a>

                    <a
                      href="#branches"
                      onClick={() => setDrawerOpen(false)}
                      className="flex items-center justify-between p-2.5 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 text-slate-200 hover:text-white transition-all group pl-3"
                    >
                      <div className="flex items-center gap-3">
                        <MapPin className="w-4 h-4 text-blue-400 shrink-0" />
                        <div>
                          <div className="text-sm font-bold text-white">Mohaniya</div>
                          <div className="text-[11px] text-slate-400">GT Road Crossing</div>
                        </div>
                      </div>
                      <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-purple-400 group-hover:translate-x-1 transition-all" />
                    </a>
                  </div>
                </div>

                <div className="border-b border-white/10"></div>

                {/* SECTION 3: SERVICES & CARE (Accordion Toggle) */}
                <div>
                  <button
                    onClick={() => toggleAccordion('services')}
                    className="w-full flex items-center justify-between py-2 px-1 text-[10px] font-mono font-bold text-purple-400 uppercase tracking-widest hover:text-purple-300 transition-colors group"
                  >
                    <span>SERVICES & CARE</span>
                    <div className="w-5 h-5 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-purple-400 group-hover:border-purple-500/40">
                      {openAccordion === 'services' ? <Minus className="w-3 h-3" /> : <Plus className="w-3 h-3" />}
                    </div>
                  </button>

                  <div className={`space-y-1.5 overflow-hidden transition-all duration-300 ${openAccordion === 'services' ? 'max-h-80 opacity-100 mt-2' : 'max-h-0 opacity-0'}`}>
                    <a
                      href="#hero"
                      onClick={() => setDrawerOpen(false)}
                      className="flex items-center justify-between p-2.5 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 text-slate-200 hover:text-white transition-all group pl-3"
                    >
                      <div className="flex items-center gap-3">
                        <ShieldCheck className="w-4 h-4 text-purple-400 shrink-0" />
                        <div>
                          <div className="text-sm font-bold text-white">Apple Warranty & GST Invoice</div>
                          <div className="text-[11px] text-slate-400">Official GST 10DEEPA1347F129</div>
                        </div>
                      </div>
                      <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-purple-400 group-hover:translate-x-1 transition-all" />
                    </a>

                    <a
                      href="#video"
                      onClick={() => setDrawerOpen(false)}
                      className="flex items-center justify-between p-2.5 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 text-slate-200 hover:text-white transition-all group pl-3"
                    >
                      <div className="flex items-center gap-3">
                        <BatteryCharging className="w-4 h-4 text-amber-400 shrink-0" />
                        <div>
                          <div className="text-sm font-bold text-white">Battery Testing Lab</div>
                          <div className="text-[11px] text-slate-400">Live battery capacity check</div>
                        </div>
                      </div>
                      <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-purple-400 group-hover:translate-x-1 transition-all" />
                    </a>

                    <a
                      href="#hero"
                      onClick={() => setDrawerOpen(false)}
                      className="flex items-center justify-between p-2.5 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 text-slate-200 hover:text-white transition-all group pl-3"
                    >
                      <div className="flex items-center gap-3">
                        <Zap className="w-4 h-4 text-emerald-400 shrink-0" />
                        <div>
                          <div className="text-sm font-bold text-white">Instant Trade-In & Data Transfer</div>
                          <div className="text-[11px] text-slate-400">Same-day migration & exchange</div>
                        </div>
                      </div>
                      <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-purple-400 group-hover:translate-x-1 transition-all" />
                    </a>
                  </div>
                </div>

              </nav>
            </div>

            {/* Bottom Footer Note */}
            <div className="pt-5 border-t border-white/10 mt-6 text-center text-xs text-slate-400">
              <span>iphones4u Bihar • Official Outlets</span>
            </div>

          </div>
        </div>
      )}
    </>
  );
}
