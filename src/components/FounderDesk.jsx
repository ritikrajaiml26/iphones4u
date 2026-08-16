import React, { useState, useEffect } from 'react';
import { Award, ShieldCheck, CheckCircle2, UserCheck, ArrowRight } from 'lucide-react';

// Typewriter Component for Founder Quotes
function TypewriterQuote({ phrases, speed = 35, delay = 2600 }) {
  const [displayedText, setDisplayedText] = useState('');
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentPhrase = phrases[phraseIndex];
    let timer;

    if (!isDeleting) {
      if (displayedText.length < currentPhrase.length) {
        timer = setTimeout(() => {
          setDisplayedText(currentPhrase.slice(0, displayedText.length + 1));
        }, speed);
      } else {
        timer = setTimeout(() => setIsDeleting(true), delay);
      }
    } else {
      if (displayedText.length > 0) {
        timer = setTimeout(() => {
          setDisplayedText(currentPhrase.slice(0, displayedText.length - 1));
        }, speed / 2);
      } else {
        setIsDeleting(false);
        setPhraseIndex((prev) => (prev + 1) % phrases.length);
      }
    }

    return () => clearTimeout(timer);
  }, [displayedText, isDeleting, phraseIndex, phrases, speed, delay]);

  return (
    <span className="inline-block">
      "{displayedText}"
      <span className="animate-pulse text-amber-400 font-bold ml-0.5 select-none">|</span>
    </span>
  );
}

export default function FounderDesk({ onOpenFounderModal }) {
  const founderPhrases = [
    "Every device sold at iphones4u comes with 100% genuine Apple billing, transparent battery diagnostics, and my personal word of quality.",
    "When you visit our stores in Sasaram, Dehri, or Mohaniya, our goal is to build a lifelong relationship backed by transparent testing and genuine pricing."
  ];

  return (
    <section id="founder" className="py-20 md:py-24 bg-[#060418] relative overflow-hidden border-b border-white/5 z-10">
      {/* Background Radial Glow */}
      <div className="absolute bottom-0 left-10 w-[500px] h-[500px] bg-amber-500/10 rounded-full blur-[140px] pointer-events-none"></div>

      <div className="page-container relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          
          {/* LEFT: Founder Portrait with Animated Background Aura & Rotating Frame */}
          <div className="lg:col-span-5 flex justify-center reveal">
            <div className="relative group cursor-pointer" onClick={onOpenFounderModal}>
              
              {/* Animated Gold-Purple-Emerald Backlight Aura Glow */}
              <div className="absolute -inset-4 rounded-[36px] founder-glow-aura opacity-70 group-hover:opacity-100 transition duration-500"></div>

              {/* Animated Gradient Border Frame Wrap */}
              <div className="relative w-64 sm:w-80 h-80 sm:h-96 rounded-[30px] p-[2.5px] founder-animated-border shadow-2xl overflow-hidden animate-float-slow">
                <div className="w-full h-full bg-[#030012] rounded-[27px] overflow-hidden relative">
                  <img
                    src="/assets/faizan_saif.png"
                    alt="Faizan Saif - Founder iphones4u"
                    className="w-full h-full object-cover rounded-[26px] bg-slate-950 group-hover:scale-105 transition-transform duration-700"
                  />
                  
                  {/* Subtle Hover Overlay Badge */}
                  <div className="absolute bottom-3 left-3 right-3 bg-black/80 backdrop-blur-md px-3.5 py-2 rounded-xl text-white border border-white/15 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-between text-xs font-semibold">
                    <span>Click to read Founder Story</span>
                    <span className="text-amber-400 font-bold">→</span>
                  </div>
                </div>
              </div>

              {/* Verified Shield Badge */}
              <div className="absolute -bottom-3 -right-3 z-20 bg-emerald-500 text-white p-2.5 rounded-full border-4 border-[#030012] shadow-xl">
                <ShieldCheck className="w-4.5 h-4.5" />
              </div>
            </div>
          </div>

          {/* RIGHT: Storytelling Content */}
          <div className="lg:col-span-7 space-y-5 text-center lg:text-left reveal">
            
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/5 border border-amber-500/30 text-amber-300 text-xs font-semibold uppercase tracking-wider">
              <Award className="w-3.5 h-3.5 text-amber-400" />
              FOUNDER STORY
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
              Built on{' '}
              <span className="bg-gradient-to-r from-amber-300 via-purple-300 to-emerald-400 bg-clip-text text-transparent">
                Trust.
              </span>
            </h2>

            {/* Dynamic Typewriter Quote Block */}
            <blockquote className="text-slate-200 text-base sm:text-lg italic leading-relaxed border-l-2 lg:border-l-4 border-amber-400 pl-4 py-1 min-h-[80px] sm:min-h-[88px] flex items-center">
              <TypewriterQuote phrases={founderPhrases} speed={35} delay={2600} />
            </blockquote>

            <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-xl mx-auto lg:mx-0">
              When you visit our stores in Sasaram, Dehri-on-Sone, or Mohaniya, our goal is to build a lifelong relationship backed by transparent testing and genuine pricing.
            </p>

            {/* 3 Small Trust Points */}
            <div className="space-y-2 pt-1 text-xs sm:text-sm text-slate-300">
              <div className="flex items-center justify-center lg:justify-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Registered GSTIN: <strong className="text-white font-mono">10DEEPA1347F129</strong></span>
              </div>

              <div className="flex items-center justify-center lg:justify-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Official Apple Warranty with original invoice</span>
              </div>

              <div className="flex items-center justify-center lg:justify-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>3 Physical Retail Outlets across Bihar</span>
              </div>
            </div>

            {/* Premium Customized Founder Button */}
            <div className="pt-3 flex justify-center lg:justify-start">
              <button
                onClick={onOpenFounderModal}
                className="px-7 py-3.5 rounded-full font-black text-xs sm:text-sm bg-gradient-to-r from-purple-600 via-indigo-600 to-amber-500 hover:from-purple-500 hover:to-amber-400 text-white shadow-xl shadow-purple-600/30 border border-white/20 hover:border-white/40 inline-flex items-center gap-3 transition-all duration-300 group"
              >
                <UserCheck className="w-4.5 h-4.5 text-amber-300 shrink-0" />
                <span>Meet Founder Faizan Saif</span>
                <ArrowRight className="w-4 h-4 text-amber-300 group-hover:translate-x-1.5 transition-transform shrink-0" />
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
