import React, { useRef, useState } from 'react';
import { Video, Volume2, VolumeX } from 'lucide-react';

export default function VideoHub() {
  const videoRef = useRef(null);
  const [isMuted, setIsMuted] = useState(true);

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  return (
    <section id="video" className="py-20 md:py-24 bg-[#030012] border-t border-white/5 relative overflow-hidden">
      {/* Soft Background Radial Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-purple-600/10 rounded-full blur-[140px] pointer-events-none"></div>

      <div className="page-container relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3 reveal">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/5 border border-purple-500/30 text-purple-300 text-xs font-semibold uppercase tracking-wider">
            <Video className="w-3.5 h-3.5 text-purple-400" />
            FEATURED STORE EXPERIENCE
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Cinematic Store Walkthrough
          </h2>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Watch our authentic live stock counter experience, battery testing station, and customer service walkthrough.
          </p>
        </div>

        {/* Large Rounded Cinematic Video Container */}
        <div className="max-w-5xl mx-auto reveal">
          <div className="glass-panel rounded-3xl p-3 sm:p-4 border border-purple-500/30 shadow-xl relative group">
            
            <div className="relative rounded-2xl overflow-hidden bg-slate-950 aspect-video flex items-center justify-center">
              <video
                ref={videoRef}
                src="/assets/store_video.mp4"
                autoPlay
                loop
                muted={isMuted}
                playsInline
                controls
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.01]"
              />

              {/* Floating Top Badge */}
              <div className="absolute top-4 left-4 z-10 bg-black/75 backdrop-blur-xl border border-white/10 px-3.5 py-1.5 rounded-full text-xs font-extrabold text-white flex items-center gap-2 shadow-md">
                <span className="w-2 h-2 rounded-full bg-red-500 animate-ping"></span>
                <span>LIVE STORE EXPERIENCE</span>
              </div>

              {/* Sound Toggle Button */}
              <button
                onClick={toggleMute}
                className="absolute top-4 right-4 z-10 bg-black/75 backdrop-blur-xl border border-white/10 p-2 rounded-full text-white hover:bg-black/90 transition-all shadow-md"
                aria-label="Toggle Sound"
              >
                {isMuted ? <VolumeX className="w-4 h-4 text-amber-400" /> : <Volume2 className="w-4 h-4 text-emerald-400" />}
              </button>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
