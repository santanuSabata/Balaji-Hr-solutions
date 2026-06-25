import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Maximize2, X, ChevronLeft, ChevronRight, SlidersHorizontal, Image as ImageIcon } from 'lucide-react';
import { galleryItems } from '../data/hrData';
import { Page } from '../types';
import Helmet from '../components/Helmet';
import { apiService } from '../services/api';

interface GalleryProps {
  setCurrentPage: (page: Page) => void;
}

type CategoryFilter = 'all' | 'office' | 'team' | 'events' | 'consulting';

export default function Gallery({ setCurrentPage }: GalleryProps) {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null); // Index within filteredItems
  const [liveGallery, setLiveGallery] = useState<any[]>(galleryItems);

  useEffect(() => {
    // Sync with Live Gallery from Express DB
    apiService.gallery.fetchAll().then(data => {
      if (data && data.length > 0) {
        const activeOnly = data.filter((g: any) => g.status === 'active' || g.status === undefined);
        if (activeOnly.length > 0) {
          setLiveGallery(activeOnly);
        }
      }
    }).catch(() => {});
  }, []);

  // Filter gallery items
  const filteredItems = liveGallery.filter(
    (item) => activeCategory === 'all' || item.category === activeCategory
  );

  const categoriesList: { label: string; filter: CategoryFilter }[] = [
    { label: 'All Moments', filter: 'all' },
    { label: 'Corporate Office', filter: 'office' },
    { label: 'Our Sourcing Team', filter: 'team' },
    { label: 'Recruitment Events', filter: 'events' },
    { label: 'HR Consulting', filter: 'consulting' },
  ];

  const handleOpenLightbox = (index: number) => {
    setLightboxIndex(index);
  };

  const handleCloseLightbox = () => {
    setLightboxIndex(null);
  };

  const navigatePrev = () => {
    if (lightboxIndex !== null && filteredItems.length > 0) {
      setLightboxIndex((prev) => (prev === null ? null : (prev - 1 + filteredItems.length) % filteredItems.length));
    }
  };

  const navigateNext = () => {
    if (lightboxIndex !== null && filteredItems.length > 0) {
      setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % filteredItems.length));
    }
  };

  const handlePrevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigatePrev();
  };

  const handleNextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigateNext();
  };

  // Keyboard Navigation & Escape handler
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (lightboxIndex === null) return;
      if (e.key === 'Escape') {
        handleCloseLightbox();
      } else if (e.key === 'ArrowLeft') {
        navigatePrev();
      } else if (e.key === 'ArrowRight') {
        navigateNext();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, filteredItems]);

  // Generate deterministic masonry aspect ratios for each item so heights stay consistent and look premium
  const getMasonryAspect = (itemId: string) => {
    const hash = itemId.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
    const aspects = [
      'aspect-[4/3]',   // landscape
      'aspect-[3/4]',   // portrait
      'aspect-[16/10]', // wide
      'aspect-[4/5]',   // tall portrait
      'aspect-[3/2]'    // medium landscape
    ];
    return aspects[hash % aspects.length];
  };

  return (
    <div className="pt-20 min-h-screen overflow-x-hidden font-sans bg-[#fdfcfb]" id="gallery-page-container">
      <Helmet 
        title="Corporate Event Gallery & Sourcing Drives" 
        description="Browse Balaji HR Solutions' corporate gallery. See live recruitment events, active on-site industrial sourcing drives, and our executive office hubs across the country."
        keywords="Recruitment Event Gallery, Sourcing Drives, On-site Recruitment Photos, Office Culture, Bhubaneswar HR Office, Executive Consultants"
      />
      
      {/* PAGE BANNER HERO */}
      <section className="relative bg-[#fdfcfb] py-24 px-4 sm:px-6 lg:px-8 text-center border-b border-[#80000010]" id="gallery-hero">
        <div className="max-w-4xl mx-auto relative z-10 flex flex-col items-center gap-2">
          <span className="font-mono text-xs font-bold tracking-[0.25em] text-[#800000] uppercase">
            Aesthetic Workplace
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl font-medium text-[#800000] tracking-tight mt-2">
            Our Enterprise Gallery
          </h1>
          <div className="h-[1px] w-20 bg-[#D4AF37] mt-4" />
          <p className="text-gray-600 text-sm sm:text-base max-w-2xl leading-relaxed mt-4">
            A visual tour of our state-of-the-art headhunting hubs, collaborative consultant roundtables, and high-energy career sourcing drives across the country.
          </p>
        </div>
      </section>

      {/* FILTER CONTROLS */}
      <section className="py-8 bg-[#fdfcfb] border-b border-[#80000010]" id="gallery-filters">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2 text-[#800000]" id="filter-header">
            <SlidersHorizontal className="w-4 h-4 text-[#D4AF37]" />
            <span className="font-mono text-xs font-bold uppercase tracking-widest">Filter Moments:</span>
          </div>

          <div className="flex flex-wrap gap-2 justify-center" id="gallery-filter-buttons">
            {categoriesList.map((cat) => (
              <button
                key={cat.filter}
                onClick={() => {
                  setActiveCategory(cat.filter);
                  setLightboxIndex(null); // Reset lightbox when active category shifts to avoid indexing issues
                }}
                className={`px-4 py-2.5 rounded-none text-[11px] font-bold uppercase tracking-wider transition-all duration-300 cursor-pointer ${
                  activeCategory === cat.filter
                    ? 'bg-[#800000] text-white shadow-none'
                    : 'bg-[#f5f2ed] text-[#4a4a4a] hover:bg-[#80000010] hover:text-[#800000] border border-[#80000010]'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* PREMIUM MASONRY GALLERY GRID */}
      <section className="py-16 bg-[#fdfcfb] border-b border-[#80000010]" id="gallery-grid-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Authentic CSS Masonry Columns Grid */}
          <div className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 gap-6 [column-fill:_balance] mx-auto" id="masonry-grid-cols">
            <AnimatePresence mode="popLayout">
              {filteredItems.map((item, index) => {
                const aspectClass = getMasonryAspect(item.id);
                return (
                  <motion.div
                    layout
                    key={item.id}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.4 }}
                    onClick={() => handleOpenLightbox(index)}
                    className={`group relative rounded-none overflow-hidden hover:shadow-2xl border border-[#80000015] cursor-zoom-in bg-[#f5f2ed] break-inside-avoid mb-6 flex flex-col ${aspectClass}`}
                    id={`gallery-item-box-${item.id}`}
                  >
                    {/* Photo image */}
                    <img
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      src={item.imageUrl}
                      alt={item.title}
                      referrerPolicy="no-referrer"
                    />

                    {/* Rich Dark Gradient Reveal Layer */}
                    <div className="absolute inset-0 bg-gradient-to-t from-maroon-950/95 via-maroon-900/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5 text-white" />

                    {/* Luxurious Hover Caption overlay details */}
                    <div className="absolute inset-0 p-5 flex flex-col justify-end text-white opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-3 group-hover:translate-y-0">
                      <span className="text-[9px] font-mono font-bold text-[#D4AF37] uppercase tracking-widest mb-2 self-start bg-[#800000]/95 px-2.5 py-1 rounded-none border border-[#D4AF37]/30">
                        {item.category === 'office' && 'Headquarters Office'}
                        {item.category === 'team' && 'Human Capital Team'}
                        {item.category === 'events' && 'National Events'}
                        {item.category === 'consulting' && 'Corporate Consulting'}
                      </span>
                      <h4 className="font-serif text-base font-bold mb-1 line-clamp-1 text-white border-b border-white/10 pb-1.5">{item.title}</h4>
                      <p className="text-[11px] text-gray-200 leading-relaxed line-clamp-2">{item.description}</p>
                      
                      <div className="absolute top-4 right-4 bg-[#800000]/70 backdrop-blur-md text-[#D4AF37] p-2 rounded-none border border-white/15 shadow-md">
                        <Maximize2 className="w-3.5 h-3.5" />
                      </div>
                    </div>

                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>

          {filteredItems.length === 0 && (
            <div className="py-20 text-center" id="empty-state">
              <ImageIcon className="w-12 h-12 text-[#800000]/30 mx-auto mb-4" />
              <h4 className="font-serif text-lg text-gray-700">No moments found in this category.</h4>
              <button 
                onClick={() => setActiveCategory('all')} 
                className="mt-4 text-[#800000] underline font-mono text-xs font-bold uppercase tracking-wider"
              >
                Clear Filters
              </button>
            </div>
          )}

        </div>
      </section>

      {/* REASSURING PROPOSAL ACCENT */}
      <section className="py-24 bg-[#fdfcfb] border-b border-[#80000010] text-center" id="gallery-cta">
        <div className="max-w-3xl mx-auto px-4 flex flex-col items-center gap-4">
          <ImageIcon className="w-8 h-8 text-[#800000] mb-2" />
          <h3 className="font-serif text-2xl font-bold text-[#800000]">Looking to Establish an Elite Recruitment Hub?</h3>
          <p className="text-gray-600 text-sm max-w-lg leading-relaxed">
            We partner directly with industrial plants and multi-office groups to organize custom career drives and fully managed statutory screening facilities on-site.
          </p>
          <button
            onClick={() => {
              setCurrentPage('contact');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="px-10 py-4 bg-[#800000] text-white hover:bg-[#600000] rounded-none uppercase tracking-widest text-xs font-bold shadow-md cursor-pointer inline-flex items-center gap-3 mt-4 transition-colors"
          >
            <span>Partner For On-Site Drives</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* FULL-SCREEN LUXURY LIGHTBOX MODAL WITH THUMBNAIL TRACKER */}
      <AnimatePresence>
        {lightboxIndex !== null && filteredItems[lightboxIndex] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleCloseLightbox}
            className="fixed inset-0 bg-[#0f0202]/98 backdrop-blur-md z-50 flex flex-col items-center justify-between p-4 sm:p-6 select-none"
            id="lightbox-overlay"
          >
            {/* Top Bar with title and Close */}
            <div className="w-full flex justify-between items-center max-w-7xl border-b border-white/5 pb-4" onClick={(e) => e.stopPropagation()}>
              <div className="flex flex-col text-left">
                <span className="text-[9px] font-mono font-bold text-[#D4AF37] uppercase tracking-[0.2em]">
                  Balaji Showcase
                </span>
                <span className="text-xs text-gray-400 capitalize">
                  {filteredItems[lightboxIndex].category} division
                </span>
              </div>
              
              <button
                onClick={handleCloseLightbox}
                className="text-white hover:text-[#D4AF37] bg-white/5 hover:bg-white/10 p-2.5 rounded-none border border-white/10 transition-all duration-300 cursor-pointer"
                aria-label="Close Lightbox"
                id="lightbox-close-btn"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Slider container */}
            <div className="relative w-full max-w-5xl flex items-center justify-center flex-1 my-4 max-h-[60vh]" onClick={(e) => e.stopPropagation()}>
              
              {/* Prev Navigation trigger */}
              <button
                onClick={handlePrevImage}
                className="absolute left-2 sm:left-4 z-10 text-white hover:text-[#D4AF37] bg-black/40 hover:bg-black/60 p-3 rounded-none border border-white/10 transition-all duration-300 cursor-pointer shadow-lg"
                aria-label="Previous Image"
                id="lightbox-prev-btn"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              {/* Main Photo Visual with framer-motion key animation */}
              <AnimatePresence mode="wait">
                <motion.img
                  key={filteredItems[lightboxIndex].id}
                  initial={{ opacity: 0, scale: 0.96, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="max-w-full max-h-[55vh] object-contain rounded-none shadow-2xl border border-white/10"
                  src={filteredItems[lightboxIndex].imageUrl}
                  alt={filteredItems[lightboxIndex].title}
                  referrerPolicy="no-referrer"
                  id="lightbox-main-img"
                />
              </AnimatePresence>

              {/* Next Navigation trigger */}
              <button
                onClick={handleNextImage}
                className="absolute right-2 sm:right-4 z-10 text-white hover:text-[#D4AF37] bg-black/40 hover:bg-black/60 p-3 rounded-none border border-white/10 transition-all duration-300 cursor-pointer shadow-lg"
                aria-label="Next Image"
                id="lightbox-next-btn"
              >
                <ChevronRight className="w-5 h-5" />
              </button>

            </div>

            {/* Bottom Panel containing description and thumbnail navigators */}
            <div className="w-full max-w-4xl text-center flex flex-col gap-4 items-center" onClick={(e) => e.stopPropagation()}>
              
              {/* Image Description Card */}
              <div className="max-w-2xl">
                <h3 className="font-serif text-lg sm:text-xl font-bold text-white mb-1.5">
                  {filteredItems[lightboxIndex].title}
                </h3>
                <p className="text-gray-300 text-xs sm:text-sm leading-relaxed max-w-xl mx-auto line-clamp-2 sm:line-clamp-none">
                  {filteredItems[lightboxIndex].description}
                </p>
              </div>

              {/* Horizontal Slider of Thumbnail Previews */}
              <div className="w-full flex flex-col items-center gap-2 mt-2">
                <div className="text-[9px] text-gray-500 font-mono uppercase tracking-widest">
                  Active Highlight: {lightboxIndex + 1} of {filteredItems.length}
                </div>
                
                <div className="flex gap-2 justify-center overflow-x-auto max-w-full py-1.5 px-4 scrollbar-thin scrollbar-thumb-white/10">
                  {filteredItems.map((thumb, idx) => (
                    <button
                      key={thumb.id}
                      onClick={() => setLightboxIndex(idx)}
                      className={`relative w-12 sm:w-16 h-8 sm:h-11 overflow-hidden rounded-none border-2 transition-all duration-300 shrink-0 cursor-pointer ${
                        lightboxIndex === idx
                          ? 'border-[#D4AF37] scale-105 shadow-md shadow-[#D4AF37]/15'
                          : 'border-white/20 hover:border-white/55 opacity-60 hover:opacity-100'
                      }`}
                      aria-label={`Go to image ${idx + 1}`}
                    >
                      <img
                        className="w-full h-full object-cover"
                        src={thumb.imageUrl}
                        alt=""
                        referrerPolicy="no-referrer"
                      />
                    </button>
                  ))}
                </div>
              </div>

            </div>

          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
