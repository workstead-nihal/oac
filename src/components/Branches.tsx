import { Gamepad2, Sparkles, Palette, ArrowRight } from 'lucide-react';
import SnowDrift from '@/components/SnowDrift';

const LINKS_PAGE_URL = 'https://joinoac.in/links/';

const branches = [
  {
    name: 'Otaku Arena',
    category: 'Gaming Division',
    icon: Gamepad2,
    accent: '#D91515',
    badgeClass: 'bg-[#D91515]/15 text-[#D91515] border-[#D91515]/30',
    cardHover: 'hover:border-[#D91515]/50',
    iconBg: 'bg-[#D91515]/15 text-[#D91515] group-hover:bg-[#D91515] group-hover:text-white',
    desc: 'The competitive and casual gaming hub of OAC — hosting fighting game tournaments, racing nights, multiplayer lobbies, and LAN meetups across Odisha.',
    highlights: ['Fighting & Esports Tournaments', 'Casual Co-op & Party Nights', 'Community Leaderboards'],
  },
  {
    name: 'Coslabs',
    category: 'Cosplay Division',
    icon: Sparkles,
    accent: '#F3B334',
    badgeClass: 'bg-[#F3B334]/15 text-[#F3B334] border-[#F3B334]/30',
    cardHover: 'hover:border-[#F3B334]/50',
    iconBg: 'bg-[#F3B334]/15 text-[#F3B334] group-hover:bg-[#F3B334] group-hover:text-[#0C0C0C]',
    desc: 'Where characters come to life — empowering cosplayers, prop makers, and performers with workshops, photoshoots, stage showcases, and themed parties.',
    highlights: ['Cosplay Showcases & Contests', 'Prop & Wig Craft Workshops', 'Themed Community Parties'],
  },
  {
    name: 'Odisha Art Division',
    category: 'Arts & Illustration',
    icon: Palette,
    accent: '#10B981',
    badgeClass: 'bg-[#10B981]/15 text-[#34D399] border-[#10B981]/30',
    cardHover: 'hover:border-[#10B981]/50',
    iconBg: 'bg-[#10B981]/15 text-[#34D399] group-hover:bg-[#10B981] group-hover:text-[#0C0C0C]',
    desc: 'The creative collective for anime illustrators, manga artists, and digital creators — featuring Sketch & Sip hangouts, art alleys, and collaborative zines.',
    highlights: ['Sketch & Sip Art Meetups', 'Artist Alley & Print Showcases', 'Digital & Traditional Art Collabs'],
  },
];

/**
 * Showcases OAC's three specialized community branches: Otaku Arena, Coslabs, and Odisha Art Division.
 */
export default function Branches() {
  return (
    <section
      id="branches"
      className="relative py-24 sm:py-32 bg-[#0C0C0C] overflow-hidden"
    >
      {/* Top divider & ambient glow */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#10B981]/40 to-transparent" />
      <div className="absolute top-1/2 right-0 w-80 h-80 bg-[#10B981]/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Section heading */}
        <div className="text-center mb-16">
          <p className="text-[#F3B334] text-sm tracking-[0.3em] uppercase font-medium mb-4">
            Official Divisions
          </p>
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl text-white leading-tight">
            OAC <span className="text-gradient-gold">Branches</span>
          </h2>
          <p className="mt-6 text-base sm:text-lg text-gray-400 max-w-2xl mx-auto">
            Three specialized crews under the Odisha Anime Community banner — find your
            niche, level up your craft, and build with people who share your obsession.
          </p>
        </div>

        {/* 3-column Branch cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {branches.map((branch, idx) => {
            const Icon = branch.icon;
            return (
              <div
                key={branch.name}
                className={`group relative flex flex-col justify-between p-7 sm:p-8 rounded-2xl bg-gradient-to-b from-white/[0.04] to-transparent border border-white/10 ${branch.cardHover} transition-all duration-300 hover:-translate-y-1.5`}
              >
                <SnowDrift variant={idx === 0 ? 'left' : idx === 1 ? 'center' : 'right'} />
                <div>
                  {/* Header row: icon + category badge */}
                  <div className="flex items-center justify-between gap-3 mb-6">
                    <div
                      className={`w-14 h-14 rounded-xl flex items-center justify-center transition-colors duration-300 ${branch.iconBg}`}
                    >
                      <Icon size={28} />
                    </div>
                    <span
                      className={`text-[10px] font-semibold uppercase tracking-[0.2em] px-3 py-1 rounded-full border ${branch.badgeClass}`}
                    >
                      {branch.category}
                    </span>
                  </div>

                  {/* Branch title & description */}
                  <h3 className="font-display text-3xl text-white tracking-wide mb-3">
                    {branch.name}
                  </h3>
                  <p className="text-sm text-gray-400 leading-relaxed mb-6">
                    {branch.desc}
                  </p>

                  {/* Highlights */}
                  <ul className="space-y-2 mb-8">
                    {branch.highlights.map((item) => (
                      <li key={item} className="flex items-center gap-2.5 text-xs text-gray-300">
                        <span
                          className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                          style={{ backgroundColor: branch.accent }}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Action */}
                <a
                  href={LINKS_PAGE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-white group-hover:text-[#F3B334] transition-colors pt-4 border-t border-white/5"
                >
                  <span>Get Involved with {branch.name}</span>
                  <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            );
          })}
        </div>

        {/* Fandoms, Gaming & Creator Marquee */}
        <div
          className="mt-14 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.025] py-4"
          style={{
            maskImage: 'linear-gradient(to right, transparent, black 8%, black 92%, transparent)',
            WebkitMaskImage: 'linear-gradient(to right, transparent, black 8%, black 92%, transparent)',
          }}
        >
          <div
            className="flex animate-marquee hover:[animation-play-state:paused] whitespace-nowrap"
            style={{ animationDirection: 'reverse', animationDuration: '34s' }}
          >
            {[...Array(2)].map((_, dup) => (
              <div key={dup} className="flex items-center gap-8 px-4">
                {[
                  'Tekken 8',
                  'Valorant',
                  'Genshin Impact',
                  'Street Fighter 6',
                  'Elden Ring',
                  'One Piece',
                  'Jujutsu Kaisen',
                  'Demon Slayer',
                  'Cosplay Craft',
                  'Digital & Manga Art',
                  'J-Rock & City Pop',
                ].map((topic, idx) => (
                  <span
                    key={topic}
                    className="text-xs sm:text-sm font-mono uppercase tracking-[0.2em] text-gray-300/80 flex items-center gap-8"
                  >
                    {topic}
                    <span className={idx % 3 === 0 ? 'text-[#D91515]' : idx % 3 === 1 ? 'text-[#F3B334]' : 'text-[#34D399]'}>
                      ✦
                    </span>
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
