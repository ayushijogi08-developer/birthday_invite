export type EventType = 'birthday' | 'wedding' | 'baby_shower' | 'anniversary';

export type EventIconType = 'glass' | 'cake' | 'music' | 'ring' | 'sparkles' | 'gift';

export interface TimelineEvent {
  title: string;
  time: string;
  venue: string;
  icon: EventIconType;
  description?: string;
}

export interface DressSwatch {
  name: string;
  hex: string;
}

export interface GalleryItem {
  id: string;
  src: string;
  caption: string;
  year?: string;
}

export interface ThemeTokens {
  navy: string;
  indigo: string;
  champagne: string;
  antiqueGold: string;
  blush: string;
  coral: string;
  mint: string;
  ivory: string;
  ink: string;
}

export interface InviteImages {
  desktopBg: string;
  coverBg: string;
  introBg: string;
  portraitBg: string;
  familyBg: string;
  savedateBg: string;
  eventsBg: string;
  closingBg: string;
  vineRight: string;
  riyaCutout: string;
  heroBg: string;
  heroPortrait: string;
  giftClosed: string;
  giftOpening: string;
  giftBaseOpen: string;
  giftLid: string;
  giftLidPlain: string;
  ribbonLeft: string;
  ribbonRight: string;
  ribbonCutEnds: string;
  balloons25: string;
  balloonsCluster: string;
  cake: string;
  cakeUnlit: string;
  candle: string;
  paperTexture: string;
  floralArchBlush: string;
  floralVineBlush: string;
  floralCreamFrame: string;
  nightSky: string;
  ornateFrame: string;
}

export interface InviteConfig {
  eventType: EventType;
  celebrant: string;
  firstName: string;
  age?: number;
  editionLabel: string;
  tagline: string;
  hosts: string;
  parents: string;
  date: string; // YYYY-MM-DD
  weekday: string;
  timeLabel: string;
  venueShort: string;
  venueFull: string;
  events: TimelineEvent[];
  dressCode: string;
  dressSwatches: DressSwatch[];
  quote: string;
  hostPhone: string;
  mapsUrl: string;
  musicFile: string;
  gallery: GalleryItem[];
  theme: ThemeTokens;
  images: InviteImages;
  lidOffset: { x: number; y: number };
  rimY: number;
  lidSeamY: number;
  balloonsStart: { x: number; y: number };
  flameOffset: { x: number; y: number };
  rsvpDeadline: string;
}

