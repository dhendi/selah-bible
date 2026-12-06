export interface HeartMoodPreset {
  id: string;
  label: string;
  subtitle: string;
  verseRef: string;
  chapterId: string;
  verseNumber: number;
  verseText: string;
  lessonId: string;
  storyId: string;
  guidedPrayer: string;
}

export const HEART_MOODS: HeartMoodPreset[] = [
  {
    id: 'anxious',
    label: 'Anxious',
    subtitle: 'Steady peace when tomorrow feels crowded',
    verseRef: 'Philippians 4:6–7',
    chapterId: 'PHP-4',
    verseNumber: 6,
    verseText:
      'In nothing be anxious, but in everything, by prayer and petition with thanksgiving, let your requests be made known to God. And the peace of God, which surpasses all understanding, will guard your hearts and your thoughts in Christ Jesus.',
    lessonId: 'lesson-peace',
    storyId: 'story-calms-storm',
    guidedPrayer:
      'Lord Jesus, You spoke peace to wind and waves. Quiet my racing thoughts right now, guard my heart with Your presence, and teach me to trust You with the next hour.',
  },
  {
    id: 'exhausted',
    label: 'Exhausted',
    subtitle: 'Gentle rest for spent bodies and minds',
    verseRef: 'Matthew 11:28–29',
    chapterId: 'MAT-11',
    verseNumber: 28,
    verseText:
      'Come to me, all you who labor and are heavily burdened, and I will give you rest. Take my yoke upon you, and learn from me, for I am gentle and humble in heart; and you will find rest for your souls.',
    lessonId: 'lesson-burnout-exhaustion',
    storyId: 'story-elijah-carmel',
    guidedPrayer:
      'Father, You met tired Elijah with sleep, warm bread, and stillness instead of shame. Help me lay down what I cannot carry tonight and rest deeply in Your strength.',
  },
  {
    id: 'grateful',
    label: 'Grateful',
    subtitle: 'Returning thanks to the Giver behind today’s gifts',
    verseRef: 'Psalm 103:1–2',
    chapterId: 'PSA-103',
    verseNumber: 1,
    verseText:
      'Praise Yahweh, my soul! All that is within me, praise his holy name! Praise Yahweh, my soul, and don’t forget all his benefits.',
    lessonId: 'lesson-gratitude-habit',
    storyId: 'story-ten-lepers',
    guidedPrayer:
      'Good Father, slow me down today so I turn back with wholehearted thanks like the grateful leper. Open my eyes to every quiet kindness You placed around me.',
  },
  {
    id: 'hurting',
    label: 'Hurting',
    subtitle: 'Honest shelter when grief or loss sits heavy',
    verseRef: 'Psalm 34:18',
    chapterId: 'PSA-34',
    verseNumber: 18,
    verseText:
      'Yahweh is near to those who have a broken heart, and saves those who have a crushed spirit.',
    lessonId: 'lesson-grief-lament',
    storyId: 'story-lazarus-raised',
    guidedPrayer:
      'Jesus, You wept beside Mary and Martha without rushing their tears. Sit near my ache today, catch every unspoken sigh, and anchor my sorrow in Your resurrection hope.',
  },
  {
    id: 'angry',
    label: 'Angry',
    subtitle: 'Cooling sharp frustration before it turns bitter',
    verseRef: 'Ephesians 4:26, 32',
    chapterId: 'EPH-4',
    verseNumber: 26,
    verseText:
      'Be angry, and don’t sin. Don’t let the sun go down on your wrath… Be kind to one another, tender hearted, forgiving each other, just as God also in Christ forgave you.',
    lessonId: 'lesson-anger',
    storyId: 'story-unforgiving-servant',
    guidedPrayer:
      'Lord, You know what sparked this anger in me. Cool my tongue before I wound someone, give me clear fairness without bitterness, and soften my heart with Your mercy.',
  },
  {
    id: 'doubting',
    label: 'Doubting',
    subtitle: 'Welcoming honest questions into Jesus’ patience',
    verseRef: 'Mark 9:24',
    chapterId: 'MRK-9',
    verseNumber: 24,
    verseText:
      'Immediately the father of the child cried out with tears, “I believe. Help my unbelief!”',
    lessonId: 'lesson-doubt',
    storyId: 'story-doubting-thomas',
    guidedPrayer:
      'Lord Jesus, You didn’t turn Thomas away when his heart needed to touch and see. Meet my honest questions patiently, strengthen weak faith, and show me Yourself anew.',
  },
  {
    id: 'lonely',
    label: 'Lonely',
    subtitle: 'Remembering you are seen, known, and never abandoned',
    verseRef: 'Isaiah 41:10',
    chapterId: 'ISA-41',
    verseNumber: 10,
    verseText:
      'Don’t you be afraid, for I am with you. Don’t be dismayed, for I am your God. I will strengthen you. Yes, I will help you. Yes, I will uphold you with the right hand of my righteousness.',
    lessonId: 'lesson-loneliness',
    storyId: 'story-ruth-naomi',
    guidedPrayer:
      'Loving God, when this room feels too quiet, remind my soul that You are closer than my next breath. Lead me toward faithful friendship and open my door to encourage another.',
  },
  {
    id: 'wisdom',
    label: 'Need Wisdom',
    subtitle: 'Clarity before your next hard conversation or choice',
    verseRef: 'James 1:5',
    chapterId: 'JAS-1',
    verseNumber: 5,
    verseText:
      'But if any of you lacks wisdom, let him ask of God, who gives to all liberally and without reproach; and it will be given to him.',
    lessonId: 'lesson-decisions',
    storyId: 'story-solomon-wisdom',
    guidedPrayer:
      'Wise Counselor, I don’t see every angle ahead—You do. Quiet anxious second-guessing, give me clean integrity and calm discernment, and light the very next step.',
  },
];
