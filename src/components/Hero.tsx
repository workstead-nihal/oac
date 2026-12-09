import { useState, useEffect, useMemo } from 'react';
import { Calendar, MapPin, Sparkles } from 'lucide-react';

interface HeroProps {
  onJoinClick: () => void;
}

const COMMUNITY_TRANSLATIONS = [
  { text: 'オディシャ・アニメ・コミュニティ', nativeName: '日本語' },
  { text: 'ଓଡ଼ିଶା ଆନିମେ କମ୍ୟୁନିଟି', nativeName: 'ଓଡ଼ିଆ' },
  { text: 'Odisha Anime Community', nativeName: 'English' },
  { text: 'ओडिशा एनिमे कम्युनिटी', nativeName: 'हिन्दी' },
  { text: '오디샤 애니메 커뮤니티', nativeName: '한국어' },
];

function getGraphemes(text: string): string[] {
  const intlAny = Intl as unknown as {
    Segmenter?: new (locale: string, options: { granularity: string }) => {
      segment: (input: string) => Iterable<{ segment: string }>;
    };
  };

  if (typeof intlAny.Segmenter === 'function') {
    const segmenter = new intlAny.Segmenter('und', { granularity: 'grapheme' });
    return Array.from(segmenter.segment(text), (s) => s.segment);
  }
  return Array.from(text);
}