export const inviteConfig: InviteConfig = {
  eventType: 'birthday',
  celebrant: 'Riya Sharma',
  firstName: 'Riya',
  age: 25,
  editionLabel: '25th Birthday Celebration',
  tagline: "Let's make it a night to remember",
  hosts: 'The Sharma Family',
  parents: 'Mr. Rajesh & Mrs. Sunita Sharma',
  date: '2027-03-20',
  weekday: 'Saturday',
  timeLabel: '7:00 PM Onwards',
  venueShort: 'The Sky Terrace, Pune',
  venueFull: 'The Sky Terrace, Koregaon Park, Pune',
  events: [
    {
      title: 'Welcome & Mocktails',
      time: '7:00 PM',
      venue: 'The Sky Terrace, Koregaon Park, Pune',
      icon: 'glass',
      description: 'Signature mocktails, golden-hour mingling & acoustic melodies.',
    },
    {
      title: 'Cake Cutting',
      time: '8:00 PM',
      venue: 'The Sky Terrace, Koregaon Park, Pune',
      icon: 'cake',
      description: 'Make a wish under the stars as we celebrate 25 radiant years.',
    },
    {
      title: 'Dinner & Dance',
      time: '8:45 PM',
      venue: 'The Sky Terrace, Koregaon Park, Pune',
      icon: 'music',
      description: 'Curated dinner feast followed by DJ & late-night dancing.',
    },
  ],
  dressCode: 'Midnight Blue, Gold & Blush',
  dressSwatches: [
    { name: 'Midnight Blue', hex: '#15265E' },
    { name: 'Champagne Gold', hex: '#E8C872' },
    { name: 'Soft Blush', hex: '#F4C6C0' },
    { name: 'Warm Ivory', hex: '#FAF6EC' },
  ],
  quote: 'Another year older, another reason to celebrate.',
  hostPhone: '919876543210',
  mapsUrl: 'https://maps.google.com/?q=The+Sky+Terrace+Koregaon+Park+Pune',
  musicFile: '/audio/celebration.mp3',
  rsvpDeadline: 'March 10, 2027',
  gallery: [
    {
      id: 'g1',
      src: '/images/19_riya_blush_gown_tiara.jpg',
      caption: 'Where it all began',
      year: 'Chapter I',
    },
    {
      id: 'g2',
      src: '/images/20_riya_champagne_gown_tiara.jpg',
      caption: 'Sweet 16',
      year: 'Chapter II',
    },
    {
      id: 'g3',
      src: '/images/21_riya_navy_velvet_tiara.jpg',
      caption: 'Adventures',
      year: 'Chapter III',
    },
    {
      id: 'g4',
      src: '/images/22_friends_forever.jpg',
      caption: 'Friends forever',
      year: 'Chapter IV',
    },
    {
      id: 'g5',
      src: '/images/23_cheers_to_25.jpg',
      caption: 'Cheers to 25',
      year: 'Chapter V',
    },
  ],
  theme: {
    navy: '#15265E',
    indigo: '#1B2A5C',
    champagne: '#E8C872',
    antiqueGold: '#C9A24B',
    blush: '#F4C6C0',
    coral: '#F2A7A0',
    mint: '#CFE8E4',
    ivory: '#FAF6EC',
    ink: '#1A1F3A',
  },
  images: {
    desktopBg: '/images/desktop-bg.jpg',
    coverBg: '/images/cover-bg.jpg',
    introBg: '/images/intro-bg.jpg',
    portraitBg: '/images/portrait-bg.jpg',
    familyBg: '/images/family-bg.jpg',
    savedateBg: '/images/savedate-bg.jpg',
    eventsBg: '/images/events-bg.jpg',
    closingBg: '/images/closing-bg.jpg',
    vineRight: '/images/vine-right.png',
    riyaCutout: '/images/riya-cutout.png',
    heroBg: '/images/07_navy_arch_moon_floral_frame.jpg',
    heroPortrait: '/images/21_riya_navy_velvet_tiara.jpg',
    giftClosed: '/images/giftbox-closed.png',
    giftOpening: '/images/giftbox-opening.png',
    giftBaseOpen: '/images/giftbox-base-open.png',
    giftLid: '/images/giftbox-lid.png',
    giftLidPlain: '/images/giftbox-lid-plain.png',
    ribbonLeft: '/images/ribbon-left.png',
    ribbonRight: '/images/ribbon-right.png',
    ribbonCutEnds: '/images/ribbon-cut-ends.png',
    balloons25: '/images/balloons-25.png',
    balloonsCluster: '/images/balloons.png',
    cake: '/images/cake.png',
    cakeUnlit: '/images/cake-unlit.png',
    candle: '/images/candle.png',
    paperTexture: '/images/17_ivory_textured_paper_bg.jpg',
    floralArchBlush: '/images/09_blush_gold_arch_floral_frame.jpg',
    floralVineBlush: '/images/14_blush_floral_vine_side_borders.jpg',
    floralCreamFrame: '/images/11_cream_watercolor_floral_balloons_frame.jpg',
    nightSky: '/images/12_night_sky_stars_glow_landscape.jpg',
    ornateFrame: '/images/01_navy_gold_ornate_frame_landscape.jpg',
  },
  lidOffset: { x: 0, y: 0 },
  rimY: 45,
  lidSeamY: 58,
  balloonsStart: { x: 0, y: 70 },
  flameOffset: { x: 0, y: 0 },
};
