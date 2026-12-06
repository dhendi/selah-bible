import type { BibleStory } from '../types/bible';

/**
 * 7 6-beat Old Testament Classic stories.
 */
export const OLD_TESTAMENT_CLASSICS: BibleStory[] = [
  {
    id: 'story-jacob-ladder',
    slug: 'jacobs-ladder-and-wrestling-god',
    title: 'Jacob’s Ladder & New Name',
    subtitle: 'God Meets Us on the Lonely Road',
    testament: 'OT',
    category: 'Old Testament Classics',
    primarySection: 'Courage & Faith',
    sections: ['Courage & Faith', 'Perseverance & Trials'],
    scriptureRange: 'Genesis 28:10–22; 32:22–31',
    readingTimeMinutes: 5,
    coverImageUrl: '/images/stories/jacob-ladder-1.webp',
    primaryChapterId: 'GEN-28',
    summary:
      'Running away from home with only a stone for a pillow, Jacob dreams of a stairway reaching heaven—and years later wrestles through the night until God blesses him with a new name: Israel.',
    beats: [
      {
        id: 'jac-1',
        beatNumber: 1,
        title: 'A Lonely Stone Pillow',
        narrative:
          'Fleeing his angry brother Esau, Jacob walked alone into the barren hills near Bethel as sunset faded.\n\nWith no tent and no companion, he tucked a smooth stone under his head and fell asleep under the cold desert stars.',
        imageUrl: '/images/stories/jacob-ladder-1.webp',
        imageAlt: 'Jacob sleeping alone on a rocky hillside at dusk with his head resting on a stone beneath early stars',
        scriptureRefs: [{ label: 'Genesis 28:10–11', chapterId: 'GEN-28', verseNumber: 11 }],
      },
      {
        id: 'jac-2',
        beatNumber: 2,
        title: 'The Stairway to Heaven',
        narrative:
          'In his dream, Jacob saw a luminous stairway resting on earth and reaching all the way into heaven, with radiant angels ascending and descending.\n\nAt the top stood the Lord: “I am with you and will watch over you wherever you go.”',
        imageUrl: '/images/stories/jacob-ladder-2.webp',
        imageAlt: 'A luminous golden stairway stretching from rocky earth into glowing heavens with angels ascending and descending above sleeping Jacob',
        scriptureRefs: [{ label: 'Genesis 28:12–15', chapterId: 'GEN-28', verseNumber: 12 }],
      },
      {
        id: 'jac-3',
        beatNumber: 3,
        title: '“Surely the Lord Is in This Place!”',
        narrative:
          'Jacob woke in awe. Setting up his stone pillow as a pillar and pouring oil over it, he named the place Bethel—“House of God”—and promised to trust the Lord who stayed beside him.',
        imageUrl: '/images/stories/jacob-ladder-3.webp',
        imageAlt: 'Jacob standing at golden dawn pouring olive oil onto an upright stone pillar in quiet worship',
        scriptureRefs: [{ label: 'Genesis 28:16–19', chapterId: 'GEN-28', verseNumber: 16 }],
      },
      {
        id: 'jac-4',
        beatNumber: 4,
        title: 'Alone at the Jabbok River',
        narrative:
          'Twenty years later, returning home to face Esau, Jacob sent his family safely across the Jabbok stream and stayed behind alone in the dark—afraid of his past catching up with him.',
        imageUrl: '/images/stories/jacob-ladder-4.webp',
        imageAlt: 'Jacob kneeling anxiously beside a quiet moonlit river ford in the dark desert night',
        scriptureRefs: [{ label: 'Genesis 32:22–24', chapterId: 'GEN-32', verseNumber: 24 }],
      },
      {
        id: 'jac-5',
        beatNumber: 5,
        title: 'Wrestling Until Daybreak',
        narrative:
          'All night long, a mysterious heavenly wrestler grappled with Jacob until dawn touched the hills. Refusing to let go, Jacob cried out, “I will not let You go unless You bless me!”',
        imageUrl: '/images/stories/jacob-ladder-5.webp',
        imageAlt: 'Jacob clinging in earnest struggle with a luminous figure by the riverbank as faint pink dawn breaks',
        scriptureRefs: [{ label: 'Genesis 32:24–26', chapterId: 'GEN-32', verseNumber: 26 }],
      },
      {
        id: 'jac-6',
        beatNumber: 6,
        title: 'A Limp and a New Name: Israel',
        narrative:
          'God blessed him and gave him a new name—Israel—leaving him with a limp as a lifelong reminder to lean on God’s strength. As the sun rose, Jacob walked forward in peace and reconciled with Esau.',
        imageUrl: '/images/stories/jacob-ladder-6.webp',
        imageAlt: 'Jacob walking with a wooden staff into bright golden morning sunlight as brothers embrace in the distance',
        scriptureRefs: [{ label: 'Genesis 32:28–31', chapterId: 'GEN-32', verseNumber: 28 }],
      },
    ],
    lessonsLearned: [
      {
        title: 'God meets us even when we are running',
        description:
          'Jacob’s lowest, loneliest night became Bethel—the very place heaven opened above him.',
        anchorRef: { label: 'Genesis 28:15–16', chapterId: 'GEN-28', verseNumber: 15 },
      },
      {
        title: 'Weakness can teach us to cling to God',
        description:
          'Walking with a limp reminded Israel that real blessing comes from holding onto God’s grace, not self-reliance.',
        anchorRef: { label: 'Genesis 32:26–28', chapterId: 'GEN-32', verseNumber: 26 },
      },
    ],
    reflectionPrompt:
      'In what lonely or uncertain place has God reminded you that He is right there with you?',
  },
  {
    id: 'story-baby-moses',
    slug: 'baby-moses-in-the-nile-basket',
    title: 'Baby Moses in the Basket',
    subtitle: 'Safe in a Woven Ark on the Nile',
    testament: 'OT',
    category: 'Old Testament Classics',
    primarySection: 'Stories for Kids',
    sections: ['Stories for Kids', 'Courage & Faith', 'Love & Kindness'],
    scriptureRange: 'Exodus 2:1–10',
    readingTimeMinutes: 4,
    coverImageUrl: '/images/stories/baby-moses-1.webp',
    primaryChapterId: 'EXO-2',
    summary:
      'To save her newborn son from Pharaoh’s cruel decree, Jochebed weaves a waterproof reed basket, places baby Moses among the Nile reeds while big sister Miriam watches—and God places him safely in Pharaoh’s own palace.',
    beats: [
      {
        id: 'mos-1',
        beatNumber: 1,
        title: 'A Mother’s Courageous Plan',
        narrative:
          'Under Pharaoh’s cruel order against Hebrew baby boys, Jochebed hid her newborn son for three months.\n\nWhen she could hide him no longer, she wove a small papyrus basket and coated it with tar and pitch so water could not seep in.',
        imageUrl: '/images/stories/baby-moses-1.webp',
        imageAlt: 'A Hebrew mother carefully weaving a small reed basket by warm lamplight beside her sleeping baby',
        scriptureRefs: [{ label: 'Exodus 2:1–3', chapterId: 'EXO-2', verseNumber: 3 }],
      },
      {
        id: 'mos-2',
        beatNumber: 2,
        title: 'Nestled Among the Nile Reeds',
        narrative:
          'Gently kissing her baby goodbye, Jochebed placed the little basket among the tall green reeds along the bank of the Nile River—entrusting her child completely to God.',
        imageUrl: '/images/stories/baby-moses-2.webp',
        imageAlt: 'A small woven basket resting gently among tall green papyrus reeds on the calm sunlit Nile River',
        scriptureRefs: [{ label: 'Exodus 2:3', chapterId: 'EXO-2', verseNumber: 3 }],
      },
      {
        id: 'mos-3',
        beatNumber: 3,
        title: 'Big Sister Miriam Keeps Watch',
        narrative:
          'Little Miriam stood quietly hidden in the tall grass nearby, never taking her eyes off her baby brother floating safely in the reeds.',
        imageUrl: '/images/stories/baby-moses-3.webp',
        imageAlt: 'Young Miriam peeking thoughtfully from behind tall river reeds watching the basket bob gently on the water',
        scriptureRefs: [{ label: 'Exodus 2:4', chapterId: 'EXO-2', verseNumber: 4 }],
      },
      {
        id: 'mos-4',
        beatNumber: 4,
        title: 'Pharaoh’s Daughter Finds the Basket',
        narrative:
          'Soon Pharaoh’s daughter came down to the Nile to bathe. Spotting the unusual basket among the reeds, she sent her servant to bring it. When she opened the lid, the baby was crying—and her heart melted with compassion.',
        imageUrl: '/images/stories/baby-moses-4.webp',
        imageAlt: 'An Egyptian princess kneeling by the riverbank opening the woven basket with tender compassion as the baby reaches up',
        scriptureRefs: [{ label: 'Exodus 2:5–6', chapterId: 'EXO-2', verseNumber: 6 }],
      },
      {
        id: 'mos-5',
        beatNumber: 5,
        title: 'Miriam’s Quick Wisdom',
        narrative:
          'Stepping bravely out of the reeds, Miriam asked: “Shall I go and get one of the Hebrew women to nurse the baby for you?”\n\n“Yes, go!” the princess answered—and Miriam ran straight home to bring back the baby’s own mother!',
        imageUrl: '/images/stories/baby-moses-5.webp',
        imageAlt: 'Brave young Miriam speaking respectfully with the Egyptian princess beside the Nile riverbank',
        scriptureRefs: [{ label: 'Exodus 2:7–8', chapterId: 'EXO-2', verseNumber: 8 }],
      },
      {
        id: 'mos-6',
        beatNumber: 6,
        title: '“Drawn Out of the Water”',
        narrative:
          'Pharaoh’s daughter paid Jochebed to care for her own son until he grew older, then adopted him and named him Moses—“because I drew him out of the water.” God protected the future deliverer right inside Egypt’s palace.',
        imageUrl: '/images/stories/baby-moses-6.webp',
        imageAlt: 'Jochebed holding baby Moses safely in warm golden light inside her home with Miriam smiling beside her',
        scriptureRefs: [{ label: 'Exodus 2:9–10', chapterId: 'EXO-2', verseNumber: 10 }],
      },
    ],
    lessonsLearned: [
      {
        title: 'God watches over even the smallest life',
        description:
          'A tiny reed basket on a wide river became a safe ark in God’s protective hands.',
        anchorRef: { label: 'Exodus 2:3–6', chapterId: 'EXO-2', verseNumber: 6 },
      },
      {
        title: 'Courage and kindness work together',
        description:
          'A mother’s faith, a sister’s alertness, and a princess’s compassion all became part of God’s rescue plan.',
        anchorRef: { label: 'Exodus 2:7–9', chapterId: 'EXO-2', verseNumber: 8 },
      },
    ],
    reflectionPrompt:
      'What precious person or worry do you need to place into God’s hands today, trusting Him to watch over what you cannot control?',
  },
  {
    id: 'story-gideon-300',
    slug: 'gideons-three-hundred-men',
    title: 'Gideon’s 300 Men',
    subtitle: 'Torches, Jars, and Victory by Faith',
    testament: 'OT',
    category: 'Old Testament Classics',
    primarySection: 'Stories for Kids',
    sections: ['Stories for Kids', 'Courage & Faith'],
    scriptureRange: 'Judges 6:11–16; 7:1–22',
    readingTimeMinutes: 5,
    coverImageUrl: '/images/stories/gideon-300-1.webp',
    primaryChapterId: 'JDG-7',
    summary:
      'Hiding in a winepress when an angel calls him a “mighty warrior,” Gideon watches God trim his army from 32,000 down to just 300 men—armed only with trumpets, clay jars, and glowing torches.',
    beats: [
      {
        id: 'gid-1',
        beatNumber: 1,
        title: '“The Lord Is With You, Mighty Warrior”',
        narrative:
          'Afraid of Midianite raiders, Gideon was secretly threshing wheat inside a stone winepress when the angel of the Lord sat under an oak tree and greeted him: “The Lord is with you, mighty warrior.”',
        imageUrl: '/images/stories/gideon-300-1.webp',
        imageAlt: 'Gideon looking up in surprise from a stone winepress as a radiant angel sits beneath a sunlit oak tree',
        scriptureRefs: [{ label: 'Judges 6:11–12', chapterId: 'JDG-6', verseNumber: 12 }],
      },
      {
        id: 'gid-2',
        beatNumber: 2,
        title: 'Thirty-Two Thousand Down to Three Hundred',
        narrative:
          'When 32,000 Israelites gathered to fight, God said, “You have too many men—you might boast that your own strength saved you.” First 22,000 fearful men went home; then at the spring, God chose just 300 who lapped water alertly from their hands.',
        imageUrl: '/images/stories/gideon-300-2.webp',
        imageAlt: 'Soldiers kneeling beside a clear spring scooping water with cupped hands while Gideon watches',
        scriptureRefs: [{ label: 'Judges 7:2–7', chapterId: 'JDG-7', verseNumber: 7 }],
      },
      {
        id: 'gid-3',
        beatNumber: 3,
        title: 'Trumpets, Empty Jars, and Torches',
        narrative:
          'Instead of extra swords, Gideon handed each of the 300 men a ram’s-horn trumpet and an empty clay jar with a burning torch hidden inside. “Watch me,” Gideon whispered, “and do just as I do.”',
        imageUrl: '/images/stories/gideon-300-3.webp',
        imageAlt: 'Gideon quietly handing clay jars and ram-horn trumpets to faithful men on a dark hillside camp',
        scriptureRefs: [{ label: 'Judges 7:16–17', chapterId: 'JDG-7', verseNumber: 16 }],
      },
      {
        id: 'gid-4',
        beatNumber: 4,
        title: 'Surrounding the Valley at Midnight',
        narrative:
          'Under cover of midnight, the 300 men spread silently in three companies around the rim of the valley, looking down at thousands of sleeping Midianite tents.',
        imageUrl: '/images/stories/gideon-300-4.webp',
        imageAlt: 'Silhouettes of Gideon’s men positioned along a moonlit ridge overlooking a vast valley camp of tents below',
        scriptureRefs: [{ label: 'Judges 7:18–19', chapterId: 'JDG-7', verseNumber: 19 }],
      },
      {
        id: 'gid-5',
        beatNumber: 5,
        title: 'Crash! Blazing Torches & Blast of Horns',
        narrative:
          'At Gideon’s signal, 300 clay jars shattered at once! Blazing torches flared across the dark hills, 300 trumpets roared, and everyone shouted: “A sword for the Lord and for Gideon!”',
        imageUrl: '/images/stories/gideon-300-5.webp',
        imageAlt: 'Hundreds of bright golden torches flaring along the dark hillside as men blow ram horns and shattered clay jars glow',
        scriptureRefs: [{ label: 'Judges 7:19–20', chapterId: 'JDG-7', verseNumber: 20 }],
      },
      {
        id: 'gid-6',
        beatNumber: 6,
        title: 'Victory Without Drawing a Sword',
        narrative:
          'Thinking a huge army was attacking from every side, the Midianite camp panicked and fled into the night. Israel learned that God does not need big numbers—only trusting hearts.',
        imageUrl: '/images/stories/gideon-300-6.webp',
        imageAlt: 'Gideon and his small band raising their torches in joyful thanksgiving as golden morning light fills the peaceful valley',
        scriptureRefs: [{ label: 'Judges 7:21–22', chapterId: 'JDG-7', verseNumber: 22 }],
      },
    ],
    lessonsLearned: [
      {
        title: 'God sees strength where we see fear',
        description:
          'God called Gideon a “mighty warrior” while he was still hiding—because God’s presence makes us brave.',
        anchorRef: { label: 'Judges 6:12–14', chapterId: 'JDG-6', verseNumber: 12 },
      },
      {
        title: 'Little is much when God is in it',
        description:
          'God trimmed the army to 300 so everyone would know the victory belonged to Him alone.',
        anchorRef: { label: 'Judges 7:2, 7', chapterId: 'JDG-7', verseNumber: 2 },
      },
    ],
    reflectionPrompt:
      'Where do you feel outnumbered or too small right now—and how does knowing God’s strength shines in weakness change your perspective?',
  },
  {
    id: 'story-samuel-voice',
    slug: 'samuel-hears-gods-voice',
    title: 'Samuel Hears God’s Voice',
    subtitle: '“Speak, Lord, Your Servant Is Listening”',
    testament: 'OT',
    category: 'Old Testament Classics',
    primarySection: 'Stories for Kids',
    sections: ['Stories for Kids', 'Courage & Faith'],
    scriptureRange: '1 Samuel 3:1–21',
    readingTimeMinutes: 4,
    coverImageUrl: '/images/stories/samuel-voice-1.webp',
    primaryChapterId: '1SA-3',
    summary:
      'Serving as a young boy in the tabernacle at Shiloh, Samuel hears a gentle voice calling his name in the quiet night—and learns from old Eli how to answer: “Speak, Lord, for Your servant is listening.”',
    beats: [
      {
        id: 'sam-1',
        beatNumber: 1,
        title: 'A Young Boy in God’s House',
        narrative:
          'In the days when words from the Lord were rare, young Samuel slept inside the quiet tabernacle at Shiloh near the golden lampstand, helping elderly priest Eli.',
        imageUrl: '/images/stories/samuel-voice-1.webp',
        imageAlt: 'Young boy Samuel sleeping peacefully on a woven mat inside the warm lamp-lit tabernacle at Shiloh',
        scriptureRefs: [{ label: '1 Samuel 3:1–3', chapterId: '1SA-3', verseNumber: 3 }],
      },
      {
        id: 'sam-2',
        beatNumber: 2,
        title: '“Samuel!” in the Quiet Night',
        narrative:
          'Suddenly a voice called out in the darkness: “Samuel!”\n\nThinking Eli needed him, the boy jumped up and ran to Eli’s bedside: “Here I am; you called me.” “I didn’t call,” Eli murmured gently. “Go back and lie down.”',
        imageUrl: '/images/stories/samuel-voice-2.webp',
        imageAlt: 'Young Samuel standing respectfully beside elderly Eli’s bedside by soft oil-lamp light in the quiet night',
        scriptureRefs: [{ label: '1 Samuel 3:4–5', chapterId: '1SA-3', verseNumber: 4 }],
      },
      {
        id: 'sam-3',
        beatNumber: 3,
        title: 'Three Times Running to Eli',
        narrative:
          'A second time—and a third time!—the voice called, “Samuel!” Each time, Samuel faithfully ran to Eli. Finally, wise old Eli realized it was the Lord Himself calling the boy.',
        imageUrl: '/images/stories/samuel-voice-3.webp',
        imageAlt: 'Elderly Eli sitting up gently instructing attentive young Samuel under warm golden lamplight',
        scriptureRefs: [{ label: '1 Samuel 3:6–8', chapterId: '1SA-3', verseNumber: 8 }],
      },
      {
        id: 'sam-4',
        beatNumber: 4,
        title: '“Speak, Lord, Your Servant Is Listening”',
        narrative:
          'Eli gave Samuel simple advice he would never forget: “Go lie down, and if He calls you again, say, ‘Speak, Lord, for Your servant is listening.’”',
        imageUrl: '/images/stories/samuel-voice-4.webp',
        imageAlt: 'Young Samuel lying quietly back on his mat with eyes wide open in peaceful expectation near the glowing lampstand',
        scriptureRefs: [{ label: '1 Samuel 3:9', chapterId: '1SA-3', verseNumber: 9 }],
      },
      {
        id: 'sam-5',
        beatNumber: 5,
        title: 'The Lord Stands and Calls',
        narrative:
          'The Lord came and stood there, calling as before: “Samuel! Samuel!”\n\nWith a ready heart, the boy whispered back: “Speak, for Your servant is listening.” And God shared His word with young Samuel.',
        imageUrl: '/images/stories/samuel-voice-5.webp',
        imageAlt: 'Soft golden heavenly light filling the tabernacle room as young Samuel sits up listening in quiet reverence',
        scriptureRefs: [{ label: '1 Samuel 3:10–14', chapterId: '1SA-3', verseNumber: 10 }],
      },
      {
        id: 'sam-6',
        beatNumber: 6,
        title: 'Growing as God’s Faithful Prophet',
        narrative:
          'As Samuel grew, the Lord was with him and let none of his words fall to the ground. God still speaks to young and old alike when we quiet our hearts to listen.',
        imageUrl: '/images/stories/samuel-voice-6.webp',
        imageAlt: 'Young Samuel opening the tabernacle doors at bright golden sunrise ready to serve God faithfully',
        scriptureRefs: [{ label: '1 Samuel 3:19–21', chapterId: '1SA-3', verseNumber: 19 }],
      },
    ],
    lessonsLearned: [
      {
        title: 'God delights to speak to young hearts',
        description:
          'You never have to wait until you are older or important for God to know your name and guide you.',
        anchorRef: { label: '1 Samuel 3:10', chapterId: '1SA-3', verseNumber: 10 },
      },
      {
        title: 'Listening begins with a willing heart',
        description:
          'Praying “Speak, Lord, for Your servant is listening” opens our ears to God’s Word.',
        anchorRef: { label: '1 Samuel 3:9–10', chapterId: '1SA-3', verseNumber: 9 },
      },
    ],
    reflectionPrompt:
      'When was the last time you sat quietly with Scripture and prayed, “Speak, Lord, for Your servant is listening”?',
  },
  {
    id: 'story-naaman-jordan',
    slug: 'naaman-healed-in-the-jordan',
    title: 'Naaman Healed in the Jordan',
    subtitle: 'Seven Dips and Humility That Heals',
    testament: 'OT',
    category: 'Old Testament Classics',
    primarySection: 'Love & Kindness',
    sections: ['Love & Kindness', 'Stories for Kids'],
    scriptureRange: '2 Kings 5:1–15',
    readingTimeMinutes: 5,
    coverImageUrl: '/images/stories/naaman-jordan-1.webp',
    primaryChapterId: '2KI-5',
    summary:
      'A brave Syrian army commander with leprosy listens to a captive Israelite girl’s hope—and learns through prophet Elisha that healing comes not by pride or gold, but by humbly obeying God’s simple word.',
    beats: [
      {
        id: 'naam-1',
        beatNumber: 1,
        title: 'A Brave General, A Hidden Sorrow',
        narrative:
          'Naaman was a celebrated army commander in Aram—honored by the king, yet secretly suffering from incurable leprosy. In his home served a young Israelite girl captured in a raid.',
        imageUrl: '/images/stories/naaman-jordan-1.webp',
        imageAlt: 'A decorated Syrian general standing thoughtfully on a stone balcony while a young servant girl looks on with quiet kindness',
        scriptureRefs: [{ label: '2 Kings 5:1–2', chapterId: '2KI-5', verseNumber: 1 }],
      },
      {
        id: 'naam-2',
        beatNumber: 2,
        title: 'A Little Girl’s Big Faith',
        narrative:
          'Instead of holding bitterness, the young servant girl told Naaman’s wife with compassion: “If only my master would see the prophet in Samaria! He would cure him of his leprosy.”',
        imageUrl: '/images/stories/naaman-jordan-2.webp',
        imageAlt: 'The young Israelite girl speaking gently and hopefully to Naaman’s wife in a sunlit courtyard',
        scriptureRefs: [{ label: '2 Kings 5:3', chapterId: '2KI-5', verseNumber: 3 }],
      },
      {
        id: 'naam-3',
        beatNumber: 3,
        title: 'Chariots at Elisha’s Humble Door',
        narrative:
          'Bearing silver, gold, and royal robes, Naaman rode his grand chariots straight to Elisha’s small house. Elisha didn’t even come outside—he sent a messenger: “Go, wash yourself seven times in the Jordan River, and you will be clean.”',
        imageUrl: '/images/stories/naaman-jordan-3.webp',
        imageAlt: 'Grand horse-drawn chariots waiting outside Elisha’s modest mud-brick house as a messenger speaks at the doorway',
        scriptureRefs: [{ label: '2 Kings 5:9–10', chapterId: '2KI-5', verseNumber: 10 }],
      },
      {
        id: 'naam-4',
        beatNumber: 4,
        title: 'Offended Pride by the River',
        narrative:
          'Naaman stormed away angry: “I thought he would wave his hand over me! Aren’t the rivers of Damascus cleaner than all the waters of Israel?”\n\nGently his servants reasoned: “If he had asked something hard, wouldn’t you do it? How much more when he only says, ‘Wash and be clean’!”',
        imageUrl: '/images/stories/naaman-jordan-4.webp',
        imageAlt: 'Naaman’s loyal servants speaking gently beside his chariot near the muddy green-banked Jordan River',
        scriptureRefs: [{ label: '2 Kings 5:11–13', chapterId: '2KI-5', verseNumber: 13 }],
      },
      {
        id: 'naam-5',
        beatNumber: 5,
        title: 'Seven Humble Dips',
        narrative:
          'Swallowing his pride, the proud commander stepped down into the Jordan River. One dip… two… three… four… five… six… and on the seventh dip, his skin became as clean and healthy as a young child’s!',
        imageUrl: '/images/stories/naaman-jordan-5.webp',
        imageAlt: 'Naaman emerging waist-deep from shimmering sunlit waters of the Jordan River looking down at his healed hands in amazement',
        scriptureRefs: [{ label: '2 Kings 5:14', chapterId: '2KI-5', verseNumber: 14 }],
      },
      {
        id: 'naam-6',
        beatNumber: 6,
        title: '“Now I Know There Is No God Like Israel’s”',
        narrative:
          'Overflowing with gratitude, Naaman rode all the way back to Elisha—no longer proud, only thankful: “Now I know that there is no God in all the world except in Israel!”',
        imageUrl: '/images/stories/naaman-jordan-6.webp',
        imageAlt: 'Grateful Naaman bowing humbly before prophet Elisha outside his doorway in warm golden afternoon light',
        scriptureRefs: [{ label: '2 Kings 5:15', chapterId: '2KI-5', verseNumber: 15 }],
      },
    ],
    lessonsLearned: [
      {
        title: 'Small voices of kindness can change lives',
        description:
          'A captive young girl spoke hope into her captor’s home—and God used her words to heal him.',
        anchorRef: { label: '2 Kings 5:3', chapterId: '2KI-5', verseNumber: 3 },
      },
      {
        title: 'God’s grace asks for humility, not gold',
        description:
          'Naaman couldn’t buy healing with silver; he had to lay down his pride and trust God’s simple word.',
        anchorRef: { label: '2 Kings 5:13–14', chapterId: '2KI-5', verseNumber: 14 },
      },
    ],
    reflectionPrompt:
      'Has pride ever kept you from taking a simple step God asked of you—and what changed when you humbled yourself?',
  },
  {
    id: 'story-nehemiah-walls',
    slug: 'nehemiah-rebuilds-the-walls',
    title: 'Nehemiah Rebuilds the Walls',
    subtitle: 'Praying, Building, and Finishing Together',
    testament: 'OT',
    category: 'Old Testament Classics',
    primarySection: 'Perseverance & Trials',
    sections: ['Perseverance & Trials', 'Courage & Faith'],
    scriptureRange: 'Nehemiah 1:1–4; 2:1–18; 4:15–20; 6:15–16',
    readingTimeMinutes: 5,
    coverImageUrl: '/images/stories/nehemiah-walls-1.webp',
    primaryChapterId: 'NEH-2',
    summary:
      'Heartbroken to hear Jerusalem’s walls lie in ruins, royal cupbearer Nehemiah prays, receives the king’s blessing, unites families side by side—and finishes the entire wall in just fifty-two days.',
    beats: [
      {
        id: 'neh-1',
        beatNumber: 1,
        title: 'Tears in the King’s Palace',
        narrative:
          'Serving as cupbearer to the Persian king, Nehemiah wept when travelers reported that Jerusalem’s walls were broken down and its gates burned. For days he fasted and prayed for God’s help.',
        imageUrl: '/images/stories/nehemiah-walls-1.webp',
        imageAlt: 'Nehemiah kneeling in quiet prayer by a palace window in Susa under starry twilight',
        scriptureRefs: [{ label: 'Nehemiah 1:3–4', chapterId: 'NEH-1', verseNumber: 4 }],
      },
      {
        id: 'neh-2',
        beatNumber: 2,
        title: 'A Silent Prayer Before the King',
        narrative:
          'When King Artaxerxes asked why his face looked sad, Nehemiah shot a quick silent prayer to heaven—then bravely asked permission to go rebuild Jerusalem. Moved by God, the king granted every request!',
        imageUrl: '/images/stories/nehemiah-walls-2.webp',
        imageAlt: 'Nehemiah standing respectfully before the Persian king in a grand sunlit throne hall',
        scriptureRefs: [{ label: 'Nehemiah 2:2–8', chapterId: 'NEH-2', verseNumber: 4 }],
      },
      {
        id: 'neh-3',
        beatNumber: 3,
        title: 'Inspecting the Ruins by Moonlight',
        narrative:
          'Arriving in Jerusalem, Nehemiah rode out quietly by night to inspect the fallen stones and charred gates himself before rallying the people: “Come, let us rebuild the wall of Jerusalem!”',
        imageUrl: '/images/stories/nehemiah-walls-3.webp',
        imageAlt: 'Nehemiah riding slowly along broken stone walls under silver moonlight surveying the ruins of Jerusalem',
        scriptureRefs: [{ label: 'Nehemiah 2:12–18', chapterId: 'NEH-2', verseNumber: 17 }],
      },
      {
        id: 'neh-4',
        beatNumber: 4,
        title: 'Building Side by Side',
        narrative:
          'Priests, goldsmiths, perfume-makers, and whole families worked shoulder to shoulder—each repairing the stretch right in front of their own home with eager hearts.',
        imageUrl: '/images/stories/nehemiah-walls-4.webp',
        imageAlt: 'Families and neighbors working cheerfully together lifting limestone blocks onto Jerusalem’s rising wall in warm sunlight',
        scriptureRefs: [{ label: 'Nehemiah 3:1–32; 4:6', chapterId: 'NEH-4', verseNumber: 6 }],
      },
      {
        id: 'neh-5',
        beatNumber: 5,
        title: 'Trowel in One Hand, Courage in the Other',
        narrative:
          'When surrounding enemies mocked and threatened to attack, Nehemiah prayed and posted guards. Workers held building tools in one hand and stood ready in the other, trusting God to fight for them.',
        imageUrl: '/images/stories/nehemiah-walls-5.webp',
        imageAlt: 'Nehemiah encouraging resolute builders along the half-built stone rampart as a watchman stands alert nearby',
        scriptureRefs: [{ label: 'Nehemiah 4:15–20', chapterId: 'NEH-4', verseNumber: 17 }],
      },
      {
        id: 'neh-6',
        beatNumber: 6,
        title: 'Finished in Fifty-Two Days!',
        narrative:
          'Even when critics tried four times to distract him, Nehemiah answered: “I am carrying on a great project and cannot go down.” In just fifty-two days the wall stood complete—and everyone knew God had done it.',
        imageUrl: '/images/stories/nehemiah-walls-6.webp',
        imageAlt: 'Completed golden limestone walls and arched wooden gates standing strong around Jerusalem as people celebrate in sunlight',
        scriptureRefs: [{ label: 'Nehemiah 6:3, 15–16', chapterId: 'NEH-6', verseNumber: 15 }],
      },
    ],
    lessonsLearned: [
      {
        title: 'Pray first, then take steady action',
        description:
          'Nehemiah wept and prayed before speaking to the king—and kept praying at every step of the build.',
        anchorRef: { label: 'Nehemiah 1:4; 2:4', chapterId: 'NEH-2', verseNumber: 4 },
      },
      {
        title: 'Stay focused when distractions call',
        description:
          '“I am doing a great work and cannot come down” helps us finish what God put in our hands.',
        anchorRef: { label: 'Nehemiah 6:3', chapterId: 'NEH-6', verseNumber: 3 },
      },
    ],
    reflectionPrompt:
      'What broken place or good work in your family or community is God calling you to rebuild with prayer and steady hands?',
  },
  {
    id: 'story-job-faith',
    slug: 'jobs-faith-through-the-storm',
    title: 'Job’s Faith Through the Storm',
    subtitle: 'Holding Onto God When Answers Wait',
    testament: 'OT',
    category: 'Old Testament Classics',
    primarySection: 'Perseverance & Trials',
    sections: ['Perseverance & Trials', 'Courage & Faith'],
    scriptureRange: 'Job 1:1–22; 19:25; 38:1–7; 42:1–12',
    readingTimeMinutes: 5,
    coverImageUrl: '/images/stories/job-faith-1.webp',
    primaryChapterId: 'JOB-1',
    summary:
      'When sudden tragedy strips away his wealth, children, and health, upright Job refuses to curse God—and after long silence, hears the Creator’s majestic voice out of the storm and sees his life restored.',
    beats: [
      {
        id: 'job-1',
        beatNumber: 1,
        title: 'A Blameless Man in the Land of Uz',
        narrative:
          'Job was a kind, upright father who loved God deeply, cared for the poor, and prayed regularly for his ten children in the land of Uz.',
        imageUrl: '/images/stories/job-faith-1.webp',
        imageAlt: 'Job sitting peacefully beneath shade trees with his family and flocks grazing on golden hills in the distance',
        scriptureRefs: [{ label: 'Job 1:1–5', chapterId: 'JOB-1', verseNumber: 1 }],
      },
      {
        id: 'job-2',
        beatNumber: 2,
        title: 'Everything Lost in a Single Day',
        narrative:
          'In one devastating afternoon, messengers arrived back to back: raiders took his herds, fire struck his flocks, and a desert wind collapsed the house holding his children. Brokenhearted, Job tore his robe, fell to the ground—and worshiped: “The Lord gave and the Lord has taken away; may the name of the Lord be praised.”',
        imageUrl: '/images/stories/job-faith-2.webp',
        imageAlt: 'Grieving Job kneeling humbly in the dust beneath dramatic twilight clouds, hands lifted in quiet surrender',
        scriptureRefs: [{ label: 'Job 1:13–22', chapterId: 'JOB-1', verseNumber: 21 }],
      },
      {
        id: 'job-3',
        beatNumber: 3,
        title: 'Friends Sitting in the Ashes',
        narrative:
          'When painful sores covered Job’s body, three friends traveled from afar and sat silently with him in the ashes for seven days. Later they argued harshly that Job must deserve his pain—yet Job clung honestly to God.',
        imageUrl: '/images/stories/job-faith-3.webp',
        imageAlt: 'Job seated in ashes with three solemn friends sitting silently beside him under a pale overcast sky',
        scriptureRefs: [{ label: 'Job 2:11–13', chapterId: 'JOB-2', verseNumber: 13 }],
      },
      {
        id: 'job-4',
        beatNumber: 4,
        title: '“I Know That My Redeemer Lives”',
        narrative:
          'Even in his darkest confusion, a spark of hope burned inside Job’s heart: “I know that my Redeemer lives, and that in the end He will stand on the earth… I myself will see Him with my own eyes!”',
        imageUrl: '/images/stories/job-faith-4.webp',
        imageAlt: 'Job looking steadfastly toward a thin break of golden light piercing heavy storm clouds on the horizon',
        scriptureRefs: [{ label: 'Job 19:25–27', chapterId: 'JOB-19', verseNumber: 25 }],
      },
      {
        id: 'job-5',
        beatNumber: 5,
        title: 'The Creator Speaks Out of the Storm',
        narrative:
          'At last the Lord answered Job out of a whirlwind—not with a lecture, but by showing him the morning stars singing, oceans held in check, and wild eagles soaring. Overwhelmed by God’s wisdom, Job replied: “My ears had heard of You, but now my eyes have seen You.”',
        imageUrl: '/images/stories/job-faith-5.webp',
        imageAlt: 'A swirling radiant sky filled with morning stars, mountain peaks, and ocean waves above awe-struck Job',
        scriptureRefs: [{ label: 'Job 38:1–7; 42:5', chapterId: 'JOB-42', verseNumber: 5 }],
      },
      {
        id: 'job-6',
        beatNumber: 6,
        title: 'Prayer, Healing, and Double Blessing',
        narrative:
          'After Job prayed generously for his three mistaken friends, the Lord restored Job’s health and blessed the second half of his life even more than the first—surrounded once again by sons, daughters, and peace.',
        imageUrl: '/images/stories/job-faith-6.webp',
        imageAlt: 'An older Job smiling warmly surrounded by new family and friends in a sunlit garden courtyard',
        scriptureRefs: [{ label: 'Job 42:10–12', chapterId: 'JOB-42', verseNumber: 10 }],
      },
    ],
    lessonsLearned: [
      {
        title: 'Honest sorrow and real faith can live together',
        description:
          'Job poured out his pain honestly to God without walking away from Him.',
        anchorRef: { label: 'Job 19:25', chapterId: 'JOB-19', verseNumber: 25 },
      },
      {
        title: 'Knowing God is deeper than knowing all the answers',
        description:
          'When Job encountered God’s majesty personally, peace replaced his demand to understand every “why.”',
        anchorRef: { label: 'Job 42:5', chapterId: 'JOB-42', verseNumber: 5 },
      },
    ],
    reflectionPrompt:
      'When life feels unfair or unanswered, what helps you hold onto Job’s anchor: “I know that my Redeemer lives”?',
  },
];
