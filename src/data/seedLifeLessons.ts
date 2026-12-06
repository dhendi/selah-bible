import { MORE_LIFE_LESSONS } from './moreLifeLessons';

export type LessonCategory =
  | 'Love & Relationships'
  | 'Family & Home'
  | 'Peace & Emotions'
  | 'Character & Wisdom'
  | 'Faith, Prayer & Rest'
  | 'Work, Money & Hard Seasons';

export const LESSON_CATEGORIES: Array<{ id: LessonCategory; tagline: string }> = [
  {
    id: 'Love & Relationships',
    tagline: 'Agape love, loyal friendship, healthy boundaries, and grace for difficult people',
  },
  {
    id: 'Family & Home',
    tagline: 'Marriage, parenting with patience, honoring elders, and healing family tension',
  },
  {
    id: 'Peace & Emotions',
    tagline: 'Freedom from anxiety, loneliness, anger, and shame in God’s presence',
  },
  {
    id: 'Character & Wisdom',
    tagline: 'Gentle words, humility, quiet integrity, and steady self-control',
  },
  {
    id: 'Faith, Prayer & Rest',
    tagline: 'Honest prayer, walking through doubt, Sabbath rest, and trusting God’s timing',
  },
  {
    id: 'Work, Money & Hard Seasons',
    tagline: 'Generosity, contentment, purpose in everyday work, and hope through grief',
  },
];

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
  category: LessonCategory;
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
  // 1. Love & Relationships (4)
  {
    id: 'lesson-love',
    category: 'Love & Relationships',
    topic: 'Love',
    title: 'Love That Goes First',
    subtitle: 'Patient, practical agape love in everyday life',
    readingTimeMinutes: 4,
    imageUrl: '/images/stories/good-samaritan-1.webp',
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
        body: 'Remembering that God loved us first frees us from demanding perfection from the people around us.',
      },
      {
        title: 'Love shows up in small moments',
        body: 'Listening without interrupting, keeping a soft tone when tired, and noticing someone who feels left out are where 1 Corinthians 13 comes alive.',
      },
      {
        title: 'Love tells the truth gently',
        body: 'Real love never celebrates harm; it speaks truth in kindness and seeks healing rather than winning arguments.',
      },
    ],
    reflectionPrompt:
      'Who in your life needs patient, practical kindness from you today—without waiting for them to earn it first?',
  },
  {
    id: 'lesson-friendship',
    category: 'Love & Relationships',
    topic: 'Friendship',
    title: 'Godly Friendship & Loyalty',
    subtitle: 'Friends who sharpen, stay, and point you back to God',
    readingTimeMinutes: 4,
    imageUrl: '/images/stories/emmaus-1.webp',
    summary:
      'Scripture celebrates deep, faithful friendship—like David and Jonathan—where two people carry each other’s burdens and tell the truth in love.',
    keyVerses: [
      {
        label: 'Proverbs 17:17',
        chapterId: 'PRO-17',
        verseNumber: 17,
        quote: 'A friend loves at all times; and a brother is born for adversity.',
      },
      {
        label: 'Proverbs 27:17',
        chapterId: 'PRO-27',
        verseNumber: 17,
        quote: 'Iron sharpens iron; so a man sharpens his friend’s countenance.',
      },
      {
        label: 'Ecclesiastes 4:9–10',
        chapterId: 'ECC-4',
        verseNumber: 9,
        quote: 'Two are better than one… For if they fall, the one will lift up his fellow.',
      },
    ],
    principles: [
      {
        title: 'Show up when life isn’t celebratory',
        body: 'Anyone can celebrate a promotion; godly friends sit with you on ordinary Tuesdays and hard seasons.',
      },
      {
        title: 'Welcome honest sharpening',
        body: 'A true friend loves you enough to gently warn you when you’re drifting—not just tell you what you want to hear.',
      },
      {
        title: 'Be the friend you wish you had',
        body: 'Instead of waiting to be invited, send the check-in text, host a simple meal, and pray for your friends by name.',
      },
    ],
    reflectionPrompt:
      'Which friend could use an encouraging message or honest prayer from you today?',
  },
  {
    id: 'lesson-difficult-people',
    category: 'Love & Relationships',
    topic: 'Boundaries & Grace',
    title: 'Loving Difficult People Wisely',
    subtitle: 'Showing Christlike grace while keeping healthy boundaries',
    readingTimeMinutes: 5,
    imageUrl: '/images/stories/sermon-mount-1.webp',
    summary:
      'Jesus calls us to love even those who frustrate or wound us—yet He Himself stepped away from toxic crowds and spoke clear truth when needed.',
    keyVerses: [
      {
        label: 'Romans 12:18',
        chapterId: 'ROM-12',
        verseNumber: 18,
        quote: 'If it is possible, as much as it is up to you, be at peace with all men.',
      },
      {
        label: 'Matthew 5:44',
        chapterId: 'MAT-5',
        verseNumber: 44,
        quote: 'Love your enemies, bless those who curse you, do good to those who hate you…',
      },
      {
        label: 'Proverbs 4:23',
        chapterId: 'PRO-4',
        verseNumber: 23,
        quote: 'Keep your heart with all diligence, for out of it is the wellspring of life.',
      },
    ],
    principles: [
      {
        title: 'Peace isn’t always mutual—and God knows',
        body: 'Notice Paul’s realism: “as much as it is up to you.” You are responsible for your integrity, not for controlling someone else’s reaction.',
      },
      {
        title: 'Praying for someone softens your heart',
        body: 'It is hard to stay consumed with bitterness toward someone you regularly bring before God in prayer.',
      },
      {
        title: 'Boundaries protect love from turning into resentment',
        body: 'Saying a calm “no” to mistreatment allows you to keep loving someone without losing your peace.',
      },
    ],
    reflectionPrompt:
      'Where do you need God’s wisdom to pair a gentle spirit with a clear, healthy boundary?',
  },
  {
    id: 'lesson-singleness',
    category: 'Love & Relationships',
    topic: 'Singleness & Purpose',
    title: 'Whole & Loved in Every Season',
    subtitle: 'Living with joy and purpose whether single or waiting',
    readingTimeMinutes: 4,
    imageUrl: '/images/stories/ruth-1.webp',
    summary:
      'In Scripture, Jesus and Paul both lived full, deeply loved single lives—proving that your worth and calling are complete in Christ today, not on hold.',
    keyVerses: [
      {
        label: '1 Corinthians 7:32–35',
        chapterId: '1CO-7',
        verseNumber: 35,
        quote: 'This I say for your own profit… for what is appropriate, and that you may attend to the Lord without distraction.',
      },
      {
        label: 'Psalm 84:11',
        chapterId: 'PSA-84',
        verseNumber: 11,
        quote: 'No good thing will he withhold from those who walk blamelessly.',
      },
      {
        label: 'Jeremiah 29:11',
        chapterId: 'JER-29',
        verseNumber: 11,
        quote: 'For I know the thoughts that I think toward you, says Yahweh, thoughts of peace, and not of evil, to give you hope and a future.',
      },
    ],
    principles: [
      {
        title: 'You are not half a person waiting to be completed',
        body: 'Marriage is a good gift, not the measure of human wholeness. Jesus lived the fullest life in history as a single man.',
      },
      {
        title: 'Guard against settling out of loneliness',
        body: 'Bringing loneliness straight to God and a healthy church family keeps you from compromising your values out of impatience.',
      },
      {
        title: 'Use this season’s freedom well',
        body: 'Invest in friendships, hospitality, and serving others right where God has planted you today.',
      },
    ],
    reflectionPrompt:
      'What good work or relationship can you invest in right now instead of treating today as a waiting room?',
  },

  // 2. Family & Home (4)
  {
    id: 'lesson-family',
    category: 'Family & Home',
    topic: 'Family',
    title: 'Building a Grace-Filled Home',
    subtitle: 'Humility, quick forgiveness, and loyal care under one roof',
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
        label: 'Joshua 24:15',
        chapterId: 'JOS-24',
        verseNumber: 15,
        quote: 'As for me and my house, we will serve Yahweh.',
      },
      {
        label: 'Psalm 127:1',
        chapterId: 'PSA-127',
        verseNumber: 1,
        quote: 'Unless Yahweh builds the house, they who build it labor in vain.',
      },
    ],
    principles: [
      {
        title: 'Out-serve each other at home',
        body: 'Small daily kindnesses in the kitchen and living room protect a home far more than grand once-a-year gestures.',
      },
      {
        title: 'Make “I’m sorry” normal',
        body: 'A home where parents and kids alike apologize quickly teaches grace better than any lecture.',
      },
      {
        title: 'Anchor the week around shared faith',
        body: 'Reading a short psalm at dinner or praying together before bed turns a house into a sanctuary.',
      },
    ],
    reflectionPrompt:
      'What is one simple daily habit that would make your home feel calmer and kinder this week?',
  },
  {
    id: 'lesson-marriage',
    category: 'Family & Home',
    topic: 'Marriage',
    title: 'Marriage: Two Imperfect People, One Team',
    subtitle: 'Mutual respect, tenderness, and sacrificial love',
    readingTimeMinutes: 5,
    imageUrl: '/images/stories/wedding-cana-1.webp',
    summary:
      'Biblical marriage thrives not when both spouses get their way, but when both compete to out-love, listen to, and honor each other.',
    keyVerses: [
      {
        label: 'Ephesians 5:25, 33',
        chapterId: 'EPH-5',
        verseNumber: 25,
        quote: 'Husbands, love your wives, even as Christ also loved the assembly, and gave himself up for her…',
      },
      {
        label: 'Ecclesiastes 4:12',
        chapterId: 'ECC-4',
        verseNumber: 12,
        quote: 'A threefold cord is not quickly broken.',
      },
      {
        label: '1 Peter 3:8',
        chapterId: '1PE-3',
        verseNumber: 8,
        quote: 'Finally, all of you be like-minded, compassionate, loving as brothers, tenderhearted, courteous…',
      },
    ],
    principles: [
      {
        title: 'Fight the problem, not your spouse',
        body: 'You are on the same side of the table. Slow down harsh words when stressed and protect each other’s dignity.',
      },
      {
        title: 'Keep small courtesies alive',
        body: 'Saying “thank you,” putting the phone away during conversation, and praying together keep warmth from fading.',
      },
      {
        title: 'Invite God into the center',
        body: 'Like the wedding at Cana, inviting Jesus into your home turns ordinary water into steady joy.',
      },
    ],
    reflectionPrompt:
      'What is one specific appreciation you can speak aloud to your spouse or loved one today?',
  },
  {
    id: 'lesson-parenting',
    category: 'Family & Home',
    topic: 'Parenting',
    title: 'Parenting With Steady Grace',
    subtitle: 'Guiding young hearts without crushing their spirit',
    readingTimeMinutes: 4,
    imageUrl: '/images/stories/lost-sheep-1.webp',
    summary:
      'Scripture calls parents to teach God’s ways naturally in daily life—combining clear boundaries with warmth, patience, and reassurance.',
    keyVerses: [
      {
        label: 'Deuteronomy 6:6–7',
        chapterId: 'DEU-6',
        verseNumber: 7,
        quote: 'You shall teach them diligently to your children, and shall talk of them when you sit in your house, and when you walk by the way…',
      },
      {
        label: 'Ephesians 6:4',
        chapterId: 'EPH-6',
        verseNumber: 4,
        quote: 'Fathers, don’t provoke your children to wrath, but nurture them in the discipline and instruction of the Lord.',
      },
      {
        label: 'Proverbs 22:6',
        chapterId: 'PRO-22',
        verseNumber: 6,
        quote: 'Train up a child in the way he should go, and when he is old he will not depart from it.',
      },
    ],
    principles: [
      {
        title: 'Teach along the road, not just in lectures',
        body: 'Children catch faith in car rides, bedtime prayers, and watching how parents handle stress and apologize.',
      },
      {
        title: 'Correct without shaming',
        body: 'Discipline aims to guide a child toward wisdom, never to vent adult frustration.',
      },
      {
        title: 'Trust God with their future',
        body: 'You are called to sow faithfully; God Himself loves your children even more than you do.',
      },
    ],
    reflectionPrompt:
      'How can you slow down for ten unhurried minutes today to listen to a child or younger person in your life?',
  },
  {
    id: 'lesson-honoring-parents',
    category: 'Family & Home',
    topic: 'Honoring Elders',
    title: 'Honoring Parents & Healing Family Roots',
    subtitle: 'Respect, care for aging elders, and breaking old cycles',
    readingTimeMinutes: 4,
    imageUrl: '/images/stories/abraham-stars-1.webp',
    summary:
      'The fifth commandment promises blessing when we honor our parents—and in Christ, we can care for elders faithfully while breaking unhealthy family patterns.',
    keyVerses: [
      {
        label: 'Exodus 20:12',
        chapterId: 'EXO-20',
        verseNumber: 12,
        quote: 'Honor your father and your mother, that your days may be long in the land which Yahweh your God gives you.',
      },
      {
        label: '1 Timothy 5:8',
        chapterId: '1TI-5',
        verseNumber: 8,
        quote: 'If anyone doesn’t provide for his own, and especially his own household, he has denied the faith…',
      },
      {
        label: 'John 19:26–27',
        chapterId: 'JHN-19',
        verseNumber: 27,
        quote: 'Then he said to the disciple, “Behold, your mother!” From that hour, the disciple took her to his own home.',
      },
    ],
    principles: [
      {
        title: 'Even on the cross, Jesus cared for His mother',
        body: 'Honoring parents means practical care, patience, and dignity—especially as they grow older.',
      },
      {
        title: 'Honor doesn’t require repeating unhealthy habits',
        body: 'You can speak respectfully and care wisely for family while choosing healthier patterns for the next generation.',
      },
      {
        title: 'Pray for reconciliation where there’s distance',
        body: 'Ask God for humility to take one gentle step toward warmth where family ties feel strained.',
      },
    ],
    reflectionPrompt:
      'Is there a parent, grandparent, or elder in your family you can call, visit, or help this week?',
  },

  // 3. Peace & Emotions (4)
  {
    id: 'lesson-peace',
    category: 'Peace & Emotions',
    topic: 'Anxiety & Peace',
    title: 'Peace When Your Mind Won’t Quiet Down',
    subtitle: 'Trading anxious loops for God’s steady presence',
    readingTimeMinutes: 4,
    imageUrl: '/images/stories/walks-water-1.webp',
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
        body: 'Turning vague “what ifs” into a specific spoken prayer brings light and steadiness.',
      },
      {
        title: 'Anchor anxiety with thanksgiving',
        body: 'Remembering past faithfulness reminds your nervous system that you are not facing today alone.',
      },
      {
        title: 'Live inside today’s 24 hours',
        body: 'God supplies grace for today’s load—not next month’s hypothetical emergencies.',
      },
    ],
    reflectionPrompt:
      'Write or pray one specific worry you can hand over to God tonight, alongside one thing you are thankful for.',
  },
  {
    id: 'lesson-loneliness',
    category: 'Peace & Emotions',
    topic: 'Loneliness',
    title: 'When You Feel Unseen or Alone',
    subtitle: 'The God who sees Hagar, Elijah, and you',
    readingTimeMinutes: 4,
    imageUrl: '/images/stories/elijah-carmel-1.webp',
    summary:
      'Even surrounded by crowds, people can feel deeply lonely. In Scripture, God meets Hagar in the desert and Elijah under a broom tree with personal tenderness.',
    keyVerses: [
      {
        label: 'Psalm 139:7–10',
        chapterId: 'PSA-139',
        verseNumber: 10,
        quote: 'Even there your hand will lead me, and your right hand will hold me.',
      },
      {
        label: 'Isaiah 41:10',
        chapterId: 'ISA-41',
        verseNumber: 10,
        quote: 'Don’t you be afraid, for I am with you. Don’t be dismayed, for I am your God.',
      },
      {
        label: 'Psalm 68:6',
        chapterId: 'PSA-68',
        verseNumber: 6,
        quote: 'God sets the lonely in families.',
      },
    ],
    principles: [
      {
        title: 'God is “El Roi”—the God who sees you',
        body: 'You are never invisible to heaven, even when nobody checks your messages all day.',
      },
      {
        title: 'Take one small step toward community',
        body: 'God often answers loneliness through a local church small group, a neighbor, or volunteering beside others.',
      },
      {
        title: 'Rest before despairing',
        body: 'When Elijah felt completely alone, God first gave him sleep and warm bread before speaking.',
      },
    ],
    reflectionPrompt:
      'What is one small place—a church group, table, or phone call—where you can let someone else in this week?',
  },
  {
    id: 'lesson-anger',
    category: 'Peace & Emotions',
    topic: 'Anger',
    title: 'Taming Anger Before It Burns',
    subtitle: 'Honest emotion without letting rage steer the wheel',
    readingTimeMinutes: 4,
    imageUrl: '/images/stories/jonah-1.webp',
    summary:
      'Scripture acknowledges that we will feel anger—yet urges us not to let the sun go down on unresolved bitterness or speak words we can’t take back.',
    keyVerses: [
      {
        label: 'Ephesians 4:26–27',
        chapterId: 'EPH-4',
        verseNumber: 26,
        quote: '“Be angry, and don’t sin.” Don’t let the sun go down on your wrath…',
      },
      {
        label: 'Proverbs 15:1',
        chapterId: 'PRO-15',
        verseNumber: 1,
        quote: 'A gentle answer turns away wrath, but a harsh word stirs up anger.',
      },
      {
        label: 'James 1:19–20',
        chapterId: 'JAS-1',
        verseNumber: 20,
        quote: 'For the anger of man doesn’t produce the righteousness of God.',
      },
    ],
    principles: [
      {
        title: 'Notice what’s underneath the anger',
        body: 'Anger is often a bodyguard for hurt, exhaustion, or fear. Naming the deeper hurt helps cool the heat.',
      },
      {
        title: 'Don’t reply at peak heat',
        body: 'Stepping away for a walk or a quiet prayer saves relationships from permanent scars.',
      },
      {
        title: 'Settle things before bedtime',
        body: 'Unresolved resentment hardens overnight; quick humility keeps your heart soft.',
      },
    ],
    reflectionPrompt:
      'When you feel irritation rising today, what three-second pause can you practice before speaking?',
  },
  {
    id: 'lesson-shame',
    category: 'Peace & Emotions',
    topic: 'Guilt & Shame',
    title: 'Freedom From Guilt & Shame',
    subtitle: 'Why Jesus trades condemnation for a clean slate',
    readingTimeMinutes: 4,
    imageUrl: '/images/stories/prodigal-son-1.webp',
    summary:
      'Guilt says “I made a mistake”; shame whispers “I am beyond repair.” In Christ, there is no condemnation—only open arms running toward home.',
    keyVerses: [
      {
        label: 'Romans 8:1',
        chapterId: 'ROM-8',
        verseNumber: 1,
        quote: 'There is therefore now no condemnation to those who are in Christ Jesus…',
      },
      {
        label: '1 John 1:9',
        chapterId: '1JN-1',
        verseNumber: 9,
        quote: 'If we confess our sins, he is faithful and righteous to forgive us the sins, and to cleanse us from all unrighteousness.',
      },
      {
        label: 'Psalm 103:12',
        chapterId: 'PSA-103',
        verseNumber: 12,
        quote: 'As far as the east is from the west, so far has he removed our transgressions from us.',
      },
    ],
    principles: [
      {
        title: 'Conviction draws you near; shame makes you hide',
        body: 'Just like Adam hiding in Eden, shame pushes us away from God—while Jesus invites us into the light to be healed.',
      },
      {
        title: 'Confession brings immediate relief',
        body: 'God doesn’t put you on probation; He cleanses and restores you the moment you come honestly.',
      },
      {
        title: 'Stop re-prosecuting what God has forgiven',
        body: 'If the Judge of the universe has stamped your debt “Paid in Full,” you don’t have to keep paying it in regret.',
      },
    ],
    reflectionPrompt:
      'What past mistake are you still carrying that Jesus already nailed to the cross?',
  },

  // 4. Character & Wisdom (4)
  {
    id: 'lesson-wisdom',
    category: 'Character & Wisdom',
    topic: 'Wisdom & Speech',
    title: 'Gentle Words & Everyday Wisdom',
    subtitle: 'Slow to speak, quick to listen, steady in choices',
    readingTimeMinutes: 4,
    imageUrl: '/images/stories/solomon-wisdom-1.webp',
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
        label: 'Proverbs 3:5–6',
        chapterId: 'PRO-3',
        verseNumber: 5,
        quote: 'Trust in Yahweh with all your heart, and don’t lean on your own understanding.',
      },
      {
        label: 'Ephesians 4:29',
        chapterId: 'EPH-4',
        verseNumber: 29,
        quote: 'Let no corrupt speech proceed out of your mouth, but only what is good for building others up…',
      },
    ],
    principles: [
      {
        title: 'Words build or tear down',
        body: 'Before speaking or texting in frustration, ask: will this build up the person listening?',
      },
      {
        title: 'Ask God freely when you lack wisdom',
        body: 'James 1:5 promises God gives wisdom generously without scolding us for needing help.',
      },
      {
        title: 'Seek wise counselors',
        body: 'Proverbs reminds us that major decisions go better when we invite seasoned, godly voices into the room.',
      },
    ],
    reflectionPrompt:
      'Where could “slow to speak and quick to listen” change the tone of a conversation this week?',
  },
  {
    id: 'lesson-humility',
    category: 'Character & Wisdom',
    topic: 'Humility',
    title: 'Humility in a Self-Promoting World',
    subtitle: 'Not thinking less of yourself, but thinking of yourself less',
    readingTimeMinutes: 4,
    imageUrl: '/images/stories/paul-silas-1.webp',
    summary:
      'In a culture obsessed with status and spotlight, Jesus stooped down with a towel and basin—showing that true greatness looks like quiet service.',
    keyVerses: [
      {
        label: 'Philippians 2:3–5',
        chapterId: 'PHP-2',
        verseNumber: 3,
        quote: 'Doing nothing through rivalry or through conceit, but in humility, each counting others better than himself…',
      },
      {
        label: 'Micah 6:8',
        chapterId: 'MIC-6',
        verseNumber: 8,
        quote: 'What does Yahweh require of you, but to act justly, to love mercy, and to walk humbly with your God?',
      },
      {
        label: 'James 4:6',
        chapterId: 'JAS-4',
        verseNumber: 6,
        quote: 'God resists the proud, but gives grace to the humble.',
      },
    ],
    principles: [
      {
        title: 'Humility is security, not weakness',
        body: 'Jesus could wash feet because He knew who He was in His Father’s love.',
      },
      {
        title: 'Stay teachable at every age',
        body: 'Pride insists on always being right; humility asks questions and celebrates others’ wins.',
      },
      {
        title: 'Serve without needing applause',
        body: 'Notice the quiet act of service nobody else notices—your Father sees in secret.',
      },
    ],
    reflectionPrompt:
      'What quiet, unnoticed service can you offer someone today without expecting credit?',
  },
  {
    id: 'lesson-integrity',
    category: 'Character & Wisdom',
    topic: 'Integrity',
    title: 'Integrity When Nobody Is Watching',
    subtitle: 'Living one honest life in public and in private',
    readingTimeMinutes: 4,
    imageUrl: '/images/stories/joseph-1.webp',
    summary:
      'Joseph in Egypt and Daniel in Babylon showed that real character is forged in private moments long before public leadership ever arrives.',
    keyVerses: [
      {
        label: 'Proverbs 11:3',
        chapterId: 'PRO-11',
        verseNumber: 3,
        quote: 'The integrity of the upright shall guide them…',
      },
      {
        label: 'Luke 16:10',
        chapterId: 'LUK-16',
        verseNumber: 10,
        quote: 'He who is faithful in a very little is faithful also in much.',
      },
      {
        label: 'Psalm 25:21',
        chapterId: 'PSA-25',
        verseNumber: 21,
        quote: 'Let integrity and uprightness preserve me, for I wait for you.',
      },
    ],
    principles: [
      {
        title: 'Small compromises quietly erode peace',
        body: 'White lies, cut corners, and hidden habits feel small today—but integrity in little things keeps your conscience clear.',
      },
      {
        title: 'Keep your word even when inconvenient',
        body: 'Being someone whose “yes” means yes builds deep trust at work, church, and home.',
      },
      {
        title: 'God sees every faithful choice',
        body: 'Even when honesty costs you something short-term, God honors faithfulness in the long run.',
      },
    ],
    reflectionPrompt:
      'Is there one small area of work, finances, or promises where you want to tighten your integrity this week?',
  },
  {
    id: 'lesson-patience',
    category: 'Character & Wisdom',
    topic: 'Patience & Self-Control',
    title: 'Patience & Self-Control Under Pressure',
    subtitle: 'Fruit that grows slowly in the Spirit’s soil',
    readingTimeMinutes: 4,
    imageUrl: '/images/stories/sower-1.webp',
    summary:
      'Patience isn’t passive waiting with clenched teeth—it is trusting God’s steady work while refusing to rush into foolish shortcuts.',
    keyVerses: [
      {
        label: 'Galatians 5:22–23',
        chapterId: 'GAL-5',
        verseNumber: 22,
        quote: 'But the fruit of the Spirit is love, joy, peace, patience, kindness, goodness, faith, gentleness, and self-control.',
      },
      {
        label: 'Proverbs 16:32',
        chapterId: 'PRO-16',
        verseNumber: 32,
        quote: 'One who is slow to anger is better than the mighty; one who rules his spirit, than he who takes a city.',
      },
      {
        label: 'Hebrews 12:1',
        chapterId: 'HEB-12',
        verseNumber: 1,
        quote: 'Let’s run with perseverance the race that is set before us…',
      },
    ],
    principles: [
      {
        title: 'Fruit grows; it isn’t microwaved',
        body: 'God uses traffic jams, slow lines, and delayed answers to grow steadiness inside us.',
      },
      {
        title: 'Self-control protects what matters',
        body: 'Saying no to impulse—with screens, spending, or speech—creates room for peace.',
      },
      {
        title: 'Walk at Jesus’ unhurried pace',
        body: 'Hurry is the enemy of love; slowing down lets you notice people right in front of you.',
      },
    ],
    reflectionPrompt:
      'Where do you feel tempted to rush or lose your cool today, and how can you invite the Spirit’s patience?',
  },

  // 5. Faith, Prayer & Rest (5)
  {
    id: 'lesson-prayer',
    category: 'Faith, Prayer & Rest',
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
        quote: 'When you pray, enter into your inner room, and having shut your door, pray to your Father who is in secret…',
      },
      {
        label: 'Romans 8:26',
        chapterId: 'ROM-8',
        verseNumber: 26,
        quote: 'The Spirit also helps our weaknesses, for we don’t know how to pray as we ought…',
      },
    ],
    principles: [
      {
        title: 'Honesty beats eloquence',
        body: 'God would rather hear three honest words from your heart than ten polished paragraphs.',
      },
      {
        title: 'Quiet rhythms sustain busy weeks',
        body: 'Even five unhurried minutes—phone down, door shut—rewires your day around God’s peace.',
      },
      {
        title: 'When words run out, the Spirit prays',
        body: 'Sitting silently before God is itself an act of trust.',
      },
    ],
    reflectionPrompt:
      'If you set aside five quiet minutes today, what is the most honest thing you’d tell God?',
  },
  {
    id: 'lesson-doubt',
    category: 'Faith, Prayer & Rest',
    topic: 'Doubt & Faith',
    title: 'Walking Honestly Through Doubt',
    subtitle: '“Lord, I believe; help my unbelief!”',
    readingTimeMinutes: 4,
    imageUrl: '/images/stories/empty-tomb-1.webp',
    summary:
      'Thomas doubted, John the Baptist asked hard questions from prison, and a desperate father cried “Help my unbelief!”—and Jesus met every single one with grace.',
    keyVerses: [
      {
        label: 'Mark 9:24',
        chapterId: 'MRK-9',
        verseNumber: 24,
        quote: 'Immediately the father of the child cried out with tears, “I believe. Help my unbelief!”',
      },
      {
        label: 'John 20:27',
        chapterId: 'JHN-20',
        verseNumber: 27,
        quote: 'Then he said to Thomas, “Reach here your finger, and see my hands… Don’t be unbelieving, but believing.”',
      },
      {
        label: 'Jude 1:22',
        chapterId: 'JUD-1',
        verseNumber: 22,
        quote: 'On some have compassion, making a distinction…',
      },
    ],
    principles: [
      {
        title: 'Questions are not the opposite of faith',
        body: 'Bringing your questions to Jesus is very different from walking away in cynicism.',
      },
      {
        title: 'Hold onto what you already know is true',
        body: 'Even when big mysteries remain, start with Jesus’ character and the goodness you’ve already seen.',
      },
      {
        title: 'Don’t wrestle alone in silence',
        body: 'Share your questions with a thoughtful friend or pastor who won’t shame you for asking.',
      },
    ],
    reflectionPrompt:
      'Is there an honest question about faith you’ve been afraid to bring directly to Jesus in prayer?',
  },
  {
    id: 'lesson-timing',
    category: 'Faith, Prayer & Rest',
    topic: 'God’s Timing',
    title: 'Trusting God When Answers Feel Delayed',
    subtitle: 'Waiting well between the promise and the fulfillment',
    readingTimeMinutes: 4,
    imageUrl: '/images/stories/red-sea-1.webp',
    summary:
      'From Abraham and Joseph to Hannah and Israel at the Red Sea, God’s people often waited years—learning that His timing is never careless or late.',
    keyVerses: [
      {
        label: 'Isaiah 40:31',
        chapterId: 'ISA-40',
        verseNumber: 31,
        quote: 'But those who wait for Yahweh will renew their strength. They will mount up with wings like eagles…',
      },
      {
        label: 'Psalm 27:14',
        chapterId: 'PSA-27',
        verseNumber: 14,
        quote: 'Wait for Yahweh. Be strong, and let your heart take courage. Yes, wait for Yahweh.',
      },
      {
        label: 'Ecclesiastes 3:11',
        chapterId: 'ECC-3',
        verseNumber: 11,
        quote: 'He has made everything beautiful in its time.',
      },
    ],
    principles: [
      {
        title: 'Delay is not denial',
        body: 'God is often preparing us inside the waiting season for what He is preparing for us.',
      },
      {
        title: 'Do the next faithful thing today',
        body: 'Joseph served faithfully in prison long before Pharaoh’s palace.',
      },
      {
        title: 'Waiting renews strength when done with God',
        body: 'Expectant waiting leans on God’s character rather than staring at the clock.',
      },
    ],
    reflectionPrompt:
      'What closed or delayed door in your life do you want to entrust to God’s timing today?',
  },
  {
    id: 'lesson-sabbath',
    category: 'Faith, Prayer & Rest',
    topic: 'Sabbath & Rest',
    title: 'Sabbath Rest & Guarding Against Burnout',
    subtitle: 'Stepping off the treadmill to delight in God',
    readingTimeMinutes: 5,
    imageUrl: '/images/stories/creation-eden-1.webp',
    summary:
      'Before humanity ever worked a full week, God blessed a day of rest—reminding us we are loved children, not machines measured by productivity.',
    keyVerses: [
      {
        label: 'Genesis 2:2–3',
        chapterId: 'GEN-2',
        verseNumber: 3,
        quote: 'God blessed the seventh day, and made it holy, because he rested in it from all his work…',
      },
      {
        label: 'Matthew 11:28–30',
        chapterId: 'MAT-11',
        verseNumber: 28,
        quote: 'Come to me, all you who labor and are heavily burdened, and I will give you rest.',
      },
      {
        label: 'Psalm 23:2–3',
        chapterId: 'PSA-23',
        verseNumber: 2,
        quote: 'He makes me lie down in green pastures. He leads me beside still waters. He restores my soul.',
      },
    ],
    principles: [
      {
        title: 'Rest is an act of trust',
        body: 'Stopping work says: “God keeps the world spinning even when I put my tools down.”',
      },
      {
        title: 'Sabbath is for delight, not boredom',
        body: 'Good food, worship, nature walks, unhurried family time, and Scripture restore a tired soul.',
      },
      {
        title: 'Protect margin before burnout hits',
        body: 'Jesus Himself regularly withdrew to quiet places to pray and rest.',
      },
    ],
    reflectionPrompt:
      'What one chore, screen, or worry can you intentionally lay down this Sabbath to rest with God?',
  },
  {
    id: 'lesson-scripture',
    category: 'Faith, Prayer & Rest',
    topic: 'Reading the Bible',
    title: 'Listening to God Through Scripture',
    subtitle: 'How to read the Bible for relationship, not just information',
    readingTimeMinutes: 4,
    imageUrl: '/images/stories/sinai-1.webp',
    summary:
      'The Bible isn’t a rulebook to check off in a hurry—it is a living letter revealing God’s heart, guiding our steps like a lamp on a dark path.',
    keyVerses: [
      {
        label: 'Psalm 119:105',
        chapterId: 'PSA-119',
        verseNumber: 105,
        quote: 'Your word is a lamp to my feet, and a light for my path.',
      },
      {
        label: '2 Timothy 3:16–17',
        chapterId: '2TI-3',
        verseNumber: 16,
        quote: 'Every Scripture is God-breathed and profitable for teaching, for reproof, for correction, and for instruction in righteousness…',
      },
      {
        label: 'Joshua 1:8',
        chapterId: 'JOS-1',
        verseNumber: 8,
        quote: 'This book of the law shall not depart from your mouth, but you shall meditate on it day and night…',
      },
    ],
    principles: [
      {
        title: 'Read smaller portions more slowly',
        body: 'Ten verses prayed over thoughtfully will feed your soul more than three rushed chapters.',
      },
      {
        title: 'Ask three simple questions (S.O.A.P.)',
        body: 'What does this show about God? What does it show about me? What one step can I live today?',
      },
      {
        title: 'Look for Jesus on every page',
        body: 'On the road to Emmaus, Jesus showed how all Scripture points to His grace and rescue.',
      },
    ],
    reflectionPrompt:
      'What time of day—even for five minutes—works best for you to open Scripture consistently?',
  },

  // 6. Work, Money & Hard Seasons (4)
  {
    id: 'lesson-generosity',
    category: 'Work, Money & Hard Seasons',
    topic: 'Generosity',
    title: 'Open Hands in a Hurried World',
    subtitle: 'Joyful giving and holding earthly blessings loosely',
    readingTimeMinutes: 4,
    imageUrl: '/images/stories/feeding-5000-1.webp',
    summary:
      'In Jesus’ hands, five small loaves fed a multitude. God doesn’t ask for what you don’t have—He delights to multiply what you offer with a cheerful heart.',
    keyVerses: [
      {
        label: '2 Corinthians 9:7',
        chapterId: '2CO-9',
        verseNumber: 7,
        quote: 'Let each man give according as he has determined in his heart, not grudgingly… for God loves a cheerful giver.',
      },
      {
        label: 'Matthew 6:21',
        chapterId: 'MAT-6',
        verseNumber: 21,
        quote: 'For where your treasure is, there your heart will be also.',
      },
      {
        label: 'Acts 20:35',
        chapterId: 'ACT-20',
        verseNumber: 35,
        quote: 'It is more blessed to give than to receive.',
      },
    ],
    principles: [
      {
        title: 'Generosity loosens money’s grip on the heart',
        body: 'Giving reminds us that God is our true Provider, not our bank balance.',
      },
      {
        title: 'Generosity includes time and hospitality',
        body: 'Opening your table, encouraging someone, and sharing skills are all ways of living open-handed.',
      },
      {
        title: 'Give cheerfully, not out of guilt',
        body: 'Consistent, joyful generosity shapes our hearts far more than reluctant obligation.',
      },
    ],
    reflectionPrompt:
      'What is one small way you can practice open-handed generosity this week?',
  },
  {
    id: 'lesson-contentment',
    category: 'Work, Money & Hard Seasons',
    topic: 'Contentment',
    title: 'Contentment Over Comparison',
    subtitle: 'Finding enough in Christ amid endless comparison',
    readingTimeMinutes: 4,
    imageUrl: '/images/stories/noah-1.webp',
    summary:
      'Paul learned the secret of contentment in plenty and in want—not because his circumstances were always easy, but because Christ was enough.',
    keyVerses: [
      {
        label: 'Philippians 4:11–13',
        chapterId: 'PHP-4',
        verseNumber: 12,
        quote: 'I have learned the secret both to be filled and to be hungry, both to abound and to be in need.',
      },
      {
        label: '1 Timothy 6:6–8',
        chapterId: '1TI-6',
        verseNumber: 6,
        quote: 'But godliness with contentment is great gain.',
      },
      {
        label: 'Hebrews 13:5',
        chapterId: 'HEB-13',
        verseNumber: 5,
        quote: 'Be free from the love of money, content with such things as you have, for he has said, “I will in no way leave you…”',
      },
    ],
    principles: [
      {
        title: 'Comparison steals today’s joy',
        body: 'Scrolling other people’s highlight reels makes us blind to the daily manna already on our own table.',
      },
      {
        title: 'Contentment is learned, not automatic',
        body: 'Like Paul, we practice gratitude deliberately until enough truly feels like enough.',
      },
      {
        title: 'Christ’s presence is our lasting wealth',
        body: '“I will never leave you” is the foundation beneath true peace with what we have.',
      },
    ],
    reflectionPrompt:
      'Name three ordinary blessings in your life today that you might normally take for granted.',
  },
  {
    id: 'lesson-purpose-work',
    category: 'Work, Money & Hard Seasons',
    topic: 'Work & Purpose',
    title: 'Finding Purpose in Everyday Work',
    subtitle: 'Serving Christ wholeheartedly in ordinary tasks',
    readingTimeMinutes: 4,
    imageUrl: '/images/stories/burning-bush-1.webp',
    summary:
      'Jesus spent most of His earthly years as a carpenter in Nazareth. Whether you work in an office, classroom, hospital, or home, faithful work honors God.',
    keyVerses: [
      {
        label: 'Colossians 3:23–24',
        chapterId: 'COL-3',
        verseNumber: 23,
        quote: 'Whatever you do, work heartily, as for the Lord, and not for men…',
      },
      {
        label: 'Proverbs 16:3',
        chapterId: 'PRO-16',
        verseNumber: 3,
        quote: 'Commit your deeds to Yahweh, and your plans shall succeed.',
      },
      {
        label: '1 Corinthians 10:31',
        chapterId: '1CO-10',
        verseNumber: 31,
        quote: 'Whether therefore you eat, or drink, or whatever you do, do all to the glory of God.',
      },
    ],
    principles: [
      {
        title: 'God values ordinary faithfulness',
        body: 'No honest work is “second-class” when offered to Jesus with excellence and kindness.',
      },
      {
        title: 'Your workplace is a mission field of grace',
        body: 'How you treat coworkers, customers, and deadlines speaks loudly about the Savior you follow.',
      },
      {
        title: 'Work from identity, not for identity',
        body: 'Your worth comes from being God’s child—not from your job title or applause.',
      },
    ],
    reflectionPrompt:
      'How can you bring extra kindness or excellence to one ordinary task on your plate tomorrow?',
  },
  {
    id: 'lesson-hope',
    category: 'Work, Money & Hard Seasons',
    topic: 'Grief & Hope',
    title: 'When You Walk Through Grief & Loss',
    subtitle: 'Jesus wept at the tomb—and promised morning is coming',
    readingTimeMinutes: 5,
    imageUrl: '/images/stories/lazarus-1.webp',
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
        body: 'You never have to tidy up your sorrow before coming to God—Jesus wept beside grieving friends.',
      },
      {
        title: 'Comfort received becomes comfort shared',
        body: 'The quiet grace God gives in dark seasons later equips us to sit gently with others.',
      },
      {
        title: 'Good Friday is not the last word',
        body: 'Because the tomb is empty, death and parting do not get the final chapter.',
      },
    ],
    reflectionPrompt:
      'Who do you know walking through a quiet season of grief who might appreciate a gentle note or prayer today?',
  },
  ...MORE_LIFE_LESSONS,
];
