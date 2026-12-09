import { useState, useRef, useEffect, useCallback } from 'react';
import { X, ZoomIn, ChevronLeft, ChevronRight, LayoutGrid, GalleryHorizontal } from 'lucide-react';

interface GalleryItem {
  image: string;
  title: string;
  category: string;
  credit?: string;
  large: string;
}

const images = import.meta.glob<string>('../../images/{art,cosplay,event}/*.{jpg,jpeg,png,JPG}', {
  eager: true,
  query: '?url',
  import: 'default',
});

const imageDetails: Record<string, { title: string; credit?: string }> = {
  '(gojo)agentt_i.png': { title: 'Gojo Fan Art', credit: 'agentt_i' },
  '(phainon) agentt_i.jpg': { title: 'Phainon Fan Art', credit: 'agentt_i' },
  'aashprit _page-0001.jpg': { title: 'Community Artwork', credit: 'aashprit' },
  'aashprit _page-0004.jpg': { title: 'Community Artwork', credit: 'aashprit' },
  'mha @_yendigo.jpg': { title: 'My Hero Academia Fan Art', credit: '_yendigo' },
  'ethane_radd.jpg': { title: 'Community Cosplay', credit: 'ethane_radd' },
  'ethane_radd (1).jpg': { title: 'Community Cosplay', credit: 'ethane_radd' },
  'stfumanishaa-5(2007024118388072).jpg': { title: 'Community Cosplay', credit: 'stfumanishaa' },
  'COSPLAYERS .jpg': { title: 'OAC Cosplayers' },
};

const galleryItems: GalleryItem[] = Object.entries(images).map(([path, image]) => {
  const filename = path.split('/').pop()!;
  const category = path.includes('/art/') ? 'Art' : path.includes('/cosplay/') ? 'Cosplay' : 'Events';
  const details = imageDetails[filename];
  return {
    image,
    large: image,
    category,
    title: details?.title ?? (category === 'Events' ? 'OAC Community Event' : 'Community Cosplay'),
    credit: details?.credit,
  };
});

type FilterType = 'All' | 'Cosplay' | 'Art' | 'Events';
type ViewMode = 'carousel' | 'masonry';

/**
 * Displays member creativity in a hybrid Carousel + Masonry layout with category filters and prev/next lightbox.
 */
