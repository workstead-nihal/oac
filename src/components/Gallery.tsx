import { useState, useRef, useEffect, useCallback } from 'react';
import { X, ZoomIn, ChevronLeft, ChevronRight, Instagram } from 'lucide-react';

interface GalleryItem {
  image: string;
  title: string;
  category: string;
  credit?: string;
  instagram?: string;
  large: string;
}

const images = import.meta.glob<string>('../../images/{art,cosplay,event}/*.{jpg,jpeg,png,JPG}', {
  eager: true,
  query: '?url',
  import: 'default',
});

const imageDetails: Record<string, { title: string; credit?: string; instagram?: string }> = {
  '(gojo)agentt_i.png': { title: 'Gojo Fan Art', credit: 'agentt_i', instagram: 'https://instagram.com/agentt_i' },
  '(phainon) agentt_i.jpg': { title: 'Phainon Fan Art', credit: 'agentt_i', instagram: 'https://instagram.com/agentt_i' },
  'aashprit _page-0001.jpg': { title: 'Community Artwork', credit: 'aashprit', instagram: 'https://instagram.com/aashprit' },
  'aashprit _page-0004.jpg': { title: 'Community Artwork', credit: 'aashprit', instagram: 'https://instagram.com/aashprit' },
  'mha @_yendigo.jpg': { title: 'My Hero Academia Fan Art', credit: '_yendigo', instagram: 'https://instagram.com/_yendigo' },
  'ethane_radd.jpg': { title: 'Community Cosplay', credit: 'ethane_radd', instagram: 'https://instagram.com/ethane_radd' },
  'ethane_radd (1).jpg': { title: 'Community Cosplay', credit: 'ethane_radd', instagram: 'https://instagram.com/ethane_radd' },
  'stfumanishaa-5(2007024118388072).jpg': { title: 'Community Cosplay', credit: 'stfumanishaa', instagram: 'https://instagram.com/stfumanishaa' },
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
    instagram: details?.instagram,
  };
});

type FilterType = 'All' | 'Cosplay' | 'Art' | 'Events';

interface GalleryCardProps {
  item: GalleryItem;
  variant: 'carousel' | 'masonry';
  onOpen: () => void;
}

function GalleryCard({ item, variant, onOpen }: GalleryCardProps) {
  const isCarousel = variant === 'carousel';

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={onOpen}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onOpen();
        }
      }}
      className={
        isCarousel
          ? 'group relative w-[76vw] sm:w-[280px] aspect-[4/5] flex-shrink-0 snap-start rounded-2xl overflow-hidden bg-white/5 border border-white/10 hover:border-[#F3B334]/50 transition-all duration-300 text-left cursor-pointer'
          : 'group relative w-full mb-5 break-inside-avoid rounded-2xl overflow-hidden bg-white/5 border border-white/10 hover:border-[#F3B334]/50 transition-all duration-300 block text-left cursor-pointer'
      }
    >
      <img
        src={item.image}
        alt={item.title}
        loading="lazy"
        className={
          isCarousel
            ? 'w-full h-full object-cover group-hover:scale-105 transition-transform duration-500'
            : 'w-full h-auto object-cover group-hover:scale-105 transition-transform duration-500'
        }
      />

      {/* Category badge */}
      <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#0C0C0C]/75 backdrop-blur-sm border border-white/10">
        <span className="text-[10px] font-medium text-[#F3B334] uppercase tracking-wider">
          {item.category}
        </span>
      </div>

      {/* Instagram credit button */}
      {item.instagram && (
        <a
          href={item.instagram}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
          className="absolute top-3 right-3 z-10 inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-[#0C0C0C]/80 hover:bg-[#E1306C] backdrop-blur-sm border border-white/15 text-white transition-colors"
          aria-label={`Visit ${item.credit ?? item.title} on Instagram`}
          title={item.credit ? `@${item.credit}` : 'Instagram'}
        >
          <Instagram size={13} />
          {item.credit && <span className="text-[11px] font-medium">@{item.credit}</span>}
        </a>
      )}

      {/* Bottom caption overlay */}
      <div
        className={`absolute inset-0 bg-gradient-to-t from-[#0C0C0C]/95 via-[#0C0C0C]/20 to-transparent transition-opacity duration-300 flex flex-col justify-end p-4 pointer-events-none ${
          isCarousel ? 'opacity-85' : 'opacity-0 group-hover:opacity-100'
        }`}
      >
        <div className="flex items-end justify-between gap-2">
          <div>
            <p className="text-white font-semibold text-sm">{item.title}</p>
            <p className="text-[#F3B334] text-xs mt-0.5">
              {item.category}{item.credit && <> · @{item.credit}</>}
            </p>
          </div>
          <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center flex-shrink-0">
            <ZoomIn size={16} className="text-white" />
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Displays member creativity as a swipeable Carousel on mobile and Masonry grid on desktop, with Instagram creator credits and a shared prev/next lightbox.
 */
export default function Gallery({ onJoinClick }: { onJoinClick: () => void }) {
  const [filter, setFilter] = useState<FilterType>('All');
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

        {/* Filter & Mobile Carousel Controls */}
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

            {/* Mobile Carousel arrows */}
            <div className="flex md:hidden items-center gap-2">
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
          </div>
        </div>

        {/* Mobile: Swipeable Horizontal Carousel */}
        <div
          ref={carouselRef}
          className="flex md:hidden gap-4 overflow-x-auto snap-x snap-mandatory pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {filtered.map((item, idx) => (
            <GalleryCard
              key={item.image}
              item={item}
              variant="carousel"
              onOpen={() => setLightboxIndex(idx)}
            />
          ))}
        </div>

        {/* Desktop: Classic 3-Column Masonry Grid */}
        <div className="hidden md:block columns-3 gap-5">
          {filtered.map((item, idx) => (
            <GalleryCard
              key={item.image}
              item={item}
              variant="masonry"
              onOpen={() => setLightboxIndex(idx)}
            />
          ))}
        </div>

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

      {/* Lightbox with Prev/Next & Instagram credit */}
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
            <div className="mt-4 flex flex-col items-center gap-2 text-center">
              <p className="text-white font-semibold text-lg">{activeLightbox.title}</p>
              <div className="flex flex-wrap items-center justify-center gap-3 text-sm">
                <span className="text-[#F3B334]">
                  {activeLightbox.category}{activeLightbox.credit && <> · by {activeLightbox.credit}</>}
                </span>
                <span className="text-gray-400">· {lightboxIndex + 1} / {filtered.length}</span>
                {activeLightbox.instagram && (
                  <a
                    href={activeLightbox.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 hover:bg-[#E1306C] text-white text-xs font-medium transition-colors"
                  >
                    <Instagram size={14} />
                    <span>@{activeLightbox.credit ?? 'Instagram'}</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
