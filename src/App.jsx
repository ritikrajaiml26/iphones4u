import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TrustBar from './components/TrustBar';
import VideoHub from './components/VideoHub';
import StockShowcase from './components/StockShowcase';
import StatsStrip from './components/StatsStrip';
import FounderDesk from './components/FounderDesk';
import Branches from './components/Branches';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import ImageModal from './components/ImageModal';
import FounderModal from './components/FounderModal';
import FullGalleryModal from './components/FullGalleryModal';
import useScrollReveal from './hooks/useScrollReveal';

export default function App() {
  const [selectedImage, setSelectedImage] = useState(null);
  const [founderModalOpen, setFounderModalOpen] = useState(false);
  const [galleryModalOpen, setGalleryModalOpen] = useState(false);
  const [initialGalleryPhoto, setInitialGalleryPhoto] = useState(null);

  // Initialize IntersectionObserver scroll reveal
  useScrollReveal();

  const handleOpenImage = (image, title, subtitle) => {
    setSelectedImage({ image, title, subtitle });
  };

  const handleCloseImage = () => {
    setSelectedImage(null);
  };

  const handleOpenFullGallery = (photo) => {
    setInitialGalleryPhoto(photo || null);
    setGalleryModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#030012] text-slate-100 flex flex-col justify-between selection:bg-purple-500/30 selection:text-purple-300">
      
      {/* Sticky Desktop & Mobile Navbar Header (Takes natural 80px height in document flow) */}
      <Navbar />

      {/* Main Content Layout Flow */}
      <main className="flex-grow">
        {/* 1. Hero Section */}
        <Hero onSelectImage={handleOpenImage} />

        {/* 2. Why Customers Trust Us */}
        <TrustBar />

        {/* 3. Cinematic Featured Store Video Experience */}
        <VideoHub />

        {/* 4. In-Store Stock Gallery */}
        <StockShowcase onOpenFullGallery={handleOpenFullGallery} />

        {/* 5. Store Statistics Strip */}
        <StatsStrip />

        {/* 6. Founder Story */}
        <FounderDesk onOpenFounderModal={() => setFounderModalOpen(true)} />

        {/* 7. Visit iPhones4u Outlets */}
        <Branches />
      </main>

      {/* 8. Minimalist Footer */}
      <Footer />

      {/* EXACTLY ONE FLOATING WHATSAPP SUPPORT WIDGET */}
      <FloatingWhatsApp />

      {/* Lightbox Image Preview Modal */}
      <ImageModal
        isOpen={Boolean(selectedImage)}
        image={selectedImage?.image}
        title={selectedImage?.title}
        subtitle={selectedImage?.subtitle}
        onClose={handleCloseImage}
      />

      {/* Founder Story Modal */}
      <FounderModal
        isOpen={founderModalOpen}
        onClose={() => setFounderModalOpen(false)}
      />

      {/* Fullscreen Gallery Modal */}
      <FullGalleryModal
        isOpen={galleryModalOpen}
        onClose={() => setGalleryModalOpen(false)}
        initialPhoto={initialGalleryPhoto}
      />

    </div>
  );
}
