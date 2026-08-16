import React, { useEffect } from 'react';
import { X, Phone, Instagram, CheckCircle2, Award } from 'lucide-react';

export default function FounderModal({ isOpen, onClose }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-xl animate-in fade-in duration-300">
      <div className="relative max-w-2xl w-full bg-[#050510] border border-amber-500/30 rounded-3xl p-6 sm:p-8 shadow-2xl overflow-y-auto max-h-[90vh]">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-4 mb-6 pb-6 border-b border-white/10">
          <div className="w-16 h-16 rounded-2xl p-[2px] bg-gradient-to-tr from-amber-400 to-purple-500 shrink-0 overflow-hidden">
            <img
              src="/assets/faizan_saif.png"
              alt="Faizan Saif"
              className="w-full h-full object-cover rounded-[14px] bg-slate-950"
            />
          </div>
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-[11px] font-bold">
              <Award className="w-3.5 h-3.5 text-amber-400" />
              Founder & Director
            </div>
            <h3 className="text-xl font-extrabold text-white mt-1">Faizan Saif</h3>
            <p className="text-xs text-slate-400">Founder & Managing Director, iphones4u Bihar</p>
          </div>
        </div>

        {/* Detailed Story Body */}
        <div className="space-y-4 text-xs sm:text-sm text-slate-300 leading-relaxed">
          <p>
            "Welcome to <strong className="text-white">iphones4u</strong>. When I started this journey, my primary goal was to make buying an iPhone in Bihar 100% transparent, trustworthy, and accessible."
          </p>

          <p>
            "Whether you visit our flagship outlet in <strong className="text-white">Sasaram (Near Phal Mandi)</strong>, or our branches in <strong className="text-white">Dehri-on-Sone</strong> and <strong className="text-white">Mohaniya</strong>, every single device undergoes rigorous testing."
          </p>

          <blockquote className="bg-white/5 p-4 rounded-xl border-l-4 border-amber-400 italic text-slate-200">
            "We check battery health in front of you, provide genuine GST invoices with Apple warranty, and handle complete data transfer free of cost."
          </blockquote>

          <div className="pt-2 border-t border-white/10 space-y-2.5">
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-200">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Official GST Registration: <strong className="font-mono text-amber-300">10DEEPA1347F129</strong></span>
            </div>

            <div className="flex items-center gap-2 text-xs font-semibold text-slate-200">
              <Instagram className="w-4 h-4 text-pink-400 shrink-0" />
              <span>Official Instagram: </span>
              <a
                href="https://www.instagram.com/iphones__4_u/?hl=en"
                target="_blank"
                rel="noopener noreferrer"
                className="text-pink-300 hover:underline font-mono"
              >
                @iphones__4_u
              </a>
            </div>

            <div className="flex items-center gap-2 text-xs font-semibold text-slate-200">
              <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Direct Phone Line: <strong className="font-mono text-emerald-300">+91 6203114500</strong></span>
            </div>
          </div>
        </div>

        {/* Bottom Actions */}
        <div className="mt-8 pt-6 border-t border-white/10 flex items-center justify-end">
          <button
            onClick={onClose}
            className="px-6 py-3 rounded-xl font-bold text-xs bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white border border-white/10"
          >
            Close Story
          </button>
        </div>

      </div>
    </div>
  );
}
