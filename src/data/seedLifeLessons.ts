export interface LifeLessonVerse {
  label: string;
  chapterId: string;
  verseNumber: number;
  quote: string;
}

export interface LifeLessonPoint {
  title: string;
  body: string;
}

export interface LifeLesson {
  id: string;
  topic: string;
  title: string;
  subtitle: string;
  readingTimeMinutes: number;
  imageUrl: string;
  summary: string;
  keyVerses: LifeLessonVerse[];
  principles: LifeLessonPoint[];
  reflectionPrompt: string;
}

export const SEED_LIFE_LESSONS: LifeLesson[] = [
  {
    id: 'lesson-love',
    topic: 'Love',
    title: 'Love That Goes First',
    subtitle: 'Patient, practical agape love in everyday life',
    readingTimeMinutes: 4,
    imageUrl: '/images/stories/good-samaritan-4.webp',
    summary:
      'Biblical love is not merely a warm feeling when people are easy to like—it is a steady choice to seek someone else’s good, modeled after Jesus.',
    keyVerses: [
      {
        label: '1 Corinthians 13:4–7',
        chapterId: '1CO-13',
        verseNumber: 4,
        quote: 'Love is patient and is kind; love doesn’t envy. Love doesn’t brag, is not proud…',
      },
      {
        label: '1 John 4:19',
        chapterId: '1JN-4',
        verseNumber: 19,
        quote: 'We love him, because he first loved us.',
      },
      {
        label: 'John 13:34–35',
        chapterId: 'JHN-13',
        verseNumber: 34,
        quote: 'A new commandment I give to you, that you love one another. Just as I have loved you…',
      },
    ],
    principles: [
      {
        title: 'Love begins with receiving God’s love',
        body: 'We cannot pour out patience and grace from an empty cup. Remembering that God loved us first frees us from demanding perfection from others.',
      },
      {
        title: 'Love shows up in small, unglamorous moments',
        body: 'Listening without interrupting, keeping a soft tone when tired, and noticing someone who feels left out are where 1 Corinthians 13 comes alive.',
      },
      {
        title: 'Love tells the truth gently',
        body: 'Real love never celebrates harm or stays silent out of fear; it speaks truth in kindness and seeks restoration rather than winning arguments.',
      },
    ],
    reflectionPrompt:
      'Who in your life needs patient, practical kindness from you today—without waiting for them to earn it first?',
  },
  {
    id: 'lesson-family',
    topic: 'Family',
    title: 'Building a Grace-Filled Home',
    subtitle: 'Marriage, parenting, and honoring every generation',
    readingTimeMinutes: 5,
    imageUrl: '/images/stories/ruth-4.webp',
    summary:
      'Strong families aren’t families without conflict—they are homes where humility, quick forgiveness, and loyal care outlast bad days.',
    keyVerses: [
      {
        label: 'Colossians 3:12–14',
        chapterId: 'COL-3',
        verseNumber: 13,
        quote: 'Bearing with one another, and forgiving each other… above all these things, walk in love, which is the bond of perfection.',
      },
      {
        label: 'Proverbs 22:6',
        chapterId: 'PRO-22',
        verseNumber: 6,
        quote: 'Train up a child in the way he should go, and when he is old he will not depart from it.',
      },
      {
        label: 'Ephesians 6:2–4',
        chapterId: 'EPH-6',
        verseNumber: 4,
        quote: 'Fathers, don’t provoke your children to wrath, but nurture them in the discipline and instruction of the Lord.',
      },
    ],
    principles: [
      {
        title: 'Out-serve each other at home',
        body: 'The hardest place to wear the “towel and basin” of Jesus is often our own kitchen. Small daily kindnesses protect a marriage and home far more than grand gestures.',
      },
      {
        title: 'Discipline with warmth, not anger',
        body: 'Scripture calls parents to guide children steadily without crushing their spirit—anchoring correction in reassurance and patience.',
      },
      {
        title: 'Honor aging parents and extended family',
        body: 'Like Ruth staying loyal to Naomi, godly family love remembers elders, makes room at the table, and carries burdens across generations.',
      },
    ],
    reflectionPrompt:
      'What is one habit—a shared meal, a shorter temper, or a quick “I’m sorry”—that would make your home feel gentler this week?',
  },
  {
    id: 'lesson-forgiveness',
    topic: 'Forgiveness',
    title: 'Forgiveness & Letting Go',
    subtitle: 'Releasing bitterness without pretending the hurt didn’t matter',
    readingTimeMinutes: 4,
    imageUrl: '/images/stories/prodigal-son-6.webp',
    summary:
      'Forgiveness does not mean excusing wrong or skipping wisdom—it means handing the debt to God so resentment stops poisoning your own soul.',
    keyVerses: [
      {
        label: 'Ephesians 4:31–32',
        chapterId: 'EPH-4',
        verseNumber: 32,
        quote: 'Be kind to one another, tenderhearted, forgiving each other, just as God also in Christ forgave you.',
      },
      {
        label: 'Matthew 18:21–22',
        chapterId: 'MAT-18',
        verseNumber: 22,
        quote: 'I don’t tell you until seven times, but, until seventy times seven.',
      },
      {
        label: 'Romans 12:18',
        chapterId: 'ROM-12',
        verseNumber: 18,
        quote: 'If it is possible, as much as it is up to you, be at peace with all men.',
      },
    ],
    principles: [
      {
        title: 'Forgiveness is a release, not amnesia',
        body: 'You are not saying “it didn’t hurt.” You are saying “I refuse to let this person rent space in my heart forever; God will be the just Judge.”',
      },
      {
        title: 'Forgiveness and trust are different things',
        body: 'Grace is given freely; deep trust is rebuilt over time through changed behavior and healthy boundaries.',
      },
      {
        title: 'Remember how much we’ve been forgiven',
        body: 'When we sit quietly at the cross, holding onto a grudge becomes harder than letting it go.',
      },
    ],
    reflectionPrompt:
      'Is there a name or memory you are still replaying in anger? Try praying a short prayer releasing that person into God’s hands.',
  },
  {
    id: 'lesson-peace',
    topic: 'Peace & Anxiety',
    title: 'Peace When Your Mind Won’t Quiet Down',
    subtitle: 'Trading anxious loops for God’s steady presence',
    readingTimeMinutes: 4,
    imageUrl: '/images/stories/walks-water-5.webp',
    summary:
      'Jesus never scolded people for feeling overwhelmed—He invited tired hearts to bring every worry into the open air of prayer and gratitude.',
    keyVerses: [
      {
        label: 'Philippians 4:6–7',
        chapterId: 'PHP-4',
        verseNumber: 6,
        quote: 'In nothing be anxious, but in everything, by prayer and petition with thanksgiving, let your requests be made known to God.',
      },
      {
        label: 'Matthew 6:34',
        chapterId: 'MAT-6',
        verseNumber: 34,
        quote: 'Therefore don’t be anxious for tomorrow, for tomorrow will be anxious for itself.',
      },
      {
        label: '1 Peter 5:7',
        chapterId: '1PE-5',
        verseNumber: 7,
        quote: 'Casting all your worries on him, because he cares for you.',
      },
    ],
    principles: [
      {
        title: 'Name the worry specifically to God',
        body: 'Vague dread grows in the dark. Turning “what if” into a specific spoken prayer brings light and clarity.',
      },
      {
        title: 'Anchor anxiety with thanksgiving',
        body: 'Paul pairs petition with thanksgiving because remembering past faithfulness reminds us we are not facing today alone.',
      },
      {
        title: 'Live inside today’s 24 hours',
        body: 'God supplies grace for today’s load—not next month’s hypothetical emergencies.',
      },
    ],
    reflectionPrompt:
      'Write or pray one specific worry you can hand over to God tonight, alongside one thing you are thankful for right now.',
  },
  {
    id: 'lesson-wisdom',
    topic: 'Wisdom & Speech',
    title: 'Gentle Words & Everyday Wisdom',
    subtitle: 'Slow to speak, quick to listen, steady in choices',
    readingTimeMinutes: 4,
    imageUrl: '/images/stories/solomon-wisdom-3.webp',
    summary:
      'Scripture treats words like sparks and steering rudders—small enough to overlook, powerful enough to bless or burn a whole relationship.',
    keyVerses: [
      {
        label: 'James 1:19',
        chapterId: 'JAS-1',
        verseNumber: 19,
        quote: 'Let every man be swift to hear, slow to speak, and slow to anger.',
      },
      {
        label: 'Proverbs 15:1',
        chapterId: 'PRO-15',
        verseNumber: 1,
        quote: 'A gentle answer turns away wrath, but a harsh word stirs up anger.',
      },
      {
        label: 'Proverbs 3:5–6',
        chapterId: 'PRO-3',
        verseNumber: 5,
        quote: 'Trust in Yahweh with all your heart, and don’t lean on your own understanding.',
      },
    ],
    principles: [
      {
        title: 'Pause for three seconds before replying',
        body: 'Most regrets are born in rushed reactions. A quiet breath makes room for wisdom to catch up with emotion.',
      },
      {
        title: 'Ask God freely when you lack wisdom',
        body: 'James 1:5 promises God gives wisdom generously without scolding us for needing help.',
      },
      {
        title: 'Use words to build up, not score points',
        body: 'Before sending a sharp message or speaking in frustration, ask: will this heal or only wound?',
      },
    ],
    reflectionPrompt:
      'Where could “slow to speak and quick to listen” change the tone of a conversation you’re having this week?',
  },
  {
    id: 'lesson-prayer',
    topic: 'Prayer',
    title: 'Prayer When Heaven Feels Quiet',
    subtitle: 'Honest conversation with a Father who listens',
    readingTimeMinutes: 4,
    imageUrl: '/images/stories/daniel-lions-1.webp',
    summary:
      'Prayer is not a performance of fancy religious words—it is bringing your real, unfiltered self to a Father who already knows and loves you.',
    keyVerses: [
      {
        label: 'Psalm 62:8',
        chapterId: 'PSA-62',
        verseNumber: 8,
        quote: 'Trust in him at all times, you people. Pour out your heart before him. God is a refuge for us.',
      },
      {
        label: 'Matthew 6:6',
        chapterId: 'MAT-6',
        verseNumber: 6,
        quote: 'But you, when you pray, enter into your inner room, and having shut your door, pray to your Father who is in secret…',
      },
      {
        label: 'Romans 8:26',
        chapterId: 'ROM-8',
        verseNumber: 26,
        quote: 'In the same way, the Spirit also helps our weaknesses, for we don’t know how to pray as we ought…',
      },
    ],
    principles: [
      {
        title: 'Honesty beats eloquence',
        body: 'The Psalms are full of tears, questions, and raw praise. God would rather hear three honest words from your heart than ten polished paragraphs.',
      },
      {
        title: 'Quiet rhythms sustain busy weeks',
        body: 'Even five unhurried minutes in the morning or evening—phone down, door shut—rewires your day around God’s peace.',
      },
      {
        title: 'When words run out, the Spirit prays',
        body: 'You don’t have to figure everything out to pray; sitting silently before God is itself an act of trust.',
      },
    ],
    reflectionPrompt:
      'If you set aside five quiet minutes today with no agenda, what is the most honest thing you’d tell God?',
  },
  {
    id: 'lesson-generosity',
    topic: 'Generosity & Contentment',
    title: 'Open Hands in a Hurried World',
    subtitle: 'Contentment, joyful giving, and freedom from comparison',
    readingTimeMinutes: 4,
    imageUrl: '/images/stories/feeding-5000-4.webp',
    summary:
      'In Jesus’ hands, five small loaves fed a multitude. God doesn’t ask for what you don’t have—He delights to multiply what you offer with a cheerful heart.',
    keyVerses: [
      {
        label: '2 Corinthians 9:7',
        chapterId: '2CO-9',
        verseNumber: 7,
        quote: 'Let each man give according as he has determined in his heart, not grudgingly, or under compulsion, for God loves a cheerful giver.',
      },
      {
        label: '1 Timothy 6:6',
        chapterId: '1TI-6',
        verseNumber: 6,
        quote: 'But godliness with contentment is great gain.',
      },
      {
        label: 'Matthew 6:21',
        chapterId: 'MAT-6',
        verseNumber: 21,
        quote: 'For where your treasure is, there your heart will be also.',
      },
    ],
    principles: [
      {
        title: 'Gratitude is the cure for comparison',
        body: 'Comparison always looks at what’s missing; gratitude notices the daily manna already on our table.',
      },
      {
        title: 'Generosity isn’t only money',
        body: 'Hospitality, a listening ear, sharing a meal, and encouraging someone’s gift are all ways of living open-handed.',
      },
      {
        title: 'Give cheerfully, not out of guilt',
        body: 'Small, consistent generosity practiced with joy shapes our hearts far more than reluctant obligation.',
      },
    ],
    reflectionPrompt:
      'What is one small way you can practice open-handed generosity—with time, a meal, or resources—this week?',
  },
  {
    id: 'lesson-hope',
    topic: 'Grief & Hope',
    title: 'When You Walk Through Grief',
    subtitle: 'Jesus wept at the tomb—and promised morning is coming',
    readingTimeMinutes: 5,
    imageUrl: '/images/stories/lazarus-4.webp',
    summary:
      'Biblical hope never tells grieving hearts to fake a smile. It sits beside us in the tears—and points steadily toward the God who wipes every tear away.',
    keyVerses: [
      {
        label: 'Psalm 34:18',
        chapterId: 'PSA-34',
        verseNumber: 18,
        quote: 'Yahweh is near to those who have a broken heart, and saves those who have a crushed spirit.',
      },
      {
        label: 'John 11:35',
        chapterId: 'JHN-11',
        verseNumber: 35,
        quote: 'Jesus wept.',
      },
      {
        label: 'Revelation 21:4',
        chapterId: 'REV-21',
        verseNumber: 4,
        quote: 'He will wipe away every tear from their eyes. Death will be no more; neither will there be mourning, nor crying, nor pain…',
      },
    ],
    principles: [
      {
        title: 'God draws nearest to broken hearts',
        body: 'You never have to tidy up your sorrow before coming to God. Shortest verse in Scripture: Jesus wept beside grieving friends.',
      },
      {
        title: 'Comfort received becomes comfort shared',
        body: '2 Corinthians 1 reminds us that the quiet grace God gives us in dark seasons equips us to sit gently with others later.',
      },
      {
        title: 'Good Friday is not the last word',
        body: 'Because the tomb is empty, death and parting do not get the final chapter.',
      },
    ],
    reflectionPrompt:
      'Who do you know walking through a quiet season of loss who might simply appreciate a gentle text or shared meal today?',
  },
];
