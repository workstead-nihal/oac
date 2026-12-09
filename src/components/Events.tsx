// Purpose: show OAC gatherings with a featured spotlight card and horizontal carousel for additional events.
import { useRef } from 'react';
import { Calendar, MapPin, Clock, ArrowRight, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';

interface EventProps {
  onJoinClick: () => void;
}

interface EventItem {
  title: string;
  date: string;
  location: string;
  time: string;
  desc: string;
  tag: string;
  featured: boolean;
  inactive?: boolean;
  ticketUrl?: string;
  ticketLabel?: string;
}

const events: EventItem[] = [
  {
    title: 'DoomsDay Movie Meetup',
    date: 'December 2026',
    location: 'Bhubaneswar, Odisha (TBA)',
    time: 'TBA',
    desc: 'Join the OAC squad for a DoomsDay-themed anime & movie screening meetup — big-screen hype, cosplay, community hangouts, and winter vibes with the family.',
    ticketUrl: 'https://joinoac.in/links/',
    ticketLabel: 'Join Group',
    tag: 'DoomsDay Special',
    featured: true,
  },
  {
    title: 'Christmas Party',
    date: 'December 2026',
    location: 'Bhubaneswar, Odisha (TBA)',
    time: 'TBA',
    desc: 'Celebrate the holiday season with OAC! Expect festive cosplay, anime games, music, Secret Santa energy, and cozy year-end memories with the community.',
    tag: 'Holiday Special',
    featured: false,
  },
  {
    title: 'Sketch & Sip Meetup',
    date: 'Monthly',
    location: 'Cafe Hangouts',
    time: 'Evening',
    desc: 'Bring your sketchbook and draw with fellow artists. All skill levels welcome.',
    tag: 'Art Meet',
    featured: false,
    inactive: true,
  },
  {
    title: 'Gaming Tournament Night',
    date: 'Quarterly',
    location: 'Gaming Lounge',
    time: '6 PM Onwards',
    desc: 'Compete in fighting games, racing, and party games. Prizes for champions.',
    tag: 'Gaming',
    featured: false,
    inactive: true,
  },
];

// Renders a spotlight card for the featured event and a swipeable carousel for remaining gatherings.
export default function Events({ onJoinClick }: EventProps) {
  const carouselRef = useRef<HTMLDivElement | null>(null);
  const featuredEvent = events.find((e) => e.featured) ?? events[0];
  const otherEvents = events.filter((e) => e.title !== featuredEvent.title);

  const scrollCarousel = (direction: 'left' | 'right') => {
    const el = carouselRef.current;
    if (!el) return;
    const distance = Math.max(el.clientWidth * 0.8, 320);
    el.scrollBy({ left: direction === 'left' ? -distance : distance, behavior: 'smooth' });
  };

  return (
    <section
      id="events"
      className="relative py-24 sm:py-32 bg-[#0C0C0C] overflow-hidden"
    >
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#F3B334]/40 to-transparent" />
      <div className="absolute bottom-0 left-1/4 w-72 h-72 bg-[#10B981]/5 rounded-full blur-[100px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Section heading */}
        <div className="text-center mb-14">
          <p className="text-[#F3B334] text-sm tracking-[0.3em] uppercase font-medium mb-4">
            What's Happening
          </p>
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl text-white leading-tight">
            Upcoming <span className="text-gradient-gold">Events</span>
          </h2>
          <p className="mt-6 text-base sm:text-lg text-gray-400 max-w-2xl mx-auto">
            From cosplay conventions to cozy screening nights — there's always
            something happening at OAC. Come hang out.
          </p>
        </div>

        {/* Featured Spotlight Banner */}
        <div className="relative p-6 sm:p-10 rounded-3xl bg-gradient-to-br from-[#10B981]/15 via-[#0C0C0C] to-[#D91515]/10 border border-[#10B981]/35 hover:border-[#10B981]/60 transition-all duration-300 mb-12 overflow-hidden">
          <div className="absolute -top-24 -right-24 w-64 h-64 bg-[#10B981]/10 rounded-full blur-[80px] pointer-events-none" />
          <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-3 mb-4">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] px-3.5 py-1 rounded-full bg-[#10B981]/20 text-[#34D399] border border-[#10B981]/40">
                  <Sparkles size={12} />
                  {featuredEvent.tag}
                </span>
                <span className="text-[#F3B334] text-xs font-medium animate-pulse-slow">
                  Featured Event · Don't miss out
                </span>
              </div>
              <h3 className="font-display text-3xl sm:text-5xl text-white tracking-wide mb-4">
                {featuredEvent.title}
              </h3>
              <p className="text-sm sm:text-base text-gray-300 leading-relaxed whitespace-pre-line max-w-2xl">
                {featuredEvent.desc}
              </p>
            </div>

            <div className="lg:col-span-5 p-5 sm:p-6 rounded-2xl bg-black/50 border border-white/10 backdrop-blur-sm space-y-4">
              {!featuredEvent.inactive && (
                <div className="space-y-3">
                  <div className="flex items-center gap-3 text-sm text-gray-200">
                    <Calendar size={16} className="text-[#34D399] flex-shrink-0" />
                    <span>{featuredEvent.date}</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-gray-200">
                    <MapPin size={16} className="text-[#F3B334] flex-shrink-0" />
                    <span>{featuredEvent.location}</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-gray-200">
                    <Clock size={16} className="text-[#D91515] flex-shrink-0" />
                    <span>{featuredEvent.time}</span>
                  </div>
                </div>
              )}

              <div className="pt-2 flex flex-wrap items-center gap-3">
                {featuredEvent.ticketUrl ? (
                  <a
                    href={featuredEvent.ticketUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#D91515] px-6 py-3 text-sm font-semibold text-white hover:bg-[#F3B334] hover:text-[#0C0C0C] transition-colors glow-red"
                  >
                    {featuredEvent.ticketLabel || 'Book Tickets'}
                    <ArrowRight size={16} aria-hidden="true" />
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={onJoinClick}
                    className="w-full sm:w-auto inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#D91515] px-6 py-3 text-sm font-semibold text-white hover:bg-[#F3B334] hover:text-[#0C0C0C] transition-colors"
                  >
                    Get Involved
                    <ArrowRight size={16} aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Carousel Header & Controls */}
        <div className="flex items-center justify-between gap-4 mb-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#F3B334]">
              More Gatherings
            </p>
            <p className="text-sm text-gray-500 mt-1">
              Swipe or use arrows to browse seasonal &amp; recurring events
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollCarousel('left')}
              className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-300 hover:text-[#F3B334] hover:border-[#F3B334]/40 transition-colors"
              aria-label="Scroll events left"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              type="button"
              onClick={() => scrollCarousel('right')}
              className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-300 hover:text-[#F3B334] hover:border-[#F3B334]/40 transition-colors"
              aria-label="Scroll events right"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        {/* Horizontal Event Carousel */}
        <div
          ref={carouselRef}
          className="flex gap-6 overflow-x-auto snap-x snap-mandatory pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {otherEvents.map((event) => (
            <div
              key={event.title}
              className={`group relative w-[84vw] sm:w-[370px] lg:w-[400px] flex-shrink-0 snap-start flex flex-col justify-between p-6 sm:p-8 rounded-2xl border transition-all duration-300 ${
                event.inactive
                  ? 'bg-white/[0.02] border-white/10 grayscale'
                  : 'bg-white/[0.03] border-white/10 hover:border-[#F3B334]/40 hover:-translate-y-1'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.2em] px-3 py-1 rounded-full bg-white/10 text-[#F3B334]">
                    {event.inactive ? 'Inactive' : event.tag}
                  </span>
                </div>

                <h3 className={`font-display text-2xl sm:text-3xl mb-3 ${event.inactive ? 'text-gray-400' : 'text-white'}`}>
                  {event.title}
                </h3>
                <p className="text-sm text-gray-400 leading-relaxed mb-5 whitespace-pre-line">
                  {event.desc}
                </p>

                {!event.inactive && (
                  <div className="space-y-2.5 mb-6">
                    <div className="flex items-center gap-3 text-sm text-gray-300">
                      <Calendar size={16} className="text-[#D91515] flex-shrink-0" />
                      <span>{event.date}</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm text-gray-300">
                      <MapPin size={16} className="text-[#F3B334] flex-shrink-0" />
                      <span>{event.location}</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm text-gray-300">
                      <Clock size={16} className="text-[#D91515] flex-shrink-0" />
                      <span>{event.time}</span>
                    </div>
                  </div>
                )}
              </div>

              <div className="pt-4 border-t border-white/5">
                {event.inactive ? (
                  <p className="text-sm font-medium text-gray-400">Currently inactive — updates coming later.</p>
                ) : (
                  <div className="flex flex-wrap items-center gap-4">
                    {event.ticketUrl && (
                      <a
                        href={event.ticketUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#D91515] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#F3B334] hover:text-[#0C0C0C] transition-colors"
                      >
                        {event.ticketLabel || 'Book Tickets'}
                        <ArrowRight size={16} aria-hidden="true" />
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={onJoinClick}
                      className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-white group-hover:text-[#F3B334] transition-colors"
                    >
                      Get Involved
                      <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Dual-track Marquee strips */}
        <div
          className="mt-14 space-y-3 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.025] py-5"
          style={{
            maskImage: 'linear-gradient(to right, transparent, black 8%, black 92%, transparent)',
            WebkitMaskImage: 'linear-gradient(to right, transparent, black 8%, black 92%, transparent)',
          }}
        >
          {/* Track 1: OAC Branches & Events */}
          <div className="flex animate-marquee hover:[animation-play-state:paused] whitespace-nowrap">
            {[...Array(2)].map((_, dup) => (
              <div key={dup} className="flex items-center gap-8 px-4">
                {[
                  'Otaku Arena',
                  'Coslabs',
                  'Odisha Art Division',
                  'DoomsDay Movie Meetup',
                  'Christmas Party',
                  'Anime Screenings',
                  'Creator Collabs',
                  'Bhubaneswar',
                ].map((word, idx) => (
                  <span key={word} className="font-display text-2xl text-gray-300/80 tracking-wide flex items-center gap-8">
                    {word}
                    <span className={idx % 3 === 0 ? 'text-[#34D399]' : idx % 3 === 1 ? 'text-[#F3B334]' : 'text-[#D91515]'}>
                      /
                    </span>
                  </span>
                ))}
              </div>
            ))}
          </div>

          {/* Track 2 (Reverse): Fandoms, Culture & Vibes */}
          <div
            className="flex animate-marquee hover:[animation-play-state:paused] whitespace-nowrap"
            style={{ animationDirection: 'reverse', animationDuration: '32s' }}
          >
            {[...Array(2)].map((_, dup) => (
              <div key={dup} className="flex items-center gap-8 px-4">
                {[
                  'One Piece',
                  'Jujutsu Kaisen',
                  'Demon Slayer',
                  'Attack on Titan',
                  'Chainsaw Man',
                  'Studio Ghibli',
                  'Tekken & Fighting Games',
                  'J-Rock & City Pop',
                  'Manga & Light Novels',
                ].map((topic, idx) => (
                  <span key={topic} className="text-xs sm:text-sm font-mono uppercase tracking-[0.2em] text-gray-400/80 flex items-center gap-8">
                    {topic}
                    <span className={idx % 2 === 0 ? 'text-[#F3B334]/70' : 'text-[#34D399]/70'}>✦</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
