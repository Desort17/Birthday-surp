import { GalleryImage, BentoItem, MemoryOrbitNode, TimelineEvent, GiftItem, SongTrack } from '../types';

// Using high quality Unsplash aesthetic pictures for Pinterest style gallery
export const GALLERY_IMAGES: GalleryImage[] = [
  {
    id: 'g1',
    url: 'https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&w=1200&q=80',
    title: 'Blushing Peonies for Antje',
    caption: 'Soft pink petals as gentle and radiant as your beautiful smile.',
    category: 'flowers',
    likes: 342,
    tags: ['Peonies', 'Pink Roses', 'Floral Dream']
  },
  {
    id: 'g2',
    url: 'https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&w=1200&q=80',
    title: 'Candlelight Whispers',
    caption: 'An intimate evening lost in conversation under warm golden light.',
    category: 'romantic',
    likes: 512,
    tags: ['Candlelight', 'Romance', 'Dinner']
  },
  {
    id: 'g3',
    url: 'https://images.unsplash.com/photo-1535141192574-5d4897c13136?auto=format&fit=crop&w=1200&q=80',
    title: 'Birthday Cake & Sparkles',
    caption: 'Wishing upon a starlit flame for another year of magic together.',
    category: 'birthday',
    likes: 829,
    tags: ['Birthday Cake', 'Candles', 'Celebration']
  },
  {
    id: 'g4',
    url: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=1200&q=80',
    title: 'Golden Sunset Tulips',
    caption: 'The way warmth touches the world when you enter a room.',
    category: 'flowers',
    likes: 419,
    tags: ['Tulips', 'Golden Hour', 'Flowers']
  },
  {
    id: 'g5',
    url: 'https://images.unsplash.com/photo-1518895949257-7621c3c786d7?auto=format&fit=crop&w=1200&q=80',
    title: 'Polaroid Memories of Us',
    caption: 'Every snapshot captured with you becomes my favorite treasure.',
    category: 'aesthetic',
    likes: 671,
    tags: ['Polaroid', 'Cozy Moments', 'Vintage']
  },
  {
    id: 'g6',
    url: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1200&q=80',
    title: 'Hand in Hand Walk',
    caption: 'Walking through life beside you is my greatest joy.',
    category: 'romantic',
    likes: 924,
    tags: ['Love', 'Sunset Walk', 'Together']
  },
  {
    id: 'g7',
    url: 'https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=1200&q=80',
    title: 'Festive Birthday Lights',
    caption: 'Fairytale sparkles brightening up Antje\'s special day.',
    category: 'birthday',
    likes: 480,
    tags: ['Fairylights', 'Magic', 'Party']
  },
  {
    id: 'g8',
    url: 'https://images.unsplash.com/photo-1522383225653-ed111181a951?auto=format&fit=crop&w=1200&q=80',
    title: 'Cherry Blossom Bliss',
    caption: 'Pure bloom, timeless elegance, and effortless grace.',
    category: 'flowers',
    likes: 730,
    tags: ['Cherry Blossom', 'Spring', 'Soft']
  },
  {
    id: 'g9',
    url: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1200&q=80',
    title: 'Laughing Together',
    caption: 'Your laugh is the sweetest melody I have ever heard.',
    category: 'aesthetic',
    likes: 890,
    tags: ['Laughter', 'Joy', 'Pure Magic']
  }
];

