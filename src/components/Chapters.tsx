import { MapPin, ArrowUpRight, Radio } from 'lucide-react';
import balasoreLogo from '../../images/logo/OAC Balasore.jpeg';
import berhampurLogo from '../../images/logo/OAC Berhampur.jpeg';
import katakaLogo from '../../images/logo/OAC Kataka.jpeg';
import puriLogo from '../../images/logo/OAC Puri.jpeg';
import rourkelaLogo from '../../images/logo/OAC Rourkela.jpeg';
import sambalpurLogo from '../../images/logo/OAC Sambalpur.jpeg';

interface ChaptersProps {
  onJoinClick: () => void;
}

const chapters = [
  {
    code: 'BLS-01',
    city: 'Balasore',
    region: 'North Odisha',
    logo: balasoreLogo,
    focus: 'Meetups · Watch Parties · Art',
  },
  {
    code: 'BAM-02',
    city: 'Berhampur',
    region: 'South Odisha',
    logo: berhampurLogo,
    focus: 'Gaming · Cosplay · Hangouts',
  },
  {
    code: 'CTC-03',
    city: 'Kataka (Cuttack)',
    region: 'Twin City',
    logo: katakaLogo,
    focus: 'Manga Club · Creators · Events',
  },
  {
    code: 'PRI-04',
    city: 'Puri',
    region: 'Coastal Odisha',
    logo: puriLogo,
    focus: 'Beach Meets · Sketching · Community',
  },
  {
    code: 'RKL-05',
    city: 'Rourkela',
    region: 'Steel City',
    logo: rourkelaLogo,
    focus: 'Tournaments · Anime Nights · Music',
  },
  {
    code: 'SBP-06',
    city: 'Sambalpur',
    region: 'West Odisha',
    logo: sambalpurLogo,
    focus: 'Fandom Meets · Cosplay · Creators',
  },
];

export default function Chapters({ onJoinClick }: ChaptersProps) {
  return (
    <section
      id="chapters"
      className="relative py-24 sm:py-32 bg-[#0C0C0C] overflow-hidden"
    >
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#D91515]/50 to-transparent" />
      <div className="absolute top-1/2 right-0 w-80 h-80 bg-[#D91515]/5 rounded-full blur-[120px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-14 border-b border-white/10 pb-8">
          <div>
            <p className="hud-tag text-[#F3B334] mb-3 flex items-center gap-2">
              <Radio size={14} className="text-[#D91515]" />
              Regional Network // Odisha
            </p>
            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl text-white leading-none">
              OAC <span className="text-gradient-gold">Sub-Divisions</span>
            </h2>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <div className="px-4 py-2 border border-white/10 bg-white/[0.02] text-xs text-gray-300 tracking-wider uppercase">
              HQ: <span className="text-[#F3B334] font-semibold">Bhubaneswar</span> · 6 Active Chapters
            </div>
            <button
              type="button"
              onClick={onJoinClick}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#D91515] text-white text-xs font-bold uppercase tracking-widest hover:bg-[#F3B334] hover:text-[#0C0C0C] transition-colors"
            >
              Join Your Chapter
              <ArrowUpRight size={15} />
            </button>
          </div>
        </div>

        {/* 6 City Chapters Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {chapters.map((chapter) => (
            <div
              key={chapter.code}
              className="hud-card p-5 hover:border-[#F3B334]/50 transition-all duration-300 group flex items-center gap-5"
            >
              <div className="w-20 h-20 flex-shrink-0 border border-white/15 bg-black overflow-hidden">
                <img
                  src={chapter.logo}
                  alt={`OAC ${chapter.city} logo`}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="text-[10px] font-mono tracking-[0.2em] text-[#F3B334] uppercase">
                    {chapter.code}
                  </span>
                  <span className="text-[10px] uppercase tracking-wider text-gray-500">
                    {chapter.region}
                  </span>
                </div>
                <h3 className="font-display text-2xl text-white tracking-wide group-hover:text-[#F3B334] transition-colors truncate">
                  OAC {chapter.city}
                </h3>
                <p className="mt-1 text-xs text-gray-400 flex items-center gap-1.5 truncate">
                  <MapPin size={12} className="text-[#D91515] flex-shrink-0" />
                  <span>{chapter.focus}</span>
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
