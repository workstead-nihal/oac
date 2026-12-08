import { Calendar, MapPin, Sparkles, Compass } from 'lucide-react';

interface HeroProps {
  onJoinClick: () => void;
}

export default function Hero({ onJoinClick }: HeroProps) {
  const scrollToEvents = () => {
    document.querySelector('#events')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#0C0C0C] pt-24 pb-20"
    >
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.pexels.com/photos/1628046/pexels-photo-1628046.jpeg?auto=compress&cs=tinysrgb&w=1920"
          alt="Akihabara neon street scene"
          className="w-full h-full object-cover opacity-25"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0C0C0C]/85 via-[#0C0C0C]/65 to-[#0C0C0C]" />
        <div className="absolute inset-0 hero-grid-overlay" />
      </div>

      {/* Floating decorative elements */}
      <div className="absolute top-1/4 left-10 w-72 h-72 bg-[#D91515]/10 rounded-full blur-[110px] animate-pulse-slow" />
      <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-[#F3B334]/10 rounded-full blur-[120px] animate-pulse-slow" />

      {/* Main Cyber-Brutalist HUD Frame */}
      <div className="relative z-10 max-w-5xl w-full mx-4 sm:mx-6">
        <div className="hud-card px-6 py-10 sm:px-12 sm:py-14 text-center backdrop-blur-sm">
          {/* Top HUD bar */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 border border-[#F3B334]/40 bg-[#F3B334]/5 mb-8 animate-fade-in">
            <Sparkles size={14} className="text-[#F3B334]" />
            <span className="text-[11px] sm:text-xs font-semibold text-[#F3B334] tracking-[0.22em] uppercase">
              Est. 13 February 2020 // Bhubaneswar, Odisha
            </span>
          </div>

          {/* Title */}
          <h1 className="font-display text-5xl sm:text-7xl md:text-8xl lg:text-9xl text-white leading-[0.95] animate-slide-up">
            ODISHA ANIME
            <br />
            <span className="text-gradient-gold">COMMUNITY</span>
          </h1>

          {/* Tagline */}
          <p
            className="mt-6 text-lg sm:text-xl md:text-2xl text-gray-200 font-light max-w-2xl mx-auto animate-slide-up"
            style={{ animationDelay: '0.15s' }}
          >
            You didn&apos;t just find a community.
            <br className="hidden sm:block" />
            You found your <span className="text-[#F3B334] font-semibold">family</span>.
          </p>

          {/* Sub description */}
          <p
            className="mt-4 text-sm sm:text-base text-gray-400 max-w-xl mx-auto animate-slide-up"
            style={{ animationDelay: '0.3s' }}
          >
            A welcoming home for anime fans, cosplayers, artists, gamers, and music lovers across Odisha and beyond.
          </p>

          {/* CTA buttons */}
          <div
            className="mt-10 flex flex-col sm:flex-row gap-4 justify-center items-center animate-slide-up"
            style={{ animationDelay: '0.45s' }}
          >
            <button
              onClick={onJoinClick}
              className="w-full sm:w-auto px-8 py-4 bg-[#D91515] border border-[#D91515] text-white font-bold text-sm uppercase tracking-[0.18em] hover:bg-[#F3B334] hover:border-[#F3B334] hover:text-[#0C0C0C] transition-all duration-300 glow-red"
            >
              Join the Community
            </button>
            <button
              onClick={scrollToEvents}
              className="w-full sm:w-auto px-8 py-4 border border-white/25 bg-white/[0.02] text-white font-bold text-sm uppercase tracking-[0.18em] hover:border-[#F3B334] hover:text-[#F3B334] transition-all duration-300"
            >
              Explore Events
            </button>
          </div>

          {/* Quick HUD telemetry strip */}
          <div
            className="mt-12 pt-6 border-t border-white/10 grid grid-cols-2 sm:grid-cols-4 gap-3 text-left animate-fade-in"
            style={{ animationDelay: '0.6s' }}
          >
            <div className="px-3 py-2 border border-white/10 bg-black/40 flex items-center gap-2.5">
              <MapPin size={14} className="text-[#D91515] flex-shrink-0" />
              <span className="text-xs text-gray-300 truncate">Bhubaneswar HQ</span>
            </div>
            <div className="px-3 py-2 border border-white/10 bg-black/40 flex items-center gap-2.5">
              <Calendar size={14} className="text-[#F3B334] flex-shrink-0" />
              <span className="text-xs text-gray-300 truncate">Since Feb 2020</span>
            </div>
            <div className="px-3 py-2 border border-white/10 bg-black/40 flex items-center gap-2.5">
              <Compass size={14} className="text-[#D91515] flex-shrink-0" />
              <span className="text-xs text-gray-300 truncate">6 City Chapters</span>
            </div>
            <div className="px-3 py-2 border border-white/10 bg-black/40 flex items-center gap-2.5">
              <Sparkles size={14} className="text-[#F3B334] flex-shrink-0" />
              <span className="text-xs text-gray-300 truncate">joinoac.in</span>
            </div>
          </div>
        </div>

        {/* Clean single Scroll Senpai cue */}
        <div className="mt-8 flex justify-center">
          <button
            onClick={scrollToEvents}
            className="flex flex-col items-center gap-1.5 cursor-pointer group animate-bounce"
            aria-label="Scroll to events"
          >
            <span className="text-[#F3B334] font-bold text-xs tracking-[0.22em] uppercase group-hover:text-white transition-colors">
              Scroll, Senpai!
            </span>
            <img
              src="/rem-scroll.png"
              alt="Scroll down"
              className="w-16 h-16 sm:w-20 sm:h-20 object-contain drop-shadow-[0_0_12px_rgba(243,179,52,0.35)] mr-8"
            />
          </button>
        </div>
      </div>
    </section>
  );
}
