import type { BibleStory } from '../types/bible';

/**
 * Staged 6-beat stories covering the full arc of Jesus's life, Passion Week,
 * death, and ascension. Ready to illustrate and spread into SEED_BIBLE_STORIES
 * as soon as image-generation quota resets.
 */
export const STAGED_JESUS_LIFE_STORIES: BibleStory[] = [
  {
    id: 'story-baptism-temptation',
    slug: 'baptism-and-temptation-of-jesus',
    title: 'Baptism of Jesus & Wilderness Temptation',
    subtitle: 'Beloved Son, Tested in the Desert',
    testament: 'NT',
    category: 'Miracles of Jesus',
    primarySection: "Jesus's Life",
    sections: ["Jesus's Life", 'Courage & Faith'],
    scriptureRange: 'Matthew 3:13–4:11',
    readingTimeMinutes: 6,
    coverImageUrl: '/images/stories/baptism-jesus-1.webp',
    primaryChapterId: 'MAT-3',
    summary:
      'At the Jordan River, heaven opens over Jesus with the Father’s blessing—before the Spirit leads Him into forty days of desert testing where He answers every temptation with Scripture.',
    beats: [
      {
        id: 'bapt-1',
        beatNumber: 1,
        title: 'John at the Jordan River',
        narrative:
          'Crowds from Jerusalem and Judea gathered along the reedy banks of the Jordan River to hear John the Baptist call Israel to repentance.\n\nOut of Galilee walked Jesus—John’s cousin and the sinless Lamb of God—stepping quietly into the water beside ordinary sinners.',
        imageUrl: '/images/stories/baptism-jesus-1.webp',
        imageAlt: 'Jesus stepping into the Jordan River beside John the Baptist as crowds watch from the shore',
        scriptureRefs: [{ label: 'Matthew 3:13–15', chapterId: 'MAT-3', verseNumber: 13 }],
      },
      {
        id: 'bapt-2',
        beatNumber: 2,
        title: 'Heaven Opens Like a Dove',
        narrative:
          'As Jesus rose from the water, the sky opened above Him. The Spirit of God descended like a gentle dove, and the Father’s voice rang out: “This is My beloved Son, in whom I am well pleased.”\n\nBefore Jesus worked a single miracle, He was anchored in His Father’s love.',
        imageUrl: '/images/stories/baptism-jesus-2.webp',
        imageAlt: 'Golden light and a white dove descending above Jesus in the Jordan River',
        scriptureRefs: [{ label: 'Matthew 3:16–17', chapterId: 'MAT-3', verseNumber: 17 }],
      },
      {
        id: 'bapt-3',
        beatNumber: 3,
        title: 'Forty Days in the Wilderness',
        narrative:
          'Led by the Spirit into the barren Judean hills, Jesus fasted and prayed for forty days and nights among wind-carved rocks and wild silence.\n\nWeakened by hunger, He faced the tempter alone.',
        imageUrl: '/images/stories/baptism-jesus-3.webp',
        imageAlt: 'Jesus praying alone among sunlit desert cliffs in the Judean wilderness',
        scriptureRefs: [{ label: 'Matthew 4:1–2', chapterId: 'MAT-4', verseNumber: 1 }],
      },
      {
        id: 'bapt-4',
        beatNumber: 4,
        title: 'Stones into Bread',
        narrative:
          'Pointing to sun-baked desert stones, the tempter challenged Jesus: “If You are the Son of God, tell these stones to become bread.”\n\nJesus refused to use divine power selfishly, answering from Deuteronomy: “Man shall not live by bread alone, but by every word from the mouth of God.”',
        imageUrl: '/images/stories/baptism-jesus-4.webp',
        imageAlt: 'Jesus standing calmly in the desert beside smooth stones as temptation passes',
        scriptureRefs: [{ label: 'Matthew 4:3–4', chapterId: 'MAT-4', verseNumber: 4 }],
      },
      {
        id: 'bapt-5',
        beatNumber: 5,
        title: 'Kingdoms Without a Cross',
        narrative:
          'From a high mountain overlooking distant kingdoms, the tempter offered easy glory in exchange for compromise.\n\nJesus stood firm: “Worship the Lord your God, and serve Him only.” He chose the path of faithful love—even knowing it would lead to a cross.',
        imageUrl: '/images/stories/baptism-jesus-5.webp',
        imageAlt: 'Jesus standing on a high rocky ridge overlooking distant valleys at dusk',
        scriptureRefs: [{ label: 'Matthew 4:8–10', chapterId: 'MAT-4', verseNumber: 10 }],
      },
      {
        id: 'bapt-6',
        beatNumber: 6,
        title: 'Angels Came and Ministered',
        narrative:
          'Defeated by Scripture and steadfast trust, the tempter left. In the quiet morning light, angels came to care for Jesus and strengthen Him for the Galilean ministry ahead.',
        imageUrl: '/images/stories/baptism-jesus-6.webp',
        imageAlt: 'Gentle golden dawn breaking over the desert as angels attend to Jesus',
        scriptureRefs: [{ label: 'Matthew 4:11', chapterId: 'MAT-4', verseNumber: 11 }],
      },
    ],
    lessonsLearned: [
      {
        title: 'Identity comes before testing',
        description:
          'God spoke “You are My beloved Son” before Jesus preached a sermon or faced the desert.',
        anchorRef: { label: 'Matthew 3:17', chapterId: 'MAT-3', verseNumber: 17 },
      },
      {
        title: 'Scripture is our steady anchor',
        description:
          'Jesus answered every lie with simple, memorized verses from God’s Word.',
        anchorRef: { label: 'Matthew 4:4', chapterId: 'MAT-4', verseNumber: 4 },
      },
    ],
    reflectionPrompt:
      'What verse from Scripture helps you stand steady when you feel pressured, tired, or tempted?',
  },
  {
    id: 'story-calling-disciples',
    slug: 'calling-the-first-disciples',
    title: 'Calling the First Disciples',
    subtitle: 'Fishers of Men by the Sea of Galilee',
    testament: 'NT',
    category: 'Miracles of Jesus',
    primarySection: "Jesus's Life",
    sections: ["Jesus's Life", 'Jesus & Miracles', 'Stories for Kids'],
    scriptureRange: 'Luke 5:1–11',
    readingTimeMinutes: 5,
    coverImageUrl: '/images/stories/calling-disciples-1.webp',
    primaryChapterId: 'LUK-5',
    summary:
      'After an exhausting night with empty nets, Simon Peter obeys Jesus’ word to cast into deep water—hauling in a boat-sinking catch and leaving everything to follow Him.',
    beats: [
      {
        id: 'disc-1',
        beatNumber: 1,
        title: 'Empty Nets at Sunrise',
        narrative:
          'By the pebbled shore of Lake Gennesaret, weary fishermen washed their nets after fishing all night without catching a single fish.\n\nMeanwhile, a pressing crowd gathered along the water’s edge to hear Jesus teach.',
        imageUrl: '/images/stories/calling-disciples-1.webp',
        imageAlt: 'Fishermen washing empty nets beside wooden boats on the Sea of Galilee at sunrise',
        scriptureRefs: [{ label: 'Luke 5:1–2', chapterId: 'LUK-5', verseNumber: 2 }],
      },
      {
        id: 'disc-2',
        beatNumber: 2,
        title: 'A Boat for a Pulpit',
        narrative:
          'Stepping into Simon Peter’s wooden boat, Jesus asked him to push out a little from the shore.\n\nAcross the calm morning water, Jesus’ voice carried clearly to everyone listening on the hillside.',
        imageUrl: '/images/stories/calling-disciples-2.webp',
        imageAlt: 'Jesus seated in Simon Peter’s boat slightly offshore teaching the crowd on the beach',
        scriptureRefs: [{ label: 'Luke 5:3', chapterId: 'LUK-5', verseNumber: 3 }],
      },
      {
        id: 'disc-3',
        beatNumber: 3,
        title: '“Launch Out into the Deep”',
        narrative:
          'When He finished speaking, Jesus turned to Simon: “Put out into deep water, and let down the nets for a catch.”\n\nSimon sighed—they had labored all night—yet added, “Because You say so, I will let down the nets.”',
        imageUrl: '/images/stories/calling-disciples-3.webp',
        imageAlt: 'Simon Peter rowing out into deep blue water with Jesus seated in the stern',
        scriptureRefs: [{ label: 'Luke 5:4–5', chapterId: 'LUK-5', verseNumber: 5 }],
      },
      {
        id: 'disc-4',
        beatNumber: 4,
        title: 'Nets Bursting with Fish',
        narrative:
          'Moments later, the water churned silver! So many fish filled the nets that they began to tear.\n\nJames and John hurried out in their partner boat, and both vessels filled until they sat low in the waves.',
        imageUrl: '/images/stories/calling-disciples-4.webp',
        imageAlt: 'Two fishing boats straining under overflowing nets shimmering with silver fish',
        scriptureRefs: [{ label: 'Luke 5:6–7', chapterId: 'LUK-5', verseNumber: 6 }],
      },
      {
        id: 'disc-5',
        beatNumber: 5,
        title: '“Do Not Be Afraid”',
        narrative:
          'Overwhelmed by Jesus’ holiness, Peter fell to his knees on the wet floorboards: “Go away from me, Lord; I am a sinful man!”\n\nJesus gently lifted him with words of grace: “Do not be afraid; from now on you will fish for people.”',
        imageUrl: '/images/stories/calling-disciples-5.webp',
        imageAlt: 'Simon Peter kneeling in the boat before Jesus, who reaches out gently',
        scriptureRefs: [{ label: 'Luke 5:8–10', chapterId: 'LUK-5', verseNumber: 10 }],
      },
      {
        id: 'disc-6',
        beatNumber: 6,
        title: 'Leaving Everything to Follow',
        narrative:
          'Pulling their boats onto the shingle beach, Peter, Andrew, James, and John left their biggest catch ever behind—walking up the Galilean road as Jesus’ first disciples.',
        imageUrl: '/images/stories/calling-disciples-6.webp',
        imageAlt: 'Four fishermen walking away from their boats on the shore to follow Jesus up a sunlit path',
        scriptureRefs: [{ label: 'Luke 5:11', chapterId: 'LUK-5', verseNumber: 11 }],
      },
    ],
    lessonsLearned: [
      {
        title: 'Obedience starts even when you’re tired',
        description:
          'Peter’s experience said “no fish today,” yet trusting Jesus’ word changed everything.',
        anchorRef: { label: 'Luke 5:5', chapterId: 'LUK-5', verseNumber: 5 },
      },
      {
        title: 'Jesus calls ordinary people',
        description:
          'Fishermen with rough hands and imperfect faith became the first witnesses of God’s kingdom.',
        anchorRef: { label: 'Luke 5:10–11', chapterId: 'LUK-5', verseNumber: 10 },
      },
    ],
    reflectionPrompt:
      'Where is Jesus inviting you to trust His word and try again—even after an “empty-net” season?',
  },
  {
    id: 'story-calms-storm',
    slug: 'jesus-calms-the-storm',
    title: 'Jesus Calms the Storm',
    subtitle: '“Peace, Be Still!” on the Sea of Galilee',
    testament: 'NT',
    category: 'Miracles of Jesus',
    primarySection: "Jesus's Life",
    sections: ["Jesus's Life", 'Jesus & Miracles', 'Stories for Kids', 'Perseverance & Trials'],
    scriptureRange: 'Mark 4:35–41',
    readingTimeMinutes: 5,
    coverImageUrl: '/images/stories/calms-storm-1.webp',
    primaryChapterId: 'MRK-4',
    summary:
      'When a sudden gale threatens to sink their boat at night, the terrified disciples wake Jesus from sleep—and watch wind and waves obey His quiet command.',
    beats: [
      {
        id: 'storm-1',
        beatNumber: 1,
        title: 'Crossing at Dusk',
        narrative:
          'After a long day of teaching parables by the lake, evening settled purple and quiet over the Sea of Galilee.\n\n“Let us go over to the other side,” Jesus said, stepping into the wooden boat with His disciples.',
        imageUrl: '/images/stories/calms-storm-1.webp',
        imageAlt: 'Disciples launching a wooden sailboat across the Sea of Galilee at twilight',
        scriptureRefs: [{ label: 'Mark 4:35–36', chapterId: 'MRK-4', verseNumber: 35 }],
      },
      {
        id: 'storm-2',
        beatNumber: 2,
        title: 'Asleep on a Cushion',
        narrative:
          'Exhausted from healing and teaching crowds all day, Jesus curled up in the stern on a fisherman’s cushion and fell fast asleep.\n\nHigh above the lake, dark storm clouds began rushing down the mountain gorges.',
        imageUrl: '/images/stories/calms-storm-2.webp',
        imageAlt: 'Jesus sleeping peacefully on a cushion in the stern as dark clouds gather overhead',
        scriptureRefs: [{ label: 'Mark 4:37–38', chapterId: 'MRK-4', verseNumber: 38 }],
      },
      {
        id: 'storm-3',
        beatNumber: 3,
        title: 'A Furious Squall Strikes',
        narrative:
          'Suddenly a fierce windstorm churned the water into towering waves. Spray lashed the sail and water poured over the gunwales until the boat was nearly swamped.\n\nEven seasoned fishermen gripped the oars in panic.',
        imageUrl: '/images/stories/calms-storm-3.webp',
        imageAlt: 'Tall dark waves crashing over the wooden boat as disciples bail water in the storm',
        scriptureRefs: [{ label: 'Mark 4:37', chapterId: 'MRK-4', verseNumber: 37 }],
      },
      {
        id: 'storm-4',
        beatNumber: 4,
        title: '“Teacher, Don’t You Care?”',
        narrative:
          'Shaking Jesus awake above the roar of the wind, they cried out: “Teacher, don’t You care if we drown?”\n\nIn their fear, they forgot who was resting right there in the boat with them.',
        imageUrl: '/images/stories/calms-storm-4.webp',
        imageAlt: 'Frightened disciples waking Jesus in the storm-tossed boat',
        scriptureRefs: [{ label: 'Mark 4:38', chapterId: 'MRK-4', verseNumber: 38 }],
      },
      {
        id: 'storm-5',
        beatNumber: 5,
        title: '“Peace, Be Still!”',
        narrative:
          'Standing up against the spray, Jesus looked out at the raging sea and spoke like a loving parent hushing a storm: “Quiet! Be still!”\n\nAt once the howling wind dropped, and the lake turned as smooth as glass.',
        imageUrl: '/images/stories/calms-storm-5.webp',
        imageAlt: 'Jesus standing in the boat with hand raised as storm clouds part and waves flatten to glass',
        scriptureRefs: [{ label: 'Mark 4:39', chapterId: 'MRK-4', verseNumber: 39 }],
      },
      {
        id: 'storm-6',
        beatNumber: 6,
        title: '“Who Is This?”',
        narrative:
          'Under emerging stars on mirror-still water, Jesus asked gently, “Why are you so afraid? Do you still have no faith?”\n\nFilled with awe, the disciples whispered to one another: “Even the wind and the waves obey Him!”',
        imageUrl: '/images/stories/calms-storm-6.webp',
        imageAlt: 'The boat gliding across mirror-calm moonlit water under stars as the disciples sit in awe',
        scriptureRefs: [{ label: 'Mark 4:40–41', chapterId: 'MRK-4', verseNumber: 41 }],
      },
    ],
    lessonsLearned: [
      {
        title: 'Jesus is in the boat with you',
        description:
          'A storm does not mean God is absent or uncaring—His presence is steadier than the waves.',
        anchorRef: { label: 'Mark 4:38–39', chapterId: 'MRK-4', verseNumber: 39 },
      },
      {
        title: 'Creation knows its Maker’s voice',
        description:
          'One word from Jesus turned chaos into complete calm.',
        anchorRef: { label: 'Mark 4:41', chapterId: 'MRK-4', verseNumber: 41 },
      },
    ],
    reflectionPrompt:
      'What storm or worry feels loudest in your life right now, and how can you invite Jesus’ peace into it today?',
  },
  {
    id: 'story-transfiguration',
    slug: 'the-transfiguration',
    title: 'The Transfiguration',
    subtitle: 'Heaven’s Glory on the High Mountain',
    testament: 'NT',
    category: 'Miracles of Jesus',
    primarySection: "Jesus's Life",
    sections: ["Jesus's Life", 'Jesus & Miracles', 'Courage & Faith'],
    scriptureRange: 'Matthew 17:1–9',
    readingTimeMinutes: 5,
    coverImageUrl: '/images/stories/transfiguration-1.webp',
    primaryChapterId: 'MAT-17',
    summary:
      'High on a quiet mountain, Peter, James, and John glimpse Jesus’ hidden glory shining like the sun—joined by Moses and Elijah as the Father says, “Listen to Him!”',
    beats: [
      {
        id: 'trans-1',
        beatNumber: 1,
        title: 'Climbing the High Mountain',
        narrative:
          'Six days after telling His disciples about His coming cross, Jesus led Peter, James, and John up a steep, quiet mountain path to pray apart from the crowds.',
        imageUrl: '/images/stories/transfiguration-1.webp',
        imageAlt: 'Jesus leading Peter, James, and John up a rocky sunlit mountain trail',
        scriptureRefs: [{ label: 'Matthew 17:1', chapterId: 'MAT-17', verseNumber: 1 }],
      },
      {
        id: 'trans-2',
        beatNumber: 2,
        title: 'Shining Like the Sun',
        narrative:
          'As Jesus prayed, His face began to shine like the noonday sun, and His clothes became dazzling white as light—revealing for a moment the eternal glory veiled inside His humanity.',
        imageUrl: '/images/stories/transfiguration-2.webp',
        imageAlt: 'Jesus radiant in dazzling white light on the mountaintop as the three disciples shield their eyes',
        scriptureRefs: [{ label: 'Matthew 17:2', chapterId: 'MAT-17', verseNumber: 2 }],
      },
      {
        id: 'trans-3',
        beatNumber: 3,
        title: 'Moses and Elijah Appear',
        narrative:
          'Beside Jesus stood two great witnesses of the Old Testament—Moses, giver of the Law, and Elijah, voice of the Prophets—speaking with Him about the exodus He was about to accomplish in Jerusalem.',
        imageUrl: '/images/stories/transfiguration-3.webp',
        imageAlt: 'Moses and Elijah conversing peacefully with the radiant Jesus on the mountain',
        scriptureRefs: [{ label: 'Matthew 17:3', chapterId: 'MAT-17', verseNumber: 3 }],
      },
      {
        id: 'trans-4',
        beatNumber: 4,
        title: 'Peter’s Three Shelters',
        narrative:
          'Overwhelmed and eager to hold onto the moment forever, Peter blurted out: “Lord, it is good for us to be here! If You wish, I will put up three shelters—one for You, one for Moses, and one for Elijah.”',
        imageUrl: '/images/stories/transfiguration-4.webp',
        imageAlt: 'Peter speaking excitedly while James and John kneel in wonder on the mountain summit',
        scriptureRefs: [{ label: 'Matthew 17:4', chapterId: 'MAT-17', verseNumber: 4 }],
      },
      {
        id: 'trans-5',
        beatNumber: 5,
        title: '“This Is My Beloved Son — Listen to Him!”',
        narrative:
          'A bright cloud enveloped them, and the Father’s voice spoke from heaven: “This is My Son, whom I love; with Him I am well pleased. Listen to Him!”\n\nTerrified, the disciples fell face-down on the stone.',
        imageUrl: '/images/stories/transfiguration-5.webp',
        imageAlt: 'A luminous golden cloud enveloping the summit as the disciples bow low to the ground',
        scriptureRefs: [{ label: 'Matthew 17:5–6', chapterId: 'MAT-17', verseNumber: 5 }],
      },
      {
        id: 'trans-6',
        beatNumber: 6,
        title: '“Get Up, and Don’t Be Afraid”',
        narrative:
          'Jesus came over, touched them gently, and said, “Get up. Don’t be afraid.”\n\nWhen they looked up, the cloud had lifted and only Jesus stood beside them—ready to walk down into the valley of service and sacrifice.',
        imageUrl: '/images/stories/transfiguration-6.webp',
        imageAlt: 'Jesus gently helping the three disciples to their feet in clear afternoon mountain light',
        scriptureRefs: [{ label: 'Matthew 17:7–9', chapterId: 'MAT-17', verseNumber: 7 }],
      },
    ],
    lessonsLearned: [
      {
        title: 'Jesus fulfills the Law and the Prophets',
        description:
          'Moses and Elijah pointed forward to Jesus—and when the cloud cleared, Jesus alone remained.',
        anchorRef: { label: 'Matthew 17:5–8', chapterId: 'MAT-17', verseNumber: 8 },
      },
      {
        title: 'Mountaintops prepare us for the valley',
        description:
          'God gave the disciples a glimpse of glory to strengthen their faith before the dark days of the cross.',
        anchorRef: { label: 'Matthew 17:7', chapterId: 'MAT-17', verseNumber: 7 },
      },
    ],
    reflectionPrompt:
      'What does “Listen to Him” look like in a decision you are facing this week?',
  },
  {
    id: 'story-palm-sunday',
    slug: 'palm-sunday-triumphal-entry',
    title: 'Palm Sunday: The Triumphal Entry',
    subtitle: 'A Gentle King Enters Jerusalem',
    testament: 'NT',
    category: 'Miracles of Jesus',
    primarySection: "Jesus's Life",
    sections: ["Jesus's Life", 'Courage & Faith', 'Stories for Kids'],
    scriptureRange: 'Matthew 21:1–11; Luke 19:28–44',
    readingTimeMinutes: 5,
    coverImageUrl: '/images/stories/palm-sunday-1.webp',
    primaryChapterId: 'MAT-21',
    summary:
      'Riding a humble donkey colt down the Mount of Olives, Jesus enters Jerusalem to waving palm branches and shouts of “Hosanna!”—fulfilling prophecy as the Prince of Peace.',
    beats: [
      {
        id: 'palm-1',
        beatNumber: 1,
        title: 'A Borrowed Colt at Bethphage',
        narrative:
          'Approaching Jerusalem from the Mount of Olives, Jesus sent two disciples into a nearby village to untie a young donkey colt.\n\nNo warhorse or chariot for this King—just as Zechariah had promised centuries before.',
        imageUrl: '/images/stories/palm-sunday-1.webp',
        imageAlt: 'Two disciples leading a gentle gray donkey colt along an olive grove path',
        scriptureRefs: [{ label: 'Matthew 21:1–5', chapterId: 'MAT-21', verseNumber: 5 }],
      },
      {
        id: 'palm-2',
        beatNumber: 2,
        title: 'Cloaks Spread on the Road',
        narrative:
          'The disciples draped their warm cloaks over the donkey’s back, and crowds ahead began laying their own coats across the dusty limestone road like a royal carpet.',
        imageUrl: '/images/stories/palm-sunday-2.webp',
        imageAlt: 'Jesus riding a donkey over colorful woven cloaks laid along the hillside road',
        scriptureRefs: [{ label: 'Matthew 21:7–8', chapterId: 'MAT-21', verseNumber: 8 }],
      },
      {
        id: 'palm-3',
        beatNumber: 3,
        title: 'Palm Branches & Shouts of “Hosanna!”',
        narrative:
          'Passover pilgrims cut fresh green palm branches and waved them high, singing Psalm 118: “Hosanna to the Son of David! Blessed is He who comes in the name of the Lord!”',
        imageUrl: '/images/stories/palm-sunday-3.webp',
        imageAlt: 'Joyful families and children waving green palm branches as Jesus rides by',
        scriptureRefs: [{ label: 'Matthew 21:9', chapterId: 'MAT-21', verseNumber: 9 }],
      },
      {
        id: 'palm-4',
        beatNumber: 4,
        title: '“Even the Stones Would Cry Out”',
        narrative:
          'When religious leaders told Jesus to quiet His followers, He replied: “If they keep quiet, the stones will cry out.”\n\nCreation itself recognized its true King.',
        imageUrl: '/images/stories/palm-sunday-4.webp',
        imageAlt: 'Jesus looking calmly toward skeptical elders as children continue waving palm leaves',
        scriptureRefs: [{ label: 'Luke 19:39–40', chapterId: 'LUK-19', verseNumber: 40 }],
      },
      {
        id: 'palm-5',
        beatNumber: 5,
        title: 'Tears Over Jerusalem',
        narrative:
          'As the golden city walls came into view, Jesus paused and wept over Jerusalem—grieving that so many missed the peace He came to bring.',
        imageUrl: '/images/stories/palm-sunday-5.webp',
        imageAlt: 'Jesus pausing on the Mount of Olives with quiet tears overlooking Jerusalem’s walls',
        scriptureRefs: [{ label: 'Luke 19:41–42', chapterId: 'LUK-19', verseNumber: 41 }],
      },
      {
        id: 'palm-6',
        beatNumber: 6,
        title: 'Welcoming the King into the City',
        narrative:
          'Entering the city gates, the whole town stirred with the question: “Who is this?” And the crowds answered: “This is Jesus, the prophet from Nazareth in Galilee.”',
        imageUrl: '/images/stories/palm-sunday-6.webp',
        imageAlt: 'Jesus entering Jerusalem’s stone gates surrounded by golden afternoon light and cheering pilgrims',
        scriptureRefs: [{ label: 'Matthew 21:10–11', chapterId: 'MAT-21', verseNumber: 10 }],
      },
    ],
    lessonsLearned: [
      {
        title: 'Jesus rules with humility, not force',
        description:
          'Earthly kings ride warhorses; Jesus chose a borrowed donkey to show He comes in peace.',
        anchorRef: { label: 'Matthew 21:5', chapterId: 'MAT-21', verseNumber: 5 },
      },
      {
        title: 'Praise belongs to Jesus in every season',
        description:
          'Children and pilgrims welcomed Him openly with “Hosanna!”—which means “Save us, Lord!”',
        anchorRef: { label: 'Matthew 21:9', chapterId: 'MAT-21', verseNumber: 9 },
      },
    ],
    reflectionPrompt:
      'What does it mean for you to welcome Jesus not just with Sunday praise, but as King over your everyday week?',
  },
  {
    id: 'story-last-supper',
    slug: 'the-last-supper-and-foot-washing',
    title: 'The Last Supper & Foot Washing',
    subtitle: 'The Towel, the Bread, and the Cup',
    testament: 'NT',
    category: 'Miracles of Jesus',
    primarySection: "Jesus's Life",
    sections: ["Jesus's Life", 'Love & Kindness'],
    scriptureRange: 'John 13:1–17; Luke 22:7–20',
    readingTimeMinutes: 6,
    coverImageUrl: '/images/stories/last-supper-1.webp',
    primaryChapterId: 'JHN-13',
    summary:
      'On His final night before the cross, Jesus wraps a towel around His waist to wash His disciples’ dusty feet—then shares bread and wine as a lasting promise of love.',
    beats: [
      {
        id: 'supper-1',
        beatNumber: 1,
        title: 'An Upper Room Prepared',
        narrative:
          'In a quiet upstairs guest room in Jerusalem, Peter and John prepared the Passover meal—unleavened bread, bitter herbs, and the cup of blessing—as evening fell.',
        imageUrl: '/images/stories/last-supper-1.webp',
        imageAlt: 'Warm lantern light illuminating a long wooden Passover table in a Jerusalem upper room',
        scriptureRefs: [{ label: 'Luke 22:8–14', chapterId: 'LUK-22', verseNumber: 14 }],
      },
      {
        id: 'supper-2',
        beatNumber: 2,
        title: 'The King Takes a Towel',
        narrative:
          'Knowing His hour had come, Jesus rose from the table, wrapped a linen towel around His waist, poured water into a basin, and knelt to wash His disciples’ dusty feet one by one.',
        imageUrl: '/images/stories/last-supper-2.webp',
        imageAlt: 'Jesus kneeling with a linen towel and water basin to gently wash a disciple’s feet',
        scriptureRefs: [{ label: 'John 13:3–5', chapterId: 'JHN-13', verseNumber: 5 }],
      },
      {
        id: 'supper-3',
        beatNumber: 3,
        title: '“Love One Another as I Have Loved You”',
        narrative:
          'Returning to His seat, Jesus asked: “Do you understand what I have done for you? If I, your Lord and Teacher, have washed your feet, you also should wash one another’s feet.”',
        imageUrl: '/images/stories/last-supper-3.webp',
        imageAlt: 'Jesus speaking tenderly around the table as the disciples listen with humbled hearts',
        scriptureRefs: [{ label: 'John 13:12–15', chapterId: 'JHN-13', verseNumber: 14 }],
      },
      {
        id: 'supper-4',
        beatNumber: 4,
        title: '“This Is My Body, Given for You”',
        narrative:
          'Taking the unleavened bread, Jesus gave thanks, broke it, and handed it to them: “Take and eat; this is My body given for you. Do this in remembrance of Me.”',
        imageUrl: '/images/stories/last-supper-4.webp',
        imageAlt: 'Jesus breaking warm unleavened bread in His hands at the candlelight table',
        scriptureRefs: [{ label: 'Luke 22:19', chapterId: 'LUK-22', verseNumber: 19 }],
      },
      {
        id: 'supper-5',
        beatNumber: 5,
        title: 'The Cup of the New Covenant',
        narrative:
          'In the same way, He lifted the cup after supper: “This cup is the new covenant in My blood, which is poured out for you.” Every shadow of Passover now pointed directly to His cross.',
        imageUrl: '/images/stories/last-supper-5.webp',
        imageAlt: 'Jesus lifting a simple clay cup in warm candlelight surrounded by His disciples',
        scriptureRefs: [{ label: 'Luke 22:20', chapterId: 'LUK-22', verseNumber: 20 }],
      },
      {
        id: 'supper-6',
        beatNumber: 6,
        title: 'A Hymn Before Going Out',
        narrative:
          'After singing a Passover hymn together in the quiet upper room, Jesus and His eleven disciples walked out into the cool night toward the Mount of Olives.',
        imageUrl: '/images/stories/last-supper-6.webp',
        imageAlt: 'Jesus and His disciples walking quietly out under starry Jerusalem skies after supper',
        scriptureRefs: [{ label: 'Matthew 26:30', chapterId: 'MAT-26', verseNumber: 30 }],
      },
    ],
    lessonsLearned: [
      {
        title: 'True greatness looks like a towel and basin',
        description:
          'Jesus showed that leadership in God’s kingdom is measured by humble, willing service.',
        anchorRef: { label: 'John 13:14–15', chapterId: 'JHN-13', verseNumber: 14 },
      },
      {
        title: 'Communion remembers grace, not perfection',
        description:
          'Even knowing His friends would soon stumble, Jesus shared the bread and cup with them in love.',
        anchorRef: { label: 'Luke 22:19–20', chapterId: 'LUK-22', verseNumber: 19 },
      },
    ],
    reflectionPrompt:
      'Whose “feet” can you quietly wash this week through a humble, unseen act of kindness?',
  },
  {
    id: 'story-gethsemane',
    slug: 'gethsemane-prayer-and-betrayal',
    title: 'Gethsemane: Prayer & Betrayal',
    subtitle: '“Not My Will, But Yours Be Done”',
    testament: 'NT',
    category: 'Miracles of Jesus',
    primarySection: "Jesus's Life",
    sections: ["Jesus's Life", 'Perseverance & Trials', 'Courage & Faith'],
    scriptureRange: 'Matthew 26:36–56; Luke 22:39–53',
    readingTimeMinutes: 6,
    coverImageUrl: '/images/stories/gethsemane-1.webp',
    primaryChapterId: 'MAT-26',
    summary:
      'Beneath ancient olive trees by moonlight, Jesus surrenders His deepest sorrow to the Father—then steps forward with quiet courage when torches and swords arrive.',
    beats: [
      {
        id: 'geth-1',
        beatNumber: 1,
        title: 'Entering the Olive Grove',
        narrative:
          'Across the Kidron Valley lay the quiet olive grove of Gethsemane. Leaving most of the disciples near the gate, Jesus took Peter, James, and John deeper under the silvered branches.',
        imageUrl: '/images/stories/gethsemane-1.webp',
        imageAlt: 'Jesus walking beneath gnarled silver-green olive trees in moonlight with three disciples',
        scriptureRefs: [{ label: 'Matthew 26:36–37', chapterId: 'MAT-26', verseNumber: 36 }],
      },
      {
        id: 'geth-2',
        beatNumber: 2,
        title: '“Stay Here and Keep Watch”',
        narrative:
          '“My soul is overwhelmed with sorrow to the point of death,” Jesus confided. “Stay here and keep watch with Me.”\n\nGoing a stone’s throw farther, He knelt alone on the cool earth.',
        imageUrl: '/images/stories/gethsemane-2.webp',
        imageAlt: 'Jesus kneeling alone beside a flat limestone rock under olive branches in deep prayer',
        scriptureRefs: [{ label: 'Matthew 26:38–39', chapterId: 'MAT-26', verseNumber: 39 }],
      },
      {
        id: 'geth-3',
        beatNumber: 3,
        title: '“Yet Not as I Will, But as You Will”',
        narrative:
          'Three times Jesus poured out His heart: “My Father, if it is possible, may this cup be taken from Me. Yet not as I will, but as You will.”\n\nAn angel from heaven appeared to strengthen Him.',
        imageUrl: '/images/stories/gethsemane-3.webp',
        imageAlt: 'Soft heavenly light comforting Jesus as He prays in Gethsemane while the three disciples sleep nearby',
        scriptureRefs: [
          { label: 'Matthew 26:42', chapterId: 'MAT-26', verseNumber: 42 },
          { label: 'Luke 22:43', chapterId: 'LUK-22', verseNumber: 43 },
        ],
      },
      {
        id: 'geth-4',
        beatNumber: 4,
        title: 'Torches Through the Trees',
        narrative:
          'Returning to wake the sleeping disciples, Jesus saw flickering torches and armed guards winding up from the Kidron Valley, led by Judas Iscariot.',
        imageUrl: '/images/stories/gethsemane-4.webp',
        imageAlt: 'Flickering orange torchlight approaching through dark olive trees as Jesus wakes His disciples',
        scriptureRefs: [{ label: 'Matthew 26:45–47', chapterId: 'MAT-26', verseNumber: 47 }],
      },
      {
        id: 'geth-5',
        beatNumber: 5,
        title: 'Healing Even His Captor',
        narrative:
          'After Judas’s kiss of betrayal, Peter drew a sword and struck the high priest’s servant. “No more of this!” Jesus commanded—and gently touched the wounded man’s ear to heal him.',
        imageUrl: '/images/stories/gethsemane-5.webp',
        imageAlt: 'Jesus reaching out calmly amid torchlight to heal the wounded servant’s ear',
        scriptureRefs: [{ label: 'Luke 22:49–51', chapterId: 'LUK-22', verseNumber: 51 }],
      },
      {
        id: 'geth-6',
        beatNumber: 6,
        title: 'Walking Willingly into the Night',
        narrative:
          'Reminding them that He could call twelve legions of angels at any moment, Jesus nonetheless let Himself be bound—choosing to fulfill Scripture for the sake of our rescue.',
        imageUrl: '/images/stories/gethsemane-6.webp',
        imageAlt: 'Jesus standing serenely in the center of the garden as His disciples scatter into the shadows',
        scriptureRefs: [{ label: 'Matthew 26:53–56', chapterId: 'MAT-26', verseNumber: 54 }],
      },
    ],
    lessonsLearned: [
      {
        title: 'Honest sorrow and surrender can live together',
        description:
          'Jesus didn’t hide His anguish from His Father—He brought it honestly into prayer and trusted God’s heart.',
        anchorRef: { label: 'Matthew 26:39', chapterId: 'MAT-26', verseNumber: 39 },
      },
      {
        title: 'Love heals even enemies',
        description:
          'Even in the moment of His arrest, Jesus’ last miracle before the cross was healing a man sent to capture Him.',
        anchorRef: { label: 'Luke 22:51', chapterId: 'LUK-22', verseNumber: 51 },
      },
    ],
    reflectionPrompt:
      'Where do you need the courage to pray Jesus’ Gethsemane prayer today: “Not my will, but Yours be done”?',
  },
  {
    id: 'story-the-cross',
    slug: 'the-cross-and-it-is-finished',
    title: 'The Cross & “It Is Finished”',
    subtitle: 'Greater Love Has No One Than This',
    testament: 'NT',
    category: 'Miracles of Jesus',
    primarySection: "Jesus's Life",
    sections: ["Jesus's Life", 'Love & Kindness', 'Courage & Faith'],
    scriptureRange: 'Luke 23:26–49; John 19:16–37',
    readingTimeMinutes: 7,
    coverImageUrl: '/images/stories/the-cross-1.webp',
    primaryChapterId: 'JHN-19',
    summary:
      'Carrying His cross to Calvary, Jesus forgives His executioners, welcomes a repentant thief, cares for His mother, and cries “It is finished!”—opening the way back to God.',
    beats: [
      {
        id: 'cross-1',
        beatNumber: 1,
        title: 'The Road to Calvary',
        narrative:
          'Exhausted from scourging and a sleepless night of trials, Jesus walked out through Jerusalem’s gate toward Golgotha while Simon of Cyrene was pulled from the crowd to help carry the heavy timber beam.',
        imageUrl: '/images/stories/the-cross-1.webp',
        imageAlt: 'Jesus and Simon of Cyrene walking up a dusty stone road outside Jerusalem’s city walls',
        scriptureRefs: [{ label: 'Luke 23:26', chapterId: 'LUK-23', verseNumber: 26 }],
      },
      {
        id: 'cross-2',
        beatNumber: 2,
        title: '“Father, Forgive Them”',
        narrative:
          'Lifted up on the hill outside the city between two criminals, Jesus looked down on mocking soldiers and bewildered onlookers and prayed: “Father, forgive them, for they do not know what they are doing.”',
        imageUrl: '/images/stories/the-cross-2.webp',
        imageAlt: 'Three wooden crosses silhouetted against a bright mid-morning sky on a rocky hill outside Jerusalem',
        scriptureRefs: [{ label: 'Luke 23:33–34', chapterId: 'LUK-23', verseNumber: 34 }],
      },
      {
        id: 'cross-3',
        beatNumber: 3,
        title: 'Promise to a Thief',
        narrative:
          'One crucified man beside Him turned in humble faith: “Jesus, remember me when You come into Your kingdom.”\n\nJesus answered with unmistakable grace: “Truly I tell you today, you will be with Me in paradise.”',
        imageUrl: '/images/stories/the-cross-3.webp',
        imageAlt: 'Soft golden sunlight breaking through clouds across the hillside of Calvary',
        scriptureRefs: [{ label: 'Luke 23:42–43', chapterId: 'LUK-23', verseNumber: 43 }],
      },
      {
        id: 'cross-4',
        beatNumber: 4,
        title: 'Care for His Mother',
        narrative:
          'Near the cross stood Mary, Jesus’ mother, and the disciple John. Even in agony, Jesus tenderly entrusted them to one another: “Woman, here is your son… Here is your mother.”',
        imageUrl: '/images/stories/the-cross-4.webp',
        imageAlt: 'Mary and John standing faithfully together near the foot of the cross in quiet grief',
        scriptureRefs: [{ label: 'John 19:25–27', chapterId: 'JHN-19', verseNumber: 26 }],
      },
      {
        id: 'cross-5',
        beatNumber: 5,
        title: 'Darkness at Noon & “It Is Finished!”',
        narrative:
          'From noon until three in the afternoon, solemn darkness covered the land. At the ninth hour, Jesus cried in triumph—not defeat—“It is finished!” and bowed His head.\n\nInside the temple, the thick curtain separating God from humanity tore in two from top to bottom.',
        imageUrl: '/images/stories/the-cross-5.webp',
        imageAlt: 'Dramatic shaft of golden light piercing dark afternoon clouds over Calvary',
        scriptureRefs: [
          { label: 'John 19:30', chapterId: 'JHN-19', verseNumber: 30 },
          { label: 'Luke 23:44–45', chapterId: 'LUK-23', verseNumber: 45 },
        ],
      },
      {
        id: 'cross-6',
        beatNumber: 6,
        title: 'Laid Gently in a Garden Tomb',
        narrative:
          'As Friday’s Sabbath approached, Joseph of Arimathea and Nicodemus wrapped Jesus’ body in clean linen and spices and laid Him gently in a new rock-cut garden tomb—resting on the Sabbath.',
        imageUrl: '/images/stories/the-cross-6.webp',
        imageAlt: 'Joseph and Nicodemus gently carrying linen-wrapped spices into a quiet rock-cut garden tomb at sunset',
        scriptureRefs: [{ label: 'John 19:38–42', chapterId: 'JHN-19', verseNumber: 41 }],
      },
    ],
    lessonsLearned: [
      {
        title: 'Grace is never too late',
        description:
          'The thief on the cross had nothing to offer except faith—and Jesus welcomed him home.',
        anchorRef: { label: 'Luke 23:42–43', chapterId: 'LUK-23', verseNumber: 43 },
      },
      {
        title: '“It is finished” means paid in full',
        description:
          'The torn temple curtain proves the way to God’s presence is wide open through Jesus.',
        anchorRef: { label: 'John 19:30', chapterId: 'JHN-19', verseNumber: 30 },
      },
    ],
    reflectionPrompt:
      'Thank Jesus in your own words today for one burden He carried and finished for you at the cross.',
  },
  {
    id: 'story-ascension',
    slug: 'the-ascension-of-jesus',
    title: 'The Ascension',
    subtitle: 'Blessed, Sent, and Promised to Return',
    testament: 'NT',
    category: 'Early Church & Courage',
    primarySection: "Jesus's Life",
    sections: ["Jesus's Life", 'Courage & Faith', 'Jesus & Miracles'],
    scriptureRange: 'Luke 24:44–53; Acts 1:1–11',
    readingTimeMinutes: 5,
    coverImageUrl: '/images/stories/ascension-1.webp',
    primaryChapterId: 'ACT-1',
    summary:
      'Forty days after His resurrection, Jesus leads His disciples out to the Mount of Olives, blesses them with the Great Commission, and ascends in a cloud with the promise that He will come again.',
    beats: [
      {
        id: 'asc-1',
        beatNumber: 1,
        title: 'Forty Days with the Risen Lord',
        narrative:
          'For forty days after Easter morning, the risen Jesus met His disciples beside lakes, in locked rooms, and over shared meals—opening their minds to understand how all Scripture pointed to Him.',
        imageUrl: '/images/stories/ascension-1.webp',
        imageAlt: 'The risen Jesus walking and teaching His disciples along a sunlit hillside trail near Bethany',
        scriptureRefs: [{ label: 'Acts 1:3', chapterId: 'ACT-1', verseNumber: 3 }],
      },
      {
        id: 'asc-2',
        beatNumber: 2,
        title: 'Out to the Mount of Olives',
        narrative:
          'Leading them out from Jerusalem as far as Bethany on the Mount of Olives, Jesus promised they would soon receive power when the Holy Spirit came upon them.',
        imageUrl: '/images/stories/ascension-2.webp',
        imageAlt: 'Jesus standing among His gathered disciples amid olive trees overlooking Jerusalem',
        scriptureRefs: [{ label: 'Luke 24:50; Acts 1:8', chapterId: 'ACT-1', verseNumber: 8 }],
      },
      {
        id: 'asc-3',
        beatNumber: 3,
        title: '“You Will Be My Witnesses”',
        narrative:
          '“You will be My witnesses in Jerusalem, and in all Judea and Samaria, and to the ends of the earth.”\n\nOrdinary fishermen, tax collectors, and families were entrusted with the greatest news in history.',
        imageUrl: '/images/stories/ascension-3.webp',
        imageAlt: 'Jesus gesturing warmly toward the horizon while the disciples listen intently',
        scriptureRefs: [{ label: 'Acts 1:8', chapterId: 'ACT-1', verseNumber: 8 }],
      },
      {
        id: 'asc-4',
        beatNumber: 4,
        title: 'Lifted Up While Blessing Them',
        narrative:
          'Raising His scarred hands in blessing over His friends, Jesus was lifted up before their eyes until a bright cloud hid Him from their sight.',
        imageUrl: '/images/stories/ascension-4.webp',
        imageAlt: 'Jesus raising His hands in blessing as golden clouds gather around Him above the Mount of Olives',
        scriptureRefs: [
          { label: 'Luke 24:51', chapterId: 'LUK-24', verseNumber: 51 },
          { label: 'Acts 1:9', chapterId: 'ACT-1', verseNumber: 9 },
        ],
      },
      {
        id: 'asc-5',
        beatNumber: 5,
        title: '“He Will Come Back in the Same Way”',
        narrative:
          'While they stood gazing up into the sky, two angels in white stood beside them: “This same Jesus, who has been taken from you into heaven, will come back in the same way you have seen Him go.”',
        imageUrl: '/images/stories/ascension-5.webp',
        imageAlt: 'Two radiant angels in white speaking to the disciples gazing up at the bright sunlit clouds',
        scriptureRefs: [{ label: 'Acts 1:10–11', chapterId: 'ACT-1', verseNumber: 11 }],
      },
      {
        id: 'asc-6',
        beatNumber: 6,
        title: 'Returning with Great Joy',
        narrative:
          'Instead of returning to Jerusalem in sadness, the disciples worshiped and walked back with great joy—praising God daily in the temple as they waited for Pentecost.',
        imageUrl: '/images/stories/ascension-6.webp',
        imageAlt: 'The disciples walking back down the olive-lined path toward Jerusalem with joyful faces',
        scriptureRefs: [{ label: 'Luke 24:52–53', chapterId: 'LUK-24', verseNumber: 52 }],
      },
    ],
    lessonsLearned: [
      {
        title: 'Jesus left with His hands raised in blessing',
        description:
          'His final earthly gesture wasn’t a reprimand—it was a blessing over imperfect followers.',
        anchorRef: { label: 'Luke 24:50–51', chapterId: 'LUK-24', verseNumber: 50 },
      },
      {
        title: 'We live between two promises',
        description:
          'Jesus promised His Spirit to walk with us now, and His return to make all things new.',
        anchorRef: { label: 'Acts 1:8–11', chapterId: 'ACT-1', verseNumber: 11 },
      },
    ],
    reflectionPrompt:
      'How does knowing Jesus is both praying for you now and returning one day give you hope today?',
  },
  {
    id: 'story-temptation-wilderness',
    slug: 'temptation-in-the-wilderness',
    title: 'Temptation in the Wilderness: 40 Days',
    subtitle: 'Tested by Satan, Anchored in God’s Word',
    testament: 'NT',
    category: 'Miracles of Jesus',
    primarySection: "Jesus's Life",
    sections: ["Jesus's Life", 'Courage & Faith', 'Perseverance & Trials'],
    scriptureRange: 'Matthew 4:1–11; Luke 4:1–13',
    readingTimeMinutes: 6,
    coverImageUrl: '/images/stories/temptation-wilderness-1.webp',
    primaryChapterId: 'MAT-4',
    summary:
      'For forty hungry days in the barren Judean desert, Jesus faces Satan’s three sharp temptations—appetite, spectacle, and shortcuts to power—and overcomes every lie with “It is written.”',
    beats: [
      {
        id: 'tempt-1',
        beatNumber: 1,
        title: 'Forty Days of Fasting in the Desert',
        narrative:
          'Led by the Spirit straight from the Jordan into the sun-bleached Judean wilderness, Jesus spent forty days and forty nights fasting and praying among limestone caves and dry thornbushes.\n\nAt the end of those forty days, exhausted and deeply hungry, the tempter approached Him.',
        imageUrl: '/images/stories/temptation-wilderness-1.webp',
        imageAlt: 'Jesus praying on weathered desert stone beneath stark Judean cliffs after forty days of fasting',
        scriptureRefs: [{ label: 'Matthew 4:1–2', chapterId: 'MAT-4', verseNumber: 2 }],
      },
      {
        id: 'tempt-2',
        beatNumber: 2,
        title: '“Turn These Stones Into Bread”',
        narrative:
          'Pointing to smooth round desert stones resembling loaves, Satan whispered: “If You are the Son of God, tell these stones to become bread.”\n\nJesus refused to trade obedience for instant relief, answering from Deuteronomy: “Man shall not live on bread alone, but on every word that comes from the mouth of God.”',
        imageUrl: '/images/stories/temptation-wilderness-2.webp',
        imageAlt: 'A dark cloaked shadow pointing toward smooth bread-shaped desert stones as Jesus stands steadfast',
        scriptureRefs: [{ label: 'Matthew 4:3–4', chapterId: 'MAT-4', verseNumber: 4 }],
      },
      {
        id: 'tempt-3',
        beatNumber: 3,
        title: 'On the Pinnacle of the Temple',
        narrative:
          'Next, Satan brought Jesus to the highest parapet of the Jerusalem temple overlooking the deep Kidron drop and twisted Psalm 91: “Throw Yourself down! Surely angels will catch You!”\n\nJesus saw straight through the trap: “It is also written: Do not put the Lord your God to the test.”',
        imageUrl: '/images/stories/temptation-wilderness-3.webp',
        imageAlt: 'Jesus standing calmly atop the white stone pinnacle of the Jerusalem temple overlooking the valley below',
        scriptureRefs: [{ label: 'Matthew 4:5–7', chapterId: 'MAT-4', verseNumber: 7 }],
      },
      {
        id: 'tempt-4',
        beatNumber: 4,
        title: '“All the Kingdoms of the World”',
        narrative:
          'Taking Him to a towering mountain peak, Satan showed Him all the kingdoms of the earth in their glittering splendor: “All this I will give You—without a cross—if You will just bow down and worship me.”',
        imageUrl: '/images/stories/temptation-wilderness-4.webp',
        imageAlt: 'Jesus standing on a high rocky summit gazing over distant sunlit kingdoms and cities below',
        scriptureRefs: [{ label: 'Matthew 4:8–9', chapterId: 'MAT-4', verseNumber: 8 }],
      },
      {
        id: 'tempt-5',
        beatNumber: 5,
        title: '“Away From Me, Satan!”',
        narrative:
          'With unwavering authority, Jesus spoke: “Away from Me, Satan! For it is written: Worship the Lord your God, and serve Him only.”\n\nDefeated by truth and faithful love, the adversary retreated into the shadows until an opportune time.',
        imageUrl: '/images/stories/temptation-wilderness-5.webp',
        imageAlt: 'Jesus speaking firmly on the mountaintop as dark shadow retreats and golden sky clears',
        scriptureRefs: [
          { label: 'Matthew 4:10–11', chapterId: 'MAT-4', verseNumber: 10 },
          { label: 'Luke 4:13', chapterId: 'LUK-4', verseNumber: 13 },
        ],
      },
      {
        id: 'tempt-6',
        beatNumber: 6,
        title: 'Angels Came and Strengthened Him',
        narrative:
          'In the quiet morning light after the battle, angels descended to care for Jesus, bringing nourishment and strength—and in the power of the Spirit, He walked back to Galilee to proclaim the good news.',
        imageUrl: '/images/stories/temptation-wilderness-6.webp',
        imageAlt: 'Gentle golden dawn light as angels tend to Jesus resting peacefully in the desert valley',
        scriptureRefs: [
          { label: 'Matthew 4:11', chapterId: 'MAT-4', verseNumber: 11 },
          { label: 'Luke 4:14', chapterId: 'LUK-4', verseNumber: 14 },
        ],
      },
    ],
    lessonsLearned: [
      {
        title: 'Satan attacks most when we are tired or hungry',
        description:
          'Wait until after forty days of fasting—just like Jesus, we need God’s Word stored in our hearts before exhaustion hits.',
        anchorRef: { label: 'Matthew 4:2–4', chapterId: 'MAT-4', verseNumber: 4 },
      },
      {
        title: 'There is no crown without faithful obedience',
        description:
          'Jesus rejected easy shortcuts to glory because only the cross could truly rescue us.',
        anchorRef: { label: 'Matthew 4:8–10', chapterId: 'MAT-4', verseNumber: 10 },
      },
    ],
    reflectionPrompt:
      'Which of the three wilderness tests—instant comfort, proving yourself, or taking shortcuts—most often tempts you today?',
  },
];
