import { useState, useEffect } from 'react';
import ParticleBackground from './components/ParticleBackground';
import ProfileHero from './components/ProfileHero';
import SocialLinks from './components/SocialLinks';
import EventCountdown from './components/EventCountdown';
import LinkCard from './components/LinkCard';
import Footer from './components/Footer';
import QRCodeModal from './components/QRCodeModal';
import ShareModal from './components/ShareModal';
import Toast from './components/Toast';
import { LINK_ITEMS, SUB_DIVISION_LINKS } from './data/links';
import { getAssetUrl } from './utils/assets';
import { Radio, Sparkles, Camera, ArrowLeft } from 'lucide-react';

export default function App() {
  const [qrModalOpen, setQrModalOpen] = useState(false);
  const [shareModalOpen, setShareModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [currentUrl, setCurrentUrl] = useState('https://joinoac.in/links/');
  const [redirectingTo, setRedirectingTo] = useState<string | null>(null);
  const [showComingSoon, setShowComingSoon] = useState(false);
  const [showSubDivisions, setShowSubDivisions] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      setCurrentUrl(window.location.href);

      const syncHash = () => {
        setShowComingSoon(window.location.hash === '#coming-soon');
        setShowSubDivisions(window.location.hash === '#sub-divisions');
      };
      syncHash();
      window.addEventListener('hashchange', syncHash);

      // Custom shortcut redirect support (e.g. ?go=tickets or ?go=discord)
      const params = new URLSearchParams(window.location.search);
      const goTarget = params.get('go') || window.location.hash.replace('#', '');
      
      if (goTarget && goTarget !== 'coming-soon' && goTarget !== 'sub-divisions') {
        const found = LINK_ITEMS.find(
          (item) =>
            item.id.toLowerCase().includes(goTarget.toLowerCase()) ||
            item.title.toLowerCase().includes(goTarget.toLowerCase())
        );

        if (found) {
          setRedirectingTo(found.title);
          setTimeout(() => {
            window.location.href = found.url;
          }, 800);
        }
      }

      return () => window.removeEventListener('hashchange', syncHash);
    }
  }, []);

  const showToast = (message: string) => {
    setToastMessage(message);
    setTimeout(() => {
      setToastMessage(null);
    }, 2500);
  };

  // If viewing OAC Sub Divisions (#sub-divisions)
  if (showSubDivisions) {
    return (
      <div className="relative min-h-screen min-h-[100dvh] bg-[#0C0C0C] text-[#F5F5F5] overflow-x-hidden selection:bg-[#D91515]/40 selection:text-[#F3B334] flex flex-col">
        <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
          <img
            src={getAssetUrl('/images/events/akihabara-bg.jpg')}
            alt="Akihabara neon street scene"
            className="w-full h-full object-cover opacity-25 scale-105"
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0C0C0C]/85 via-[#0C0C0C]/75 to-[#0C0C0C]" />
          <div className="absolute inset-0 hero-grid-overlay" />
          <div className="absolute inset-0 noise-texture opacity-[0.035]" />
        </div>

        <div className="fixed top-1/4 -left-20 w-80 h-80 bg-[#10B981]/15 rounded-full blur-[110px] pointer-events-none animate-pulse-slow" />
        <div className="fixed bottom-1/4 -right-20 w-96 h-96 bg-[#059669]/20 rounded-full blur-[120px] pointer-events-none animate-pulse-slow" />
        <div className="fixed -top-40 left-1/2 -translate-x-1/2 w-[650px] h-[380px] bg-gradient-to-b from-[#10B981]/20 via-[#34D399]/10 to-transparent blur-[90px] pointer-events-none" />

        <ParticleBackground />

        <header className="relative z-10 w-full max-w-xl mx-auto px-3.5 sm:px-6 pt-3 sm:pt-4 flex items-center justify-between">
          <button
            type="button"
            onClick={() => {
              window.location.hash = '';
              setShowSubDivisions(false);
            }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-xs font-medium text-gray-200 hover:text-[#34D399] transition-all cursor-pointer min-h-[36px]"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Link Hub</span>
          </button>

          <div className="flex items-center gap-2 px-2.5 py-1 rounded-full bg-white/[0.04] border border-[#10B981]/30 text-[10px] xs:text-[11px] font-mono text-[#34D399] shadow-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#10B981] opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#34D399]" />
            </span>
            <span>OAC SUB DIVISIONS</span>
          </div>
        </header>

        <main className="relative z-10 w-full max-w-xl mx-auto px-3.5 sm:px-6 pb-12 flex-1 flex flex-col items-center">
          <div className="text-center mt-6 mb-5">
            <h1 className="font-display text-3xl sm:text-4xl text-white tracking-wide">
              OAC SUB DIVISIONS
            </h1>
            <p className="text-xs sm:text-sm text-gray-300 mt-1.5 max-w-md mx-auto">
              Join your city or region&apos;s official Odisha Anime Community WhatsApp group.
            </p>
          </div>

          <section
            aria-label="OAC Sub Divisions Regional WhatsApp Groups"
            className="w-full space-y-3.5 mt-2"
          >
            {SUB_DIVISION_LINKS.map((link, index) => (
              <LinkCard key={link.id} link={link} index={index} />
            ))}
          </section>

          <div className="w-full">
            <Footer />
          </div>
        </main>

        <Toast message={toastMessage} />
      </div>
    );
  }

  // If viewing the Coming Soon page (#coming-soon)
  if (showComingSoon) {
    return (
      <div className="min-h-screen min-h-[100dvh] bg-[#0C0C0C] flex flex-col items-center justify-center text-center p-4 xs:p-6 text-white relative overflow-hidden">
        <div className="fixed top-1/4 -left-20 w-80 h-80 bg-[#10B981]/15 rounded-full blur-[110px] pointer-events-none animate-pulse-slow" />
        <div className="fixed bottom-1/4 -right-20 w-96 h-96 bg-[#059669]/20 rounded-full blur-[120px] pointer-events-none animate-pulse-slow" />

        <div className="relative z-10 max-w-md w-full p-6 sm:p-8 rounded-3xl bg-white/[0.03] border border-[#10B981]/30 backdrop-blur-md shadow-[0_0_40px_rgba(16,185,129,0.15)]">
          <div className="w-16 h-16 mx-auto rounded-2xl bg-[#10B981]/20 border border-[#10B981]/40 flex items-center justify-center mb-5 shadow-[0_0_20px_rgba(16,185,129,0.25)]">
            <Camera className="w-8 h-8 text-[#34D399]" />
          </div>
          <span className="inline-block px-3 py-1 rounded-full bg-[#10B981]/15 border border-[#10B981]/30 text-[11px] font-mono font-bold tracking-wider text-[#34D399] uppercase mb-3">
            ⏳ COMING SOON
          </span>
          <h1 className="font-display text-3xl sm:text-4xl text-white tracking-wide">
            OTAKU DAY 2026 : PHOTOS &amp; VIDEOS
          </h1>
          <p className="text-sm text-gray-300 mt-3 leading-relaxed">
            Official event photos and aftermovies from Otaku Community Day 2026 are currently being curated. Check back soon!
          </p>
          <button
            type="button"
            onClick={() => {
              window.location.hash = '';
              setShowComingSoon(false);
            }}
            className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#10B981]/20 hover:bg-[#10B981]/30 border border-[#10B981]/40 text-sm font-semibold text-[#34D399] transition-all cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Link Hub</span>
          </button>
        </div>
      </div>
    );
  }

  // If executing a direct shortcut redirect (?go=...)
  if (redirectingTo) {
    return (
      <div className="min-h-screen min-h-[100dvh] bg-[#0C0C0C] flex flex-col items-center justify-center text-center p-4 xs:p-6 text-white relative overflow-hidden">
        <div className="w-16 h-16 xs:w-20 xs:h-20 rounded-full border-2 border-[#D91515] p-2 flex items-center justify-center animate-spin-slow mb-4 shadow-glow-red">
          <Sparkles className="w-7 h-7 xs:w-8 xs:h-8 text-[#F3B334]" />
        </div>
        <h2 className="font-display text-2xl xs:text-3xl text-white tracking-wide">
          WARPING TO DESTINATION
        </h2>
        <p className="text-xs xs:text-sm text-gray-400 mt-2">
          Redirecting to <span className="text-[#F3B334] font-semibold">{redirectingTo}</span>...
        </p>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen min-h-[100dvh] bg-[#0C0C0C] text-[#F5F5F5] overflow-x-hidden selection:bg-[#D91515]/40 selection:text-[#F3B334] flex flex-col">
      {/* Background Image & Effects - Matched with Main Website Hero */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <img
          src={getAssetUrl('/images/events/akihabara-bg.jpg')}
          alt="Akihabara neon street scene"
          className="w-full h-full object-cover opacity-25 scale-105"
          loading="eager"
        />
        {/* Gradients, Hero Grid Overlay & Noise Texture */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0C0C0C]/85 via-[#0C0C0C]/75 to-[#0C0C0C]" />
        <div className="absolute inset-0 hero-grid-overlay" />
        <div className="absolute inset-0 noise-texture opacity-[0.035]" />
      </div>

      {/* Floating decorative ambient light elements (Dooms Day Theme — original crimson/gold preserved below) */}
      {/* ORIGINAL: <div className="fixed top-1/4 -left-20 w-80 h-80 bg-[#D91515]/15 rounded-full blur-[110px] pointer-events-none animate-pulse-slow" /> */}
      {/* ORIGINAL: <div className="fixed bottom-1/4 -right-20 w-96 h-96 bg-[#F3B334]/15 rounded-full blur-[120px] pointer-events-none animate-pulse-slow" /> */}
      {/* ORIGINAL: <div className="fixed -top-40 left-1/2 -translate-x-1/2 w-[650px] h-[380px] bg-gradient-to-b from-[#D91515]/20 via-[#F3B334]/15 to-transparent blur-[90px] pointer-events-none" /> */}
      <div className="fixed top-1/4 -left-20 w-80 h-80 bg-[#10B981]/15 rounded-full blur-[110px] pointer-events-none animate-pulse-slow" />
      <div className="fixed bottom-1/4 -right-20 w-96 h-96 bg-[#059669]/20 rounded-full blur-[120px] pointer-events-none animate-pulse-slow" />
      <div className="fixed -top-40 left-1/2 -translate-x-1/2 w-[650px] h-[380px] bg-gradient-to-b from-[#10B981]/20 via-[#34D399]/10 to-transparent blur-[90px] pointer-events-none" />

      {/* Floating Sakura / Embers Particle Background (Always Active) */}
      <ParticleBackground />

      {/* Top Floating Header & Live Status */}
      <header className="relative z-10 w-full max-w-xl mx-auto px-3.5 sm:px-6 pt-3 sm:pt-4 flex items-center justify-between">
        <a
          href="https://joinoac.in"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 group p-1.5 rounded-full hover:bg-white/[0.04] transition-all min-h-[40px]"
          title="Visit Official Website (joinoac.in)"
        >
          <img
            src={getAssetUrl('/images/brand/oac-logo-transparent.png')}
            alt="OAC"
            className="w-10 xs:w-12 h-6 xs:h-7 object-contain group-hover:scale-105 transition-transform"
          />
          <div className="hidden xs:flex items-center gap-1.5 text-[11px] font-mono text-gray-400 group-hover:text-[#F3B334] transition-colors">
            <Radio className="w-3 h-3 text-[#D91515] animate-pulse" />
            <span>joinoac.in</span>
          </div>
        </a>

        {/* Official Hub Live Badge (Holiday × Dooms Day Edition) */}
        <div className="flex items-center gap-2 px-2.5 py-1 rounded-full bg-white/[0.04] border border-[#10B981]/30 text-[10px] xs:text-[11px] font-mono text-gray-200 shadow-sm">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#D91515] opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#34D399]" />
          </span>
          <span>❄️ HOLIDAY × DOOMS DAY</span>
        </div>
      </header>

      {/* Main Container */}
      <main className="relative z-10 w-full max-w-xl mx-auto px-3.5 sm:px-6 pb-12 flex-1 flex flex-col items-center">
        {/* Profile Hero Section with Japanese Typing Animation */}
        <ProfileHero
          onOpenQR={() => setQrModalOpen(true)}
          onOpenShare={() => setShareModalOpen(true)}
        />

        {/* Social Icons Bar */}
        <div className="w-full mt-3 mb-4">
          <SocialLinks />
        </div>

        {/* Simple, Clean Links Stream with Expansion & Redirect Animation */}
        <section
          aria-label="Community Passes and Links"
          className="w-full space-y-3.5 mt-2"
        >
          {/* Live Event Countdown Ticker (Dooms Day : Movie MeetUp) */}
          <EventCountdown />

          {LINK_ITEMS.map((link, index) => (
            <LinkCard key={link.id} link={link} index={index} />
          ))}
        </section>

        {/* Footer */}
        <div className="w-full">
          <Footer />
        </div>
      </main>

      {/* QR Code Modal */}
      <QRCodeModal
        isOpen={qrModalOpen}
        onClose={() => setQrModalOpen(false)}
        url={currentUrl}
      />

      {/* Share Modal */}
      <ShareModal
        isOpen={shareModalOpen}
        onClose={() => setShareModalOpen(false)}
        url={currentUrl}
        title="Odisha Anime Community | Official Passes & Links"
        onShowToast={showToast}
      />

      {/* Toast feedback */}
      <Toast message={toastMessage} />
    </div>
  );
}
