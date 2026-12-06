import type { BibleStory } from '../types/bible';

/**
 * 10 additional 6-beat Parables of Jesus (bringing the Parables section to 20 stories).
 */
export const MORE_PARABLE_STORIES: BibleStory[] = [
  {
    id: 'story-rich-fool',
    slug: 'the-parable-of-the-rich-fool',
    title: 'The Rich Fool',
    subtitle: 'Rich Toward God, Not Just Storehouses',
    testament: 'NT',
    category: 'Parables of Jesus',
    primarySection: 'Parables',
    sections: ['Parables', 'Love & Kindness'],
    scriptureRange: 'Luke 12:13–21',
    readingTimeMinutes: 4,
    coverImageUrl: '/images/stories/rich-fool-1.webp',
    primaryChapterId: 'LUK-12',
    summary:
      'When a wealthy landowner’s fields overflow with grain, he plans bigger barns so he can hoard and relax—only to learn that true security is found in being rich toward God.',
    beats: [
      {
        id: 'rf-1',
        beatNumber: 1,
        title: 'Overflowing Golden Fields',
        narrative:
          '“Watch out! Be on your guard against all kinds of greed,” Jesus warned the crowd. “Life does not consist in an abundance of possessions.” Then He told of a rich man whose land produced a bumper harvest.',
        imageUrl: '/images/stories/rich-fool-1.webp',
        imageAlt: 'A wealthy landowner standing proudly beside vast golden wheat fields overflowing at harvest in warm sunlight',
        scriptureRefs: [{ label: 'Luke 12:15–16', chapterId: 'LUK-12', verseNumber: 16 }],
      },
      {
        id: 'rf-2',
        beatNumber: 2,
        title: '“My Barns Are Too Small!”',
        narrative:
          'Staring at towering stacks of grain, the man wondered to himself: “What shall I do? I have no place to store my crops!” He never once asked who was hungry down the road.',
        imageUrl: '/images/stories/rich-fool-2.webp',
        imageAlt: 'The landowner scratching his chin beside bursting sacks of grain outside full wooden barns',
        scriptureRefs: [{ label: 'Luke 12:17', chapterId: 'LUK-12', verseNumber: 17 }],
      },
      {
        id: 'rf-3',
        beatNumber: 3,
        title: 'Tearing Down to Build Bigger',
        narrative:
          '“This is what I’ll do,” he decided. “I will tear down my barns and build bigger ones, and there I will store my surplus grain—just for myself.”',
        imageUrl: '/images/stories/rich-fool-3.webp',
        imageAlt: 'Builders constructing tall new stone and timber storehouses under a bright afternoon sky',
        scriptureRefs: [{ label: 'Luke 12:18', chapterId: 'LUK-12', verseNumber: 18 }],
      },
      {
        id: 'rf-4',
        beatNumber: 4,
        title: 'Planning Years of Ease',
        narrative:
          '“Then I’ll say to myself: You have plenty of grain laid up for many years. Take life easy; eat, drink and be merry!”',
        imageUrl: '/images/stories/rich-fool-4.webp',
        imageAlt: 'The rich man reclining comfortably on soft cushions at a feast table filled with fruit and bread by lamplight',
        scriptureRefs: [{ label: 'Luke 12:19', chapterId: 'LUK-12', verseNumber: 19 }],
      },
      {
        id: 'rf-5',
        beatNumber: 5,
        title: '“This Very Night…”',
        narrative:
          '“But God said to him, ‘You fool! This very night your life will be demanded from you. Then who will get what you have prepared for yourself?’”',
        imageUrl: '/images/stories/rich-fool-5.webp',
        imageAlt: 'Cool blue moonlight falling across the silent, locked stone storehouses in the quiet night',
        scriptureRefs: [{ label: 'Luke 12:20', chapterId: 'LUK-12', verseNumber: 20 }],
      },
      {
        id: 'rf-6',
        beatNumber: 6,
        title: 'Rich Toward God',
        narrative:
          'Jesus concluded gently: “This is how it will be with whoever stores up things for themselves but is not rich toward God.” True treasure is what we share in love.',
        imageUrl: '/images/stories/rich-fool-6.webp',
        imageAlt: 'A generous family sharing baskets of warm bread and grain with grateful neighbors in golden morning light',
        scriptureRefs: [{ label: 'Luke 12:21', chapterId: 'LUK-12', verseNumber: 21 }],
      },
    ],
    lessonsLearned: [
      {
        title: 'Overflow is an invitation to generosity',
        description:
          'When God blesses us with more than we need, it is meant to bless others—not just build bigger barns.',
        anchorRef: { label: 'Luke 12:17–21', chapterId: 'LUK-12', verseNumber: 21 },
      },
      {
        title: 'Life is measured by love, not possessions',
        description:
          'Being “rich toward God” lasts into eternity.',
        anchorRef: { label: 'Luke 12:15, 21', chapterId: 'LUK-12', verseNumber: 15 },
      },
    ],
    reflectionPrompt:
      'Where has God given you “surplus” lately—time, resources, or kindness—that He might be inviting you to share?',
  },
  {
    id: 'story-lost-coin',
    slug: 'the-parable-of-the-lost-coin',
    title: 'The Lost Coin',
    subtitle: 'Lighting a Lamp Until Every One Is Found',
    testament: 'NT',
    category: 'Parables of Jesus',
    primarySection: 'Parables',
    sections: ['Parables', 'Stories for Kids', 'Love & Kindness'],
    scriptureRange: 'Luke 15:8–10',
    readingTimeMinutes: 4,
    coverImageUrl: '/images/stories/lost-coin-1.webp',
    primaryChapterId: 'LUK-15',
    summary:
      'When a woman loses one precious silver coin out of ten in her dim stone home, she lights an oil lamp, sweeps every corner carefully, and calls her neighbors to rejoice when it shines back in her hand.',
    beats: [
      {
        id: 'coin-1',
        beatNumber: 1,
        title: 'Nine Coins Instead of Ten',
        narrative:
          'Counting her ten cherished silver coins in the evening light, a woman gasped—one was missing! Every single coin mattered deeply to her.',
        imageUrl: '/images/stories/lost-coin-1.webp',
        imageAlt: 'A woman in a modest stone village home counting nine silver coins on a wooden table with a worried expression',
        scriptureRefs: [{ label: 'Luke 15:8', chapterId: 'LUK-15', verseNumber: 8 }],
      },
      {
        id: 'coin-2',
        beatNumber: 2,
        title: 'Lighting a Warm Oil Lamp',
        narrative:
          'Without giving up or saying “Nine is good enough,” she lit a small clay oil lamp to chase the shadows out of her windowless room.',
        imageUrl: '/images/stories/lost-coin-2.webp',
        imageAlt: 'The woman holding a glowing clay oil lamp casting warm golden light across dark stone corners',
        scriptureRefs: [{ label: 'Luke 15:8', chapterId: 'LUK-15', verseNumber: 8 }],
      },
      {
        id: 'coin-3',
        beatNumber: 3,
        title: 'Sweeping Every Quiet Corner',
        narrative:
          'Taking her reed broom, she swept patiently beneath the woven mats, around the water jars, and along every crack in the floor—searching carefully until she found it.',
        imageUrl: '/images/stories/lost-coin-3.webp',
        imageAlt: 'The woman sweeping carefully along the floor beneath earthen water jars by warm lamplight',
        scriptureRefs: [{ label: 'Luke 15:8', chapterId: 'LUK-15', verseNumber: 8 }],
      },
      {
        id: 'coin-4',
        beatNumber: 4,
        title: 'A Glint of Silver!',
        narrative:
          'Suddenly—there it was! A bright glint of silver tucked near the threshold! She scooped it up and held it close with a burst of relief.',
        imageUrl: '/images/stories/lost-coin-4.webp',
        imageAlt: 'A gleaming silver coin sparkling in the lamplight as the smiling woman reaches down to pick it up',
        scriptureRefs: [{ label: 'Luke 15:8–9', chapterId: 'LUK-15', verseNumber: 9 }],
      },
      {
        id: 'coin-5',
        beatNumber: 5,
        title: '“Rejoice With Me!”',
        narrative:
          'Too happy to celebrate alone, she threw open her door and called her friends and neighbors together: “Rejoice with me; I have found my lost coin!”',
        imageUrl: '/images/stories/lost-coin-5.webp',
        imageAlt: 'The joyful woman holding up the found silver coin at her doorway surrounded by smiling village neighbors',
        scriptureRefs: [{ label: 'Luke 15:9', chapterId: 'LUK-15', verseNumber: 9 }],
      },
      {
        id: 'coin-6',
        beatNumber: 6,
        title: 'Joy in Heaven Over One Heart',
        narrative:
          'Jesus smiled at the crowd: “In the same way, I tell you, there is rejoicing in the presence of the angels of God over one sinner who repents.”',
        imageUrl: '/images/stories/lost-coin-6.webp',
        imageAlt: 'Warm golden light shining over Jesus teaching smiling listeners as stars twinkle softly above',
        scriptureRefs: [{ label: 'Luke 15:10', chapterId: 'LUK-15', verseNumber: 10 }],
      },
    ],
    lessonsLearned: [
      {
        title: 'You are never “lost in the crowd” to God',
        description:
          'Like the one missing coin, God searches for you personally with tireless love.',
        anchorRef: { label: 'Luke 15:8–10', chapterId: 'LUK-15', verseNumber: 10 },
      },
      {
        title: 'Heaven celebrates every single return',
        description:
          'Even one person turning back to God brings joy among God’s angels.',
        anchorRef: { label: 'Luke 15:10', chapterId: 'LUK-15', verseNumber: 10 },
      },
    ],
    reflectionPrompt:
      'How does it feel to know God values you so much that He lights a lamp and searches until you are found?',
  },
  {
    id: 'story-persistent-widow',
    slug: 'the-persistent-widow',
    title: 'The Persistent Widow',
    subtitle: 'Praying Always and Never Giving Up',
    testament: 'NT',
    category: 'Parables of Jesus',
    primarySection: 'Parables',
    sections: ['Parables', 'Perseverance & Trials'],
    scriptureRange: 'Luke 18:1–8',
    readingTimeMinutes: 4,
    coverImageUrl: '/images/stories/persistent-widow-1.webp',
    primaryChapterId: 'LUK-18',
    summary:
      'Jesus tells of a brave widow who refuses to give up pleading for justice before an uncaring judge—showing how much more our loving Father hears His children who cry out to Him day and night.',
    beats: [
      {
        id: 'wid-1',
        beatNumber: 1,
        title: 'An Uncaring Town Judge',
        narrative:
          'To teach His disciples that they should always pray and never give up, Jesus told of a town judge who neither feared God nor cared what people thought.',
        imageUrl: '/images/stories/persistent-widow-1.webp',
        imageAlt: 'A stern judge seated high on a stone judgment bench ignoring citizens in a sunlit courtyard',
        scriptureRefs: [{ label: 'Luke 18:1–2', chapterId: 'LUK-18', verseNumber: 2 }],
      },
      {
        id: 'wid-2',
        beatNumber: 2,
        title: 'A Widow’s Brave Plea',
        narrative:
          'In that same town lived a poor widow who had been wronged. With no wealth or powerful friends, she stepped right into the courtroom: “Grant me justice against my adversary!”',
        imageUrl: '/images/stories/persistent-widow-2.webp',
        imageAlt: 'A determined elderly widow in a simple shawl standing bravely before the stone bench speaking her plea',
        scriptureRefs: [{ label: 'Luke 18:3', chapterId: 'LUK-18', verseNumber: 3 }],
      },
      {
        id: 'wid-3',
        beatNumber: 3,
        title: 'Refused Again and Again',
        narrative:
          'For some time the judge refused and waved her away. Yet morning after morning, whenever the court opened, there she stood again—patient, respectful, and unmovable.',
        imageUrl: '/images/stories/persistent-widow-3.webp',
        imageAlt: 'The widow waiting steadfastly at the sunlit courtyard steps day after day while people pass by',
        scriptureRefs: [{ label: 'Luke 18:4', chapterId: 'LUK-18', verseNumber: 4 }],
      },
      {
        id: 'wid-4',
        beatNumber: 4,
        title: '“She Will Wear Me Out!”',
        narrative:
          'Finally the judge sighed to himself: “Even though I don’t fear God or care about people, this widow keeps bothering me—I will see that she gets justice, so she doesn’t wear me out!”',
        imageUrl: '/images/stories/persistent-widow-4.webp',
        imageAlt: 'The weary judge leaning his forehead on his hand as the persistent widow stands calmly before him',
        scriptureRefs: [{ label: 'Luke 18:4–5', chapterId: 'LUK-18', verseNumber: 5 }],
      },
      {
        id: 'wid-5',
        beatNumber: 5,
        title: 'Justice Granted at Last',
        narrative:
          'The judge stamped her scroll and set right what had been stolen. Even a stubborn human judge gave in to steady persistence!',
        imageUrl: '/images/stories/persistent-widow-5.webp',
        imageAlt: 'The relieved widow holding a sealed scroll of justice with grateful tears in warm afternoon light',
        scriptureRefs: [{ label: 'Luke 18:5–6', chapterId: 'LUK-18', verseNumber: 6 }],
      },
      {
        id: 'wid-6',
        beatNumber: 6,
        title: 'How Much More Our Loving Father!',
        narrative:
          '“And will not God bring about justice for His chosen ones, who cry out to Him day and night?” Jesus asked. God is not a reluctant judge—He is a loving Father who listens.',
        imageUrl: '/images/stories/persistent-widow-6.webp',
        imageAlt: 'A peaceful believer praying beside an open window at dawn bathed in warm golden sunlight',
        scriptureRefs: [{ label: 'Luke 18:7–8', chapterId: 'LUK-18', verseNumber: 7 }],
      },
    ],
    lessonsLearned: [
      {
        title: 'Always pray and never lose heart',
        description:
          'Delay does not mean God is ignoring you; keep bringing your heart honestly to Him.',
        anchorRef: { label: 'Luke 18:1, 7', chapterId: 'LUK-18', verseNumber: 1 },
      },
      {
        title: 'God is the opposite of an uncaring judge',
        description:
          'If even a selfish judge answered persistence, how eagerly will our loving Father care for us!',
        anchorRef: { label: 'Luke 18:6–7', chapterId: 'LUK-18', verseNumber: 7 },
      },
    ],
    reflectionPrompt:
      'What prayer have you been tempted to stop praying—and can you bring it to God again today with fresh trust?',
  },
  {
    id: 'story-wise-foolish-builders',
    slug: 'the-wise-and-foolish-builders',
    title: 'Wise & Foolish Builders',
    subtitle: 'Building Life on Solid Rock',
    testament: 'NT',
    category: 'Parables of Jesus',
    primarySection: 'Parables',
    sections: ['Parables', 'Stories for Kids', 'Courage & Faith'],
    scriptureRange: 'Matthew 7:24–27',
    readingTimeMinutes: 4,
    coverImageUrl: '/images/stories/wise-builders-1.webp',
    primaryChapterId: 'MAT-7',
    summary:
      'At the close of the Sermon on the Mount, Jesus compares two builders: one who digs deep to lay his house on solid rock, and one who builds fast on shifting sand—until the storm tests both.',
    beats: [
      {
        id: 'bld-1',
        beatNumber: 1,
        title: 'Two Builders Choose Their Ground',
        narrative:
          '“Everyone who hears these words of Mine and puts them into practice is like a wise man who built his house on the rock,” Jesus began beside the sunlit hills of Galilee.',
        imageUrl: '/images/stories/wise-builders-1.webp',
        imageAlt: 'Two builders inspecting land in Galilee—one pointing toward high solid bedrock, the other toward flat sandy ground near a dry stream',
        scriptureRefs: [{ label: 'Matthew 7:24', chapterId: 'MAT-7', verseNumber: 24 }],
      },
      {
        id: 'bld-2',
        beatNumber: 2,
        title: 'Digging Deep Into Solid Rock',
        narrative:
          'The wise builder worked patiently, chiseling deep into solid bedrock before setting his first stone. It took extra sweat, yet his foundation was unshakable.',
        imageUrl: '/images/stories/wise-builders-2.webp',
        imageAlt: 'The wise builder carefully laying heavy foundation stones anchored into solid pale bedrock in warm sunlight',
        scriptureRefs: [{ label: 'Matthew 7:24–25', chapterId: 'MAT-7', verseNumber: 24 }],
      },
      {
        id: 'bld-3',
        beatNumber: 3,
        title: 'A Quick House on Smooth Sand',
        narrative:
          'Down in the valley, the foolish builder skipped the hard digging and threw up a fine-looking house right on soft, loose sand. In sunny weather, both houses looked just as nice!',
        imageUrl: '/images/stories/wise-builders-3.webp',
        imageAlt: 'A neat timber-and-plaster house standing quickly on smooth golden sand beside a dry riverbed',
        scriptureRefs: [{ label: 'Matthew 7:26', chapterId: 'MAT-7', verseNumber: 26 }],
      },
      {
        id: 'bld-4',
        beatNumber: 4,
        title: 'Dark Clouds and Rising Floods',
        narrative:
          'Then winter storms rolled in! Rain poured down in sheets, dry creek beds turned into roaring flash floods, and fierce winds slammed against both houses.',
        imageUrl: '/images/stories/wise-builders-4.webp',
        imageAlt: 'Heavy rainstorms and rushing brown floodwaters sweeping through the valley beneath dark storm clouds',
        scriptureRefs: [{ label: 'Matthew 7:25, 27', chapterId: 'MAT-7', verseNumber: 25 }],
      },
      {
        id: 'bld-5',
        beatNumber: 5,
        title: 'Sand Washed Away, Rock Standing Firm',
        narrative:
          'Under the pounding floodwaters, the sand melted away—and with a great crash, the house on sand collapsed! High on the rock, the wise builder’s home never budged an inch.',
        imageUrl: '/images/stories/wise-builders-5.webp',
        imageAlt: 'The stone house on solid rock standing warm and sturdy with a glowing window while the sandy house collapses into floodwaters below',
        scriptureRefs: [{ label: 'Matthew 7:25, 27', chapterId: 'MAT-7', verseNumber: 27 }],
      },
      {
        id: 'bld-6',
        beatNumber: 6,
        title: 'Hearing and Living Jesus’ Words',
        narrative:
          'Storms come to every life. What holds us steady isn’t merely hearing Jesus’ words on Sunday, but trusting and practicing them every day.',
        imageUrl: '/images/stories/wise-builders-6.webp',
        imageAlt: 'Clear golden morning sunlight breaking over the sturdy stone house on the rock after the storm',
        scriptureRefs: [{ label: 'Matthew 7:24–25', chapterId: 'MAT-7', verseNumber: 24 }],
      },
    ],
    lessonsLearned: [
      {
        title: 'Practice turns hearing into a rock foundation',
        description:
          'Both builders heard Jesus’ words—the difference was putting them into action.',
        anchorRef: { label: 'Matthew 7:24', chapterId: 'MAT-7', verseNumber: 24 },
      },
      {
        title: 'Foundations are tested when storms arrive',
        description:
          'Building quietly on Christ today prepares us for unexpected storms tomorrow.',
        anchorRef: { label: 'Matthew 7:25', chapterId: 'MAT-7', verseNumber: 25 },
      },
    ],
    reflectionPrompt:
      'Which teaching of Jesus do you want to put into concrete practice this week so your life rests on solid rock?',
  },
  {
    id: 'story-wheat-weeds',
    slug: 'the-wheat-and-the-weeds',
    title: 'The Wheat & the Weeds',
    subtitle: 'Patience While the Harvest Grows',
    testament: 'NT',
    category: 'Parables of Jesus',
    primarySection: 'Parables',
    sections: ['Parables', 'Perseverance & Trials'],
    scriptureRange: 'Matthew 13:24–30, 36–43',
    readingTimeMinutes: 5,
    coverImageUrl: '/images/stories/wheat-weeds-1.webp',
    primaryChapterId: 'MAT-13',
    summary:
      'When an enemy secretly scatters weeds among a farmer’s good wheat, the wise owner tells his eager workers not to yank them up early—protecting the tender wheat until harvest day.',
    beats: [
      {
        id: 'whw-1',
        beatNumber: 1,
        title: 'Good Seed in Rich Soil',
        narrative:
          '“The kingdom of heaven is like a man who sowed good seed in his field,” Jesus taught. At sunrise, the farmer walked his plowed rows scattering clean, healthy wheat.',
        imageUrl: '/images/stories/wheat-weeds-1.webp',
        imageAlt: 'A farmer scattering golden wheat seed across freshly plowed dark earth at warm sunrise',
        scriptureRefs: [{ label: 'Matthew 13:24', chapterId: 'MAT-13', verseNumber: 24 }],
      },
      {
        id: 'whw-2',
        beatNumber: 2,
        title: 'An Enemy in the Night',
        narrative:
          'But while everyone slept, his enemy crept across the field in the dark and sowed bitter weeds right among the wheat, then slipped away.',
        imageUrl: '/images/stories/wheat-weeds-2.webp',
        imageAlt: 'A cloaked figure creeping through the moonlit field scattering dark weed seeds across the soil',
        scriptureRefs: [{ label: 'Matthew 13:25', chapterId: 'MAT-13', verseNumber: 25 }],
      },
      {
        id: 'whw-3',
        beatNumber: 3,
        title: '“Should We Pull Up the Weeds?”',
        narrative:
          'When green shoots sprouted and heads of grain formed, workers spotted the weeds mixed everywhere. “Master, didn’t you sow good seed? Do you want us to go and pull them up?”',
        imageUrl: '/images/stories/wheat-weeds-3.webp',
        imageAlt: 'Surprised farmworkers kneeling in the green field pointing out thorny weeds growing beside young wheat stalks',
        scriptureRefs: [{ label: 'Matthew 13:26–28', chapterId: 'MAT-13', verseNumber: 28 }],
      },
      {
        id: 'whw-4',
        beatNumber: 4,
        title: '“Let Both Grow Together Until Harvest”',
        narrative:
          '“No!” the wise farmer answered. “Because while you are pulling the weeds, you may uproot the wheat with them. Let both grow together until the harvest.”',
        imageUrl: '/images/stories/wheat-weeds-4.webp',
        imageAlt: 'The wise farmer gently holding a green wheat stalk showing its tangled roots beside his attentive workers',
        scriptureRefs: [{ label: 'Matthew 13:29–30', chapterId: 'MAT-13', verseNumber: 30 }],
      },
      {
        id: 'whw-5',
        beatNumber: 5,
        title: 'Golden Harvest Under Open Sky',
        narrative:
          'All summer long, sun and rain nourished the wheat until it stood tall and golden—ready for the reapers to gather safely into the farmer’s barn.',
        imageUrl: '/images/stories/wheat-weeds-5.webp',
        imageAlt: 'Tall golden wheat swaying peacefully in warm summer sunlight as harvesters gather bundles into a barn',
        scriptureRefs: [{ label: 'Matthew 13:30', chapterId: 'MAT-13', verseNumber: 30 }],
      },
      {
        id: 'whw-6',
        beatNumber: 6,
        title: 'Shining Like the Sun',
        narrative:
          'Later, Jesus explained to His disciples that God Himself will sort everything fairly at the end of the age—and “the righteous will shine like the sun in the kingdom of their Father.”',
        imageUrl: '/images/stories/wheat-weeds-6.webp',
        imageAlt: 'Radiant golden sunset light glowing across a peaceful harvested valley and open barn doors',
        scriptureRefs: [{ label: 'Matthew 13:36–43', chapterId: 'MAT-13', verseNumber: 43 }],
      },
    ],
    lessonsLearned: [
      {
        title: 'Leave final judgment in God’s wise hands',
        description:
          'We don’t have to fix or judge everyone around us; God sees every heart clearly.',
        anchorRef: { label: 'Matthew 13:29–30', chapterId: 'MAT-13', verseNumber: 30 },
      },
      {
        title: 'Keep growing faithfully right where you are',
        description:
          'Even in a mixed, imperfect world, God’s good seed bears golden fruit.',
        anchorRef: { label: 'Matthew 13:43', chapterId: 'MAT-13', verseNumber: 43 },
      },
    ],
    reflectionPrompt:
      'Where do you need God’s patience right now instead of trying to “pull up the weeds” yourself?',
  },
  {
    id: 'story-great-banquet',
    slug: 'the-parable-of-the-great-banquet',
    title: 'The Great Banquet',
    subtitle: 'Everyone Invited to the Father’s Table',
    testament: 'NT',
    category: 'Parables of Jesus',
    primarySection: 'Parables',
    sections: ['Parables', 'Love & Kindness'],
    scriptureRange: 'Luke 14:15–24',
    readingTimeMinutes: 5,
    coverImageUrl: '/images/stories/great-banquet-1.webp',
    primaryChapterId: 'LUK-14',
    summary:
      'When honored guests make polite excuses to skip a generous host’s great feast, he sends his servant into the alleys and country lanes to fill his banquet hall with the poor, the lonely, and the overlooked.',
    beats: [
      {
        id: 'ban-1',
        beatNumber: 1,
        title: 'A Feast Prepared With Joy',
        narrative:
          'A generous host prepared a grand banquet—roasting tender meat, baking fresh loaves, lighting warm lanterns, and inviting many guests to share his table.',
        imageUrl: '/images/stories/great-banquet-1.webp',
        imageAlt: 'A warm grand banquet hall set with long wooden tables, glowing oil lamps, bread, and fruit waiting for guests',
        scriptureRefs: [{ label: 'Luke 14:16–17', chapterId: 'LUK-14', verseNumber: 16 }],
      },
      {
        id: 'ban-2',
        beatNumber: 2,
        title: '“Come, Everything Is Now Ready!”',
        narrative:
          'At suppertime, he sent his servant to announce: “Come, for everything is now ready!” Yet one after another, the invited guests began making excuses.',
        imageUrl: '/images/stories/great-banquet-2.webp',
        imageAlt: 'A polite servant standing at a wealthy courtyard door while a busy guest waves him away toward his fields',
        scriptureRefs: [{ label: 'Luke 14:17–18', chapterId: 'LUK-14', verseNumber: 17 }],
      },
      {
        id: 'ban-3',
        beatNumber: 3,
        title: 'Too Busy for the Feast',
        narrative:
          '“I just bought a field and must see it,” said the first. “I bought five pairs of oxen,” said the second. “I just got married,” said the third. Good things crowded out the best invitation of all.',
        imageUrl: '/images/stories/great-banquet-3.webp',
        imageAlt: 'Another guest turning back inside his house busy with oxen and trade ledgers as sunset fades',
        scriptureRefs: [{ label: 'Luke 14:18–20', chapterId: 'LUK-14', verseNumber: 20 }],
      },
      {
        id: 'ban-4',
        beatNumber: 4,
        title: '“Go Out Quickly Into the Streets and Alleys!”',
        narrative:
          'Refusing to let his feast go to waste, the host told his servant: “Go out quickly into the streets and alleys of the town and bring in the poor, the crippled, the blind, and the lame!”',
        imageUrl: '/images/stories/great-banquet-4.webp',
        imageAlt: 'The kind servant warmly inviting humble, poor, and limping villagers from narrow lantern-lit stone alleys',
        scriptureRefs: [{ label: 'Luke 14:21', chapterId: 'LUK-14', verseNumber: 21 }],
      },
      {
        id: 'ban-5',
        beatNumber: 5,
        title: '“There Is Still Room!”',
        narrative:
          '“Sir, what you ordered has been done, but there is still room!” the servant reported. “Then go out to the roads and country lanes,” the master smiled, “so my house will be full!”',
        imageUrl: '/images/stories/great-banquet-5.webp',
        imageAlt: 'Travelers along dusty country roads smiling in amazement as the servant waves them toward the glowing banquet house',
        scriptureRefs: [{ label: 'Luke 14:22–23', chapterId: 'LUK-14', verseNumber: 22 }],
      },
      {
        id: 'ban-6',
        beatNumber: 6,
        title: 'A Full House of Joy',
        narrative:
          'Soon laughter and gratitude filled every seat at the table. God’s kingdom banquet always has room for anyone humble enough to accept His invitation.',
        imageUrl: '/images/stories/great-banquet-6.webp',
        imageAlt: 'A joyful diverse crowd of humble guests feasting and smiling together around the warmly lit banquet table',
        scriptureRefs: [{ label: 'Luke 14:23–24', chapterId: 'LUK-14', verseNumber: 23 }],
      },
    ],
    lessonsLearned: [
      {
        title: 'Don’t let busyness crowd out God’s invitation',
        description:
          'Even good everyday things can become excuses if they keep us from sitting at Jesus’ table.',
        anchorRef: { label: 'Luke 14:18–20', chapterId: 'LUK-14', verseNumber: 18 },
      },
      {
        title: 'There is still room at God’s table',
        description:
          'No one is too poor, broken, or overlooked to be welcomed as an honored guest.',
        anchorRef: { label: 'Luke 14:21–23', chapterId: 'LUK-14', verseNumber: 22 },
      },
    ],
    reflectionPrompt:
      'What excuse has been keeping you too busy to accept God’s invitation to rest and rejoice with Him today?',
  },
  {
    id: 'story-rich-man-lazarus',
    slug: 'the-rich-man-and-lazarus',
    title: 'The Rich Man & Lazarus',
    subtitle: 'Seeing the Neighbor at Our Gate',
    testament: 'NT',
    category: 'Parables of Jesus',
    primarySection: 'Parables',
    sections: ['Parables', 'Love & Kindness'],
    scriptureRange: 'Luke 16:19–31',
    readingTimeMinutes: 5,
    coverImageUrl: '/images/stories/rich-lazarus-1.webp',
    primaryChapterId: 'LUK-16',
    summary:
      'Jesus contrasts a wealthy man who feasts daily without noticing the starving beggar Lazarus at his gate—reminding us that eternity reveals the true worth of compassion and listening to God’s Word today.',
    beats: [
      {
        id: 'rml-1',
        beatNumber: 1,
        title: 'Purple Robes and Daily Feasts',
        narrative:
          'There was a rich man dressed in purple and fine linen who lived in luxury every single day behind tall courtyard gates.',
        imageUrl: '/images/stories/rich-lazarus-1.webp',
        imageAlt: 'A wealthy man in royal purple robes feasting at a lavish sunlit courtyard table behind ornate iron gates',
        scriptureRefs: [{ label: 'Luke 16:19', chapterId: 'LUK-16', verseNumber: 19 }],
      },
      {
        id: 'rml-2',
        beatNumber: 2,
        title: 'Lazarus at the Gate',
        narrative:
          'Right outside that very gate lay a poor, sick beggar named Lazarus, longing only for crumbs that fell from the rich man’s table—seen every day, yet passed by without kindness.',
        imageUrl: '/images/stories/rich-lazarus-2.webp',
        imageAlt: 'Humble beggar Lazarus sitting quietly outside the grand stone gate in dusty worn clothes hoping for crumbs',
        scriptureRefs: [{ label: 'Luke 16:20–21', chapterId: 'LUK-16', verseNumber: 20 }],
      },
      {
        id: 'rml-3',
        beatNumber: 3,
        title: 'Carried by Angels to Peace',
        narrative:
          'In time, Lazarus died—and God did not forget him. Angels gently carried the poor man to Abraham’s side, where every pain was comforted forever.',
        imageUrl: '/images/stories/rich-lazarus-3.webp',
        imageAlt: 'Radiant angels gently carrying Lazarus upward into soft golden heavenly light and peaceful rest',
        scriptureRefs: [{ label: 'Luke 16:22', chapterId: 'LUK-16', verseNumber: 22 }],
      },
      {
        id: 'rml-4',
        beatNumber: 4,
        title: 'A Great Chasm Fixed',
        narrative:
          'The rich man also died and faced deep regret across a great chasm. Only then did he notice Lazarus—and realize how completely his earthly wealth had blinded his heart.',
        imageUrl: '/images/stories/rich-lazarus-4.webp',
        imageAlt: 'A solemn wide chasm separating shadowy rocky ground from warm golden heavenly light in the distance',
        scriptureRefs: [{ label: 'Luke 16:23–26', chapterId: 'LUK-16', verseNumber: 26 }],
      },
      {
        id: 'rml-5',
        beatNumber: 5,
        title: '“Listen to Moses and the Prophets”',
        narrative:
          'Begging Abraham to send a messenger to warn his five brothers, the rich man heard the sobering answer: “They have Moses and the Prophets; let them listen to them.” God’s Word already teaches us to love our neighbor today.',
        imageUrl: '/images/stories/rich-lazarus-5.webp',
        imageAlt: 'Warm golden light illuminating an open Hebrew Scripture scroll resting on a stone table',
        scriptureRefs: [{ label: 'Luke 16:27–31', chapterId: 'LUK-16', verseNumber: 29 }],
      },
      {
        id: 'rml-6',
        beatNumber: 6,
        title: 'Opening the Gate Today',
        narrative:
          'Jesus told this parable so we would open our eyes and our gates right now—noticing the “Lazarus” God places in our path while there is still time to love.',
        imageUrl: '/images/stories/rich-lazarus-6.webp',
        imageAlt: 'An open courtyard gate in warm morning sunlight as a kind homeowner shares warm food with a smiling poor neighbor',
        scriptureRefs: [{ label: 'Luke 16:29–31', chapterId: 'LUK-16', verseNumber: 31 }],
      },
    ],
    lessonsLearned: [
      {
        title: 'Love notices the person right outside our gate',
        description:
          'Indifference—walking past need without caring—hardens the heart more than we realize.',
        anchorRef: { label: 'Luke 16:20–21', chapterId: 'LUK-16', verseNumber: 20 },
      },
      {
        title: 'Scripture is already enough to guide us',
        description:
          'We don’t need a dramatic miracle to start loving God and our neighbor today.',
        anchorRef: { label: 'Luke 16:29–31', chapterId: 'LUK-16', verseNumber: 29 },
      },
    ],
    reflectionPrompt:
      'Who is “at your gate” today—someone overlooked who needs a warm word, meal, or helping hand?',
  },
  {
    id: 'story-shrewd-wedding-seats',
    slug: 'the-lowest-seat-at-the-feast',
    title: 'The Lowest Seat at the Feast',
    subtitle: 'True Honor Comes From Humility',
    testament: 'NT',
    category: 'Parables of Jesus',
    primarySection: 'Parables',
    sections: ['Parables', 'Love & Kindness', 'Stories for Kids'],
    scriptureRange: 'Luke 14:7–14',
    readingTimeMinutes: 4,
    coverImageUrl: '/images/stories/lowest-seat-1.webp',
    primaryChapterId: 'LUK-14',
    summary:
      'Noticing dinner guests scrambling for the best seats of honor, Jesus tells a gentle story about choosing the lowest place—and inviting people who can never repay you.',
    beats: [
      {
        id: 'low-1',
        beatNumber: 1,
        title: 'Scrambling for the Best Seats',
        narrative:
          'At a Sabbath dinner, Jesus watched guests elbowing quietly to sit at the head table next to the host. With a warm smile, He shared a parable about true honor.',
        imageUrl: '/images/stories/lowest-seat-1.webp',
        imageAlt: 'Well-dressed guests hurrying eagerly toward cushioned seats near the head of a long feast table',
        scriptureRefs: [{ label: 'Luke 14:7', chapterId: 'LUK-14', verseNumber: 7 }],
      },
      {
        id: 'low-2',
        beatNumber: 2,
        title: '“Do Not Take the Place of Honor”',
        narrative:
          '“When someone invites you to a wedding feast, do not take the place of honor,” Jesus advised, “for a person more distinguished than you may have been invited.”',
        imageUrl: '/images/stories/lowest-seat-2.webp',
        imageAlt: 'An embarrassed guest asked to move down the table as a newly arrived elder is welcomed to the front seat',
        scriptureRefs: [{ label: 'Luke 14:8–9', chapterId: 'LUK-14', verseNumber: 8 }],
      },
      {
        id: 'low-3',
        beatNumber: 3,
        title: 'Choosing the Lowest Place',
        narrative:
          '“Instead, when you are invited, take the lowest place—at the very far end of the table—and sit happily there without pushing yourself forward.”',
        imageUrl: '/images/stories/lowest-seat-3.webp',
        imageAlt: 'A humble smiling guest taking a simple wooden stool quietly at the far end of the sunlit banquet hall',
        scriptureRefs: [{ label: 'Luke 14:10', chapterId: 'LUK-14', verseNumber: 10 }],
      },
      {
        id: 'low-4',
        beatNumber: 4,
        title: '“Friend, Move Up to a Better Place!”',
        narrative:
          '“Then when your host comes, he will say to you, ‘Friend, move up to a better place!’ And you will be honored in the presence of all the other guests.”',
        imageUrl: '/images/stories/lowest-seat-4.webp',
        imageAlt: 'The smiling host clasping the humble guest’s shoulder and guiding him warmly toward the front table',
        scriptureRefs: [{ label: 'Luke 14:10–11', chapterId: 'LUK-14', verseNumber: 10 }],
      },
      {
        id: 'low-5',
        beatNumber: 5,
        title: 'Invite Those Who Cannot Repay You',
        narrative:
          'Then Jesus turned to the host himself: “When you give a luncheon or dinner, do not invite only rich friends who can invite you back. Invite the poor, the crippled, the lame, the blind!”',
        imageUrl: '/images/stories/lowest-seat-5.webp',
        imageAlt: 'A warm outdoor courtyard table filled with smiling humble neighbors, elderly folks, and children sharing bread',
        scriptureRefs: [{ label: 'Luke 14:12–13', chapterId: 'LUK-14', verseNumber: 13 }],
      },
      {
        id: 'low-6',
        beatNumber: 6,
        title: 'Blessed in God’s Kingdom',
        narrative:
          '“Although they cannot repay you, you will be repaid at the resurrection of the righteous.” In Jesus’ kingdom, stepping down in love is the way up.',
        imageUrl: '/images/stories/lowest-seat-6.webp',
        imageAlt: 'Jesus smiling warmly among friends at table in golden evening light',
        scriptureRefs: [{ label: 'Luke 14:11, 14', chapterId: 'LUK-14', verseNumber: 11 }],
      },
    ],
    lessonsLearned: [
      {
        title: 'Humility frees us from chasing status',
        description:
          'Those who humble themselves will be lifted up in God’s time and way.',
        anchorRef: { label: 'Luke 14:10–11', chapterId: 'LUK-14', verseNumber: 11 },
      },
      {
        title: 'Give without expecting payback',
        description:
          'True hospitality welcomes people who have nothing to offer in return.',
        anchorRef: { label: 'Luke 14:12–14', chapterId: 'LUK-14', verseNumber: 14 },
      },
    ],
    reflectionPrompt:
      'How can you choose the “lowest seat” or show no-strings-attached hospitality to someone this week?',
  },
  {
    id: 'story-two-sons',
    slug: 'the-two-sons-in-the-vineyard',
    title: 'The Two Sons in the Vineyard',
    subtitle: 'Actions Speak Louder Than Promises',
    testament: 'NT',
    category: 'Parables of Jesus',
    primarySection: 'Parables',
    sections: ['Parables', 'Stories for Kids'],
    scriptureRange: 'Matthew 21:28–32',
    readingTimeMinutes: 4,
    coverImageUrl: '/images/stories/two-sons-1.webp',
    primaryChapterId: 'MAT-21',
    summary:
      'A father asks both of his sons to work in the vineyard today: one says “No” then changes his heart and goes; the other says “Yes, sir!” with a smile and never shows up.',
    beats: [
      {
        id: 'tws-1',
        beatNumber: 1,
        title: 'A Father’s Morning Request',
        narrative:
          '“What do you think?” Jesus asked the temple leaders. “There was a man who had two sons. He went to the first and said, ‘Son, go and work today in the vineyard.’”',
        imageUrl: '/images/stories/two-sons-1.webp',
        imageAlt: 'A kind father standing in a sunlit courtyard speaking to his first son beside a wooden vineyard gate',
        scriptureRefs: [{ label: 'Matthew 21:28', chapterId: 'MAT-21', verseNumber: 28 }],
      },
      {
        id: 'tws-2',
        beatNumber: 2,
        title: '“I Will Not!”—Then a Change of Heart',
        narrative:
          '“I will not!” the first son answered bluntly. Yet later, thinking about his father’s kindness, his heart softened—he changed his mind, picked up a pruning basket, and went to work.',
        imageUrl: '/images/stories/two-sons-2.webp',
        imageAlt: 'The first son looking thoughtful, turning back toward the sunlit green vineyard carrying a wicker basket',
        scriptureRefs: [{ label: 'Matthew 21:29', chapterId: 'MAT-21', verseNumber: 29 }],
      },
      {
        id: 'tws-3',
        beatNumber: 3,
        title: '“I Will, Sir!”—Yet Never Went',
        narrative:
          'Then the father went to the second son and asked the same thing. “I will, sir!” the second son answered smoothly—yet he stayed comfortably in the shade and never went at all.',
        imageUrl: '/images/stories/two-sons-3.webp',
        imageAlt: 'The second son lounging idly in the shade of a courtyard tree while his father walks away',
        scriptureRefs: [{ label: 'Matthew 21:30', chapterId: 'MAT-21', verseNumber: 30 }],
      },
      {
        id: 'tws-4',
        beatNumber: 4,
        title: 'Working Faithfully Among the Vines',
        narrative:
          'All afternoon, the first son trimmed branches and gathered ripe grapes under the warm sun—showing his love not with polished speeches, but with willing hands.',
        imageUrl: '/images/stories/two-sons-4.webp',
        imageAlt: 'The first son working cheerfully among sunlit grapevine rows filling a basket with purple grapes',
        scriptureRefs: [{ label: 'Matthew 21:29, 31', chapterId: 'MAT-21', verseNumber: 29 }],
      },
      {
        id: 'tws-5',
        beatNumber: 5,
        title: '“Which of the Two Did What His Father Wanted?”',
        narrative:
          '“Which of the two did what his father wanted?” Jesus asked.\n\n“The first,” they answered—realizing that humble repentance beats empty religious promises.',
        imageUrl: '/images/stories/two-sons-5.webp',
        imageAlt: 'Jesus speaking earnestly in the temple courtyard as robed listeners nod thoughtfully',
        scriptureRefs: [{ label: 'Matthew 21:31', chapterId: 'MAT-21', verseNumber: 31 }],
      },
      {
        id: 'tws-6',
        beatNumber: 6,
        title: 'It’s Never Too Late to Turn Around',
        narrative:
          'Even if you said “no” to God yesterday, you can still change your heart, step into His vineyard today, and walk with Him.',
        imageUrl: '/images/stories/two-sons-6.webp',
        imageAlt: 'The father smiling warmly and welcoming his hard-working son at the vineyard gate in golden evening light',
        scriptureRefs: [{ label: 'Matthew 21:31–32', chapterId: 'MAT-21', verseNumber: 32 }],
      },
    ],
    lessonsLearned: [
      {
        title: 'Obedience matters more than polite words',
        description:
          'God values a changed heart that acts over smooth promises that stay on the couch.',
        anchorRef: { label: 'Matthew 21:29–31', chapterId: 'MAT-21', verseNumber: 31 },
      },
      {
        title: 'Changing your mind toward God is always welcomed',
        description:
          'Repentance means turning around—even after an initial “no.”',
        anchorRef: { label: 'Matthew 21:29, 32', chapterId: 'MAT-21', verseNumber: 29 },
      },
    ],
    reflectionPrompt:
      'Have you made a “yes” promise to God lately that still needs your feet to follow through?',
  },
];
