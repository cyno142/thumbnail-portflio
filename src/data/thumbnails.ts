import { ThumbnailItem } from '../types/portfolio';

/**
 * To add a new thumbnail in code, paste a new object at the top of this array:
 *
 * {
 *   id: 'unique-slug',
 *   title: 'Your Thumbnail Title',
 *   channel: 'Client Channel Name',
 *   category: 'Storytelling', // 'Storytelling' | 'Fitness' | 'Creator'
 *   year: '2026',
 *   imageUrl: '/path-to-your-image.jpg',
 *   notes: 'Short sentence on the visual hook and lighting approach.',
 * }
 */
export const DEFAULT_THUMBNAILS: ThumbnailItem[] = [
  {
    id: 'stretching-vs-do-this',
    title: 'Stretching vs. Do This',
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
    id: 'wrong-vs-right-form',
    title: 'Wrong vs. Right Form',
    channel: 'Fitness Channel Placeholder',
    category: 'Fitness',
    year: '2026',
    imageUrl: '/src/assets/images/thumb_split_fitness_1798574414571.jpg',
    notes:
      'Posture contrast set over textured gym walls using an illuminated red warning cross behind the mistake and clean overhead separation on the fix.',
  },
  {
    id: 'stop-doing-this-editing',
    title: 'Stop Doing This — Color Grading',
    channel: 'Creator Education Placeholder',
    category: 'Creator',
    year: '2025',
    imageUrl: '/src/assets/images/thumb_split_editing_1798574414906.jpg',
    notes:
      'Cut-out creator portrait anchored by a red rim flare beside a flat log vs. graded night street frame, topped with a punchy red highlight block.',
  },
  {
    id: 'zero-views-vs-one-million',
    title: '0 Views vs. 1M Views',
    channel: 'YouTube Strategy Placeholder',
    category: 'Creator',
    year: '2025',
    imageUrl: '/src/assets/images/thumb_split_money_1798574416169.jpg',
    notes:
      'Emotional before-and-after contrast using sharp white subject stroke, falling red trend arrows, and a calm studio portrait framed by upward momentum lines.',
  },
];
