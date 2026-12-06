import type { BibleStory } from '../types/bible';

/**
 * Staged parable awaiting image generation once API spend cap / quota resets.
 */
export const STAGED_PARABLE_STORIES: BibleStory[] = [
  {
    id: 'story-barren-fig-tree',
    slug: 'the-barren-fig-tree',
    title: 'The Barren Fig Tree',
    subtitle: 'Patience, Care, and a Second Chance',
    testament: 'NT',
    category: 'Parables of Jesus',
    primarySection: 'Parables',
    sections: ['Parables', 'Love & Kindness', 'Perseverance & Trials'],
    scriptureRange: 'Luke 13:6–9',
    readingTimeMinutes: 4,
    coverImageUrl: '/images/stories/fig-tree-1.webp',
    primaryChapterId: 'LUK-13',
    summary:
      'For three years a fig tree in a vineyard bears no fruit—until the patient gardener pleads for one more year to dig around its roots, nourish it, and give it every chance to flourish.',
    beats: [
      {
        id: 'fig-1',
        beatNumber: 1,
        title: 'Empty Branches Year After Year',
        narrative:
          'A landowner planted a fig tree in the middle of his sunny vineyard. Year after year he walked out hoping for sweet figs—yet for three straight years, not a single fig appeared.',
        imageUrl: '/images/stories/fig-tree-1.webp',
        imageAlt: 'A landowner standing disappointed beside a leafy green fig tree with bare branches among sunlit vineyard rows',
        scriptureRefs: [{ label: 'Luke 13:6–7', chapterId: 'LUK-13', verseNumber: 6 }],
      },
      {
        id: 'fig-2',
        beatNumber: 2,
        title: '“Cut It Down!”',
        narrative:
          'Tired of waiting, the owner told his gardener: “For three years now I’ve been coming to look for fruit on this fig tree and haven’t found any. Cut it down! Why should it use up the soil?”',
        imageUrl: '/images/stories/fig-tree-2.webp',
        imageAlt: 'The landowner pointing firmly at the barren fig tree while the gentle gardener listens with a wooden spade',
        scriptureRefs: [{ label: 'Luke 13:7', chapterId: 'LUK-13', verseNumber: 7 }],
      },
      {
        id: 'fig-3',
        beatNumber: 3,
        title: '“Leave It Alone for One More Year”',
        narrative:
          'The kind gardener pleaded gently for the tree: “Sir, leave it alone for one more year! Let me dig around it and fertilize it.”',
        imageUrl: '/images/stories/fig-tree-3.webp',
        imageAlt: 'The compassionate gardener placing a gentle hand on the fig tree trunk asking for one more season of patience',
        scriptureRefs: [{ label: 'Luke 13:8', chapterId: 'LUK-13', verseNumber: 8 }],
      },
      {
        id: 'fig-4',
        beatNumber: 4,
        title: 'Loosening Hard Soil & Pouring Water',
        narrative:
          'All season long, the gardener loosened the packed earth around the roots, cleared away stones, and nourished the soil with fresh compost and cool water.',
        imageUrl: '/images/stories/fig-tree-4.webp',
        imageAlt: 'The gardener kneeling cheerfully digging fresh dark soil and pouring water around the roots of the fig tree in morning sun',
        scriptureRefs: [{ label: 'Luke 13:8', chapterId: 'LUK-13', verseNumber: 8 }],
      },
      {
        id: 'fig-5',
        beatNumber: 5,
        title: '“If It Bears Fruit Next Year, Fine!”',
        narrative:
          '“If it bears fruit next year, fine!” the gardener smiled. God’s mercy gives us extra seasons of grace—not to stay barren, but to grow healthy roots and bear sweet fruit.',
        imageUrl: '/images/stories/fig-tree-5.webp',
        imageAlt: 'Tender green buds and small purple figs beginning to sprout along the sunlit branches of the nourished fig tree',
        scriptureRefs: [{ label: 'Luke 13:9', chapterId: 'LUK-13', verseNumber: 9 }],
      },
      {
        id: 'fig-6',
        beatNumber: 6,
        title: 'Flourishing Under Patient Grace',
        narrative:
          'Because the Gardener never gave up too soon, a tree once marked for the axe can become a tree full of life, shade, and fruit for others.',
        imageUrl: '/images/stories/fig-tree-6.webp',
        imageAlt: 'A thriving fig tree heavy with ripe purple figs glowing in warm golden afternoon light',
        scriptureRefs: [{ label: 'Luke 13:8–9', chapterId: 'LUK-13', verseNumber: 9 }],
      },
    ],
    lessonsLearned: [
      {
        title: 'Jesus is our patient Gardener',
        description:
          'When we feel unfruitful, Christ intercedes for us and tends the soil of our hearts.',
        anchorRef: { label: 'Luke 13:8', chapterId: 'LUK-13', verseNumber: 8 },
      },
      {
        title: 'Second chances are meant for growth',
        description:
          'God’s patience is an invitation to let His Word and Spirit nourish real fruit in our lives.',
        anchorRef: { label: 'Luke 13:8–9', chapterId: 'LUK-13', verseNumber: 9 },
      },
    ],
    reflectionPrompt:
      'Where has God been patient with you—and what “roots” in your heart need fresh watering from His Word today?',
  },
];
