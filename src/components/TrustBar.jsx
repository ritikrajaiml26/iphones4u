import React, { useState, useEffect } from 'react';
import { ShieldCheck, BatteryCharging, Zap, ArrowRight } from 'lucide-react';

// Reusable Typewriter Animation Component for Card Descriptions
function TypewriterText({ phrases, speed = 40, delay = 2200 }) {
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
      {displayedText}
      <span className="animate-pulse text-purple-400 font-bold ml-0.5 select-none">|</span>
    </span>
  );
}

export default function TrustBar() {
  const warrantyPhrases = [
    "Official GST Billed invoice (10DEEPA1347F129) with original manufacturer warranty.",
    "Verified authentic Apple serial numbers with 100% genuine invoice documentation."
  ];

  const batteryPhrases = [
    "Live battery health test & diagnostic report conducted directly in front of you.",
    "100% transparent battery cycle count and real-time capacity verification."
  ];

  const tradeInPhrases = [
    "Zero-hassle same-day phone data migration and instant cash or exchange rates.",
    "Fast 15-minute complete phone clone with secure data wipe guarantee."
  ];

  return (
    <section className="py-20 md:py-24 bg-[#060416] border-t border-white/5 relative z-10 overflow-hidden">
      <div className="page-container relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          
          {/* Left Column: Heading & Paragraph */}
          <div className="lg:col-span-5 space-y-6 text-center lg:text-left reveal">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-purple-500/30 text-purple-300 text-xs font-semibold uppercase tracking-wider">
              <ShieldCheck className="w-3.5 h-3.5 text-purple-400" />
              Uncompromising Quality
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
              Why customers <br className="hidden sm:inline" />
              <span className="bg-gradient-to-r from-purple-400 via-indigo-300 to-amber-300 bg-clip-text text-transparent">
                trust us.
              </span>
            </h2>

            <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-lg mx-auto lg:mx-0">
              Every device at iphones4u undergoes strict multi-point diagnostics. We ensure complete transparency with official Apple warranty and same-day support across Sasaram, Dehri, and Mohaniya.
            </p>

            <div className="pt-2">
              <a
                href="#branches"
                className="inline-flex items-center gap-2 text-xs sm:text-sm font-extrabold text-purple-400 hover:text-purple-300 transition-colors group"
              >
                <span>Visit our nearest store outlet</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </div>

          {/* Right Column: 3 Vertical Premium Stacked Cards with Typewriter Effect */}
          <div className="lg:col-span-7 space-y-5 reveal">
            
            {/* Card 1 */}
            <div className="glass-panel p-5.5 sm:p-6.5 rounded-2xl flex items-start gap-4 transition-lift border-l-4 border-l-purple-500 min-h-[110px]">
              <div className="w-11 h-11 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400 shrink-0 mt-0.5">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div className="space-y-2 flex-grow">
                <h3 className="text-base sm:text-lg font-extrabold text-white">100% Apple Warranty & GST Billing</h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed min-h-[40px] sm:min-h-[44px]">
                  <TypewriterText phrases={warrantyPhrases} speed={35} delay={2400} />
                </p>
              </div>
            </div>

            {/* Card 2 */}
            <div className="glass-panel p-5.5 sm:p-6.5 rounded-2xl flex items-start gap-4 transition-lift border-l-4 border-l-amber-500 min-h-[110px]">
              <div className="w-11 h-11 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 shrink-0 mt-0.5">
                <BatteryCharging className="w-5 h-5" />
              </div>
              <div className="space-y-2 flex-grow">
                <h3 className="text-base sm:text-lg font-extrabold text-white">Transparent Live Battery Diagnostics</h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed min-h-[40px] sm:min-h-[44px]">
                  <TypewriterText phrases={batteryPhrases} speed={35} delay={2800} />
                </p>
              </div>
            </div>

            {/* Card 3 */}
            <div className="glass-panel p-5.5 sm:p-6.5 rounded-2xl flex items-start gap-4 transition-lift border-l-4 border-l-emerald-500 min-h-[110px]">
              <div className="w-11 h-11 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 shrink-0 mt-0.5">
                <Zap className="w-5 h-5" />
              </div>
              <div className="space-y-2 flex-grow">
                <h3 className="text-base sm:text-lg font-extrabold text-white">Instant Data Transfer & Trade-In</h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed min-h-[40px] sm:min-h-[44px]">
                  <TypewriterText phrases={tradeInPhrases} speed={35} delay={3200} />
                </p>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
