import { useState } from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Branches from '@/components/Branches';
import Events from '@/components/Events';
import Gallery from '@/components/Gallery';
import Footer from '@/components/Footer';
import JoinModal from '@/components/JoinModal';
import QuestPopup from '@/components/QuestPopup';
import ParticleBackground from '@/components/ParticleBackground';

const LINKS_PAGE_URL = 'https://joinoac.in/links/';

export default function App() {
  // Kept as backup for when the in-app JoinModal form is re-enabled.
  const [joinOpen, setJoinOpen] = useState(false);

  const handleJoinClick = () => {
    window.location.assign(LINKS_PAGE_URL);
  };

  return (
    <div className="relative min-h-screen bg-[#0C0C0C] text-white">
      {/* Doomsday Atmospheric Overlay (Emerald Frost Glows, Vignette & Grain) */}
      <div className="fixed inset-0 pointer-events-none z-20 overflow-hidden" aria-hidden="true">
        <div className="absolute inset-0 noise-texture opacity-[0.03]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_55%,rgba(4,12,10,0.65)_100%)]" />
        <div className="absolute top-1/4 -left-24 w-80 h-80 bg-[#10B981]/10 rounded-full blur-[120px] animate-pulse-slow" />
        <div className="absolute bottom-1/4 -right-24 w-96 h-96 bg-[#059669]/15 rounded-full blur-[130px] animate-pulse-slow" />
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[700px] h-[380px] bg-gradient-to-b from-[#10B981]/15 via-[#34D399]/10 to-transparent blur-[100px]" />
      </div>

      {/* Snow, Frost & Doomsday Embers Particle Overlay */}
      <ParticleBackground />

      <Navbar onJoinClick={handleJoinClick} />
      <main>
        <Hero onJoinClick={handleJoinClick} />
        <About />
        <Branches onJoinClick={handleJoinClick} />
        <Events onJoinClick={handleJoinClick} />
        {/* Added the onJoinClick prop here so the modal/redirect triggers! */}
        <Gallery onJoinClick={handleJoinClick} />
      </main>
      <Footer onJoinClick={handleJoinClick} />
      <JoinModal isOpen={joinOpen} onClose={() => setJoinOpen(false)} />
      
      {/* Floating Quest Pop-up */}
      <QuestPopup />
    </div>
  );
}