export default function Gallery({ onJoinClick }: { onJoinClick: () => void }) {
  const [filter, setFilter] = useState<FilterType>('All');
  const [viewMode, setViewMode] = useState<ViewMode>('carousel');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const carouselRef = useRef<HTMLDivElement | null>(null);

  const filtered = filter === 'All'
    ? galleryItems
    : galleryItems.filter((item) => item.category === filter);

  const activeLightbox = lightboxIndex !== null ? filtered[lightboxIndex] ?? null : null;

  const handleFilterChange = (type: FilterType) => {
    setFilter(type);
    setLightboxIndex(null);
    carouselRef.current?.scrollTo({ left: 0, behavior: 'smooth' });
  };

  const scrollCarousel = (direction: 'left' | 'right') => {
    const el = carouselRef.current;
    if (!el) return;
    const distance = Math.max(el.clientWidth * 0.75, 280);
    el.scrollBy({ left: direction === 'left' ? -distance : distance, behavior: 'smooth' });
  };

  const stepLightbox = useCallback(
    (delta: number) => {
      setLightboxIndex((prev) => {
        if (prev === null || filtered.length === 0) return null;
        return (prev + delta + filtered.length) % filtered.length;
      });
    },
    [filtered.length]
  );

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      else if (e.key === 'ArrowLeft') stepLightbox(-1);
      else if (e.key === 'ArrowRight') stepLightbox(1);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, stepLightbox]);

  return (
    <section
      id="gallery"
      className="relative py-24 sm:py-32 bg-gradient-to-b from-[#0C0C0C] via-[#0a0a0a] to-[#0C0C0C] overflow-hidden"
    >
      {/* Background accent */}
      <div className="absolute top-1/3 right-0 w-80 h-80 bg-[#F3B334]/5 rounded-full blur-[120px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Section heading */}
        <div className="text-center mb-12">
          <p className="text-[#F3B334] text-sm tracking-[0.3em] uppercase font-medium mb-4">
            Member Creativity
          </p>
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl text-white leading-tight">
            Community <span className="text-gradient-gold">Gallery</span>
          </h2>
          <p className="mt-6 text-base sm:text-lg text-gray-400 max-w-2xl mx-auto">
            A showcase of the incredible talent within our community — from hand-crafted
            cosplay builds to breathtaking artwork and event memories. This is where passion becomes art.
          </p>
        </div>

        {/* Filter & Carousel Controls */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8">
          <div className="flex flex-wrap justify-center gap-2 sm:gap-3">
            {(['All', 'Cosplay', 'Art', 'Events'] as FilterType[]).map((type) => (
              <button
                key={type}
                onClick={() => handleFilterChange(type)}
                className={`px-4 sm:px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                  filter === type
                    ? 'bg-[#D91515] text-white glow-red'
                    : 'bg-white/5 text-gray-400 hover:text-white hover:bg-white/10 border border-white/5'
                }`}
              >
                {type}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs font-mono text-gray-500">
              {filtered.length} {filtered.length === 1 ? 'item' : 'items'}
            </span>

            {/* View mode toggle: Carousel vs Masonry */}
            <div className="inline-flex items-center p-1 rounded-full bg-white/5 border border-white/10" role="group" aria-label="Gallery view mode">
              <button
                type="button"
                onClick={() => setViewMode('carousel')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                  viewMode === 'carousel'
                    ? 'bg-[#D91515] text-white'
                    : 'text-gray-400 hover:text-white'
                }`}
                aria-pressed={viewMode === 'carousel'}
              >
                <GalleryHorizontal size={14} />
                <span>Carousel</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('masonry')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                  viewMode === 'masonry'
                    ? 'bg-[#D91515] text-white'
                    : 'text-gray-400 hover:text-white'
                }`}
                aria-pressed={viewMode === 'masonry'}
              >
                <LayoutGrid size={14} />
                <span>Masonry</span>
              </button>
            </div>

            {viewMode === 'carousel' && (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => scrollCarousel('left')}
                  className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-300 hover:text-[#F3B334] hover:border-[#F3B334]/40 transition-colors"
                  aria-label="Previous gallery items"
                >
                  <ChevronLeft size={20} />
                </button>
                <button
                  type="button"
                  onClick={() => scrollCarousel('right')}
                  className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-300 hover:text-[#F3B334] hover:border-[#F3B334]/40 transition-colors"
                  aria-label="Next gallery items"
                >
                  <ChevronRight size={20} />
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Carousel or Classic Masonry Grid */}
        {viewMode === 'carousel' ? (
          <div
            ref={carouselRef}
            className="flex gap-4 sm:gap-5 overflow-x-auto snap-x snap-mandatory pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {filtered.map((item, idx) => (
              <button
                key={item.image}
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className="group relative w-[76vw] sm:w-[280px] md:w-[300px] aspect-[4/5] flex-shrink-0 snap-start rounded-2xl overflow-hidden bg-white/5 border border-white/10 hover:border-[#F3B334]/50 transition-all duration-300 text-left"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0C0C0C]/95 via-[#0C0C0C]/20 to-transparent opacity-80 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                  <div className="flex items-end justify-between gap-2">
                    <div>
                      <p className="text-white font-semibold text-sm">{item.title}</p>
                      <p className="text-[#F3B334] text-xs mt-0.5">
                        {item.category}{item.credit && <> · by {item.credit}</>}
                      </p>
                    </div>
                    <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center flex-shrink-0">
                      <ZoomIn size={16} className="text-white" />
                    </div>
                  </div>
                </div>
                {/* Category badge */}
                <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#0C0C0C]/75 backdrop-blur-sm border border-white/10">
                  <span className="text-[10px] font-medium text-[#F3B334] uppercase tracking-wider">
                    {item.category}
                  </span>
                </div>
              </button>
            ))}
          </div>
        ) : (
          <div className="columns-2 md:columns-3 gap-4 sm:gap-5">
            {filtered.map((item, idx) => (
              <button
                key={item.image}
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className="group relative w-full mb-4 sm:mb-5 break-inside-avoid rounded-2xl overflow-hidden bg-white/5 border border-white/10 hover:border-[#F3B334]/50 transition-all duration-300 block text-left"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0C0C0C]/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-white font-semibold text-sm">{item.title}</p>
                      <p className="text-[#F3B334] text-xs mt-0.5">
                        {item.category}{item.credit && <> · by {item.credit}</>}
                      </p>
                    </div>
                    <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center flex-shrink-0">
                      <ZoomIn size={16} className="text-white" />
                    </div>
                  </div>
                </div>
                <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#0C0C0C]/75 backdrop-blur-sm border border-white/10">
                  <span className="text-[10px] font-medium text-[#F3B334] uppercase tracking-wider">
                    {item.category}
                  </span>
                </div>
              </button>
            ))}
          </div>
        )}

        {/* CTA for artists */}
        <div className="mt-10 text-center">
          <p className="text-gray-500 text-sm">
            Want your work featured here?{' '}
            <button onClick={onJoinClick} className="min-h-[44px] text-[#F3B334] font-medium hover:underline">
              Join as a creator and collaborate with OAC.
            </button>
          </p>
        </div>
      </div>

      {/* Lightbox with Prev/Next */}
      {activeLightbox && lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-sm animate-fade-in p-4"
          onClick={() => setLightboxIndex(null)}
        >
          <button
            type="button"
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-[#D91515] transition-colors z-10"
            onClick={() => setLightboxIndex(null)}
            aria-label="Close lightbox"
          >
            <X size={24} />
          </button>

          {filtered.length > 1 && (
            <>
              <button
                type="button"
                className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-[#F3B334] hover:text-[#0C0C0C] transition-colors z-10"
                onClick={(e) => {
                  e.stopPropagation();
                  stepLightbox(-1);
                }}
                aria-label="Previous image"
              >
                <ChevronLeft size={24} />
              </button>
              <button
                type="button"
                className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-[#F3B334] hover:text-[#0C0C0C] transition-colors z-10"
                onClick={(e) => {
                  e.stopPropagation();
                  stepLightbox(1);
                }}
                aria-label="Next image"
              >
                <ChevronRight size={24} />
              </button>
            </>
          )}

          <div
            className="max-w-4xl w-full animate-scale-in"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={activeLightbox.large}
              alt={activeLightbox.title}
              className="w-full max-h-[80vh] object-contain rounded-2xl"
            />
            <div className="mt-4 text-center">
              <p className="text-white font-semibold text-lg">{activeLightbox.title}</p>
              <p className="text-[#F3B334] text-sm mt-1">
                {activeLightbox.category}{activeLightbox.credit && <> · by {activeLightbox.credit}</>}
                <span className="text-gray-400"> · {lightboxIndex + 1} / {filtered.length}</span>
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
