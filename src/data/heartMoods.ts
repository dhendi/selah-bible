export type HeartMoodTone = 'positive' | 'support';

export interface HeartMoodPreset {
  id: string;
  label: string;
  tone: HeartMoodTone;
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
    id: 'grateful',
    label: 'Grateful',
    tone: 'positive',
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
    id: 'joyful',
    label: 'Joyful',
    tone: 'positive',
    subtitle: 'Celebrating God’s goodness and gladness today',
    verseRef: 'Philippians 4:4',
    chapterId: 'PHP-4',
    verseNumber: 4,
    verseText: 'Rejoice in the Lord always! Again I will say, “Rejoice!”',
    lessonId: 'lesson-worship',
    storyId: 'story-wedding-cana',
    guidedPrayer:
      'Lord Jesus, thank You for bringing abundance and gladness even into ordinary feasts. Let this joy overflow in kindness toward everyone I meet today.',
  },
  {
    id: 'peaceful',
    label: 'Peaceful',
    tone: 'positive',
    subtitle: 'Resting anchored in the stillness of Christ',
    verseRef: 'John 14:27',
    chapterId: 'JHN-14',
    verseNumber: 27,
    verseText:
      'Peace I leave with you. My peace I give to you; not as the world gives, I give to you. Don’t let your heart be troubled, neither let it be fearful.',
    lessonId: 'lesson-peace',
    storyId: 'story-calms-storm',
    guidedPrayer:
      'Prince of Peace, thank You for this calm hour. Teach me to carry Your unhurried steadiness into the rest of my day and into someone else’s storm.',
  },
  {
    id: 'hopeful',
    label: 'Hopeful',
    tone: 'positive',
    subtitle: 'Looking forward with quiet confidence in God’s promises',
    verseRef: 'Romans 15:13',
    chapterId: 'ROM-15',
    verseNumber: 13,
    verseText:
      'Now may the God of hope fill you with all joy and peace in believing, that you may abound in hope, in the power of the Holy Spirit.',
    lessonId: 'lesson-hope',
    storyId: 'story-road-emmaus',
    guidedPrayer:
      'God of hope, You walked beside discouraged travelers until their hearts burned with faith again. Fill my horizon today with Your faithful promises.',
  },
  {
    id: 'courageous',
    label: 'Courageous',
    tone: 'positive',
    subtitle: 'Stepping forward with boldness because God goes with you',
    verseRef: 'Joshua 1:9',
    chapterId: 'JOS-1',
    verseNumber: 9,
    verseText:
      'Haven’t I commanded you? Be strong and courageous. Don’t be afraid. Don’t be dismayed, for Yahweh your God is with you wherever you go.',
    lessonId: 'lesson-courage',
    storyId: 'story-david-goliath',
    guidedPrayer:
      'Almighty Lord, thank You for steady courage that relies on Your presence rather than my own strength. Help me do what is right today without fear.',
  },
  {
    id: 'loving',
    label: 'Ready to Love',
    tone: 'positive',
    subtitle: 'Sharing grace, patience, and open-handed generosity',
    verseRef: '1 Corinthians 13:4, 7',
    chapterId: '1CO-13',
    verseNumber: 4,
    verseText:
      'Love is patient and is kind. Love doesn’t envy. Love doesn’t brag, is not proud… bears all things, believes all things, hopes all things, and endures all things.',
    lessonId: 'lesson-love',
    storyId: 'story-good-samaritan',
    guidedPrayer:
      'Loving Father, show me who needs encouragement, forgiveness, or practical help today, and love them faithfully through my words and hands.',
  },
  {
    id: 'anxious',
    label: 'Anxious',
    tone: 'support',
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
    tone: 'support',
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
    id: 'hurting',
    label: 'Hurting',
    tone: 'support',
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
    label: 'Frustrated',
    tone: 'support',
    subtitle: 'Cooling sharp frustration before it turns bitter',
    verseRef: 'Ephesians 4:26, 32',
    chapterId: 'EPH-4',
    verseNumber: 26,
    verseText:
      'Be angry, and don’t sin. Don’t let the sun go down on your wrath… Be kind to one another, tender hearted, forgiving each other, just as God also in Christ forgave you.',
    lessonId: 'lesson-anger',
    storyId: 'story-unforgiving-servant',
    guidedPrayer:
      'Lord, You know what sparked this frustration in me. Cool my tongue before I wound someone, give me clear fairness without bitterness, and soften my heart with Your mercy.',
  },
  {
    id: 'doubting',
    label: 'Doubting',
    tone: 'support',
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
    id: 'wisdom',
    label: 'Need Wisdom',
    tone: 'support',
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
