import React, { useState, useEffect } from 'react';
import { X, ChevronLeft, ChevronRight, CheckCircle2, MapPin, Camera } from 'lucide-react';

export default function FullGalleryModal({ isOpen, onClose, initialPhoto }) {
  const allPhotos = [
    {
      id: 1,
      category: 'stock',
      image: '/assets/stock_showcase.png',
      title: 'Flagship Counter & Pro Max Stock',
      subtitle: 'Alpine Green, Starlight, and Titanium Pro Max devices held in front of illuminated store wall at Sasaram.',
      location: 'Sasaram Flagship Store',
      tag: 'Real Store Stock'
    },
    {
      id: 2,
      category: 'interior',
      image: '/assets/store_wall.png',
      title: '3D Gold Chrome Logo Wall & Demo Zone',
      subtitle: 'Official 3D illuminated gold logo wall with vertical LED bar lighting paneling.',
      location: 'Main Head Office Wall',
      tag: 'Store Interior'
    },
    {
      id: 3,
      category: 'banner',
      image: '/assets/signboard.png',
      title: 'Storefront Signboard & Official Hub',
      subtitle: 'Verified exterior storefront board with GST registration details & contact numbers.',
      location: 'GT Road Entrance',
      tag: 'Store Banner'
    },
    {
      id: 4,
      category: 'stock',
      image: '/assets/stock_showcase.png',
      title: 'Certified Sealed & Pre-Owned Stock',
      subtitle: 'Grade-A devices undergoing 100% transparent battery health & screen diagnostics.',
      location: 'Dehri & Mohaniya Outlets',
      tag: 'Verified Testing'
    }
  ];

  const [activeCategory, setActiveCategory] = useState('all');
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (initialPhoto) {
      const idx = allPhotos.findIndex(p => p.id === initialPhoto.id || p.image === initialPhoto.image);
      if (idx !== -1) setCurrentIndex(idx);
    }
  }, [initialPhoto]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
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
  }, [isOpen, currentIndex]);

  if (!isOpen) return null;

  const filteredPhotos = activeCategory === 'all'
    ? allPhotos
    : allPhotos.filter(p => p.category === activeCategory);

  const currentPhoto = filteredPhotos[currentIndex] || filteredPhotos[0] || allPhotos[0];

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % filteredPhotos.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + filteredPhotos.length) % filteredPhotos.length);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/92 backdrop-blur-2xl animate-in fade-in duration-300">
      <div className="relative max-w-5xl w-full bg-[#050510] border border-white/15 rounded-3xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh]">
        
        {/* Top Header Bar */}
        <div className="flex items-center justify-between p-4 sm:p-5 border-b border-white/10 bg-black/40">
          <div className="flex items-center gap-2">
            <Camera className="w-5 h-5 text-purple-400" />
            <span className="text-sm font-extrabold text-white">Full In-Store Gallery</span>
            <span className="text-xs text-slate-400 font-mono">({currentIndex + 1} of {filteredPhotos.length})</span>
          </div>

          {/* Category Tabs */}
          <div className="hidden sm:flex items-center gap-2">
            <button
              onClick={() => { setActiveCategory('all'); setCurrentIndex(0); }}
              className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                activeCategory === 'all' ? 'bg-purple-600 text-white' : 'bg-white/5 text-slate-300 hover:text-white'
              }`}
            >
              All
            </button>
            <button
              onClick={() => { setActiveCategory('stock'); setCurrentIndex(0); }}
              className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                activeCategory === 'stock' ? 'bg-emerald-600 text-white' : 'bg-white/5 text-slate-300 hover:text-white'
              }`}
            >
              Stock
            </button>
            <button
              onClick={() => { setActiveCategory('interior'); setCurrentIndex(0); }}
              className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                activeCategory === 'interior' ? 'bg-amber-600 text-white' : 'bg-white/5 text-slate-300 hover:text-white'
              }`}
            >
              Interior
            </button>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-slate-200 hover:text-white transition-colors"
            aria-label="Close Full Gallery"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Image Display Area with Prev/Next Controls */}
        <div className="relative flex-1 flex items-center justify-center bg-black p-4 overflow-hidden min-h-[350px]">
          
          {/* Previous Button */}
          <button
            onClick={handlePrev}
            className="absolute left-4 z-20 p-3 rounded-full bg-black/70 hover:bg-black/90 text-white border border-white/20 shadow-xl transition-all"
            aria-label="Previous Photo"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          {/* Current Photo */}
          <img
            src={currentPhoto.image}
            alt={currentPhoto.title}
            className="max-h-[60vh] w-auto object-contain rounded-2xl shadow-2xl animate-in fade-in duration-300"
          />

          {/* Next Button */}
          <button
            onClick={handleNext}
            className="absolute right-4 z-20 p-3 rounded-full bg-black/70 hover:bg-black/90 text-white border border-white/20 shadow-xl transition-all"
            aria-label="Next Photo"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

        </div>

        {/* Bottom Subtitle / Info */}
        <div className="p-4 sm:p-5 border-t border-white/10 bg-black/60 text-slate-300 text-xs sm:text-sm flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="space-y-1 text-center sm:text-left">
            <div className="text-base font-extrabold text-white flex items-center justify-center sm:justify-start gap-2">
              <span>{currentPhoto.title}</span>
              <span className="px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 text-[10px] font-bold border border-amber-500/30">
                {currentPhoto.tag}
              </span>
            </div>
            <div className="text-xs text-slate-400">{currentPhoto.subtitle}</div>
          </div>

          <div className="flex items-center gap-2 text-xs font-semibold text-purple-300 shrink-0">
            <MapPin className="w-4 h-4 text-purple-400" />
            <span>{currentPhoto.location}</span>
          </div>
        </div>

      </div>
    </div>
  );
}
