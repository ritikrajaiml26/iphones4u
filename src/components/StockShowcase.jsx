import React from 'react';
import { Camera, ZoomIn, MapPin, CheckCircle2 } from 'lucide-react';

export default function StockShowcase({ onOpenFullGallery }) {
  const mainImage = {
    id: 1,
    image: '/assets/stock_showcase.png',
    title: 'Flagship Counter & Pro Max Stock',
    location: 'Sasaram Flagship Store',
    tag: 'Real Store Stock'
  };

  const secondaryImages = [
    {
      id: 2,
      image: '/assets/store_wall.png',
      title: '3D Gold Chrome Logo Wall',
      location: 'Main Store Interior',
      tag: 'Store Interior'
    },
    {
      id: 3,
      image: '/assets/signboard.png',
      title: 'Storefront Signboard & Hub',
      location: 'GT Road Entrance',
      tag: 'Store Banner'
    }
  ];

  return (
    <section id="gallery" className="py-16 md:py-20 bg-[#030012] relative overflow-hidden">
      <div className="page-container relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-3 reveal">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/5 border border-purple-500/30 text-purple-300 text-xs font-semibold uppercase tracking-wider">
            <Camera className="w-3.5 h-3.5 text-purple-400" />
            VISUAL SHOWCASE
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            In-Store Stock Gallery
          </h2>
          <p className="text-slate-300 text-sm sm:text-base">
            Authentic photo highlights captured inside our Sasaram, Dehri, and Mohaniya counters.
          </p>
        </div>

        {/* Asymmetrical 3-Image Showcase Composition with 50% Compact Image Framing */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 reveal items-stretch">
          
          {/* Left Column: Featured Image with 50% Reduced Compact Framing */}
          <div
            onClick={() => onOpenFullGallery(mainImage)}
            className="lg:col-span-7 glass-panel rounded-3xl p-3.5 sm:p-4 flex flex-col justify-between group cursor-pointer transition-lift"
          >
            <div className="relative rounded-2xl overflow-hidden bg-slate-950 flex items-center justify-center p-2 min-h-[280px] max-h-[380px] sm:max-h-[420px]">
              <img
                src={mainImage.image}
                alt={mainImage.title}
                className="max-h-[360px] sm:max-h-[400px] w-auto max-w-full object-contain rounded-xl group-hover:scale-[1.015] transition-transform duration-500 mx-auto"
              />
              
              <div className="absolute top-4 left-4 z-10 bg-black/75 backdrop-blur-xl border border-white/10 px-3.5 py-1.5 rounded-full text-xs font-extrabold text-amber-300 flex items-center gap-1.5 shadow-md">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                {mainImage.tag}
              </div>

              <div className="absolute top-4 right-4 z-10 bg-black/75 backdrop-blur-md p-2 rounded-full text-white border border-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <ZoomIn className="w-4 h-4 text-purple-300" />
              </div>
            </div>

            <div className="px-2 pt-3 space-y-1">
              <h3 className="text-lg font-extrabold text-white group-hover:text-purple-300 transition-colors">
                {mainImage.title}
              </h3>
              <div className="flex items-center gap-1.5 text-xs text-slate-400">
                <MapPin className="w-3.5 h-3.5 text-purple-400" />
                <span>{mainImage.location}</span>
              </div>
            </div>
          </div>

          {/* Right Column: 2 Stacked Compact Images */}
          <div className="lg:col-span-5 space-y-5 flex flex-col justify-between">
            {secondaryImages.map((item) => (
              <div
                key={item.id}
                onClick={() => onOpenFullGallery(item)}
                className="glass-panel rounded-3xl p-3.5 sm:p-4 flex flex-col justify-between group cursor-pointer transition-lift h-full"
              >
                <div className="relative rounded-2xl overflow-hidden bg-slate-950 flex items-center justify-center p-2 max-h-[190px]">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="max-h-[170px] w-auto max-w-full object-contain rounded-xl group-hover:scale-[1.015] transition-transform duration-500 mx-auto"
                  />
                  
                  <div className="absolute top-3 left-3 z-10 bg-black/75 backdrop-blur-xl border border-white/10 px-3 py-1 rounded-full text-xs font-bold text-amber-300 flex items-center gap-1 shadow-md">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                    {item.tag}
                  </div>

                  <div className="absolute top-3 right-3 z-10 bg-black/75 backdrop-blur-md p-2 rounded-full text-white border border-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <ZoomIn className="w-3.5 h-3.5 text-purple-300" />
                  </div>
                </div>

                <div className="px-1 pt-2 space-y-1">
                  <h3 className="text-base font-extrabold text-white group-hover:text-purple-300 transition-colors">
                    {item.title}
                  </h3>
                  <div className="flex items-center gap-1.5 text-xs text-slate-400">
                    <MapPin className="w-3.5 h-3.5 text-purple-400" />
                    <span>{item.location}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>

        {/* Explore Full Gallery Button */}
        <div className="mt-10 text-center reveal">
          <button
            onClick={() => onOpenFullGallery()}
            className="px-7 py-3.5 rounded-2xl font-extrabold text-sm bg-white/5 hover:bg-white/10 text-white border border-white/15 backdrop-blur-xl transition-all duration-300 inline-flex items-center gap-3 shadow-lg hover:border-purple-500/40 group"
          >
            <span>Explore Full Store Gallery →</span>
          </button>
        </div>

      </div>
    </section>
  );
}
