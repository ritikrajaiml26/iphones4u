import React, { useState, useEffect } from 'react';
import { ArrowRight, Play, ZoomIn, ShieldCheck, BatteryCharging, Zap, MapPin } from 'lucide-react';

const messages = [
  "Bihar's trusted multi-branch Apple store by Faizan Saif.",
  "Certified sealed pack devices, grade-A pre-owned stock.",
  "Transparent battery diagnostics for every device.",
  "Genuine billing. Transparent testing. Trusted service."
];

export default function Hero({ onSelectImage }) {
  const [displayedText, setDisplayedText] = useState('');
  const [messageIndex, setMessageIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentFullMessage = messages[messageIndex];
    let timer;

    if (!isDeleting) {
      if (displayedText.length < currentFullMessage.length) {
        timer = setTimeout(() => {
          setDisplayedText(currentFullMessage.slice(0, displayedText.length + 1));
        }, 50);
      } else {
        // Full message completed, pause before deleting
        timer = setTimeout(() => {
          setIsDeleting(true);
        }, 1800);
      }
    } else {
      if (displayedText.length > 0) {
        timer = setTimeout(() => {
          setDisplayedText(currentFullMessage.slice(0, displayedText.length - 1));
        }, 30);
      } else {
        // Message fully deleted, move to next message
        setIsDeleting(false);
        setMessageIndex((prev) => (prev + 1) % messages.length);
      }
    }

    return () => clearTimeout(timer);
  }, [displayedText, isDeleting, messageIndex]);

  return (
    <section id="hero" className="relative pt-12 pb-14 md:pt-16 md:pb-16 bg-[#030012] overflow-hidden">
      {/* Subtle Slow-Moving Ambient Mesh Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] md:w-[750px] h-[600px] md:h-[750px] bg-gradient-to-tr from-purple-600/12 via-indigo-600/10 to-blue-600/12 rounded-full blur-[150px] pointer-events-none animate-pulse-glow"></div>

      <div className="page-container relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center w-full">
          
          {/* Left Column: Eyebrow, Headline, Subtitle, 2 CTAs */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            
            {/* Small Eyebrow Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-semibold text-slate-300">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              <span className="text-white font-bold">iphones4u Official Hub</span>
              <span className="text-white/20">•</span>
              <span className="text-purple-300 font-medium">Sasaram • Dehri • Mohaniya</span>
            </div>

            {/* Large Keynote Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.1]">
              Genuine iPhones.{' '}
              <span className="bg-gradient-to-r from-purple-400 via-indigo-300 to-amber-300 bg-clip-text text-transparent">
                Transparent Testing.
              </span>{' '}
              Built on Trust.
            </h1>

            {/* Stable Height Typewriter Subtitle Container */}
            <div className="min-h-[64px] sm:min-h-[72px] flex items-center justify-center lg:justify-start">
              <p className="text-slate-300 text-base sm:text-lg font-normal leading-relaxed max-w-xl mx-auto lg:mx-0">
                {displayedText}
                <span className="animate-pulse text-purple-400 font-light ml-0.5 select-none">|</span>
              </p>
            </div>

            {/* 2 Clean CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 pt-1">
              <a
                href="#video"
                className="w-full sm:w-auto px-7 py-3.5 rounded-2xl font-extrabold text-sm bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white shadow-lg shadow-purple-600/20 transition-all duration-300 flex items-center justify-center gap-2.5"
              >
                <Play className="w-4 h-4 text-amber-300 fill-current" />
                <span>Explore Store Experience</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#branches"
                className="w-full sm:w-auto px-7 py-3.5 rounded-2xl font-bold text-sm bg-white/5 hover:bg-white/10 text-slate-200 hover:text-white border border-white/10 transition-all duration-300 flex items-center justify-center gap-2.5"
              >
                <MapPin className="w-4 h-4 text-purple-400" />
                <span>Explore Store Outlets</span>
              </a>
            </div>

          </div>

          {/* Right Column: Complete Storefront Photograph Presentation with Clearly Visible 2px 7-Color Rainbow Border */}
          <div className="lg:col-span-5 flex justify-center">
            <div
              className="relative group cursor-pointer w-full max-w-lg sm:max-w-xl animate-float-slow"
              onClick={() => onSelectImage('/assets/signboard.png', 'iphones4u Storefront Signboard', 'Official Exterior View • Deals in Sale, Buy & Exchange • GST: 10DEEPA1347F129')}
            >
              {/* Vibrant Ambient Backlight Glow */}
              <div className="absolute -inset-2.5 rounded-3xl rainbow-glow-ambient group-hover:opacity-85 transition duration-500"></div>

              {/* Crisp 2px Animated Rainbow Gradient Border Wrap */}
              <div className="relative rounded-[26px] p-[2px] rainbow-animated-border shadow-2xl overflow-hidden">
                
                {/* Dark Inner Container with Backdrop Blur */}
                <div className="bg-[#0a081e] backdrop-blur-2xl rounded-[24px] p-3 sm:p-3.5">
                  <div className="relative rounded-2xl overflow-hidden bg-slate-950 flex items-center justify-center">
                    <img
                      src="/assets/signboard.png"
                      alt="iphones4u Complete Storefront Banner"
                      className="w-full h-auto object-contain rounded-2xl group-hover:scale-[1.015] transition-transform duration-500"
                    />
                    
                    {/* Subtle Zoom Badge on Hover */}
                    <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/80 backdrop-blur-md px-3 py-1.5 rounded-full text-white border border-white/20 shadow-md flex items-center gap-1.5 text-xs font-semibold">
                      <ZoomIn className="w-4 h-4 text-purple-300" />
                      <span>Click to View Full</span>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Floating Trust Strip Overlapping Bottom of Hero */}
      <div className="relative z-20 page-container w-full mt-8">
        <div className="glass-strip rounded-2xl p-4 sm:p-4.5 grid grid-cols-1 sm:grid-cols-3 gap-4 text-center sm:text-left">
          
          <div className="flex items-center justify-center sm:justify-start gap-3">
            <ShieldCheck className="w-5 h-5 text-purple-400 shrink-0" />
            <div>
              <div className="text-xs font-extrabold text-white">100% Apple Warranty</div>
              <div className="text-[11px] text-slate-400 font-mono">GST: 10DEEPA1347F129</div>
            </div>
          </div>

          <div className="flex items-center justify-center sm:justify-start gap-3 sm:border-x border-white/10 sm:px-6">
            <BatteryCharging className="w-5 h-5 text-amber-400 shrink-0" />
            <div>
              <div className="text-xs font-extrabold text-white">Battery Diagnostics</div>
              <div className="text-[11px] text-slate-400 font-medium">Transparent In-Store Test</div>
            </div>
          </div>

          <div className="flex items-center justify-center sm:justify-start gap-3">
            <Zap className="w-5 h-5 text-emerald-400 shrink-0" />
            <div>
              <div className="text-xs font-extrabold text-white">Instant Trade-In</div>
              <div className="text-[11px] text-slate-400 font-medium">Same Day Data Transfer</div>
            </div>
          </div>

        </div>
      </div>

    </section>
  );
}
