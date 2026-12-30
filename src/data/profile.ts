import { ArtistProfile } from '../types/portfolio';

/**
 * Edit this file to replace placeholder name, bio, portrait, email, and social links.
 */
export const ARTIST_PROFILE: ArtistProfile = {
  name: 'Dave',
  role: 'YouTube Thumbnail Artist',
  tagline: 'High-contrast thumbnail packaging built to stop the scroll and win the click.',
  location: 'Based Worldwide · Available for Retainers',
  email: 'hello@dave.design',
  portraitUrl: '/src/assets/images/artist_portrait_bw_1798574415364.jpg',
  portraitAlt: 'Black and white studio portrait of Dave',
  bio: [
    "I'm a placeholder bio for a YouTube thumbnail designer obsessed with clarity, tension, and visual contrast. Every frame is engineered to communicate a video's promise in less than half a second on both mobile feeds and living-room screens.",
    'My signature style pairs dark textured backdrops with crisp cut-out subjects, bold white typography, and disciplined red accents—turning complex ideas into immediate "don\'t do this vs. do this" comparisons viewers instantly understand.',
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
  socials: [
    {
      label: 'X / Twitter',
      handle: '@davedesign',
      href: 'https://x.com/yourhandle',
    },
    {
      label: 'Instagram',
      handle: '@davedesign',
      href: 'https://instagram.com/yourhandle',
    },
    {
      label: 'YouTube',
      handle: '@davedesign',
      href: 'https://youtube.com/@yourhandle',
    },
    {
      label: 'Behance',
      handle: 'behance.net/dave',
      href: 'https://behance.net/yourhandle',
    },
  ],
};
