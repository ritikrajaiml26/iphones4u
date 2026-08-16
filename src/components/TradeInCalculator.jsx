import React, { useState } from 'react';
import { Calculator, ArrowRight, MessageSquare, BatteryCharging, Sparkles, CheckCircle2, RefreshCw } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function TradeInCalculator() {
  const [model, setModel] = useState('iPhone 13');
  const [storage, setStorage] = useState('128GB');
  const [condition, setCondition] = useState('Mint / Good');
  const [battery, setBattery] = useState('85-94%');
  const [calculatedVal, setCalculatedVal] = useState(null);

  const baseValues = {
    'iPhone 11': 22000,
    'iPhone 12': 28000,
    'iPhone 13': 38000,
    'iPhone 13 Pro': 48000,
    'iPhone 14': 46000,
    'iPhone 14 Pro Max': 68000,
    'iPhone 15': 54000,
    'iPhone 15 Pro Max': 84000,
    'Other / Android': 18000
  };

  const handleCalculate = (e) => {
    e.preventDefault();
    const base = baseValues[model] || 25000;
    
    let multiplier = 1.0;
    if (storage === '256GB') multiplier += 0.12;
    if (storage === '512GB') multiplier += 0.25;

    if (condition === 'Sealed / Mint') multiplier += 0.1;
    if (condition === 'Minor Scratches') multiplier -= 0.08;
    if (condition === 'Cracked / Screen Issue') multiplier -= 0.3;

    if (battery === '95%+') multiplier += 0.05;
    if (battery === 'Below 85%') multiplier -= 0.1;

    const estimated = Math.round(base * multiplier);
    const minVal = Math.round(estimated * 0.95);
    const maxVal = Math.round(estimated * 1.05);

    setCalculatedVal({ min: minVal, max: maxVal });

    // Fire celebration confetti!
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 }
    });
  };

  const waMsg = calculatedVal
    ? `Hi Faizan Saif! I calculated a trade-in value for my ${model} (${storage}, ${condition}, Battery ${battery}). Estimated Value: ₹${calculatedVal.min.toLocaleString()} - ₹${calculatedVal.max.toLocaleString()}. I would like to book an in-store valuation at iphones4u.`
    : `Hi Faizan Saif! I want to get a trade-in quote for my old phone.`;

  const waUrl = `https://wa.me/916203114500?text=${encodeURIComponent(waMsg)}`;

  return (
    <section id="trade-in" className="py-20 relative overflow-hidden bg-grid-pattern">
      {/* Background Orbs */}
      <div className="orb orb-blue w-96 h-96 top-10 left-10"></div>
      <div className="orb orb-purple w-96 h-96 bottom-10 right-10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-badge text-amber-300 text-xs font-semibold uppercase tracking-wider">
            <Calculator className="w-4 h-4 text-amber-400" />
            Instant Upgrade Calculator
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Exchange Your Old Phone for a <span className="text-gradient-gold">New iPhone</span>
          </h2>
          <p className="text-slate-300 text-base sm:text-lg">
            Get instant valuation in 10 seconds. Bring your old device to Sasaram, Dehri, or Mohaniya for same-day payout or credit.
          </p>
        </div>

        {/* Calculator Widget Container */}
        <div className="max-w-4xl mx-auto">
          <div className="glass-card rounded-3xl p-6 sm:p-10 border border-amber-500/30 shadow-2xl">
            <form onSubmit={handleCalculate} className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Select Model */}
              <div className="space-y-2">
                <label className="text-xs font-extrabold text-purple-300 uppercase tracking-wider">Current Device Model</label>
                <select
                  value={model}
                  onChange={(e) => setModel(e.target.value)}
                  className="w-full bg-slate-900/80 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-purple-500 transition-colors"
                >
                  {Object.keys(baseValues).map((m) => (
                    <option key={m} value={m} className="bg-slate-900 text-white">
                      {m}
                    </option>
                  ))}
                </select>
              </div>

              {/* Select Storage */}
              <div className="space-y-2">
                <label className="text-xs font-extrabold text-purple-300 uppercase tracking-wider">Storage Capacity</label>
                <select
                  value={storage}
                  onChange={(e) => setStorage(e.target.value)}
                  className="w-full bg-slate-900/80 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-purple-500 transition-colors"
                >
                  <option value="64GB" className="bg-slate-900">64GB</option>
                  <option value="128GB" className="bg-slate-900">128GB</option>
                  <option value="256GB" className="bg-slate-900">256GB</option>
                  <option value="512GB" className="bg-slate-900">512GB / 1TB</option>
                </select>
              </div>

              {/* Select Condition */}
              <div className="space-y-2">
                <label className="text-xs font-extrabold text-purple-300 uppercase tracking-wider">Device Physical Condition</label>
                <select
                  value={condition}
                  onChange={(e) => setCondition(e.target.value)}
                  className="w-full bg-slate-900/80 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-purple-500 transition-colors"
                >
                  <option value="Sealed / Mint" className="bg-slate-900">Mint / Like New (No Scratches)</option>
                  <option value="Mint / Good" className="bg-slate-900">Good Condition (Minor Normal Wear)</option>
                  <option value="Minor Scratches" className="bg-slate-900">Visible Scratches / Dents</option>
                  <option value="Cracked / Screen Issue" className="bg-slate-900">Cracked Glass / Display Fault</option>
                </select>
              </div>

              {/* Select Battery Health */}
              <div className="space-y-2">
                <label className="text-xs font-extrabold text-purple-300 uppercase tracking-wider">Battery Health %</label>
                <select
                  value={battery}
                  onChange={(e) => setBattery(e.target.value)}
                  className="w-full bg-slate-900/80 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-purple-500 transition-colors"
                >
                  <option value="95%+" className="bg-slate-900">95% - 100% (High Health)</option>
                  <option value="85-94%" className="bg-slate-900">85% - 94% (Good Condition)</option>
                  <option value="Below 85%" className="bg-slate-900">Below 85% (Needs Replacement)</option>
                </select>
              </div>

              {/* Submit Calculate Button */}
              <div className="md:col-span-2 pt-2">
                <button
                  type="submit"
                  className="w-full btn-neon-purple py-4 rounded-xl font-extrabold text-base flex items-center justify-center gap-2 shadow-lg shadow-purple-600/30"
                >
                  <Sparkles className="w-5 h-5 text-amber-300" />
                  <span>Calculate Estimated Exchange Value</span>
                </button>
              </div>

            </form>

            {/* Calculated Result Display */}
            {calculatedVal && (
              <div className="mt-8 pt-8 border-t border-white/10 animate-in fade-in zoom-in-95 duration-500">
                <div className="glass-card-gold p-6 sm:p-8 rounded-2xl border-amber-500/40 text-center space-y-4">
                  
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 text-xs font-bold">
                    <CheckCircle2 className="w-4 h-4" />
                    Instant Trade-In Valuation Ready
                  </div>

                  <div>
                    <div className="text-xs uppercase tracking-widest text-slate-400 font-bold">Estimated Payout / Credit Range</div>
                    <div className="text-4xl sm:text-5xl font-black text-gradient-gold my-2">
                      ₹{calculatedVal.min.toLocaleString()} - ₹{calculatedVal.max.toLocaleString()}
                    </div>
                    <div className="text-xs text-slate-300">
                      Based on {model} ({storage}) in {condition} state with {battery} battery.
                    </div>
                  </div>

                  <div className="pt-2">
                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-neon-green px-8 py-4 rounded-xl font-extrabold text-sm sm:text-base inline-flex items-center gap-3 shadow-xl shadow-emerald-500/30"
                    >
                      <MessageSquare className="w-5 h-5" />
                      <span>Lock Deal & Chat with Faizan Saif</span>
                      <ArrowRight className="w-5 h-5" />
                    </a>
                  </div>

                </div>
              </div>
            )}

          </div>
        </div>

      </div>
    </section>
  );
}
