import { ArtistProfile } from '../types/portfolio';

/**
 * Edit this file to replace placeholder name, bio, portrait, and email.
 */
export const ARTIST_PROFILE: ArtistProfile = {
  name: 'Dave',
  role: 'YouTube Thumbnail Artist',
  tagline: 'High-contrast thumbnail packaging built to stop the scroll and win the click.',
  location: 'Based Worldwide · Available for Retainers',
  email: 'royalblaq5@gmail.com',
  portraitUrl: '/assets/aistudio/Untitled1_20260702213224_0dcd8267.jpg',
  portraitAlt: 'Illustrated paper bag avatar representing Dave',
  bio: [
    "I'm a YouTube thumbnail designer focused on high-contrast framing, clean hierarchy, and packaging ideas that hold up in a crowded feed. Most of the work goes into figuring out what makes someone stop scrolling before the video even starts.",
  ],
  stats: [
    { value: '16:9', label: 'Native YouTube framing' },
    { value: '24–48h', label: 'Typical turnaround' },
    { value: '100%', label: 'Custom composited artwork' },
  ],
  approach: [
    {
      number: '01.',
      title: 'Contrast Before Detail',
      description:
        'Deep textured shadows isolate the subject and typography so every thumbnail reads cleanly even at 160px wide.',
    },
    {
      number: '02.',
      title: 'One Immediate Story',
      description:
        'Split-screen comparisons create instant curiosity by placing the mistake and the breakthrough side by side.',
    },
    {
      number: '03.',
      title: 'Disciplined Red Accents',
      description:
        'Restraint makes impact. White headlines carry the hook while selective crimson highlights direct the viewer’s eye.',
    },
  ],
};
