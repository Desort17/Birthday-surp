export interface GalleryImage {
  id: string;
  url: string;
  title: string;
  caption: string;
  category: 'flowers' | 'romantic' | 'birthday' | 'aesthetic';
  likes: number;
  tags: string[];
}

export interface BentoItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  iconName: string;
  gradient: string;
  colSpan?: string;
  detailStory?: string;
  quote?: string;
}

export interface MemoryOrbitNode {
  id: string;
  title: string;
  date: string;
  description: string;
  imageUrl: string;
  orbitRadius: number; // in px or percentage
  orbitSpeed: number; // in seconds per rotation
  color: string;
  location?: string;
}

export interface TimelineEvent {
  id: string;
  year: string;
  date: string;
  title: string;
  description: string;
  imageUrl: string;
  location?: string;
  quote?: string;
}

export interface GiftItem {
  id: string;
  title: string;
  subtitle: string;
  ribbonColor: string;
  boxGradient: string;
  surpriseType: 'voucher' | 'letter' | 'experience' | 'playlist';
  surpriseTitle: string;
  surpriseContent: string;
  surpriseImage?: string;
  code?: string;
}

export interface SongTrack {
  id: string;
  title: string;
  artist: string;
  album: string;
  coverUrl: string;
  audioUrl?: string; // Optional remote or blob URL
  synthPreset?: 'romantic_piano' | 'acoustic_love' | 'dream_ambient';
}
