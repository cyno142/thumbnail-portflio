import { ThumbnailItem } from '../types/portfolio';

/**
 * To add a new thumbnail in code, paste a new object at the top of this array:
 *
 * {
 *   id: 'unique-slug',
 *   title: 'Your Thumbnail Title',
 *   channel: 'Client Channel Name',
 *   category: 'Storytelling', // 'Storytelling' | 'History' | 'Fitness'
 *   year: '2026',
 *   imageUrl: '/path-to-your-image.jpg',
 *   notes: 'Short sentence on the visual hook and lighting approach.',
 * }
 */
export const DEFAULT_THUMBNAILS: ThumbnailItem[] = [
  {
    id: 'why-stretching-fails-after-60',
    title: 'Why Stretching Fails After 60',
    channel: 'HT Physio',
    category: 'Fitness',
    year: '2026',
    imageUrl: '/assets/aistudio/Gemini_Generated_Image_9a6af0ce3986feca_930d52bd.jpeg',
    notes:
      'Clean angled divider on dark charcoal texture contrasting a red strike-through on static stretching against bold white "DO THIS" copy with a red underline and weighted step-up.',
    featured: true,
  },
  {
    id: 'morning-star-why-lucifer-fell',
    title: 'The Reason Heaven Cast Out Its Brightest Angel (MORNING STAR)',
    channel: 'Documentary Channel',
    category: 'Storytelling',
    year: '2026',
    imageUrl: '/assets/aistudio/1798639048191_f072ac3c.jpg',
    notes:
      'Stark black-and-white editorial poster composition featuring a falling angel engraving layered over an inverted diagonal band and oversized "FALL" display typography.',
  },
  {
    id: 'why-fire-keepers-are-never-allowed-to-see',
    title: 'Why Fire Keepers Are Never Allowed to See',
    channel: 'Lore Channel',
    category: 'Storytelling',
    year: '2026',
    imageUrl: '/assets/aistudio/1798630935466_4325b353.jpg',
    notes:
      'High-contrast black backdrop framing oversized white "BLIND" typography behind the Fire Keeper illustration, lit warmly by a central flame rising from her palms.',
  },
  {
    id: 'why-do-humans-chase-impossible-dreams',
    title: 'Why Do Humans Chase Impossible Dreams?',
    channel: 'Video Essay Channel',
    category: 'Storytelling',
    year: '2026',
    imageUrl: '/assets/aistudio/1000408139.jpg_4ca944e0_20a92a93.jpg',
    notes:
      'Clean off-white editorial frame combining blurred crimson "WHY" display lettering, sharp letterform negative-space cutouts, and a forward-reaching portrait.',
  },
  {
    id: 'how-one-man-conquered-the-world',
    title: 'How one man conquered the world.',
    channel: 'History Channel',
    category: 'History',
    year: '2026',
    imageUrl: '/assets/aistudio/1798736196251_ef57398b.jpg',
    notes:
      'Textured off-white paper backdrop featuring bold crimson "GENGHIS KHAN" display lettering behind a detailed mounted warrior and falcon illustration.',
  },
  {
    id: 'the-psychology-of-someone-who-wont-quit',
    title: "The Psychology of Someone Who Won't Quit",
    channel: 'Documentary Channel',
    category: 'Storytelling',
    year: '2026',
    imageUrl: '/assets/aistudio/1798736196274_08e25048.jpg',
    notes:
      'Dramatic black framing with massive 3D perspective "UNBROKEN" typography and a dynamic high-kick character illustration breaking across the foreground.',
  },
];