export const BENTO_ITEMS: BentoItem[] = [
  {
    id: 'b1',
    title: 'Your Radiant Smile',
    subtitle: 'Brightens Every Room',
    description: 'Antje, your smile lightens up the darkest day instantly. It carries a genuine warmth that makes everyone feel cherished.',
    iconName: 'Sparkles',
    gradient: 'from-pink-500/20 via-rose-500/10 to-transparent',
    colSpan: 'md:col-span-2',
    quote: '"Her smile is the sunshine I count on every single morning."'
  },
  {
    id: 'b2',
    title: 'Pure Compassion',
    subtitle: 'A Heart of Gold',
    description: 'You care deeply for those around you with unmatched patience and tenderness.',
    iconName: 'HeartHandshake',
    gradient: 'from-amber-500/20 via-rose-500/10 to-transparent',
    quote: '"Gentle in spirit, fierce in love."'
  },
  {
    id: 'b3',
    title: 'Witty & Inspiring Mind',
    subtitle: 'Brilliant Conversations',
    description: 'Your sharp humor, curious mind, and deep insights make every conversation an absolute delight.',
    iconName: 'Brain',
    gradient: 'from-purple-500/20 via-pink-500/10 to-transparent',
    quote: '"Intelligence wrapped in humor and grace."'
  },
  {
    id: 'b4',
    title: 'Unforgettable Adventures',
    subtitle: 'Making Every Moment Count',
    description: 'Whether we are strolling under golden streetlamps or trying new coffee spots, life with you is an everlasting fairytale.',
    iconName: 'Compass',
    gradient: 'from-indigo-500/20 via-rose-500/10 to-transparent',
    colSpan: 'md:col-span-2',
    quote: '"With Antje, even a simple tea break feels like a grand journey."'
  },
  {
    id: 'b5',
    title: 'Elegance & Style',
    subtitle: 'Effortless Grace',
    description: 'You carry yourself with a natural charm and poetic beauty that leaves me breathless.',
    iconName: 'Crown',
    gradient: 'from-rose-500/20 via-purple-500/10 to-transparent',
    quote: '"Grace in every step she takes."'
  }
];

export const COSMIC_ORBITS: MemoryOrbitNode[] = [
  {
    id: 'o1',
    title: 'The First Hello',
    date: 'A Golden Moment',
    description: 'The exact moment our paths crossed and the universe shifted into color.',
    imageUrl: 'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=600&q=80',
    orbitRadius: 130,
    orbitSpeed: 25,
    color: '#f43f5e',
    location: 'Where Magic Began'
  },
  {
    id: 'o2',
    title: 'Midnight Stargazing',
    date: 'Under the Constellations',
    description: 'Tracing stars while whispering our deepest secrets into the cool night air.',
    imageUrl: 'https://images.unsplash.com/photo-1506703719100-a0f3a48c0f86?auto=format&fit=crop&w=600&q=80',
    orbitRadius: 210,
    orbitSpeed: 35,
    color: '#fb7185',
    location: 'Quiet Hilltop'
  },
  {
    id: 'o3',
    title: 'Unstoppable Laughter',
    date: 'An Afternoon of Pure Joy',
    description: 'Laughing until our stomachs hurt over inside jokes only the two of us understand.',
    imageUrl: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=600&q=80',
    orbitRadius: 290,
    orbitSpeed: 45,
    color: '#e879f9',
    location: 'Our Cozy Haven'
  },
  {
    id: 'o4',
    title: 'The Golden Getaway',
    date: 'Seaside Memories',
    description: 'Watching waves collapse on the shore with warm breeze in your hair.',
    imageUrl: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80',
    orbitRadius: 370,
    orbitSpeed: 55,
    color: '#fb923c',
    location: 'Ocean Shore'
  }
];

export const TIMELINE_EVENTS: TimelineEvent[] = [
  {
    id: 't1',
    year: '2023',
    date: 'Autumn Spark',
    title: 'The First Spark of Connection',
    description: 'A quiet chat that turned into hours of endless talking. I realized right then that Antje was someone truly special.',
    imageUrl: 'https://images.unsplash.com/photo-1509114397022-ed747cca3f65?auto=format&fit=crop&w=800&q=80',
    quote: '"Some people enter your life and instantly make it feel like home."'
  },
  {
    id: 't2',
    year: '2024',
    date: 'Winter Warmth',
    title: 'Cozy Coffee & Long Strolls',
    description: 'Walking under twinkling streetlights with hot cocoa in hand, sharing dreams and endless giggles.',
    imageUrl: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=800&q=80',
    quote: '"Warmth is not a season; it is holding your hand in the cold."'
  },
  {
    id: 't3',
    year: '2025',
    date: 'Spring Blossom',
    title: 'Adventures Across New Horizons',
    description: 'Exploring scenic trails, discovering hidden viewpoints, and creating memories engraved forever.',
    imageUrl: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=800&q=80',
    quote: '"The world is vast, but my favorite destination is always wherever you are."'
  },
  {
    id: 't4',
    year: '2026',
    date: 'Today',
    title: 'Celebrating Antje’s Birthday!',
    description: 'Honoring the incredible soul you are. Wishing you limitless happiness, love, health, and fulfillment!',
    imageUrl: 'https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=800&q=80',
    quote: '"May your birthday be as enchanting and wonderful as your heart."'
  }
];

