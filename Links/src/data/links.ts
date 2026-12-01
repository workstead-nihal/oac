import { LinkItem, SocialLink, CommunityTranslation } from '../types';

export const OFFICIAL_PROFILE = {
  name: 'Odisha Anime Community',
  japaneseName: 'オディシャ・アニメ・コミュニティ',
  handle: '@odisha.anime.community',
  verified: true,
  established: 'Feb 13, 2020',
  location: 'Bhubaneswar, Odisha',
  bio: 'Uniting anime fans, cosplayers, artists, gamers, and music lovers across Odisha.',
  avatar: '/images/oac-logo-badge.png',
  logoTransparent: '/images/oac-logo-transparent.png',
  website: 'https://joinoac.in',
  email: 'info@joinoac.in',
  pills: [
    { label: 'Events', icon: '🎌' },
    { label: 'Gaming', icon: '🎮' },
    { label: 'Creators', icon: '🎨' },
    { label: 'Cosplay', icon: '🧵' },
  ],
};

/**
 * Authentic, culturally curated translations of "Odisha Anime Community"
 * for the dynamic hero typewriter animation.
 * Cycles smoothly through key languages honoring global & native anime culture.
 */
export const COMMUNITY_TRANSLATIONS: CommunityTranslation[] = [
  {
    text: 'オディシャ・アニメ・コミュニティ',
    lang: 'Japanese',
    nativeName: '日本語',
    code: 'ja',
  },
  {
    text: 'ଓଡ଼ିଶା ଆନିମେ କମ୍ୟୁନିଟି',
    lang: 'Odia',
    nativeName: 'ଓଡ଼ିଆ',
    code: 'or',
  },
  {
    text: 'Odisha Anime Community',
    lang: 'English',
    nativeName: 'English',
    code: 'en',
  },
  {
    text: 'ओडिशा एनिमे कम्युनिटी',
    lang: 'Hindi',
    nativeName: 'हिन्दी',
    code: 'hi',
  },
  {
    text: '오디샤 애니메 커뮤니티',
    lang: 'Korean',
    nativeName: '한국어',
    code: 'ko',
  },
  {
    text: '奧迪沙動漫社群',
    lang: 'Traditional Chinese',
    nativeName: '繁體中文',
    code: 'zh-Hant',
  },
  {
    text: 'Comunidad de Anime de Odisha',
    lang: 'Spanish',
    nativeName: 'Español',
    code: 'es',
  },
  {
    text: 'Communauté Anime d\'Odisha',
    lang: 'French',
    nativeName: 'Français',
    code: 'fr',
  },
  {
    text: 'ওড়িশা অ্যানিমে কমিউনিটি',
    lang: 'Bengali',
    nativeName: 'বাংলা',
    code: 'bn',
  },
  {
    text: 'Odisha Anime-Gemeinschaft',
    lang: 'German',
    nativeName: 'Deutsch',
    code: 'de',
  },
  {
    text: 'Одиша Аниме Сообщество',
    lang: 'Russian',
    nativeName: 'Русский',
    code: 'ru',
  },
  {
    text: 'Comunità Anime di Odisha',
    lang: 'Italian',
    nativeName: 'Italiano',
    code: 'it',
  },
];

// Social icon bar order: Website -> Instagram -> WhatsApp -> Discord -> YouTube -> Email
export const SOCIAL_LINKS: SocialLink[] = [
  {
    id: 'website',
    name: 'Website',
    url: 'https://joinoac.in',
    icon: 'Globe',
    handle: 'joinoac.in',
    color: '#F3B334',
    hoverBg: 'hover:bg-[#F3B334]/20 hover:border-[#F3B334]',
  },
  {
    id: 'instagram',
    name: 'Instagram',
    url: 'https://www.instagram.com/odisha.anime.community/',
    icon: 'Instagram',
    handle: '@odisha.anime.community',
    color: '#E1306C',
    hoverBg: 'hover:bg-[#E1306C]/20 hover:border-[#E1306C]',
  },
  {
    id: 'whatsapp',
    name: 'WhatsApp Community',
    url: 'https://chat.whatsapp.com/DtaCCgJyOGqIZu3P3n3J7r',
    icon: 'MessageCircle',
    handle: 'OAC Community Chat',
    color: '#25D366',
    hoverBg: 'hover:bg-[#25D366]/20 hover:border-[#25D366]',
  },
  {
    id: 'discord',
    name: 'Discord',
    url: 'https://discord.gg/bWaFe5wt8M',
    icon: 'MessageSquare',
    handle: 'discord.gg/oac',
    color: '#5865F2',
    hoverBg: 'hover:bg-[#5865F2]/20 hover:border-[#5865F2]',
  },
  {
    id: 'youtube',
    name: 'YouTube',
    url: 'https://www.youtube.com/@OdishaAnimeClub',
    icon: 'Youtube',
    handle: '@OdishaAnimeClub',
    color: '#FF0000',
    hoverBg: 'hover:bg-[#FF0000]/20 hover:border-[#FF0000]',
  },
  {
    id: 'email',
    name: 'Email Us',
    url: 'mailto:info@joinoac.in',
    icon: 'Mail',
    handle: 'info@joinoac.in',
    color: '#D91515',
    hoverBg: 'hover:bg-[#D91515]/20 hover:border-[#D91515]',
  },
];

// Official Links & Registrations
export const LINK_ITEMS: LinkItem[] = [
  {
    id: 'dooms-day-movie-meetup',
    title: 'Dooms Day : Movie MeetUp',
    subtitle: 'Join the official WhatsApp group for the Dooms Day Movie MeetUp!',
    url: 'https://chat.whatsapp.com/GxI7YDj2DdB1THGRyJsmfc',
    badge: '🎬 MOVIE MEETUP',
    badgeColor: 'emerald',
    thumbnailUrl: '/images/dooms-day-meetup.jpg',
    isFeatured: true,
    highlightGlow: true,
    actionText: 'Join WhatsApp Group',
    iconName: 'MessageCircle',
  },
  {
    id: 'otaku-day-2026-photos-videos',
    title: 'Otaku Day 2026 : Photos & Videos',
    subtitle: 'Relive the best moments! Browse and download official photos and videos from Otaku Community Day 2026.',
    url: 'https://drive.google.com/drive/folders/1z5Oq17BkbxuA493anv9dnfXAk0AN8CMG',
    badge: '📸 EVENT GALLERY',
    badgeColor: 'emerald',
    isFeatured: false,
    highlightGlow: false,
    actionText: 'Open Drive Gallery',
    iconName: 'Sparkles',
  },
];