export default function Hero({ onJoinClick }: HeroProps) {
  const [langIndex, setLangIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const currentTranslation = COMMUNITY_TRANSLATIONS[langIndex] ?? COMMUNITY_TRANSLATIONS[0];
  const clusters = useMemo(() => getGraphemes(currentTranslation.text), [currentTranslation.text]);

  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout>;

    if (!isDeleting) {
      if (charIndex < clusters.length) {
        timeout = setTimeout(() => setCharIndex((prev) => prev + 1), 85);
      } else {
        timeout = setTimeout(() => setIsDeleting(true), 2200);
      }
    } else if (charIndex > 0) {
      timeout = setTimeout(() => setCharIndex((prev) => prev - 1), 40);
    } else {
      timeout = setTimeout(() => {
        setIsDeleting(false);
        setLangIndex((prev) => (prev + 1) % COMMUNITY_TRANSLATIONS.length);
      }, 250);
    }

    return () => clearTimeout(timeout);
  }, [charIndex, isDeleting, clusters.length]);

  const typedText = useMemo(() => clusters.slice(0, charIndex).join(''), [clusters, charIndex]);

  const scrollToAbout = () => {
    document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#0C0C0C]"
    >
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.pexels.com/photos/1628046/pexels-photo-1628046.jpeg?auto=compress&cs=tinysrgb&w=1920"
          alt="Akihabara neon street scene"
          className="w-full h-full object-cover opacity-25 grayscale-[25%] contrast-110"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#07110e]/85 via-[#0C0C0C]/65 to-[#0C0C0C]" />
        <div className="absolute inset-0 hero-grid-overlay" />
      </div>

      {/* Floating decorative elements (Doomsday Emerald + Crimson/Gold) */}
      <div className="absolute top-1/4 left-10 w-72 h-72 bg-[#10B981]/15 rounded-full blur-[110px] animate-pulse-slow" />
      <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-[#059669]/15 rounded-full blur-[120px] animate-pulse-slow" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#D91515]/5 rounded-full blur-[140px] pointer-events-none" />

      {/* Main Content Container */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center pt-20 pb-12 md:pb-56">
        
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#F3B334]/30 bg-[#F3B334]/5 backdrop-blur-sm mb-8 animate-fade-in">
          <Sparkles size={16} className="text-[#F3B334]" />
          <span className="text-xs sm:text-sm font-medium text-[#F3B334] tracking-wide">
            Est. 13 February 2020 — Bhubaneswar, Odisha
          </span>
        </div>

        {/* Title */}
        <h1 className="font-display text-5xl sm:text-7xl md:text-8xl lg:text-9xl text-white leading-none animate-slide-up">
          ODISHA ANIME
          <br />
          <span className="text-gradient-gold">COMMUNITY</span>
        </h1>

        {/* Multi-Language Typing Subtitle */}
        <div className="mt-4 min-h-[2rem] flex items-center justify-center gap-2.5 animate-fade-in">
          <span className="px-2 py-0.5 rounded bg-[#10B981]/15 border border-[#10B981]/30 text-[10px] font-mono text-[#34D399] uppercase tracking-wider">
            {currentTranslation.nativeName}
          </span>
          <p className="text-sm sm:text-base font-mono text-gray-300 tracking-wide">
            <span>{typedText}</span>
            <span className="inline-block w-0.5 h-4 ml-1 align-middle bg-[#F3B334] animate-pulse" aria-hidden="true" />
          </p>
        </div>

        {/* Tagline */}
        <p className="mt-6 text-lg sm:text-xl md:text-2xl text-gray-300 font-light max-w-2xl mx-auto animate-slide-up" style={{ animationDelay: '0.15s' }}>
          You didn't just find a community.{' '}
          <br className="hidden sm:block" />
          You found your <span className="text-[#F3B334] font-medium">family</span>.
        </p>

        {/* Sub description */}
        <p className="mt-4 text-sm sm:text-base text-gray-500 max-w-xl mx-auto animate-slide-up" style={{ animationDelay: '0.3s' }}>
          A welcoming home for anime fans, cosplayers, artists, gamers, and music lovers across Odisha and beyond.
        </p>

        {/* CTA buttons */}
        <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center items-center animate-slide-up" style={{ animationDelay: '0.45s' }}>
          <button
            onClick={onJoinClick}
            className="w-full sm:w-auto px-8 py-4 rounded-full bg-[#D91515] text-white font-semibold text-base hover:bg-[#F3B334] hover:text-[#0C0C0C] transition-all duration-300 glow-red transform hover:scale-105"
          >
            Join the Community
          </button>
          <button
            onClick={scrollToAbout}
            className="w-full sm:w-auto px-8 py-4 rounded-full border border-white/20 text-white font-semibold text-base hover:border-[#F3B334] hover:text-[#F3B334] transition-all duration-300"
          >
            Discover More
          </button>
        </div>

        {/* Quick info chips */}
        <div className="mt-12 flex flex-wrap gap-3 justify-center animate-fade-in" style={{ animationDelay: '0.6s' }}>
          <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 backdrop-blur-sm border border-white/10">
            <MapPin size={14} className="text-[#D91515]" />
            <span className="text-xs text-gray-400">Bhubaneswar, Odisha</span>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 backdrop-blur-sm border border-white/10">
            <Calendar size={14} className="text-[#F3B334]" />
            <span className="text-xs text-gray-400">Since Feb 2020</span>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 backdrop-blur-sm border border-white/10">
            <Sparkles size={14} className="text-[#D91515]" />
            <span className="text-xs text-gray-400">joinoac.in</span>
          </div>
        </div>

        {/* MOBILE ONLY: Scroll Senpai - Shrunk to w-14 h-14 to save space */}
        <div className="md:hidden flex justify-center mt-12 w-full animate-bounce z-20">
          <button
            onClick={scrollToAbout}
            className="flex flex-col items-center gap-1 transition-colors cursor-pointer group"
            aria-label="Scroll down"
          >
            <span className="text-[#F3B334] font-bold text-[10px] tracking-[0.2em] uppercase drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
              Scroll, Senpai!
            </span>
            <img 
              src="/rem-scroll.png" 
              alt="Scroll down" 
              className="w-14 h-14 object-contain drop-shadow-[0_0_10px_rgba(243,179,52,0.3)] mr-12"
            />
          </button>
        </div>

      </div>

      {/* LEFT Rem */}
      <div 
        className="absolute top-[18%] md:top-1/2 -translate-y-1/2 left-6 sm:left-12 md:left-12 lg:left-24 z-20 flex flex-col items-center animate-bounce opacity-70 hover:opacity-100 transition-opacity" 
        style={{ animationDelay: '0.2s' }}
      >
        <img 
          src="/rem-scroll.png" 
          alt="Rem Left" 
          className="w-12 h-12 md:w-24 md:h-24 object-contain drop-shadow-[0_0_10px_rgba(243,179,52,0.3)]"
        />
      </div>

      {/* RIGHT Rem */}
      <div 
        className="absolute top-[18%] md:top-1/2 -translate-y-1/2 right-6 sm:right-12 md:right-12 lg:right-24 z-20 flex flex-col items-center animate-bounce opacity-70 hover:opacity-100 transition-opacity" 
        style={{ animationDelay: '0.4s' }}
      >
        <img 
          src="/rem-scroll.png" 
          alt="Rem Right" 
          className="w-12 h-12 md:w-24 md:h-24 object-contain drop-shadow-[0_0_10px_rgba(243,179,52,0.3)] scale-x-[-1]"
        />
      </div>

      {/* DESKTOP ONLY: Scroll Senpai */}
      <button
        onClick={scrollToAbout}
        className="hidden md:flex absolute bottom-2 left-1/2 -translate-x-1/2 z-20 flex-col items-center gap-2 transition-colors animate-bounce cursor-pointer group"
        aria-label="Scroll down"
      >
        <span className="text-[#F3B334] font-bold text-sm tracking-[0.2em] uppercase drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] group-hover:text-white transition-colors">
          Scroll, Senpai!
        </span>
        <img 
          src="/rem-scroll.png" 
          alt="Scroll down" 
          className="w-28 h-28 object-contain drop-shadow-[0_0_10px_rgba(243,179,52,0.3)] group-hover:drop-shadow-[0_0_15px_rgba(243,179,52,0.6)] transition-all mr-12"
        />
      </button>
    </section>
  );
} 