export const GIFTS_LIST: GiftItem[] = [
  {
    id: 'g1',
    title: 'Gift #1: Romantic Escape Voucher',
    subtitle: 'A Weekend Designed Just for You',
    ribbonColor: '#f43f5e',
    boxGradient: 'from-rose-500/30 to-pink-600/20',
    surpriseType: 'voucher',
    surpriseTitle: '🎟️ VIP Romantic Weekend Getaway',
    surpriseContent: 'This voucher entitles Antje to a fully planned romantic weekend trip! Includes luxury stay, cozy breakfast in bed, candlelit dinner, and endless sunset walks.',
    code: 'ANTJE-LOVE-2026-VIP'
  },
  {
    id: 'g2',
    title: 'Gift #2: Playlist of Our Heartbeats',
    subtitle: 'Songs That Remind Me of You',
    ribbonColor: '#ec4899',
    boxGradient: 'from-purple-500/30 to-pink-500/20',
    surpriseType: 'playlist',
    surpriseTitle: '🎵 Customized Love Serenade Playlist',
    surpriseContent: 'A hand-curated collection of gentle acoustic melodies, classic piano harmonies, and romantic ballads dedicated exclusively to Antje.',
    code: 'PLAYLIST-ANTJE-BEATS'
  },
  {
    id: 'g3',
    title: 'Gift #3: Lifetime Unlimited Hugs & Kisses',
    subtitle: 'Non-Expiring Love Coupon',
    ribbonColor: '#fb7185',
    boxGradient: 'from-amber-500/30 to-rose-500/20',
    surpriseType: 'voucher',
    surpriseTitle: '💖 Eternal Warmth Coupon',
    surpriseContent: 'Redeemable anytime, anywhere! Good for endless tight hugs, forehead kisses, back rubs, and listening ears whenever you need them.',
    code: 'ANTJE-HUGS-FOREVER'
  },
  {
    id: 'g4',
    title: 'Gift #4: Special Birthday Secret Wish',
    subtitle: 'Your Wish Is My Command',
    ribbonColor: '#a855f7',
    boxGradient: 'from-indigo-500/30 to-purple-600/20',
    surpriseType: 'experience',
    surpriseTitle: '✨ The Golden Wish Grant',
    surpriseContent: 'Whatever birthday dream or special request you make today—big or small—I promise to bring it to life with all my heart!',
    code: 'WISH-GRANTED-2026'
  }
];

export const SONG_PRESETS: SongTrack[] = [
  {
    id: 's1',
    title: 'For Antje (Romantic Serenade)',
    artist: 'Acoustic Piano & Strings',
    album: 'Birthday Love Edition',
    coverUrl: '/src/assets/images/antje_vinyl_cover_1786523421957.jpg',
    synthPreset: 'romantic_piano'
  },
  {
    id: 's2',
    title: 'Starlit Waltz with Antje',
    artist: 'Gentle Violin & Piano',
    album: 'Midnight Dreams',
    coverUrl: 'https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&w=400&q=80',
    synthPreset: 'acoustic_love'
  },
  {
    id: 's3',
    title: 'Sweet Peony Whispers',
    artist: 'Soft Ambient Lullaby',
    album: 'Forever Mine',
    coverUrl: 'https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&w=400&q=80',
    synthPreset: 'dream_ambient'
  }
];

export const LOVE_LETTER_ANTJE = {
  recipient: 'Antje',
  date: 'Today & Forever',
  salutation: 'My Dearest Antje,',
  bodyParagraphs: [
    'On this beautiful day, the world was blessed with someone extraordinary. Happy Birthday, my love! Words often feel too small to express how much joy, light, and comfort you bring into my life every single day.',
    'From the way your eyes crinkle when you laugh, to the kindness you extend to everyone around you, you possess a rare and breathtaking grace. Being by your side makes every ordinary day feel like a magical celebration.',
    'I built this digital sanctuary for you as a small glimpse into how deeply you are loved. May this year bring you boundless happiness, thrilling adventures, peace in your heart, and all the sweet dreams you so richly deserve.',
    'Thank you for being my anchor, my favorite laughter, and my truest home.'
  ],
  closing: 'Forever and always yours,',
  signature: 'With all my love & devotion ❤️'
};
