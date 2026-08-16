import React from 'react';
import { X, ZoomIn, MapPin, CheckCircle2 } from 'lucide-react';

export default function ImageModal({ image, title, subtitle, isOpen, onClose }) {
  if (!isOpen || !image) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-xl animate-in fade-in duration-300">
      <div className="relative max-w-4xl w-full bg-[#080812] border border-white/20 rounded-3xl overflow-hidden shadow-2xl">
        
        {/* Top Header Bar */}
        <div className="flex items-center justify-between p-4 px-6 border-b border-white/10 bg-black/40">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse"></span>
            <span className="text-sm font-extrabold text-white">{title || 'Store Media Preview'}</span>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-slate-200 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Large Image Container */}
        <div className="relative max-h-[75vh] flex items-center justify-center bg-black p-2 overflow-hidden">
          <img
            src={image}
            alt={title}
            className="max-h-[70vh] w-auto object-contain rounded-xl shadow-2xl"
          />
        </div>

        {/* Bottom Subtitle / Info */}
        {subtitle && (
          <div className="p-4 px-6 border-t border-white/10 bg-black/60 text-slate-300 text-xs sm:text-sm flex items-center justify-between">
            <div className="flex items-center gap-2 text-purple-300 font-semibold">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>{subtitle}</span>
            </div>
            <div className="text-amber-400 text-xs font-bold uppercase tracking-wider">
              iphones4u Verified Media
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
