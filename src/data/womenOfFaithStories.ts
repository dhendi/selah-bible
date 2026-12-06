import type { BibleStory } from '../types/bible';

/**
 * Batch 3: 6 6-beat stories celebrating Women of Faith across the Old & New Testaments.
 */
export const WOMEN_OF_FAITH_STORIES: BibleStory[] = [
  {
    id: 'story-sarah-laughter',
    slug: 'sarah-from-waiting-to-laughter',
    title: 'Sarah: From Waiting to Laughter',
    subtitle: '“Is Anything Too Hard for the Lord?”',
    testament: 'OT',
    category: 'Old Testament Classics',
    primarySection: 'Perseverance & Trials',
    sections: ['Perseverance & Trials', 'Stories for Kids', 'Courage & Faith'],
    scriptureRange: 'Genesis 18:1–15; 21:1–7',
    readingTimeMinutes: 5,
    coverImageUrl: '/images/stories/sarah-1.webp',
    primaryChapterId: 'GEN-18',
    summary:
      'After decades of waiting into old age for God’s promised child, Sarah laughs in disbelief behind the tent door—until God turns her doubting chuckle into joyful laughter in the arms of baby Isaac.',
    beats: [
      {
        id: 'sar-1',
        beatNumber: 1,
        title: 'Decades of Waiting Under Desert Skies',
        narrative:
          'Year after year turned into decades as Abraham and Sarah journeyed from tent to tent. God had promised them a family like the stars—yet Sarah’s hair had turned silver, and the cradle stayed empty.',
        imageUrl: '/images/stories/sarah-1.webp',
        imageAlt: 'Elderly Sarah looking thoughtfully out from a warm woven desert tent toward twilight hills',
        scriptureRefs: [{ label: 'Genesis 15:4–6; 18:11', chapterId: 'GEN-18', verseNumber: 11 }],
      },
      {
        id: 'sar-2',
        beatNumber: 2,
        title: 'Three Guests at Mamre',
        narrative:
          'One hot afternoon near the great trees of Mamre, three heavenly visitors arrived at Abraham’s tent. Hurrying joyfully to welcome them, Abraham and Sarah baked fresh bread and served a feast.',
        imageUrl: '/images/stories/sarah-2.webp',
        imageAlt: 'Abraham welcoming three serene guests beneath shady oak trees while warm afternoon light glows',
        scriptureRefs: [{ label: 'Genesis 18:1–8', chapterId: 'GEN-18', verseNumber: 2 }],
      },
      {
        id: 'sar-3',
        beatNumber: 3,
        title: 'A Quiet Laugh Behind the Tent Curtain',
        narrative:
          'Listening behind the tent flap, Sarah heard the Lord say: “I will surely return to you about this time next year, and Sarah your wife will have a son!” Too stunned to believe it at ninety, Sarah laughed quietly to herself.',
        imageUrl: '/images/stories/sarah-3.webp',
        imageAlt: 'Sarah standing just behind a sunlit woven tent curtain covering her surprised smile',
        scriptureRefs: [{ label: 'Genesis 18:9–12', chapterId: 'GEN-18', verseNumber: 12 }],
      },
      {
        id: 'sar-4',
        beatNumber: 4,
        title: '“Is Anything Too Hard for the Lord?”',
        narrative:
          'Gently, the Lord asked: “Why did Sarah laugh? Is anything too hard for the Lord?” Those seven words stayed anchored in Sarah’s heart through every month that followed.',
        imageUrl: '/images/stories/sarah-4.webp',
        imageAlt: 'Warm golden light streaming through the tent entrance as Sarah listens in quiet awe',
        scriptureRefs: [{ label: 'Genesis 18:13–14', chapterId: 'GEN-18', verseNumber: 14 }],
      },
      {
        id: 'sar-5',
        beatNumber: 5,
        title: 'The Promise Kept Right on Time',
        narrative:
          'Just as the Lord had promised, at the very time He had set, Sarah gave birth to a baby boy! Abraham and Sarah named him Isaac—which means “He laughs.”',
        imageUrl: '/images/stories/sarah-5.webp',
        imageAlt: 'Joyful elderly Sarah cradling newborn baby Isaac wrapped in soft cream linen in warm morning light',
        scriptureRefs: [{ label: 'Genesis 21:1–3', chapterId: 'GEN-21', verseNumber: 2 }],
      },
      {
        id: 'sar-6',
        beatNumber: 6,
        title: '“God Has Brought Me Laughter!”',
        narrative:
          'Holding her miracle son, Sarah beamed: “God has brought me laughter, and everyone who hears about this will laugh with me!” What looked impossible to human eyes was effortless for God.',
        imageUrl: '/images/stories/sarah-6.webp',
        imageAlt: 'Abraham and Sarah smiling together holding baby Isaac under bright golden desert morning light',
        scriptureRefs: [{ label: 'Genesis 21:6–7', chapterId: 'GEN-21', verseNumber: 6 }],
      },
    ],
    lessonsLearned: [
      {
        title: 'Nothing is too hard for the Lord',
        description:
          'God’s promises don’t expire just because the calendar looks too late to us.',
        anchorRef: { label: 'Genesis 18:14', chapterId: 'GEN-18', verseNumber: 14 },
      },
      {
        title: 'God can turn weary doubt into pure joy',
        description:
          'Sarah’s quiet laugh of disbelief became a lifetime of thankful laughter holding Isaac.',
        anchorRef: { label: 'Genesis 21:6', chapterId: 'GEN-21', verseNumber: 6 },
      },
    ],
    reflectionPrompt:
      'Where have you been waiting so long for God’s promise that you need to hear His question again: “Is anything too hard for the Lord?”',
  },
  {
    id: 'story-deborah-courage',
    slug: 'deborah-judge-and-song-of-courage',
    title: 'Deborah: Judge & Song of Courage',
    subtitle: 'Leading With Wisdom Under the Palm Tree',
    testament: 'OT',
    category: 'Old Testament Classics',
    primarySection: 'Courage & Faith',
    sections: ['Courage & Faith', 'Stories for Kids'],
    scriptureRange: 'Judges 4:1–16; 5:1–3',
    readingTimeMinutes: 5,
    coverImageUrl: '/images/stories/deborah-1.webp',
    primaryChapterId: 'JDG-4',
    summary:
      'Serving as prophet and judge beneath a palm tree in Ephraim, fearless Deborah rallies timid commander Barak with God’s promise—and leads Israel into peace and a soaring song of praise.',
    beats: [
      {
        id: 'deb-1',
        beatNumber: 1,
        title: 'Wisdom Beneath the Palm Tree',
        narrative:
          'In troubled days when Israel had no king, wise prophet Deborah held court outdoors beneath a tall date palm between Ramah and Bethel. People traveled from all over to hear God’s counsel through her.',
        imageUrl: '/images/stories/deborah-1.webp',
        imageAlt: 'Prophetess Deborah seated gracefully beneath a tall sunlit palm tree listening wisely to villagers',
        scriptureRefs: [{ label: 'Judges 4:4–5', chapterId: 'JDG-4', verseNumber: 5 }],
      },
      {
        id: 'deb-2',
        beatNumber: 2,
        title: 'Calling Barak to Be Brave',
        narrative:
          'For twenty years, enemy commander Sisera terrified Israel with nine hundred iron chariots. Deborah summoned Barak and spoke God’s command: “Go, take ten thousand men to Mount Tabor—the Lord will give Sisera into your hands!”',
        imageUrl: '/images/stories/deborah-2.webp',
        imageAlt: 'Brave Deborah speaking earnestly with commander Barak beneath the palm tree in warm morning light',
        scriptureRefs: [{ label: 'Judges 4:6–7', chapterId: 'JDG-4', verseNumber: 6 }],
      },
      {
        id: 'deb-3',
        beatNumber: 3,
        title: '“If You Go With Me, I Will Go”',
        narrative:
          'Barak hesitated at the thought of those iron chariots: “If you go with me, I will go; but if you don’t go with me, I won’t go!”\n\nWithout flinching, Deborah answered: “Certainly I will go with you!”',
        imageUrl: '/images/stories/deborah-3.webp',
        imageAlt: 'Deborah standing resolutely beside Barak looking toward distant green Mount Tabor',
        scriptureRefs: [{ label: 'Judges 4:8–9', chapterId: 'JDG-4', verseNumber: 9 }],
      },
      {
        id: 'deb-4',
        beatNumber: 4,
        title: 'Gathering on Mount Tabor',
        narrative:
          'Together Deborah and Barak climbed the slopes of Mount Tabor with ten thousand volunteers, trusting God’s promise rather than iron weapons.',
        imageUrl: '/images/stories/deborah-4.webp',
        imageAlt: 'Deborah and Barak standing atop grassy Mount Tabor overlooking the wide Jezreel Valley below',
        scriptureRefs: [{ label: 'Judges 4:10–13', chapterId: 'JDG-4', verseNumber: 12 }],
      },
      {
        id: 'deb-5',
        beatNumber: 5,
        title: '“Go! The Lord Has Gone Ahead of You!”',
        narrative:
          'When Sisera’s iron chariots rolled into the valley, Deborah cried: “Go! This is the day the Lord has given Sisera into your hands! Has not the Lord gone ahead of you?” Sudden rain flooded the Kishon River, bogging down every heavy chariot!',
        imageUrl: '/images/stories/deborah-5.webp',
        imageAlt: 'Dramatic sunlit rain clouds breaking over the valley as rushing river waters stall iron chariot wheels',
        scriptureRefs: [{ label: 'Judges 4:14–16; 5:21', chapterId: 'JDG-4', verseNumber: 14 }],
      },
      {
        id: 'deb-6',
        beatNumber: 6,
        title: 'A Song of Praise and Forty Years of Peace',
        narrative:
          'Israel was set free—and Deborah and Barak sang a joyful song of praise that echoed across the hills, followed by forty peaceful years across the land.',
        imageUrl: '/images/stories/deborah-6.webp',
        imageAlt: 'Deborah and joyful villagers singing praise beneath bright golden sunshine in the peaceful valley',
        scriptureRefs: [{ label: 'Judges 5:1–3, 31', chapterId: 'JDG-5', verseNumber: 1 }],
      },
    ],
    lessonsLearned: [
      {
        title: 'Courage is contagious',
        description:
          'Deborah’s steady faith gave hesitant Barak the courage to step forward.',
        anchorRef: { label: 'Judges 4:8–9, 14', chapterId: 'JDG-4', verseNumber: 14 },
      },
      {
        title: 'The Lord goes ahead of us',
        description:
          'No iron chariot is stronger than God’s faithful presence.',
        anchorRef: { label: 'Judges 4:14', chapterId: 'JDG-4', verseNumber: 14 },
      },
    ],
    reflectionPrompt:
      'Who around you needs your steady faith to walk beside them today—just like Deborah stood beside Barak?',
  },
  {
    id: 'story-hannah-prayer',
    slug: 'hannahs-prayer-and-samuels-dedication',
    title: 'Hannah’s Prayer & Promise',
    subtitle: 'Pouring Out Her Soul Before the Lord',
    testament: 'OT',
    category: 'Old Testament Classics',
    primarySection: 'Perseverance & Trials',
    sections: ['Perseverance & Trials', 'Love & Kindness'],
    scriptureRange: '1 Samuel 1:1–28; 2:1–2',
    readingTimeMinutes: 5,
    coverImageUrl: '/images/stories/hannah-1.webp',
    primaryChapterId: '1SA-1',
    summary:
      'Heartbroken for years without a child, Hannah pours out her silent tears in prayer at Shiloh—and when God answers with baby Samuel, she joyfully keeps her vow and dedicates him to serve the Lord.',
    beats: [
      {
        id: 'han-1',
        beatNumber: 1,
        title: 'A Heavy Heart at Shiloh',
        narrative:
          'Every year Hannah traveled with her husband Elkanah to worship at Shiloh, yet her heart ached deeply because she had no children—and her rival taunted her mercilessly.',
        imageUrl: '/images/stories/hannah-1.webp',
        imageAlt: 'Hannah sitting quietly with downcast eyes near the tabernacle courtyard in Shiloh at dusk',
        scriptureRefs: [{ label: '1 Samuel 1:1–7', chapterId: '1SA-1', verseNumber: 7 }],
      },
      {
        id: 'han-2',
        beatNumber: 2,
        title: 'Pouring Out Her Soul in Silent Prayer',
        narrative:
          'Stepping inside the sanctuary, Hannah wept bitterly and prayed silently in her heart, her lips moving without a sound: “Lord Almighty, if You will remember me and give me a son, I will give him back to You all the days of his life.”',
        imageUrl: '/images/stories/hannah-2.webp',
        imageAlt: 'Hannah kneeling in tearful silent prayer near the tabernacle entrance bathed in soft golden lamplight',
        scriptureRefs: [{ label: '1 Samuel 1:10–13', chapterId: '1SA-1', verseNumber: 11 }],
      },
      {
        id: 'han-3',
        beatNumber: 3,
        title: '“Go in Peace”',
        narrative:
          'When elderly priest Eli heard her explain she wasn’t drunk, only pouring out her soul to the Lord, his heart softened: “Go in peace, and may the God of Israel grant you what you have asked.” Hannah walked out smiling, her sadness gone.',
        imageUrl: '/images/stories/hannah-3.webp',
        imageAlt: 'Elderly Eli speaking kindly to peaceful, comforted Hannah at the doorway of the tabernacle',
        scriptureRefs: [{ label: '1 Samuel 1:15–18', chapterId: '1SA-1', verseNumber: 17 }],
      },
      {
        id: 'han-4',
        beatNumber: 4,
        title: '“Asked of the Lord”: Baby Samuel',
        narrative:
          'In due time, the Lord remembered Hannah! She held a baby boy in her arms and named him Samuel—meaning “Asked of God”—because she had asked the Lord for him.',
        imageUrl: '/images/stories/hannah-4.webp',
        imageAlt: 'Radiant Hannah holding baby Samuel tenderly in a sunlit home in Ramah',
        scriptureRefs: [{ label: '1 Samuel 1:19–20', chapterId: '1SA-1', verseNumber: 20 }],
      },
      {
        id: 'han-5',
        beatNumber: 5,
        title: 'Keeping Her Promise With Joy',
        narrative:
          'When little Samuel was old enough, Hannah kept her vow without regret—bringing him back to Shiloh to serve God: “I prayed for this child, and the Lord has granted me what I asked. So now I give him to the Lord.”',
        imageUrl: '/images/stories/hannah-5.webp',
        imageAlt: 'Hannah gently presenting little Samuel in a small linen tunic to elderly Eli in the sunlit tabernacle',
        scriptureRefs: [{ label: '1 Samuel 1:24–28', chapterId: '1SA-1', verseNumber: 27 }],
      },
      {
        id: 'han-6',
        beatNumber: 6,
        title: 'A Song of Praise and a Little Robe Each Year',
        narrative:
          'Hannah sang a magnificent song—“My heart rejoices in the Lord!”—and every year she sewed a little new robe and brought it when visiting Samuel, who grew up to anoint King David.',
        imageUrl: '/images/stories/hannah-6.webp',
        imageAlt: 'Hannah smiling warmly as she places a freshly stitched little robe onto young Samuel’s shoulders in warm morning sun',
        scriptureRefs: [{ label: '1 Samuel 2:1, 19', chapterId: '1SA-2', verseNumber: 1 }],
      },
    ],
    lessonsLearned: [
      {
        title: 'You can pour out your rawest tears to God',
        description:
          'Even when words fail and only your lips move, God understands every ache of your heart.',
        anchorRef: { label: '1 Samuel 1:10–15', chapterId: '1SA-1', verseNumber: 15 },
      },
      {
        title: 'What we give back to God is never lost',
        description:
          'Hannah’s faithfulness in dedicating Samuel blessed all of Israel for generations.',
        anchorRef: { label: '1 Samuel 1:27–28', chapterId: '1SA-1', verseNumber: 28 },
      },
    ],
    reflectionPrompt:
      'What deep longing have you been carrying—and can you pour it out honestly to God today like Hannah?',
  },
  {
    id: 'story-abigail-peacemaker',
    slug: 'abigail-wisdom-that-stopped-a-war',
    title: 'Abigail: Wise Peacemaker',
    subtitle: 'Kindness and Courage That Prevented Bloodshed',
    testament: 'OT',
    category: 'Old Testament Classics',
    primarySection: 'Love & Kindness',
    sections: ['Love & Kindness', 'Courage & Faith'],
    scriptureRange: '1 Samuel 25:2–35',
    readingTimeMinutes: 5,
    coverImageUrl: '/images/stories/abigail-1.webp',
    primaryChapterId: '1SA-25',
    summary:
      'When her foolish husband Nabal insults David’s weary men and sparks an angry march for revenge, wise Abigail packs donkeys with food, rides straight into David’s path, and turns wrath into peace.',
    beats: [
      {
        id: 'abi-1',
        beatNumber: 1,
        title: 'A Foolish Insult Sparks Trouble',
        narrative:
          'While David and his men were hiding in the wilderness, they protected wealthy Nabal’s shepherds for free. Yet when David politely asked for food, harsh Nabal mocked him and sent them away empty-handed.',
        imageUrl: '/images/stories/abigail-1.webp',
        imageAlt: 'A worried shepherd servant hurrying to tell wise Abigail about harsh Nabal’s insult in a sunlit courtyard',
        scriptureRefs: [{ label: '1 Samuel 25:10–17', chapterId: '1SA-25', verseNumber: 14 }],
      },
      {
        id: 'abi-2',
        beatNumber: 2,
        title: 'Four Hundred Swords Marching',
        narrative:
          'Furious at Nabal’s ingratitude, David strapped on his sword and marched out with four hundred armed men—ready to destroy Nabal’s whole household before sunset.',
        imageUrl: '/images/stories/abigail-2.webp',
        imageAlt: 'David striding angrily down a rocky mountain ravine with armed companions under late afternoon clouds',
        scriptureRefs: [{ label: '1 Samuel 25:13, 21–22', chapterId: '1SA-25', verseNumber: 13 }],
      },
      {
        id: 'abi-3',
        beatNumber: 3,
        title: 'Quick Action & Generous Baskets',
        narrative:
          'Alerted by a servant, wise and courageous Abigail wasted not a second. Quietly she loaded donkeys with two hundred loaves of bread, raisins, figs, roasted grain, and wineskins—and rode straight toward David!',
        imageUrl: '/images/stories/abigail-3.webp',
        imageAlt: 'Abigail riding briskly down a mountain trail leading donkeys loaded with generous baskets of bread and figs',
        scriptureRefs: [{ label: '1 Samuel 25:18–20', chapterId: '1SA-25', verseNumber: 18 }],
      },
      {
        id: 'abi-4',
        beatNumber: 4,
        title: 'Stepping Between Anger and Bloodshed',
        narrative:
          'Meeting David in the mountain pass, Abigail dismounted, bowed humbly, and spoke with extraordinary wisdom: “Please forgive! Do not let my lord carry the heavy guilt of needless bloodshed when God makes you king!”',
        imageUrl: '/images/stories/abigail-4.webp',
        imageAlt: 'Poised Abigail kneeling respectfully on the rocky path speaking gently and bravely to startled David',
        scriptureRefs: [{ label: '1 Samuel 25:23–31', chapterId: '1SA-25', verseNumber: 31 }],
      },
      {
        id: 'abi-5',
        beatNumber: 5,
        title: 'A Soft Answer Turns Away Wrath',
        narrative:
          'David’s anger melted instantly! Looking at her in gratitude, he blessed her: “Praise be to the Lord, the God of Israel, who sent you today to meet me! May you be blessed for your good judgment!”',
        imageUrl: '/images/stories/abigail-5.webp',
        imageAlt: 'David lowering his hand in relief and gratitude as warm golden light shines on Abigail and the peace gifts',
        scriptureRefs: [{ label: '1 Samuel 25:32–34', chapterId: '1SA-25', verseNumber: 33 }],
      },
      {
        id: 'abi-6',
        beatNumber: 6,
        title: '“Go Home in Peace”',
        narrative:
          'David accepted her gifts and sent her home in peace—sparing dozens of innocent lives because one wise woman stepped bravely into a storm with humility and grace.',
        imageUrl: '/images/stories/abigail-6.webp',
        imageAlt: 'Abigail riding peacefully back up the sunlit hillside trail with a calm grateful smile',
        scriptureRefs: [{ label: '1 Samuel 25:35', chapterId: '1SA-25', verseNumber: 35 }],
      },
    ],
    lessonsLearned: [
      {
        title: 'Blessed are the peacemakers',
        description:
          'Abigail didn’t add fuel to the fire; she stepped in bravely with humility, generosity, and wise words.',
        anchorRef: { label: '1 Samuel 25:32–35', chapterId: '1SA-25', verseNumber: 33 },
      },
      {
        title: 'God uses wise friends to keep us from regret',
        description:
          'David thanked God for stopping him before anger made him do something he could never undo.',
        anchorRef: { label: '1 Samuel 25:33–34', chapterId: '1SA-25', verseNumber: 34 },
      },
    ],
    reflectionPrompt:
      'Is there a tense conflict around you where calm, humble words could turn away anger this week?',
  },
  {
    id: 'story-mary-magdalene',
    slug: 'mary-magdalene-first-witness-of-hope',
    title: 'Mary Magdalene: First Witness',
    subtitle: '“I Have Seen the Lord!”',
    testament: 'NT',
    category: 'Early Church & Courage',
    primarySection: "Jesus's Life",
    sections: ["Jesus's Life", 'Courage & Faith', 'Love & Kindness'],
    scriptureRange: 'Luke 8:1–3; John 20:1–18',
    readingTimeMinutes: 5,
    coverImageUrl: '/images/stories/mary-magdalene-1.webp',
    primaryChapterId: 'JHN-20',
    summary:
      'Set free from seven demons by Jesus, Mary Magdalene followed Him faithfully from Galilee to the cross—and became the very first person to see the risen Savior and announce Easter hope.',
    beats: [
      {
        id: 'mmg-1',
        beatNumber: 1,
        title: 'Healed and Set Free by Jesus',
        narrative:
          'Before meeting Jesus, Mary of Magdala was tormented by seven demons and deep darkness. When Jesus healed her completely, her heart overflowed with lifelong gratitude.',
        imageUrl: '/images/stories/mary-magdalene-1.webp',
        imageAlt: 'Mary Magdalene smiling in peaceful relief bathed in warm Galilean sunlight beside other grateful women',
        scriptureRefs: [{ label: 'Luke 8:1–3', chapterId: 'LUK-8', verseNumber: 2 }],
      },
      {
        id: 'mmg-2',
        beatNumber: 2,
        title: 'Faithful Until the Darkest Hour',
        narrative:
          'Mary traveled alongside Jesus and the disciples, helping support their ministry. On Good Friday, when most ran away in terror, Mary stayed lovingly near the cross until the end.',
        imageUrl: '/images/stories/mary-magdalene-2.webp',
        imageAlt: 'Mary Magdalene standing steadfastly in quiet sorrow beneath a dim evening sky on Calvary hill',
        scriptureRefs: [{ label: 'Mark 15:40–41; John 19:25', chapterId: 'JHN-19', verseNumber: 25 }],
      },
      {
        id: 'mmg-3',
        beatNumber: 3,
        title: 'To the Tomb Before Dawn',
        narrative:
          'Early on Sunday morning while it was still dark, Mary Magdalene hurried to the garden tomb—carrying spices and grief—only to find the heavy stone rolled away!',
        imageUrl: '/images/stories/mary-magdalene-3.webp',
        imageAlt: 'Mary Magdalene arriving in blue pre-dawn twilight at the garden tomb seeing the stone rolled aside',
        scriptureRefs: [{ label: 'John 20:1–2', chapterId: 'JHN-20', verseNumber: 1 }],
      },
      {
        id: 'mmg-4',
        beatNumber: 4,
        title: 'Weeping Outside the Empty Tomb',
        narrative:
          'After Peter and John ran back home, Mary stayed outside the tomb weeping. Peering inside, she saw two angels in white, then turned and saw someone standing behind her—thinking He was the gardener.',
        imageUrl: '/images/stories/mary-magdalene-4.webp',
        imageAlt: 'Tearful Mary Magdalene turning in the quiet dawn garden as a gentle figure stands near the olive trees',
        scriptureRefs: [{ label: 'John 20:11–15', chapterId: 'JHN-20', verseNumber: 15 }],
      },
      {
        id: 'mmg-5',
        beatNumber: 5,
        title: '“Mary.” — “Rabboni!”',
        narrative:
          'Jesus spoke one single word in His familiar, loving voice: “Mary.”\n\nInstantly her tears turned to breathless joy! Turning toward Him, she cried out in Aramaic: “Rabboni!” (Teacher!).',
        imageUrl: '/images/stories/mary-magdalene-5.webp',
        imageAlt: 'Radiant golden sunrise illuminating risen Jesus smiling gently at overjoyed Mary Magdalene in the garden',
        scriptureRefs: [{ label: 'John 20:16', chapterId: 'JHN-20', verseNumber: 16 }],
      },
      {
        id: 'mmg-6',
        beatNumber: 6,
        title: '“I Have Seen the Lord!”',
        narrative:
          'Jesus entrusted Mary with the first Easter announcement in history: “Go to My brothers and tell them!” She sprinted back to the disciples beaming: “I have seen the Lord!”',
        imageUrl: '/images/stories/mary-magdalene-6.webp',
        imageAlt: 'Mary Magdalene hurrying joyfully through sunlit Jerusalem streets to share the resurrection news',
        scriptureRefs: [{ label: 'John 20:17–18', chapterId: 'JHN-20', verseNumber: 18 }],
      },
    ],
    lessonsLearned: [
      {
        title: 'Jesus calls us by our own name',
        description:
          'One word—“Mary”—turned deepest grief into unshakable Easter joy.',
        anchorRef: { label: 'John 20:16', chapterId: 'JHN-20', verseNumber: 16 },
      },
      {
        title: 'Those forgiven much love deeply',
        description:
          'Mary stayed at the cross and arrived first at the tomb because Jesus had rescued her completely.',
        anchorRef: { label: 'Luke 8:2; John 20:1, 18', chapterId: 'JHN-20', verseNumber: 18 },
      },
    ],
    reflectionPrompt:
      'When sorrow clouds your eyes, what helps you listen for Jesus calling you gently by name?',
  },
  {
    id: 'story-lydia-priscilla',
    slug: 'lydia-and-priscilla-opening-homes-for-the-gospel',
    title: 'Lydia & Priscilla: Open Homes',
    subtitle: 'Hospitality & Teaching That Built the Church',
    testament: 'NT',
    category: 'Early Church & Courage',
    primarySection: 'Love & Kindness',
    sections: ['Love & Kindness', 'Courage & Faith'],
    scriptureRange: 'Acts 16:11–15; 18:1–3, 24–26',
    readingTimeMinutes: 5,
    coverImageUrl: '/images/stories/lydia-priscilla-1.webp',
    primaryChapterId: 'ACT-16',
    summary:
      'In Philippi, purple-cloth merchant Lydia opens her heart and home as Europe’s first house church—while tentmaker Priscilla and her husband Aquila warmly mentor brilliant preacher Apollos.',
    beats: [
      {
        id: 'lyp-1',
        beatNumber: 1,
        title: 'Prayer by the River in Philippi',
        narrative:
          'Crossing into Europe for the first time, Paul and his team walked outside the city gate of Philippi on the Sabbath to a quiet riverside—and sat down to speak with a group of praying women.',
        imageUrl: '/images/stories/lydia-priscilla-1.webp',
        imageAlt: 'Lydia and praying women seated peacefully beside a gentle sunlit river outside the stone walls of Philippi',
        scriptureRefs: [{ label: 'Acts 16:11–13', chapterId: 'ACT-16', verseNumber: 13 }],
      },
      {
        id: 'lyp-2',
        beatNumber: 2,
        title: 'The Lord Opens Lydia’s Heart',
        narrative:
          'Among them was Lydia, a successful dealer in precious purple cloth from Thyatira. As she listened, the Lord gently opened her heart to respond to Paul’s message—and she and her whole household were baptized!',
        imageUrl: '/images/stories/lydia-priscilla-2.webp',
        imageAlt: 'Lydia dressed in warm purple-trimmed linen listening attentively as Paul shares the good news of Jesus',
        scriptureRefs: [{ label: 'Acts 16:14–15', chapterId: 'ACT-16', verseNumber: 14 }],
      },
      {
        id: 'lyp-3',
        beatNumber: 3,
        title: '“Come and Stay at My House!”',
        narrative:
          'At once Lydia insisted: “If you consider me a believer in the Lord, come and stay at my house!” Her welcoming home became the birthplace of the joyful Philippian church.',
        imageUrl: '/images/stories/lydia-priscilla-3.webp',
        imageAlt: 'Smiling Lydia welcoming Paul, Silas, and Luke warmly through the sunlit arched doorway of her home',
        scriptureRefs: [{ label: 'Acts 16:15, 40', chapterId: 'ACT-16', verseNumber: 15 }],
      },
      {
        id: 'lyp-4',
        beatNumber: 4,
        title: 'Priscilla & Aquila’s Tentmaking Workshop',
        narrative:
          'Across the sea in Corinth and Ephesus, Priscilla and her husband Aquila stitched canvas tents side by side with Paul—using their workshop and dining table to welcome believers.',
        imageUrl: '/images/stories/lydia-priscilla-4.webp',
        imageAlt: 'Priscilla, Aquila, and Paul stitching sturdy canvas tents together inside a sunlit workshop',
        scriptureRefs: [{ label: 'Acts 18:1–3, 18', chapterId: 'ACT-18', verseNumber: 3 }],
      },
      {
        id: 'lyp-5',
        beatNumber: 5,
        title: 'Gently Explaining God’s Way to Apollos',
        narrative:
          'When an eloquent speaker named Apollos preached passionately yet knew only John’s baptism, Priscilla and Aquila didn’t embarrass him publicly—they invited him home and explained the way of God more accurately.',
        imageUrl: '/images/stories/lydia-priscilla-5.webp',
        imageAlt: 'Priscilla and Aquila seated warmly at a wooden table with open scrolls speaking kindly with attentive Apollos',
        scriptureRefs: [{ label: 'Acts 18:24–26', chapterId: 'ACT-18', verseNumber: 26 }],
      },
      {
        id: 'lyp-6',
        beatNumber: 6,
        title: 'Everyday Homes Changed the World',
        narrative:
          'Paul later thanked Priscilla and Aquila for risking their lives for him and hosting a church in their house. Open doors and everyday hospitality still build God’s kingdom today.',
        imageUrl: '/images/stories/lydia-priscilla-6.webp',
        imageAlt: 'A warm candlelit home gathering of diverse friends sharing bread and Scripture together in peace',
        scriptureRefs: [{ label: 'Romans 16:3–5', chapterId: 'ROM-16', verseNumber: 3 }],
      },
    ],
    lessonsLearned: [
      {
        title: 'Hospitality is a superpower for the gospel',
        description:
          'Lydia and Priscilla turned their ordinary homes and workshops into hubs of grace and encouragement.',
        anchorRef: { label: 'Acts 16:15; Romans 16:3–5', chapterId: 'ACT-16', verseNumber: 15 },
      },
      {
        title: 'Correcting in private shows real love',
        description:
          'Priscilla and Aquila invited Apollos home rather than shaming him in front of the crowd.',
        anchorRef: { label: 'Acts 18:26', chapterId: 'ACT-18', verseNumber: 26 },
      },
    ],
    reflectionPrompt:
      'How can you use your home, table, or everyday work this week to welcome and encourage someone in faith?',
  },
];
