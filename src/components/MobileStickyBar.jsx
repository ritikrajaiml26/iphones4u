import React from 'react';
import { Phone, MessageSquare } from 'lucide-react';

export default function MobileStickyBar() {
  const waUrl = `https://wa.me/916203114500?text=${encodeURIComponent("Hi Faizan Saif! I am inquiring from the iphones4u website.")}`;

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 p-3 glass-nav border-t border-white/10 shadow-2xl backdrop-blur-2xl">
      <div className="grid grid-cols-2 gap-3 max-w-md mx-auto">
        <a
          href="tel:6203114500"
          className="glass-card py-3 rounded-xl font-bold text-xs text-white flex items-center justify-center gap-2 border-purple-500/30"
        >
          <Phone className="w-4 h-4 text-purple-400" />
          <span>Call Store</span>
        </a>

        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-neon-green py-3 rounded-xl font-extrabold text-xs flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/25"
        >
          <MessageSquare className="w-4 h-4" />
          <span>WhatsApp VIP</span>
        </a>
      </div>
    </div>
  );
}
