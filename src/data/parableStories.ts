import type { BibleStory } from '../types/bible';

/**
 * 6 iconic 6-beat Parables of Jesus.
 */
export const PARABLE_STORIES: BibleStory[] = [
  {
    id: 'story-parable-talents',
    slug: 'the-parable-of-the-talents',
    title: 'The Parable of the Talents',
    subtitle: 'Faithful With What God Places in Our Hands',
    testament: 'NT',
    category: 'Parables of Jesus',
    primarySection: 'Parables',
    sections: ['Parables', 'Courage & Faith'],
    scriptureRange: 'Matthew 25:14–30',
    readingTimeMinutes: 5,
    coverImageUrl: '/images/stories/talents-1.webp',
    primaryChapterId: 'MAT-25',
    summary:
      'Before leaving on a long journey, a master entrusts bags of gold to three servants—and upon returning, celebrates the two who put his gifts to work with joyful words: “Well done, good and faithful servant!”',
    beats: [
      {
        id: 'tal-1',
        beatNumber: 1,
        title: 'A Master Entrusts His Treasures',
        narrative:
          'Before departing on a long journey, a wealthy master called his three servants together and entrusted his property to them—giving five bags of gold to one, two to another, and one to the third, each according to his ability.',
        imageUrl: '/images/stories/talents-1.webp',
        imageAlt: 'A kind master in a warm sunlit courtyard handing heavy woven bags of gold coins to three attentive servants',
        scriptureRefs: [{ label: 'Matthew 25:14–15', chapterId: 'MAT-25', verseNumber: 15 }],
      },
      {
        id: 'tal-2',
        beatNumber: 2,
        title: 'Putting Five and Two to Work',
        narrative:
          'At once, the servant with five bags went out and traded wisely, earning five more. Likewise, the servant with two bags worked faithfully and doubled them into four.',
        imageUrl: '/images/stories/talents-2.webp',
        imageAlt: 'Two diligent servants working cheerfully in a sunlit marketplace counting grain and olive oil jars',
        scriptureRefs: [{ label: 'Matthew 25:16–17', chapterId: 'MAT-25', verseNumber: 16 }],
      },
      {
        id: 'tal-3',
        beatNumber: 3,
        title: 'Burying One Bag in the Ground',
        narrative:
          'But the third servant walked out into a quiet field, dug a deep hole in the dirt, and buried his master’s gold—letting fear keep him from ever trying.',
        imageUrl: '/images/stories/talents-3.webp',
        imageAlt: 'A fearful servant kneeling in a shadowy olive grove burying a single bag of gold in the soil',
        scriptureRefs: [{ label: 'Matthew 25:18', chapterId: 'MAT-25', verseNumber: 18 }],
      },
      {
        id: 'tal-4',
        beatNumber: 4,
        title: '“Well Done, Good and Faithful Servant!”',
        narrative:
          'After a long time, the master returned. Joyfully the first two servants presented double what they received, and the master beamed equally at both: “Well done, good and faithful servant! Enter into your master’s happiness!”',
        imageUrl: '/images/stories/talents-4.webp',
        imageAlt: 'The master smiling warmly with open arms welcoming the faithful servants back in a golden sunlit hall',
        scriptureRefs: [{ label: 'Matthew 25:19–23', chapterId: 'MAT-25', verseNumber: 21 }],
      },
      {
        id: 'tal-5',
        beatNumber: 5,
        title: 'Excuses Built on Fear',
        narrative:
          'Then the third servant brought back the dirt-stained bag: “I was afraid, so I hid your gold in the ground.” The master sighed—he had never asked for perfection, only faithful courage instead of fear.',
        imageUrl: '/images/stories/talents-5.webp',
        imageAlt: 'The third servant holding out a dusty mud-stained bag with downcast eyes before the disappointed master',
        scriptureRefs: [{ label: 'Matthew 25:24–27', chapterId: 'MAT-25', verseNumber: 25 }],
      },
      {
        id: 'tal-6',
        beatNumber: 6,
        title: 'Joyful Stewardship Today',
        narrative:
          'Jesus told this story so we would never bury the time, kindness, or gifts God gives us—knowing every small act of faithfulness brings joy to our Master’s heart.',
        imageUrl: '/images/stories/talents-6.webp',
        imageAlt: 'Warm golden morning light shining over a thriving orchard where faithful workers share fruit together',
        scriptureRefs: [{ label: 'Matthew 25:21, 29', chapterId: 'MAT-25', verseNumber: 23 }],
      },
    ],
    lessonsLearned: [
      {
        title: 'Faithfulness matters more than size',
        description:
          'The two-bag servant received the exact same praise—“Well done!”—as the five-bag servant.',
        anchorRef: { label: 'Matthew 25:21–23', chapterId: 'MAT-25', verseNumber: 23 },
      },
      {
        title: 'Don’t let fear bury your gifts',
        description:
          'God is a generous Master who delights when we step out and use what He has entrusted to us.',
        anchorRef: { label: 'Matthew 25:25–27', chapterId: 'MAT-25', verseNumber: 25 },
      },
    ],
    reflectionPrompt:
      'What gift, relationship, or opportunity has God placed in your hands that fear might be tempting you to “bury”?',
  },
  {
    id: 'story-mustard-pearl',
    slug: 'the-mustard-seed-and-pearl-of-great-price',
    title: 'The Mustard Seed & Great Pearl',
    subtitle: 'Small Beginnings, Priceless Treasure',
    testament: 'NT',
    category: 'Parables of Jesus',
    primarySection: 'Parables',
    sections: ['Parables', 'Stories for Kids'],
    scriptureRange: 'Matthew 13:31–32, 44–46',
    readingTimeMinutes: 4,
    coverImageUrl: '/images/stories/mustard-pearl-1.webp',
    primaryChapterId: 'MAT-13',
    summary:
      'Beside the Sea of Galilee, Jesus paints two unforgettable pictures of God’s kingdom: a tiny mustard seed growing into a welcoming tree, and a merchant joyfully trading everything for one priceless pearl.',
    beats: [
      {
        id: 'mus-1',
        beatNumber: 1,
        title: 'The Tiniest Seed in the Hand',
        narrative:
          'Sitting by the lake, Jesus held up a tiny mustard seed—no bigger than a grain of pepper. “The kingdom of heaven,” He smiled, “is like a mustard seed that someone planted in a field.”',
        imageUrl: '/images/stories/mustard-pearl-1.webp',
        imageAlt: 'Close view of Jesus’ gentle open palm holding a tiny mustard seed against warm sunlit Galilean hills',
        scriptureRefs: [{ label: 'Matthew 13:31', chapterId: 'MAT-13', verseNumber: 31 }],
      },
      {
        id: 'mus-2',
        beatNumber: 2,
        title: 'Branches Wide Enough for Birds',
        narrative:
          '“Though it is the smallest of all seeds,” Jesus taught, “when it grows, it becomes a tree so large that the birds come and perch in its branches.” God’s kingdom starts quietly, then shelters the world.',
        imageUrl: '/images/stories/mustard-pearl-2.webp',
        imageAlt: 'A lush tall mustard tree in golden afternoon light with colorful birds resting peacefully among its wide green branches',
        scriptureRefs: [{ label: 'Matthew 13:32', chapterId: 'MAT-13', verseNumber: 32 }],
      },
      {
        id: 'mus-3',
        beatNumber: 3,
        title: 'Hidden Treasure in a Field',
        narrative:
          'Then Jesus told of a worker plowing a quiet field whose spade struck a buried chest of treasure! Overjoyed, he covered it safely back up.',
        imageUrl: '/images/stories/mustard-pearl-3.webp',
        imageAlt: 'A surprised farmer kneeling beside a wooden spade in a sunlit field discovering an old buried chest gleaming with gold',
        scriptureRefs: [{ label: 'Matthew 13:44', chapterId: 'MAT-13', verseNumber: 44 }],
      },
      {
        id: 'mus-4',
        beatNumber: 4,
        title: 'A Merchant Searching for Fine Pearls',
        narrative:
          'In another town, a seasoned pearl merchant spent years inspecting gemstones at dusty harbor markets—always hoping to find one truly breathtaking pearl.',
        imageUrl: '/images/stories/mustard-pearl-4.webp',
        imageAlt: 'A traveling merchant examining pearls on a woven cloth at a sunny Mediterranean harbor market',
        scriptureRefs: [{ label: 'Matthew 13:45', chapterId: 'MAT-13', verseNumber: 45 }],
      },
      {
        id: 'mus-5',
        beatNumber: 5,
        title: 'One Pearl Worth Everything',
        narrative:
          'At last he found a pearl of unmatched beauty and glow. Without hesitation, he joyfully sold everything else he owned just to make that one pearl his own.',
        imageUrl: '/images/stories/mustard-pearl-5.webp',
        imageAlt: 'A single luminous iridescent pearl glowing softly in the merchant’s cupped hands',
        scriptureRefs: [{ label: 'Matthew 13:46', chapterId: 'MAT-13', verseNumber: 46 }],
      },
      {
        id: 'mus-6',
        beatNumber: 6,
        title: 'Worth Every Step of Joy',
        narrative:
          'Knowing Jesus is not a gloomy duty—it is discovering a treasure so good that everything else fades happily into second place.',
        imageUrl: '/images/stories/mustard-pearl-6.webp',
        imageAlt: 'Jesus smiling warmly as listeners by the lake reflect in quiet joy under golden sunset light',
        scriptureRefs: [{ label: 'Matthew 13:44–46', chapterId: 'MAT-13', verseNumber: 44 }],
      },
    ],
    lessonsLearned: [
      {
        title: 'Never despise small beginnings',
        description:
          'A mustard-seed prayer or small act of love can grow into shelter for many.',
        anchorRef: { label: 'Matthew 13:31–32', chapterId: 'MAT-13', verseNumber: 32 },
      },
      {
        title: 'Jesus is worth trading everything for—with joy',
        description:
          'Notice the farmer and merchant acted “in his joy”—following Christ is gain, not loss.',
        anchorRef: { label: 'Matthew 13:44–46', chapterId: 'MAT-13', verseNumber: 44 },
      },
    ],
    reflectionPrompt:
      'What “mustard seed” of faith or kindness can you plant today, trusting God to grow it in His time?',
  },
  {
    id: 'story-unforgiving-servant',
    slug: 'the-unforgiving-servant',
    title: 'The Unforgiving Servant',
    subtitle: 'Forgiven Much, Forgiving Freely',
    testament: 'NT',
    category: 'Parables of Jesus',
    primarySection: 'Parables',
    sections: ['Parables', 'Love & Kindness'],
    scriptureRange: 'Matthew 18:21–35',
    readingTimeMinutes: 5,
    coverImageUrl: '/images/stories/unforgiving-servant-1.webp',
    primaryChapterId: 'MAT-18',
    summary:
      'When Peter asks if forgiving seven times is enough, Jesus tells of a servant forgiven an impossible mountain of debt by a merciful king—who then refuses mercy to a fellow servant over a tiny sum.',
    beats: [
      {
        id: 'unf-1',
        beatNumber: 1,
        title: '“How Many Times Shall I Forgive?”',
        narrative:
          'Peter asked Jesus, “Lord, how many times shall I forgive my brother or sister—up to seven times?”\n\nJesus smiled gently: “I tell you, not seven times, but seventy-seven times!” Then He told a story.',
        imageUrl: '/images/stories/unforgiving-servant-1.webp',
        imageAlt: 'Peter asking a question while Jesus speaks gently to the disciples in a sunlit courtyard',
        scriptureRefs: [{ label: 'Matthew 18:21–22', chapterId: 'MAT-18', verseNumber: 22 }],
      },
      {
        id: 'unf-2',
        beatNumber: 2,
        title: 'An Impossible Mountain of Debt',
        narrative:
          'A king began settling accounts when a servant was brought before him owing ten thousand bags of gold—more than a lifetime of lifetimes could ever repay.',
        imageUrl: '/images/stories/unforgiving-servant-2.webp',
        imageAlt: 'A trembling servant kneeling before a wise king seated beside tall ledgers and stacked scrolls in a stone palace hall',
        scriptureRefs: [{ label: 'Matthew 18:23–25', chapterId: 'MAT-18', verseNumber: 24 }],
      },
      {
        id: 'unf-3',
        beatNumber: 3,
        title: 'Canceled in One Breath of Mercy',
        narrative:
          'Falling on his knees, the servant begged for patience. Moved with deep pity, the king didn’t just give him extra time—he canceled the entire impossible debt and let him walk free!',
        imageUrl: '/images/stories/unforgiving-servant-3.webp',
        imageAlt: 'The compassionate king stepping down to lift the weeping servant to his feet in warm golden light',
        scriptureRefs: [{ label: 'Matthew 18:26–27', chapterId: 'MAT-18', verseNumber: 27 }],
      },
      {
        id: 'unf-4',
        beatNumber: 4,
        title: 'Refusing Mercy Over a Few Coins',
        narrative:
          'Yet moments after walking out free, that very servant grabbed a fellow worker who owed him a hundred silver coins, demanded payment, and threw him into prison.',
        imageUrl: '/images/stories/unforgiving-servant-4.webp',
        imageAlt: 'The freed servant angrily pointing at a pleading fellow servant in a dusty alley while shocked onlookers watch',
        scriptureRefs: [{ label: 'Matthew 18:28–30', chapterId: 'MAT-18', verseNumber: 28 }],
      },
      {
        id: 'unf-5',
        beatNumber: 5,
        title: '“Shouldn’t You Have Had Mercy?”',
        narrative:
          'Distressed, the other servants told the king. Calling him back, the king asked: “I canceled all that debt of yours because you begged me. Shouldn’t you have had mercy on your fellow servant just as I had on you?”',
        imageUrl: '/images/stories/unforgiving-servant-5.webp',
        imageAlt: 'The king speaking gravely to the bowed unmerciful servant inside the solemn palace hall',
        scriptureRefs: [{ label: 'Matthew 18:31–34', chapterId: 'MAT-18', verseNumber: 33 }],
      },
      {
        id: 'unf-6',
        beatNumber: 6,
        title: 'Passing Grace Forward',
        narrative:
          'When we remember how much Jesus has freely forgiven us, our own hands open—turning grace received into grace freely shared from the heart.',
        imageUrl: '/images/stories/unforgiving-servant-6.webp',
        imageAlt: 'Two neighbors embracing in reconciliation along a sunlit stone street in warm golden light',
        scriptureRefs: [{ label: 'Matthew 18:35', chapterId: 'MAT-18', verseNumber: 35 }],
      },
    ],
    lessonsLearned: [
      {
        title: 'Our debt to God was far bigger than anyone’s debt to us',
        description:
          'Remembering God’s vast mercy melts our resentment toward others.',
        anchorRef: { label: 'Matthew 18:27, 33', chapterId: 'MAT-18', verseNumber: 33 },
      },
      {
        title: 'Forgiveness is meant to flow forward',
        description:
          'Grace stops flowing when we clutch it for ourselves instead of extending it.',
        anchorRef: { label: 'Matthew 18:35', chapterId: 'MAT-18', verseNumber: 35 },
      },
    ],
    reflectionPrompt:
      'Who do you need to release from a “small coin” debt today in light of the vast grace God has shown you?',
  },
  {
    id: 'story-pharisee-tax-collector',
    slug: 'the-pharisee-and-the-tax-collector',
    title: 'The Pharisee & Tax Collector',
    subtitle: 'The Prayer God Loves to Hear',
    testament: 'NT',
    category: 'Parables of Jesus',
    primarySection: 'Parables',
    sections: ['Parables', 'Love & Kindness'],
    scriptureRange: 'Luke 18:9–14',
    readingTimeMinutes: 4,
    coverImageUrl: '/images/stories/pharisee-tax-1.webp',
    primaryChapterId: 'LUK-18',
    summary:
      'Two men climb the temple steps to pray: one proudly lists his achievements, while the other stands far back, beats his chest, and whispers, “God, have mercy on me, a sinner”—and goes home forgiven.',
    beats: [
      {
        id: 'ptc-1',
        beatNumber: 1,
        title: 'Two Men Go Up to Pray',
        narrative:
          'To some who were confident of their own righteousness and looked down on everyone else, Jesus told a short story about two very different men climbing the temple steps at the hour of prayer.',
        imageUrl: '/images/stories/pharisee-tax-1.webp',
        imageAlt: 'A proud robed Pharisee striding confidently up sunlit stone temple steps while a quiet tax collector walks humbly far behind',
        scriptureRefs: [{ label: 'Luke 18:9–10', chapterId: 'LUK-18', verseNumber: 10 }],
      },
      {
        id: 'ptc-2',
        beatNumber: 2,
        title: 'Standing Proudly Up Front',
        narrative:
          'The Pharisee stood right out in front, lifted his head, and prayed about himself: “God, I thank You that I am not like other people—robbers, evildoers, or even like this tax collector!”',
        imageUrl: '/images/stories/pharisee-tax-2.webp',
        imageAlt: 'The Pharisee standing tall in the center of the temple courtyard looking down his nose toward the distant corner',
        scriptureRefs: [{ label: 'Luke 18:11', chapterId: 'LUK-18', verseNumber: 11 }],
      },
      {
        id: 'ptc-3',
        beatNumber: 3,
        title: 'A Resume Instead of a Prayer',
        narrative:
          'He went right on boasting of fasting twice a week and giving a tenth of everything he got—never once asking God for help or admitting he needed grace.',
        imageUrl: '/images/stories/pharisee-tax-3.webp',
        imageAlt: 'The Pharisee counting on his fingers with a self-satisfied smile beneath grand stone temple arches',
        scriptureRefs: [{ label: 'Luke 18:12', chapterId: 'LUK-18', verseNumber: 12 }],
      },
      {
        id: 'ptc-4',
        beatNumber: 4,
        title: 'Standing Far Off in Humility',
        narrative:
          'Meanwhile, the tax collector stood far away in the shadows. He would not even look up to heaven, but beat his chest in sorrow.',
        imageUrl: '/images/stories/pharisee-tax-4.webp',
        imageAlt: 'The humble tax collector standing alone near a shadowed stone pillar with head bowed low and hand over his heart',
        scriptureRefs: [{ label: 'Luke 18:13', chapterId: 'LUK-18', verseNumber: 13 }],
      },
      {
        id: 'ptc-5',
        beatNumber: 5,
        title: '“God, Have Mercy on Me, a Sinner”',
        narrative:
          'From a broken, honest heart came just seven simple words: “God, have mercy on me, a sinner.” No excuses, no comparisons—only pure trust in God’s kindness.',
        imageUrl: '/images/stories/pharisee-tax-5.webp',
        imageAlt: 'A warm beam of golden sunlight gently falling over the kneeling tax collector in the quiet temple corner',
        scriptureRefs: [{ label: 'Luke 18:13', chapterId: 'LUK-18', verseNumber: 13 }],
      },
      {
        id: 'ptc-6',
        beatNumber: 6,
        title: 'Going Home Right With God',
        narrative:
          'Jesus gave the verdict: “I tell you that this man, rather than the other, went home justified before God. For all those who exalt themselves will be humbled, and those who humble themselves will be exalted.”',
        imageUrl: '/images/stories/pharisee-tax-6.webp',
        imageAlt: 'The forgiven tax collector walking peacefully down the temple steps into warm golden evening light',
        scriptureRefs: [{ label: 'Luke 18:14', chapterId: 'LUK-18', verseNumber: 14 }],
      },
    ],
    lessonsLearned: [
      {
        title: 'Honesty beats spiritual boasting',
        description:
          'God isn’t impressed by comparing ourselves to others; He draws near to honest, humble hearts.',
        anchorRef: { label: 'Luke 18:13–14', chapterId: 'LUK-18', verseNumber: 14 },
      },
      {
        title: 'Mercy is only one honest prayer away',
        description:
          '“God, have mercy on me” is always heard and answered with grace.',
        anchorRef: { label: 'Luke 18:13', chapterId: 'LUK-18', verseNumber: 13 },
      },
    ],
    reflectionPrompt:
      'When you pray, are you ever tempted to list your “good record” instead of simply resting in God’s mercy?',
  },
  {
    id: 'story-ten-bridesmaids',
    slug: 'the-wise-and-foolish-bridesmaids',
    title: 'The Ten Bridesmaids',
    subtitle: 'Oil in Our Lamps, Ready for Joy',
    testament: 'NT',
    category: 'Parables of Jesus',
    primarySection: 'Parables',
    sections: ['Parables', 'Perseverance & Trials'],
    scriptureRange: 'Matthew 25:1–13',
    readingTimeMinutes: 5,
    coverImageUrl: '/images/stories/ten-bridesmaids-1.webp',
    primaryChapterId: 'MAT-25',
    summary:
      'Ten bridesmaids go out with lamps to welcome the bridegroom—five bring extra jars of oil for the long wait, and when the midnight cry rings out, their bright lamps light the way straight into the wedding banquet.',
    beats: [
      {
        id: 'ten-1',
        beatNumber: 1,
        title: 'Waiting for the Bridegroom’s Procession',
        narrative:
          'Ten bridesmaids dressed in festive robes took their oil lamps and went out at dusk to welcome the bridegroom to a joyful village wedding feast.',
        imageUrl: '/images/stories/ten-bridesmaids-1.webp',
        imageAlt: 'Ten young women in warm pastel robes carrying clay oil lamps along a quiet stone lane at twilight',
        scriptureRefs: [{ label: 'Matthew 25:1–2', chapterId: 'MAT-25', verseNumber: 1 }],
      },
      {
        id: 'ten-2',
        beatNumber: 2,
        title: 'Extra Jars of Olive Oil',
        narrative:
          'Five of them were wise—along with their lit lamps, they packed extra flasks of olive oil just in case the wait lasted late into the night. The other five brought lamps with no spare oil.',
        imageUrl: '/images/stories/ten-bridesmaids-2.webp',
        imageAlt: 'Five thoughtful bridesmaids tucking small clay flasks of olive oil beside their glowing lamps',
        scriptureRefs: [{ label: 'Matthew 25:3–4', chapterId: 'MAT-25', verseNumber: 4 }],
      },
      {
        id: 'ten-3',
        beatNumber: 3,
        title: 'Drowsy Under the Midnight Stars',
        narrative:
          'Hour after hour passed, and the bridegroom was delayed. Soon all ten bridesmaids grew drowsy and fell asleep beneath the quiet stars.',
        imageUrl: '/images/stories/ten-bridesmaids-3.webp',
        imageAlt: 'The ten bridesmaids resting peacefully on stone benches under a deep starry night sky as lamps flicker softly',
        scriptureRefs: [{ label: 'Matthew 25:5', chapterId: 'MAT-25', verseNumber: 5 }],
      },
      {
        id: 'ten-4',
        beatNumber: 4,
        title: '“Here’s the Bridegroom! Come Out to Meet Him!”',
        narrative:
          'At midnight a joyful shout rang down the street: “Here’s the bridegroom! Come out to meet him!” All ten woke up and trimmed their lamps.',
        imageUrl: '/images/stories/ten-bridesmaids-4.webp',
        imageAlt: 'Warm torchlight glowing down the distant street as the bridesmaids stand up eagerly trimming their wicks',
        scriptureRefs: [{ label: 'Matthew 25:6–7', chapterId: 'MAT-25', verseNumber: 6 }],
      },
      {
        id: 'ten-5',
        beatNumber: 5,
        title: 'Flickering Wicks & Steady Flames',
        narrative:
          '“Our lamps are going out!” cried the five who brought no spare oil. While they hurried off in the dark to buy more, the wise five poured fresh oil in and burned bright.',
        imageUrl: '/images/stories/ten-bridesmaids-5.webp',
        imageAlt: 'Five bridesmaids pouring golden olive oil from spare flasks as their lamps flare brightly in the night',
        scriptureRefs: [{ label: 'Matthew 25:8–10', chapterId: 'MAT-25', verseNumber: 9 }],
      },
      {
        id: 'ten-6',
        beatNumber: 6,
        title: 'Welcomed Into the Joyful Feast',
        narrative:
          'The five who were ready walked in beside the bridegroom into the warm, glowing wedding banquet! Jesus reminded us: keep your heart’s faith nourished daily so you are always ready for Him.',
        imageUrl: '/images/stories/ten-bridesmaids-6.webp',
        imageAlt: 'Five joyful bridesmaids holding bright lamps stepping through a warm golden banquet doorway filled with celebration',
        scriptureRefs: [{ label: 'Matthew 25:10–13', chapterId: 'MAT-25', verseNumber: 13 }],
      },
    ],
    lessonsLearned: [
      {
        title: 'Quiet daily faith prepares us for big moments',
        description:
          'Like extra oil in a jar, daily prayer and Scripture keep our faith glowing through long waits.',
        anchorRef: { label: 'Matthew 25:4, 13', chapterId: 'MAT-25', verseNumber: 13 },
      },
      {
        title: 'Personal faith cannot be borrowed at the last second',
        description:
          'Each of us is invited to cultivate our own living relationship with Jesus.',
        anchorRef: { label: 'Matthew 25:8–9', chapterId: 'MAT-25', verseNumber: 9 },
      },
    ],
    reflectionPrompt:
      'What small daily habit keeps “oil in your lamp” so your heart stays bright and ready for Jesus?',
  },
  {
    id: 'story-workers-vineyard',
    slug: 'the-workers-in-the-vineyard',
    title: 'The Workers in the Vineyard',
    subtitle: 'Grace That Surprises Everyone',
    testament: 'NT',
    category: 'Parables of Jesus',
    primarySection: 'Parables',
    sections: ['Parables', 'Love & Kindness'],
    scriptureRange: 'Matthew 20:1–16',
    readingTimeMinutes: 5,
    coverImageUrl: '/images/stories/workers-vineyard-1.webp',
    primaryChapterId: 'MAT-20',
    summary:
      'A generous vineyard owner hires workers at sunrise, noon, and even one hour before sunset—and at evening pays every single worker a full day’s wage, revealing how wonderfully generous God’s grace is.',
    beats: [
      {
        id: 'vin-1',
        beatNumber: 1,
        title: 'Hired at Early Sunrise',
        narrative:
          'Early at dawn, a vineyard owner went to the village marketplace, hired workers for a fair full-day’s silver coin, and sent them into his sunlit vineyard.',
        imageUrl: '/images/stories/workers-vineyard-1.webp',
        imageAlt: 'A kind landowner speaking with eager workers in a quiet stone marketplace at golden sunrise',
        scriptureRefs: [{ label: 'Matthew 20:1–2', chapterId: 'MAT-20', verseNumber: 2 }],
      },
      {
        id: 'vin-2',
        beatNumber: 2,
        title: 'Going Back Again at Noon and Afternoon',
        narrative:
          'At nine, at noon, and at three in the afternoon, he returned to the square, saw others still waiting for work, and welcomed them too: “You also go into my vineyard, and I will pay you whatever is right.”',
        imageUrl: '/images/stories/workers-vineyard-2.webp',
        imageAlt: 'Workers happily harvesting purple grapes among sunlit green vineyard rows under warm midday sky',
        scriptureRefs: [{ label: 'Matthew 20:3–5', chapterId: 'MAT-20', verseNumber: 4 }],
      },
      {
        id: 'vin-3',
        beatNumber: 3,
        title: 'Welcomed at the Eleventh Hour',
        narrative:
          'Even at five o’clock—just one hour before sundown!—he found tired men still hoping someone would hire them. “No one has hired us,” they sighed. “Come on into my vineyard too,” he smiled.',
        imageUrl: '/images/stories/workers-vineyard-3.webp',
        imageAlt: 'Late-afternoon workers hurrying cheerfully through the vineyard gate as warm amber sunset light glows',
        scriptureRefs: [{ label: 'Matthew 20:6–7', chapterId: 'MAT-20', verseNumber: 7 }],
      },
      {
        id: 'vin-4',
        beatNumber: 4,
        title: 'A Full Day’s Pay for the Last Ones First',
        narrative:
          'When evening came, the owner called the last workers first—and placed a full silver coin in each of their hands, enough to feed their families tonight!',
        imageUrl: '/images/stories/workers-vineyard-4.webp',
        imageAlt: 'The vineyard owner smiling warmly as he places a silver coin into an amazed eleventh-hour worker’s hand at dusk',
        scriptureRefs: [{ label: 'Matthew 20:8–9', chapterId: 'MAT-20', verseNumber: 9 }],
      },
      {
        id: 'vin-5',
        beatNumber: 5,
        title: '“Are You Envious Because I Am Generous?”',
        narrative:
          'The sunrise workers grumbled when they also received the full coin they had agreed on. Gently the owner answered: “Friend, I am not being unfair to you. Or are you envious because I am generous?”',
        imageUrl: '/images/stories/workers-vineyard-5.webp',
        imageAlt: 'The gracious landowner speaking gently to grumbling early workers beneath warm evening lantern light',
        scriptureRefs: [{ label: 'Matthew 20:10–15', chapterId: 'MAT-20', verseNumber: 15 }],
      },
      {
        id: 'vin-6',
        beatNumber: 6,
        title: 'Grace Is Never Late',
        narrative:
          'In God’s kingdom, nobody earns grace by hours clocked—whether you followed Jesus from childhood or just walked in at the eleventh hour, His generosity is full and free.',
        imageUrl: '/images/stories/workers-vineyard-6.webp',
        imageAlt: 'All the vineyard workers walking home under soft twilight skies carrying bread and smiling in gratitude',
        scriptureRefs: [{ label: 'Matthew 20:16', chapterId: 'MAT-20', verseNumber: 16 }],
      },
    ],
    lessonsLearned: [
      {
        title: 'God’s generosity isn’t stingy math',
        description:
          'God doesn’t pay grace by seniority; He delights to welcome latecomers with full blessing.',
        anchorRef: { label: 'Matthew 20:14–15', chapterId: 'MAT-20', verseNumber: 15 },
      },
      {
        title: 'Rejoice when someone else receives grace',
        description:
          'Another person’s blessing never steals anything from what God has promised you.',
        anchorRef: { label: 'Matthew 20:15', chapterId: 'MAT-20', verseNumber: 15 },
      },
    ],
    reflectionPrompt:
      'Have you ever felt “too late” to start fresh with God—or tempted to compare your work with someone else’s blessing?',
  },
];
