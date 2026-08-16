import React, { useState } from 'react';
import { X, MessageSquare, Smartphone, MapPin, Sparkles, CheckCircle2 } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function VIPModal({ isOpen, onClose }) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [preferredBranch, setPreferredBranch] = useState('Sasaram (Flagship)');
  const [interestedModel, setInterestedModel] = useState('iPhone 16 Pro Max');

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
    
    const msg = `Hi Faizan Saif! My name is ${name} (${phone}). I would like to reserve/inquire about ${interestedModel} at your ${preferredBranch} store.`;
    const waUrl = `https://wa.me/916203114500?text=${encodeURIComponent(msg)}`;
    
    window.open(waUrl, '_blank');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-300">
      <div className="glass-card-gold rounded-3xl p-6 sm:p-8 max-w-lg w-full border border-amber-500/40 shadow-2xl relative">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-xl glass-badge text-slate-300 hover:text-white"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="text-center space-y-2 mb-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 text-xs font-bold">
            <Sparkles className="w-4 h-4" />
            VIP Priority Reservation
          </div>
          <h3 className="text-2xl font-extrabold text-white">Book VIP Concierge Appointment</h3>
          <p className="text-xs text-slate-300">
            Skip the walk-in queue at Sasaram, Dehri, or Mohaniya and get dedicated testing + data transfer.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-xs font-bold text-slate-300 uppercase">Your Name</label>
            <input
              type="text"
              required
              placeholder="e.g. Amit Kumar"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full mt-1 bg-slate-900/80 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-amber-500"
            />
          </div>

          <div>
            <label className="text-xs font-bold text-slate-300 uppercase">WhatsApp Phone Number</label>
            <input
              type="tel"
              required
              placeholder="e.g. 9876543210"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full mt-1 bg-slate-900/80 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-amber-500"
            />
          </div>

          <div>
            <label className="text-xs font-bold text-slate-300 uppercase">Preferred Branch</label>
            <select
              value={preferredBranch}
              onChange={(e) => setPreferredBranch(e.target.value)}
              className="w-full mt-1 bg-slate-900/80 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-amber-500"
            >
              <option value="Sasaram (Flagship)">Sasaram (Main Flagship Branch)</option>
              <option value="Dehri-on-Sone">Dehri-on-Sone Branch</option>
              <option value="Mohaniya">Mohaniya Branch</option>
            </select>
          </div>

          <div>
            <label className="text-xs font-bold text-slate-300 uppercase">iPhone Model Interested In</label>
            <select
              value={interestedModel}
              onChange={(e) => setInterestedModel(e.target.value)}
              className="w-full mt-1 bg-slate-900/80 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-amber-500"
            >
              <option value="iPhone 16 Pro Max">iPhone 16 Pro Max (Sealed Pack)</option>
              <option value="iPhone 16 Pro">iPhone 16 Pro</option>
              <option value="iPhone 15 Pro Max">iPhone 15 Pro Max (Pre-Owned Grade-A)</option>
              <option value="iPhone 14 Pro Max / Pro">iPhone 14 Series</option>
              <option value="Trade-In Exchange">Trade-In Old Phone for New iPhone</option>
              <option value="Original MagSafe Accessories">Original Apple Accessories</option>
            </select>
          </div>

          <div className="pt-3">
            <button
              type="submit"
              className="w-full btn-neon-green py-3.5 rounded-xl font-extrabold text-sm flex items-center justify-center gap-2 shadow-xl shadow-emerald-500/25"
            >
              <MessageSquare className="w-5 h-5" />
              <span>Confirm & Open WhatsApp Concierge</span>
            </button>
          </div>
        </form>

      </div>
    </div>
  );
}
