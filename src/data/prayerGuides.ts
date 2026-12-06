export interface BreathPrayerCue {
  id: string;
  inhale: string;
  exhale: string;
  ref: string;
}

export interface GuidedPrayerTemplate {
  id: string;
  title: string;
  timing: string;
  anchorRef: string;
  chapterId: string;
  verseNumber: number;
  steps: Array<{ heading: string; line: string }>;
}

export const BREATH_PRAYER_CUES: BreathPrayerCue[] = [
  {
    id: 'shepherd',
    inhale: 'The Lord is my shepherd',
    exhale: 'I have everything I need today',
    ref: 'Psalm 23:1',
  },
  {
    id: 'peace',
    inhale: 'Prince of Peace, draw near',
    exhale: 'Guard my heart and mind in You',
    ref: 'Philippians 4:7',
  },
  {
    id: 'mercy',
    inhale: 'Have mercy on me, Lord Jesus',
    exhale: 'Thank You for unfailing grace',
    ref: 'Luke 18:13',
  },
  {
    id: 'burden',
    inhale: 'I place this weight in Your hands',
    exhale: 'Receive Your gentle rest',
    ref: 'Matthew 11:28',
  },
  {
    id: 'still',
    inhale: 'Be still, my racing soul',
    exhale: 'You are God, and You are here',
    ref: 'Psalm 46:10',
  },
];

export const GUIDED_PRAYER_TEMPLATES: GuidedPrayerTemplate[] = [
  {
    id: 'acts',
    title: 'ACTS Balanced Daily Prayer',
    timing: '3–5 min · Any time',
    anchorRef: 'Psalm 100 / Philippians 4',
    chapterId: 'PSA-100',
    verseNumber: 1,
    steps: [
      {
        heading: 'Adoration',
        line: 'Father, I adore You for who You are—faithful, merciful, unhurried, and wise beyond what I can see.',
      },
      {
        heading: 'Confession',
        line: 'Forgive where I chased hurry, pride, or anxious control instead of trusting Your gentle leading.',
      },
      {
        heading: 'Thanksgiving',
        line: 'Thank You for breath, loved ones, daily bread, and specific mercies You gave me this week.',
      },
      {
        heading: 'Supplication',
        line: 'I lift my family, work, health, and the neighbors on my heart today—meet every need according to Your grace.',
      },
    ],
  },
  {
    id: 'lords-prayer',
    title: 'The Lord’s Prayer, Slowly',
    timing: '3 min · Morning or Night',
    anchorRef: 'Matthew 6:9–13',
    chapterId: 'MAT-6',
    verseNumber: 9,
    steps: [
      {
        heading: 'Our Father in Heaven',
        line: 'You are not distant or harsh—You welcome me as a beloved child and hold authority over everything troubling me.',
      },
      {
        heading: 'Your Kingdom Come',
        line: 'Bring Your gentleness, honesty, and healing into my home, workplace, and relationships today.',
      },
      {
        heading: 'Give Us Today Our Daily Bread',
        line: 'Supply enough strength, patience, wisdom, and provision for just this day.',
      },
      {
        heading: 'Forgive Us & Lead Us',
        line: 'Cleanse my missteps, help me release debts others owe me, and guard my feet away from tempting shortcuts.',
      },
    ],
  },
  {
    id: 'bedtime',
    title: 'Bedtime Unloading Prayer',
    timing: '2 min · Before Sleep',
    anchorRef: 'Psalm 4:8',
    chapterId: 'PSA-4',
    verseNumber: 8,
    steps: [
      {
        heading: 'Release Today’s Unfinished List',
        line: 'Lord, You never sleep or grow tired. Take watch over every unfinished task and unspoken conversation while I rest.',
      },
      {
        heading: 'Receive Quiet Peace',
        line: 'Like Psalm 4:8 promises, let me lie down and sleep in peace—held safely in Your care through the night.',
      },
    ],
  },
  {
    id: 'family',
    title: 'Blessing Over Household & Loved Ones',
    timing: '2 min · Home & Kids',
    anchorRef: 'Numbers 6:24–26',
    chapterId: 'NUM-6',
    verseNumber: 24,
    steps: [
      {
        heading: 'Protection & Peace',
        line: 'Lord, bless and keep each person in my family today—guard their coming in and going out.',
      },
      {
        heading: 'Warmth & Kindness',
        line: 'Make Your face shine upon our kitchen and conversations; fill our home with quick forgiveness and gentle laughter.',
      },
    ],
  },
];
