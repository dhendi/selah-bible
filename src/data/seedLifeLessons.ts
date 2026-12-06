import { MORE_LIFE_LESSONS } from './moreLifeLessons';
import { EXTRA_LIFE_LESSONS } from './extraLifeLessons';
import { MORE_EXTRA_LIFE_LESSONS } from './moreExtraLifeLessons';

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
    readingTimeMinutes: 6,
    imageUrl: '/images/stories/good-samaritan-1.webp',
    summary:
      'In a world that treats love as a feeling that comes and goes, the Bible describes agape love as a steady, courageous choice to seek another person’s good. Modeled after Jesus—who crossed every social barrier and knelt to wash dusty feet—real love doesn’t wait for the other person to deserve it first. It steps into ordinary, messy moments with patience, truth, and quiet faithfulness.',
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
        title: 'Love begins with receiving God’s love first',
        body: 'Trying to love difficult people out of sheer willpower quickly leads to exhaustion and resentment. John reminds us that we love only because God first loved us—when your heart is anchored in Christ’s steady grace, you no longer need everyone else to validate you before you can be kind.',
      },
      {
        title: 'Love shows up in small, unglamorous moments',
        body: 'Paul’s portrait of love in 1 Corinthians 13 isn’t poetic theory; it is tested in traffic, tired evenings, and kitchen conversations. Listening without interrupting, choosing a softer tone when stressed, and noticing the quiet person on the edge of the room are the exact places where agape love becomes visible.',
      },
      {
        title: 'Love tells the truth gently rather than keeping score',
        body: 'Biblical love “keeps no record of wrongs” and never celebrates harm. Instead of storing up ammunition for the next argument, love speaks honestly about hurt with the goal of healing the relationship—not winning a debate.',
      },
      {
        title: 'Cross the road like the Good Samaritan',
        body: 'In Luke 10, religious onlookers hurried past a wounded stranger because stopping was inconvenient. Jesus showed that neighbor-love is measured by practical mercy—willingness to interrupt our schedule, share our resources, and care for someone who cannot pay us back.',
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
    readingTimeMinutes: 6,
    imageUrl: '/images/stories/emmaus-1.webp',
    summary:
      'God never designed us to walk through life, faith, or hardship alone. From Jonathan risking his crown to protect David, to Ruth clinging to Naomi in grief, Scripture treats deep friendship as one of God’s primary ways of keeping our hearts steady. True friends don’t just share hobbies—they carry your burdens and gently point your eyes back to Christ.',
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
        body: 'Anyone can cheer at a wedding or promotion, but Proverbs says a true friend is “born for adversity.” Showing up with groceries during an illness, sitting quietly after a loss, or sending a steady text during a long valley builds bonds that never fade.',
      },
      {
        title: 'Welcome honest sharpening from people who love you',
        body: 'Iron sharpening iron creates sparks before it creates a sharper edge. A real friend cares too much about your soul to flatter you when you’re drifting; they speak hard truth privately, gently, and with your best in mind.',
      },
      {
        title: 'Keep Jesus at the center of your conversations',
        body: 'When Jonathan met David hiding in the forest (1 Samuel 23:16), Scripture says he “helped him find strength in God.” The best friendships don’t just vent about life’s frustrations—they pray together and remind each other of God’s promises.',
      },
      {
        title: 'Be the friend you wish you had',
        body: 'Loneliness often waits for someone else to reach out first. Take the initiative this week: send a check-in voice note, invite someone for a simple walk, and pray for your friends by name.',
      },
    ],
    reflectionPrompt:
      'Which friend could use an encouraging message, honest prayer, or simple invitation from you today?',
  },
  {
    id: 'lesson-difficult-people',
    category: 'Love & Relationships',
    topic: 'Boundaries & Grace',
    title: 'Loving Difficult People Wisely',
    subtitle: 'Showing Christlike grace while keeping healthy boundaries',
    readingTimeMinutes: 7,
    imageUrl: '/images/stories/sermon-mount-1.webp',
    summary:
      'Every family, workplace, and church includes people whose words sting or whose habits drain the room. Jesus calls us to love even our enemies, yet the Gospels also show Him stepping away from manipulative crowds and speaking clear, firm truth. Loving someone well never requires letting them destroy your peace or walk over your conscience.',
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
        title: 'Peace isn’t always mutual—and Paul knew that',
        body: 'Notice the two qualifiers in Romans 12:18: “If it is possible” and “as much as it is up to you.” God holds you responsible for your own kindness, honesty, and integrity—not for forcing someone else to be reasonable.',
      },
      {
        title: 'Praying for someone softens your own heart first',
        body: 'When Jesus told us to pray for those who mistreat us, He wasn’t minimizing our hurt—He was rescuing us from bitterness. It is remarkably hard to stay consumed with hatred toward someone whose name you regularly bring before God’s mercy.',
      },
      {
        title: 'Boundaries protect love from turning into resentment',
        body: 'Proverbs 4:23 tells us to guard our hearts carefully. Saying a calm, respectful “no” to disrespect, gossip, or unreasonable demands actually allows you to keep loving someone from a healthy distance rather than burning out in secret anger.',
      },
      {
        title: 'Refuse to mirror their harshness',
        body: 'When someone raises their voice or uses sarcasm, it’s tempting to fire back just as sharply. Responding with calm steadiness—a gentle answer that turns away wrath—breaks the cycle and reflects Christ.',
      },
    ],
    reflectionPrompt:
      'Where do you need God’s wisdom to pair a gentle spirit with a clear, healthy boundary this week?',
  },
  {
    id: 'lesson-singleness',
    category: 'Love & Relationships',
    topic: 'Singleness & Purpose',
    title: 'Whole & Loved in Every Season',
    subtitle: 'Living with joy and purpose whether single or waiting',
    readingTimeMinutes: 6,
    imageUrl: '/images/stories/ruth-1.webp',
    summary:
      'Modern culture—and sometimes even church culture—can make single adults feel like life hasn’t really started yet. Yet Jesus Himself lived His entire earthly life unmarried, and Paul called singleness a season of undivided devotion and freedom. Your worth, belonging, and calling in Christ are completely whole today, not waiting on a ring.',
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
        body: 'Marriage is a good gift, not the measure of human maturity or spiritual value. Jesus lived the fullest, most deeply loving human life in history as a single man—proving that intimacy with God and rich community are enough for wholeness.',
      },
      {
        title: 'Guard against settling out of loneliness or pressure',
        body: 'Fear of being alone can tempt us to ignore red flags or compromise our core convictions. Bringing loneliness honestly to God and rooting yourself in a healthy church family protects your heart from rushed choices.',
      },
      {
        title: 'Use this season’s unique freedom well',
        body: 'Whether for a season or a lifetime, singleness offers flexibility to travel, host, mentor younger believers, serve in ministry, and build deep friendships across generations.',
      },
      {
        title: 'Trust God’s timing without putting life on pause',
        body: 'Don’t delay hospitality, calling, or joy until “someday.” Plant your garden, welcome people to your table, and walk fully in what God has placed in your hands today.',
      },
    ],
    reflectionPrompt:
      'What good work, friendship, or calling can you invest in right now instead of treating today as a waiting room?',
  },

  // 2. Family & Home (4)
  {
    id: 'lesson-family',
    category: 'Family & Home',
    topic: 'Family',
    title: 'Building a Grace-Filled Home',
    subtitle: 'Humility, quick forgiveness, and loyal care under one roof',
    readingTimeMinutes: 6,
    imageUrl: '/images/stories/ruth-4.webp',
    summary:
      'A godly home is not a museum where nobody ever spills milk, loses patience, or disagrees—it is a workshop of grace where people learn to apologize quickly and love loyally. When Colossians 3 talks about compassion, kindness, humility, and bearing with one another, the very first place those virtues are tested is behind our own front door.',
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
        title: 'Out-serve each other in everyday chores',
        body: 'It is easy to be polite to strangers and short-tempered with the people we live with. Putting on Jesus’ “towel and basin” in the kitchen—doing the dishes nobody wants to do or greeting each other warmly after work—sets the emotional temperature of a home.',
      },
      {
        title: 'Make “I’m sorry, please forgive me” completely normal',
        body: 'Homes grow tense when pride refuses to admit fault. When parents and children alike apologize quickly instead of sweeping hurts under the rug, grace becomes real and tangible.',
      },
      {
        title: 'Protect unhurried family rhythms',
        body: 'Busy schedules can reduce a family to roommates passing in the hallway. Guarding even two or three screen-free dinners a week, a Sabbath walk, or a short evening prayer keeps hearts connected.',
      },
      {
        title: 'Invite God to be the true Builder',
        body: 'Psalm 127 reminds us that human effort alone cannot create lasting peace. Praying over your home—even when things feel chaotic—places your family under God’s steady care.',
      },
    ],
    reflectionPrompt:
      'What is one simple daily habit that would make your home feel calmer, warmer, and kinder this week?',
  },
  {
    id: 'lesson-marriage',
    category: 'Family & Home',
    topic: 'Marriage',
    title: 'Marriage: Two Imperfect People, One Team',
    subtitle: 'Mutual respect, tenderness, and sacrificial love',
    readingTimeMinutes: 7,
    imageUrl: '/images/stories/wedding-cana-1.webp',
    summary:
      'Every marriage joins two sinners with different family backgrounds, habits, and blind spots under one roof. Scripture never pretends marriage is effortless; instead, Ephesians 5 calls both spouses to lay down selfishness in imitation of Christ. When two people stop competing to be right and start competing to serve, a marriage becomes a living picture of God’s faithfulness.',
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
        title: 'Fight the problem, never your spouse',
        body: 'When money, schedules, or tiredness spark friction, remember you are on the same team. Attacking character (“you always…”) builds walls; tackling the issue together (“how can we handle this?”) builds trust.',
      },
      {
        title: 'Keep small courtesies alive after the wedding',
        body: 'Saying “thank you” for ordinary tasks, listening with your phone put away, and speaking well of your spouse in public protect warmth from slowly cooling over the years.',
      },
      {
        title: 'Choose sacrificial love over keeping 50/50 score',
        body: 'A 50/50 scorecard breeds constant resentment whenever one partner feels tired or stretched. Giving 100%—especially on days your spouse only has 20% to give—carries a marriage through sickness, parenting, and lean seasons.',
      },
      {
        title: 'Keep Christ as the third strand of the cord',
        body: 'Just as Jesus turned ordinary water into rich wine at the wedding in Cana, inviting Him into your marriage through shared prayer and forgiveness turns everyday routine into lasting joy.',
      },
    ],
    reflectionPrompt:
      'What is one specific appreciation or encouragement you can speak aloud to your spouse or loved one today?',
  },
  {
    id: 'lesson-parenting',
    category: 'Family & Home',
    topic: 'Parenting',
    title: 'Parenting With Steady Grace',
    subtitle: 'Guiding young hearts without crushing their spirit',
    readingTimeMinutes: 6,
    imageUrl: '/images/stories/lost-sheep-1.webp',
    summary:
      'Parenting is one of the most humbling callings in life—it stretches your patience, exposes your weaknesses, and sends you to prayer daily. Deuteronomy 6 pictures faith being passed down naturally in everyday conversations, while Ephesians 6 warns parents not to provoke children with harsh anger. God doesn’t ask for perfect parents; He asks for faithful, humble ones who reflect His own fatherly patience.',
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
        title: 'Teach along the road, not only in formal lectures',
        body: 'Children rarely remember long speeches, but they closely watch how you treat waiters, handle traffic, and respond when plans fall apart. Car rides, bedtime prayers, and nature walks are the best classrooms for faith.',
      },
      {
        title: 'Correct behavior without shaming the child',
        body: 'Healthy boundaries give kids security, while yelling or sarcasm wounds their spirit. Disciplining calmly—explaining why a boundary matters and reassuring them of your love afterward—shapes character without breaking trust.',
      },
      {
        title: 'Let your kids see you ask God for help',
        body: 'Admitting “Daddy lost his patience—I’m sorry, let’s pray together” teaches children far more about the gospel than pretending adults never sin.',
      },
      {
        title: 'Entrust their future to the Good Shepherd',
        body: 'You are called to sow seeds faithfully, not to control every outcome. God loves your children even more deeply than you do and pursues them through every season.',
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
    readingTimeMinutes: 6,
    imageUrl: '/images/stories/abraham-stars-1.webp',
    summary:
      'The fifth commandment is the first commandment with a promise: “Honor your father and your mother.” Yet for many people, family history includes both deep gratitude and complicated wounds. Scripture shows us how to honor and care for aging parents practically—like Jesus caring for Mary from the cross—while trusting God to heal old generational patterns.',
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
        title: 'Even in agony on the cross, Jesus cared for His mother',
        body: 'Honoring parents isn’t just polite words on Mother’s Day; it means practical care, patience, phone calls, and ensuring aging elders are never forgotten or left isolated.',
      },
      {
        title: 'Honor does not mean repeating unhealthy habits',
        body: 'You can treat your parents with dignity and gratitude while choosing in Christ to break cycles of harshness, silence, or anxiety for the next generation.',
      },
      {
        title: 'Practice patience as roles reverse',
        body: 'Caring for aging parents whose memory or strength is fading takes tremendous tenderness. Ask God for the same patience He shows us when we are weak.',
      },
      {
        title: 'Pray for grace where family history hurts',
        body: 'If your relationship with a parent was painful or distant, honor may look like forgiving them in prayer and keeping healthy, respectful boundaries.',
      },
    ],
    reflectionPrompt:
      'Is there a parent, grandparent, or elder in your family or church you can call, visit, or help this week?',
  },

  // 3. Peace & Emotions (4)
  {
    id: 'lesson-peace',
    category: 'Peace & Emotions',
    topic: 'Anxiety & Peace',
    title: 'Peace When Your Mind Won’t Quiet Down',
    subtitle: 'Trading anxious loops for God’s steady presence',
    readingTimeMinutes: 6,
    imageUrl: '/images/stories/walks-water-1.webp',
    summary:
      'Sleepless nights, racing “what-if” thoughts, and tight shoulders affect even sincere believers. Notice that Jesus and Paul never mocked anxious hearts; instead, they gave a gentle, practical pathway out of panic—naming every fear directly to God, anchoring our minds in gratitude, and trusting Him with tomorrow one day at a time.',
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
        title: 'Name the specific worry out loud to God',
        body: 'Vague dread grows huge in the dark, but turning a swirling fear into a clear, honest prayer shrinks its power. Tell God the exact bill, diagnosis, or conversation keeping you awake—He welcomes every detail.',
      },
      {
        title: 'Pair every request with thanksgiving',
        body: 'Paul deliberately joins prayer with thanksgiving in Philippians 4:6. Remembering three concrete ways God carried you through last year reminds your heart that the same Shepherd holds tonight.',
      },
      {
        title: 'Live inside today’s 24 hours',
        body: 'Jesus reminded us in Matthew 6 that tomorrow’s grace hasn’t arrived yet because tomorrow isn’t here. God supplies strength for today’s load—not for ten hypothetical disasters next month.',
      },
      {
        title: 'Let God’s peace stand guard over your heart',
        body: 'The word Paul uses for peace “guarding” your mind in Philippians 4:7 is a military term for a sentry at a city gate. You don’t have to manufacture calm by yourself; God’s Spirit stands watch over you.',
      },
    ],
    reflectionPrompt:
      'Write or pray one specific worry you can hand over to God tonight, alongside one concrete thing you are thankful for.',
  },
  {
    id: 'lesson-loneliness',
    category: 'Peace & Emotions',
    topic: 'Loneliness',
    title: 'When You Feel Unseen or Alone',
    subtitle: 'The God who sees Hagar, Elijah, and you',
    readingTimeMinutes: 6,
    imageUrl: '/images/stories/elijah-carmel-1.webp',
    summary:
      'You can sit in a crowded room—or scroll a phone full of contacts—and still feel deeply unseen. Scripture never hides loneliness: Hagar wept alone in the desert, Elijah sat exhausted under a broom tree thinking he was the last faithful person alive, and Paul felt abandoned in prison. In each case, God drew near personally before changing their circumstances.',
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
        title: 'Remember “El Roi”—the God who sees you',
        body: 'When Hagar fled into the wilderness feeling disposable, the angel of the Lord met her by a spring and she named Him “The God Who Sees Me” (Genesis 16:13). You are never invisible to heaven.',
      },
      {
        title: 'Care for your body like God cared for Elijah',
        body: 'When Elijah collapsed in despair thinking he was completely alone (1 Kings 19), God didn’t scold him—He let him sleep and sent warm bread and water. Exhaustion makes loneliness feel twice as heavy.',
      },
      {
        title: 'Take one small, brave step toward community',
        body: 'Psalm 68 promises God sets the lonely in families—often through a local church small group, choir, or service team. Saying “yes” to one weekly gathering gives God room to build real friendships.',
      },
      {
        title: 'Look for another lonely person to encourage',
        body: 'Sometimes the quickest cure for isolation is noticing someone else sitting alone at church, work, or in your neighborhood and offering them warmth.',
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
    readingTimeMinutes: 6,
    imageUrl: '/images/stories/jonah-1.webp',
    summary:
      'Anger itself isn’t always sin—Jesus felt righteous anger at hypocrisy and injustice—yet uncontrolled anger quickly turns into a wildfire that scorches the people we love most. Ephesians 4 gives us a clear rule of thumb: feel the emotion honestly, refuse to let it drive you into sin, and settle things before bedtime so bitterness never takes root.',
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
        title: 'Look underneath the anger for the real hurt',
        body: 'Anger is often a loud bodyguard protecting deeper feelings of fear, embarrassment, exhaustion, or feeling unappreciated. Asking God “Why am I really this upset?” helps cool the temperature.',
      },
      {
        title: 'Never reply at peak heat',
        body: 'Text messages and sharp comebacks sent in the first ten seconds of anger leave scars that take months to heal. Stepping outside for a five-minute walk or praying silently buys room for wisdom.',
      },
      {
        title: 'Lower your volume instead of matching theirs',
        body: 'Proverbs 15:1 is practical physics: harsh words pour gasoline on a fire, while a calm, gentle answer drains oxygen from an argument.',
      },
      {
        title: 'Settle things before the sun goes down',
        body: 'Going to sleep stewing over an offense gives bitterness a foothold overnight. Even a brief “I’m still cooling off, but I love you and want us to talk calmly tomorrow” keeps the door open.',
      },
    ],
    reflectionPrompt:
      'When you feel irritation rising today, what three-second pause or prayer can you practice before speaking?',
  },
  {
    id: 'lesson-shame',
    category: 'Peace & Emotions',
    topic: 'Guilt & Shame',
    title: 'Freedom From Guilt & Shame',
    subtitle: 'Why Jesus trades condemnation for a clean slate',
    readingTimeMinutes: 6,
    imageUrl: '/images/stories/prodigal-son-1.webp',
    summary:
      'There is a huge difference between healthy conviction and crushing shame. Conviction says, “I did something wrong, and I need Jesus’ grace”; shame whispers, “I am ruined, and God is disgusted with me.” Romans 8:1 shatters that lie forever: in Christ, condemnation is gone—replaced by a Father running down the road to throw His arms around you.',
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
        body: 'Ever since Adam and Eve hid behind fig leaves in Eden, shame has tried to convince us to stay away from God until we clean ourselves up. Jesus invites you to come straight into the light—because only He can wash us clean.',
      },
      {
        title: 'Confession brings immediate relief, not probation',
        body: '1 John 1:9 promises God is “faithful and righteous” to forgive and cleanse—not reluctantly, and not after thirty days of guilt. The moment you confess honestly, grace is already yours.',
      },
      {
        title: 'Stop re-prosecuting what God has already forgiven',
        body: 'If the Judge of the universe has stamped your debt “Paid in Full” at the cross, you don’t have to keep replaying old failures in your head at 2:00 AM.',
      },
      {
        title: 'Receive the robe and ring like the prodigal son',
        body: 'The returning son rehearsed a speech asking to be treated like a hired servant, but his father interrupted him with a robe, a ring, and a feast. Walk today as a restored child, not a servant on probation.',
      },
    ],
    reflectionPrompt:
      'What past mistake are you still carrying in secret regret that Jesus already nailed to the cross?',
  },

  // 4. Character & Wisdom (4)
  {
    id: 'lesson-wisdom',
    category: 'Character & Wisdom',
    topic: 'Wisdom & Speech',
    title: 'Gentle Words & Everyday Wisdom',
    subtitle: 'Slow to speak, quick to listen, steady in choices',
    readingTimeMinutes: 6,
    imageUrl: '/images/stories/solomon-wisdom-1.webp',
    summary:
      'In the Bible, wisdom isn’t high IQ or knowing trivia—it is skillful living under God’s care. James compares our tongue to a tiny spark that can ignite a forest or a small rudder that steers a huge ship. Learning to pause, listen deeply, and ask God for daily clarity transforms both our relationships and our peace of mind.',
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
        title: 'Use words to build up, not score points',
        body: 'Ephesians 4:29 gives a simple filter before speaking or texting: is this true, is it helpful, and does it give grace to the person hearing it? Clever sarcasm may win a laugh, yet quietly bruise a friend.',
      },
      {
        title: 'Listen twice as much as you speak',
        body: 'God gave us two ears and one mouth, and James 1:19 puts listening first. Often people don’t need us to fix their problem immediately—they need to feel truly heard and understood.',
      },
      {
        title: 'Ask God freely whenever you feel stuck',
        body: 'When Solomon asked God for wisdom rather than wealth or power, God was delighted. James 1:5 promises God gives wisdom generously without ever scolding us for needing help.',
      },
      {
        title: 'Trust God beyond what you can calculate',
        body: 'Proverbs 3:5–6 doesn’t say stop thinking—it says don’t make your own limited view the final authority. Acknowledge God in daily decisions, and He will straighten your path.',
      },
    ],
    reflectionPrompt:
      'Where could “slow to speak and quick to listen” change the tone of an important conversation this week?',
  },
  {
    id: 'lesson-humility',
    category: 'Character & Wisdom',
    topic: 'Humility',
    title: 'Humility in a Self-Promoting World',
    subtitle: 'Not thinking less of yourself, but thinking of yourself less',
    readingTimeMinutes: 6,
    imageUrl: '/images/stories/paul-silas-1.webp',
    summary:
      'Our world constantly pushes us to prove ourselves, win every room, and curate an impressive image. Jesus flipped that entire system upside down—leaving heaven’s throne to serve fishermen and heal outcasts. True Christian humility isn’t beating yourself up; it is being so secure in God’s love that you are free to forget yourself and lift others up.',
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
        title: 'Humility grows out of security, not weakness',
        body: 'John 13 notes that Jesus knelt to wash His disciples’ feet “knowing that the Father had put all things under His power.” Only someone deeply secure in who they are in God can serve freely without needing applause.',
      },
      {
        title: 'Rejoice when someone else shines',
        body: 'Pride treats every room like a competition; humility celebrates when a coworker gets recognized or a friend’s gift blesses the church.',
      },
      {
        title: 'Stay eager to learn from anyone',
        body: 'Pride insists on being the smartest voice in the room; humility listens to younger people, elders, and quiet voices alike.',
      },
      {
        title: 'Look for unseen service',
        body: 'Pick up the trash nobody noticed, stack the chairs after church, or encourage someone behind the scenes—your Father sees in secret.',
      },
    ],
    reflectionPrompt:
      'What quiet, unnoticed act of service can you offer someone today without expecting credit?',
  },
  {
    id: 'lesson-integrity',
    category: 'Character & Wisdom',
    topic: 'Integrity',
    title: 'Integrity When Nobody Is Watching',
    subtitle: 'Living one honest life in public and in private',
    readingTimeMinutes: 6,
    imageUrl: '/images/stories/joseph-1.webp',
    summary:
      'Integrity means wholeness—being the exact same person in private, on your phone, and in financial decisions as you are on Sabbath or Sunday morning. Joseph’s quiet faithfulness in Potiphar’s house and Daniel’s steady prayer life in Babylon show that God builds public leadership on private character forged when nobody else is looking.',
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
        title: 'Small compromises quietly erode your peace',
        body: 'Exaggerating on a form, cutting corners on the clock, or hiding secret habits feel small in the moment—yet Luke 16:10 reminds us that faithfulness in little things shapes who we become in big ones.',
      },
      {
        title: 'Keep your word even when it costs you',
        body: 'Being someone whose “yes” means yes—returning borrowed items, showing up on time, and keeping confidences—makes you a rare anchor of trust in a flaky world.',
      },
      {
        title: 'Clean integrity brings fearless sleep',
        body: 'When you don’t have to hide messages, remember cover stories, or worry about who finds out, your conscience rests lightly before God.',
      },
      {
        title: 'God sees and honors hidden faithfulness',
        body: 'Joseph spent years doing the right thing in obscurity and prison before God lifted him up. Even if people never notice your honesty, heaven always keeps record.',
      },
    ],
    reflectionPrompt:
      'Is there one small area of work, finances, screen habits, or promises where you want to tighten your integrity this week?',
  },
  {
    id: 'lesson-patience',
    category: 'Character & Wisdom',
    topic: 'Patience & Self-Control',
    title: 'Patience & Self-Control Under Pressure',
    subtitle: 'Fruit that grows slowly in the Spirit’s soil',
    readingTimeMinutes: 6,
    imageUrl: '/images/stories/sower-1.webp',
    summary:
      'Notice that Paul calls patience and self-control “fruit of the Spirit”—not instant superpowers. Fruit grows quietly over seasons through sunshine, rain, and pruning. Whether you’re stuck in traffic, waiting on a slow email, or resisting a late-night impulse, everyday delays are the gym where God strengthens our steadiness.',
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
        title: 'Fruit grows in soil; it isn’t microwaved',
        body: 'Don’t get discouraged if patience doesn’t feel natural overnight. Every time you breathe, pray, and choose gentleness instead of snapping, the Spirit is watering deeper roots inside you.',
      },
      {
        title: 'Self-control protects what matters most',
        body: 'Proverbs compares a person without self-control to a city with broken-down walls. Saying “no” to small impulses—with snacks, spending, scrolling, or sharp words—protects your health, wallet, and relationships.',
      },
      {
        title: 'Treat small delays as unexpected prayer breaks',
        body: 'Red lights, grocery lines, and buffering screens usually frustrate us—yet they can become 30-second reminders to pray for your family or breathe in God’s peace.',
      },
      {
        title: 'Walk at Jesus’ unhurried pace',
        body: 'Even with crowds pressing Him, Jesus never seemed frantic. Slowing your pace lets you actually see and love the people standing right in front of you.',
      },
    ],
    reflectionPrompt:
      'Where do you feel tempted to rush or lose your cool today, and how can you invite the Spirit’s patience right there?',
  },

  // 5. Faith, Prayer & Rest (5)
  {
    id: 'lesson-prayer',
    category: 'Faith, Prayer & Rest',
    topic: 'Prayer',
    title: 'Prayer When Heaven Feels Quiet',
    subtitle: 'Honest conversation with a Father who listens',
    readingTimeMinutes: 6,
    imageUrl: '/images/stories/daniel-lions-1.webp',
    summary:
      'Many believers quietly feel guilty about prayer—wondering if their mind wanders too much or if God gets tired of hearing the same requests. Yet Jesus taught that prayer is simply stepping into a quiet room with a Father who already knows what you need and delights in your voice. You don’t need impressive speeches; you only need to show up honestly.',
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
        title: 'Honesty beats eloquence every time',
        body: 'The Book of Psalms is packed with tears, frustration, wonder, and raw questions. God would far rather hear three messy, truthful sentences from your heart than ten polished religious paragraphs.',
      },
      {
        title: 'Build a small, repeatable quiet rhythm',
        body: 'Daniel prayed three times a day by his open window—not to show off, but because steady habits anchor the soul. Even five phone-free minutes with morning coffee or before sleep keeps your heart connected.',
      },
      {
        title: 'Use Scripture to guide your prayers when stuck',
        body: 'If your mind feels blank, open Psalm 23 or the Lord’s Prayer and turn each phrase into your own prayer for the day ahead.',
      },
      {
        title: 'When words run out, the Spirit intercedes',
        body: 'Romans 8:26 promises that even in wordless sighs, the Holy Spirit translates our groans before the Father. Sitting quietly in God’s presence is itself deep prayer.',
      },
    ],
    reflectionPrompt:
      'If you set aside five quiet minutes today with your phone down, what is the most honest thing you’d tell God?',
  },
  {
    id: 'lesson-doubt',
    category: 'Faith, Prayer & Rest',
    topic: 'Doubt & Faith',
    title: 'Walking Honestly Through Doubt',
    subtitle: '“Lord, I believe; help my unbelief!”',
    readingTimeMinutes: 6,
    imageUrl: '/images/stories/empty-tomb-1.webp',
    summary:
      'Sooner or later, almost every follower of Jesus walks through a season of hard questions—when a prayer goes unanswered, suffering hits close to home, or faith feels dry. Far from rejecting doubters, Jesus gently answered Thomas’s questions and praised a tearful father who cried, “I believe; help my unbelief!” Doubt doesn’t disqualify you from God; it’s an invitation to deeper honesty.',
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
        title: 'Honest questions are not the same as cynical unbelief',
        body: 'Even John the Baptist sent messengers from prison asking if Jesus was truly the Messiah—and Jesus responded by calling John the greatest prophet born of women. Bringing questions to Jesus keeps relationship alive.',
      },
      {
        title: 'Hold onto what you already know is true',
        body: 'When big mysteries feel foggy, anchor yourself to the clear center: the historical life, cross, and empty tomb of Jesus, and the ways God has already met you.',
      },
      {
        title: 'Don’t isolate yourself while wrestling',
        body: 'Thomas missed the first Easter appearance because he wasn’t in the room with the other disciples—and Jesus met him the next week when he came back to the group. Share your questions with a thoughtful friend or pastor.',
      },
      {
        title: 'Keep praying “Help my unbelief”',
        body: 'Notice the father in Mark 9 didn’t wait until his doubt vanished to ask Jesus for help; Jesus healed his son right in the middle of mixed faith and tears.',
      },
    ],
    reflectionPrompt:
      'Is there an honest question about faith or suffering you’ve been afraid to bring directly to Jesus in prayer?',
  },
  {
    id: 'lesson-timing',
    category: 'Faith, Prayer & Rest',
    topic: 'God’s Timing',
    title: 'Trusting God When Answers Feel Delayed',
    subtitle: 'Waiting well between the promise and the fulfillment',
    readingTimeMinutes: 6,
    imageUrl: '/images/stories/red-sea-1.webp',
    summary:
      'Waiting is one of the hardest classrooms in the Christian life—waiting for healing, waiting for a job door to open, waiting for a prodigal loved one to come home. Abraham waited twenty-five years for Isaac, Joseph waited thirteen years in slavery and prison, and Israel stood trapped at the Red Sea before the waters parted. God’s delays are never carelessness; He is weaving things together that we cannot yet see.',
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
        title: 'Delay is not the same as denial',
        body: 'God is often shaping our character inside the waiting room so we are ready to carry the blessing when it arrives.',
      },
      {
        title: 'Do the next faithful thing right where you are',
        body: 'Joseph didn’t sit sulking in prison waiting for his dream to come true—he served faithfully right where he was, and God opened Pharaoh’s door in a single morning.',
      },
      {
        title: 'Expectant waiting renews strength',
        body: 'The Hebrew word for “wait” in Isaiah 40:31 means to braid or bind yourself tightly to God like strands of a rope. Leaning your weight onto Him keeps you from burning out while watching the clock.',
      },
      {
        title: 'Remember how often hindsight proved God right',
        body: 'Look back five years: more than once, a “no” or a delay you once cried over turned out to be God’s quiet protection.',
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
    readingTimeMinutes: 7,
    imageUrl: '/images/stories/creation-eden-1.webp',
    summary:
      'Long before humanity fell into sin or built busy cities, God finished Creation and blessed the seventh day as a sanctuary in time. Sabbath isn’t a dry list of rules—it is God’s weekly gift reminding us that we are beloved sons and daughters, not machines measured by emails or paychecks. When we refuse to stop, we quietly forget who actually holds the world together.',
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
        title: 'Stopping work is a radical act of trust',
        body: 'When Israel gathered manna in the wilderness, God gave a double portion on Friday so they could rest on Saturday. Putting down work and worry says: “God provides for my life even when my hands are still.”',
      },
      {
        title: 'Sabbath is meant for delight, not boredom',
        body: 'Jesus called the Sabbath a gift made for humanity (Mark 2:27). Worshiping with your church family, sharing a warm meal, walking outdoors, singing hymns, and napping restore both body and soul.',
      },
      {
        title: 'Learn Jesus’ “easy yoke” during the week too',
        body: 'In Matthew 11:28–30, Jesus offers rest not by removing all work, but by inviting us to walk beside Him at His unhurried rhythm of grace.',
      },
      {
        title: 'Protect margin before burnout forces you to stop',
        body: 'Psalm 23 notes that sometimes the Shepherd has to “make” sheep lie down because they won’t stop on their own. Honor your limits before exhaustion arrives.',
      },
    ],
    reflectionPrompt:
      'What one chore, work email, or worry can you intentionally lay down this Sabbath to rest and delight in God?',
  },
  {
    id: 'lesson-scripture',
    category: 'Faith, Prayer & Rest',
    topic: 'Reading the Bible',
    title: 'Listening to God Through Scripture',
    subtitle: 'How to read the Bible for relationship, not just information',
    readingTimeMinutes: 6,
    imageUrl: '/images/stories/sinai-1.webp',
    summary:
      'Many people start reading the Bible excited, only to stall out because they treat it like a textbook to rush through rather than a conversation with a living God. Scripture describes itself as daily bread, honey, and a lamp for our feet—meant to be chewed on slowly, prayed over, and lived out one simple step at a time.',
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
        body: 'Ten verses read thoughtfully with a cup of tea and a short prayer will nourish your soul far more than skimming three chapters just to check a box.',
      },
      {
        title: 'Use S.O.A.P. when you don’t know what to journal',
        body: 'Pick one verse (Scripture), notice what it reveals about God (Observation), ask what step it calls you to today (Application), and turn it into a two-line Prayer.',
      },
      {
        title: 'Look for Jesus from Genesis to Revelation',
        body: 'On the road to Emmaus, Jesus showed how the Law, Psalms, and Prophets all point toward His grace and rescue. Every passage makes more sense when read through Christ’s cross.',
      },
      {
        title: 'Read in community as well as alone',
        body: 'Studying Scripture with a church group or friend brings fresh light to passages you might otherwise skip over.',
      },
    ],
    reflectionPrompt:
      'What realistic time of day—even five unhurried minutes—works best for you to open Scripture consistently?',
  },

  // 6. Work, Money & Hard Seasons (4)
  {
    id: 'lesson-generosity',
    category: 'Work, Money & Hard Seasons',
    topic: 'Generosity',
    title: 'Open Hands in a Hurried World',
    subtitle: 'Joyful giving and holding earthly blessings loosely',
    readingTimeMinutes: 6,
    imageUrl: '/images/stories/feeding-5000-1.webp',
    summary:
      'When five thousand hungry people sat on a hillside, a young boy offered five small loaves and two fish—and Jesus multiplied them until twelve baskets were left over. God never asks us to give what we don’t have; He asks for open hands, knowing that generosity frees our hearts from fear and lets us join His work in the world.',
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
        title: 'Generosity loosens money’s grip on your heart',
        body: 'Jesus observed that our hearts follow where we put our treasure. Every time you give cheerfully, you remind your soul that God—not your bank balance—is your true security.',
      },
      {
        title: 'Generosity goes far beyond your wallet',
        body: 'Giving away your time, listening ear, professional skills, rides to church, and meals around your table are all joyful ways of living open-handed.',
      },
      {
        title: 'Give cheerfully and intentionally, not out of guilt',
        body: 'Paul encourages planned, joyful giving (“as he has determined in his heart”), not pressured guilt. Even small, consistent generosity brings unexpected joy.',
      },
      {
        title: 'Offer your “five loaves” to Jesus',
        body: 'Never wait until you’re wealthy to be generous—God delights to multiply ordinary faithfulness right now.',
      },
    ],
    reflectionPrompt:
      'What is one small way you can practice open-handed generosity—with time, hospitality, or resources—this week?',
  },
  {
    id: 'lesson-contentment',
    category: 'Work, Money & Hard Seasons',
    topic: 'Contentment',
    title: 'Contentment Over Comparison',
    subtitle: 'Finding enough in Christ amid endless comparison',
    readingTimeMinutes: 6,
    imageUrl: '/images/stories/noah-1.webp',
    summary:
      'Every scroll through social media quietly invites us to compare our behind-the-scenes reality with somebody else’s highlight reel—leaving us restless for a bigger house, newer car, or different life. Writing from a Roman prison cell, Paul shared that contentment isn’t something we’re born with; it is a secret we learn by discovering that Christ’s presence makes “enough” truly enough.',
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
        title: 'Comparison silently steals today’s joy',
        body: 'Coveting always focuses on the one thing missing while ignoring a hundred gifts right in front of us. Gratitude redirects our eyes back to the daily manna already on our table.',
      },
      {
        title: 'Contentment is learned through practice, not circumstances',
        body: 'Notice Paul’s words: “I have learned the secret.” Whether his pockets were full or empty, his inner peace stayed steady because his joy didn’t depend on comfort.',
      },
      {
        title: 'Anchor contentment in God’s unbreakable promise',
        body: 'Hebrews 13:5 links contentment directly to God’s promise: “I will never leave you nor forsake you.” You already possess the greatest treasure in the universe.',
      },
      {
        title: 'Practice a gratitude audit before buying or scrolling',
        body: 'Before chasing the next upgrade, name five ordinary blessings in your home today and thank God for them by name.',
      },
    ],
    reflectionPrompt:
      'Name three ordinary blessings in your life today that you might normally rush past without thanking God.',
  },
  {
    id: 'lesson-purpose-work',
    category: 'Work, Money & Hard Seasons',
    topic: 'Work & Purpose',
    title: 'Finding Purpose in Everyday Work',
    subtitle: 'Serving Christ wholeheartedly in ordinary tasks',
    readingTimeMinutes: 6,
    imageUrl: '/images/stories/burning-bush-1.webp',
    summary:
      'It’s easy to divide life into “spiritual” hours at church and “ordinary” hours at a desk, kitchen, hospital, or job site. Yet God Himself worked six days in Creation, and Jesus spent roughly thirty years working quietly as a carpenter in Nazareth. Colossians 3 transforms every honest task—even spreadsheets, diapers, and sweeping floors—into wholehearted worship offered to Jesus.',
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
        title: 'No honest work is “second-class” to God',
        body: 'Whether you preach a sermon, drive a delivery truck, teach third-graders, or care for aging parents, God values excellence and love offered in His name.',
      },
      {
        title: 'Remember who your real Boss is',
        body: 'Working “as for the Lord, and not for men” frees you both from laziness when nobody checks up on you and from bitterness when managers fail to notice your effort.',
      },
      {
        title: 'Your workplace is a daily mission field of grace',
        body: 'Calmness under deadline stress, honesty with clients, and kindness toward overlooked coworkers speak loudly about the Savior you follow.',
      },
      {
        title: 'Work from your identity, never for your identity',
        body: 'Because you are already loved in Christ, a bad review or career setback cannot erase your worth.',
      },
    ],
    reflectionPrompt:
      'How can you bring fresh kindness, honesty, or excellence to one ordinary task on your plate tomorrow?',
  },
  {
    id: 'lesson-hope',
    category: 'Work, Money & Hard Seasons',
    topic: 'Grief & Hope',
    title: 'When You Walk Through Grief & Loss',
    subtitle: 'Jesus wept at the tomb—and promised morning is coming',
    readingTimeMinutes: 7,
    imageUrl: '/images/stories/lazarus-1.webp',
    summary:
      'When someone we love dies—or when health, a home, or a dream is lost—shallow clichés only hurt more. The Bible never asks grieving hearts to fake a smile. At Lazarus’s tomb, knowing full well He was about to raise His friend in minutes, Jesus still stood beside Mary and Martha and wept. Our Savior enters our tears now and holds the key to resurrection morning.',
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
        body: 'Psalm 34:18 doesn’t say God waits at a distance until you pull yourself together—He moves closest when your heart feels crushed. Tears are never a sign of weak faith.',
      },
      {
        title: 'Jesus understands grief from the inside',
        body: 'John 11:35—the shortest verse in Scripture—shows that God’s own Son felt the sting of death and wept openly with friends.',
      },
      {
        title: 'Let grief move at an honest pace',
        body: 'Grief comes in waves, especially around holidays and anniversaries. Give yourself and your loved ones permission to mourn honestly while leaning on community.',
      },
      {
        title: 'Friday’s sorrow is not the final word',
        body: 'Because Jesus walked out of His own tomb, parting is temporary for everyone in Christ—and Revelation 21 promises He will personally wipe away every tear.',
      },
    ],
    reflectionPrompt:
      'Who do you know walking through a quiet season of grief who might appreciate a gentle note, meal, or prayer today?',
  },
  ...MORE_LIFE_LESSONS,
  ...EXTRA_LIFE_LESSONS,
  ...MORE_EXTRA_LIFE_LESSONS,
];
