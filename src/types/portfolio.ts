export type ThumbnailCategory = 'Storytelling' | 'Fitness' | 'Creator';

export interface ThumbnailItem {
  id: string;
  title: string;
  channel: string;
  category: ThumbnailCategory;
  year: string;
  imageUrl: string;
  notes: string;
  featured?: boolean;
  isCustom?: boolean;
}

export interface SocialLink {
  label: string;
  handle: string;
  href: string;
}

export interface ApproachItem {
  number: string;
  title: string;
  description: string;
}

export interface StatItem {
  value: string;
  label: string;
}

export interface ArtistProfile {
  name: string;
  role: string;
  tagline: string;
  location: string;
  email: string;
  portraitUrl: string;
  portraitAlt: string;
  bio: string[];
  stats: StatItem[];
  approach: ApproachItem[];
  socials: SocialLink[];
}
