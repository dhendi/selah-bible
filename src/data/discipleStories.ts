import type { BibleStory } from '../types/bible';

/**
 * Batch 1: 6 6-beat stories about the 12 Disciples & early apostles.
 */
export const DISCIPLE_STORIES: BibleStory[] = [
  {
    id: 'story-andrew-introducer',
    slug: 'andrew-bringing-people-to-jesus',
    title: 'Andrew: Bringing People to Jesus',
    subtitle: 'Quiet Faith That Introduces Others',
    testament: 'NT',
    category: 'Early Church & Courage',
    primarySection: "Jesus's Life",
    sections: ["Jesus's Life", 'Love & Kindness'],
    scriptureRange: 'John 1:35–42; 6:8–9; 12:20–22',
    readingTimeMinutes: 5,
    coverImageUrl: '/images/stories/andrew-1.webp',
    primaryChapterId: 'JHN-1',
    summary:
      'Rarely in the spotlight himself, Andrew’s first instinct was always to bring someone else to Jesus—his brother Simon Peter, a boy with five loaves, and Greek travelers seeking truth.',
    beats: [
      {
        id: 'and-1',
        beatNumber: 1,
        title: '“Look, the Lamb of God!”',
        narrative:
          'Standing beside the Jordan River with John the Baptist, Andrew heard John point toward Jesus: “Look, the Lamb of God!” Curious and hopeful, Andrew followed Jesus home and spent the afternoon listening to Him.',
        imageUrl: '/images/stories/andrew-1.webp',
        imageAlt: 'Andrew walking respectfully behind Jesus along a quiet sunlit riverbank path at afternoon',
        scriptureRefs: [{ label: 'John 1:35–39', chapterId: 'JHN-1', verseNumber: 39 }],
      },
      {
        id: 'and-2',
        beatNumber: 2,
        title: 'First Thing: Finding His Brother Simon',
        narrative:
          'The very first thing Andrew did was run to find his brother Simon: “We have found the Messiah!” And he brought Simon straight to Jesus—who would rename him Peter.',
        imageUrl: '/images/stories/andrew-2.webp',
        imageAlt: 'Andrew smiling eagerly as he brings his brother Simon Peter by the shoulder to meet Jesus',
        scriptureRefs: [{ label: 'John 1:40–42', chapterId: 'JHN-1', verseNumber: 41 }],
      },
      {
        id: 'and-3',
        beatNumber: 3,
        title: 'Leaving Nets on Galilee',
        narrative:
          'Days later by the Sea of Galilee, Jesus called to Andrew and Peter: “Come, follow Me.” Without hesitating, Andrew laid down his wet fishing nets to walk with Jesus every day.',
        imageUrl: '/images/stories/andrew-3.webp',
        imageAlt: 'Andrew and Peter stepping out of a wooden fishing boat onto golden pebbled shores of Galilee',
        scriptureRefs: [{ label: 'Matthew 4:18–20', chapterId: 'MAT-4', verseNumber: 20 }],
      },
      {
        id: 'and-4',
        beatNumber: 4,
        title: 'Noticing a Boy With Five Loaves',
        narrative:
          'On a grassy hillside before five thousand hungry people, Andrew didn’t just shrug at the problem—he noticed a young boy and brought him to Jesus: “Here is a boy with five small barley loaves and two small fish.”',
        imageUrl: '/images/stories/andrew-4.webp',
        imageAlt: 'Andrew gently guiding a young boy holding a basket of barley loaves and two small fish toward Jesus',
        scriptureRefs: [{ label: 'John 6:8–9', chapterId: 'JHN-6', verseNumber: 8 }],
      },
      {
        id: 'and-5',
        beatNumber: 5,
        title: 'Welcoming Outsiders Who Ask to See Jesus',
        narrative:
          'During Passover week in Jerusalem, Greek travelers whispered to Philip, “Sir, we would like to see Jesus.” Philip turned to Andrew—and together they brought the outsiders straight to Jesus.',
        imageUrl: '/images/stories/andrew-5.webp',
        imageAlt: 'Andrew and Philip warmly introducing Greek travelers to Jesus inside a sunlit temple courtyard',
        scriptureRefs: [{ label: 'John 12:20–22', chapterId: 'JHN-12', verseNumber: 22 }],
      },
      {
        id: 'and-6',
        beatNumber: 6,
        title: 'The Joy of Being a Bridge',
        narrative:
          'Andrew never preached the loudest sermon or wrote a Gospel—yet every time he appears in Scripture, he is introducing someone to Jesus. Quiet bridges change the world.',
        imageUrl: '/images/stories/andrew-6.webp',
        imageAlt: 'Andrew walking happily along a sunlit road beside new friends talking together in warm golden light',
        scriptureRefs: [{ label: 'John 1:41–42', chapterId: 'JHN-1', verseNumber: 42 }],
      },
    ],
    lessonsLearned: [
      {
        title: 'You don’t need a spotlight to serve God',
        description:
          'Andrew’s quiet gift was simply noticing people and bringing them to Jesus.',
        anchorRef: { label: 'John 1:41–42', chapterId: 'JHN-1', verseNumber: 42 },
      },
      {
        title: 'Bring what looks small to Jesus',
        description:
          'Five loaves seemed tiny, yet Andrew brought them to Christ anyway—and thousands were fed.',
        anchorRef: { label: 'John 6:8–9', chapterId: 'JHN-6', verseNumber: 9 },
      },
    ],
    reflectionPrompt:
      'Who in your family or circle can you gently “bring to Jesus” this week through an invitation, prayer, or kind word?',
  },
  {
    id: 'story-james-john-thunder',
    slug: 'james-and-john-sons-of-thunder',
    title: 'James & John: Sons of Thunder',
    subtitle: 'From Fiery Pride to Humble Love',
    testament: 'NT',
    category: 'Early Church & Courage',
    primarySection: "Jesus's Life",
    sections: ["Jesus's Life", 'Love & Kindness', 'Courage & Faith'],
    scriptureRange: 'Mark 3:17; Luke 9:51–56; Mark 10:35–45',
    readingTimeMinutes: 5,
    coverImageUrl: '/images/stories/james-john-1.webp',
    primaryChapterId: 'MRK-10',
    summary:
      'Nicknamed “Sons of Thunder” for their fiery tempers and ambition for top thrones, brothers James and John walked closely with Jesus until His servant love turned John into the “apostle of love.”',
    beats: [
      {
        id: 'jj-1',
        beatNumber: 1,
        title: 'Two Fiery Fishermen',
        narrative:
          'Brothers James and John were mending nets with their father Zebedee when Jesus called them. Bold and intense, Jesus nicknamed them Boanerges—“Sons of Thunder!”',
        imageUrl: '/images/stories/james-john-1.webp',
        imageAlt: 'Brothers James and John mending fishing nets in a wooden boat beside their father Zebedee on Galilee',
        scriptureRefs: [{ label: 'Mark 1:19–20; 3:17', chapterId: 'MRK-3', verseNumber: 17 }],
      },
      {
        id: 'jj-2',
        beatNumber: 2,
        title: '“Should We Call Fire Down From Heaven?”',
        narrative:
          'When a Samaritan village refused to welcome Jesus, James and John boiled over: “Lord, do You want us to call fire down from heaven to destroy them?” Jesus turned and gently rebuked their anger.',
        imageUrl: '/images/stories/james-john-2.webp',
        imageAlt: 'Jesus calmly turning to quiet hot-tempered James and John on a dusty hillside outside a village',
        scriptureRefs: [{ label: 'Luke 9:52–56', chapterId: 'LUK-9', verseNumber: 55 }],
      },
      {
        id: 'jj-3',
        beatNumber: 3,
        title: 'Asking for the Best Seats',
        narrative:
          'Later, the brothers pulled Jesus aside with a bold request: “Let one of us sit at Your right and the other at Your left in Your glory!” The other ten disciples grew indignant.',
        imageUrl: '/images/stories/james-john-3.webp',
        imageAlt: 'James and John speaking earnestly to Jesus along the road to Jerusalem while other disciples watch',
        scriptureRefs: [{ label: 'Mark 10:35–41', chapterId: 'MRK-10', verseNumber: 37 }],
      },
      {
        id: 'jj-4',
        beatNumber: 4,
        title: '“Whoever Wants to Be Great Must Serve”',
        narrative:
          'Gathering all twelve close, Jesus taught them upside-down greatness: “Whoever wants to become great among you must be your servant… For even the Son of Man did not come to be served, but to serve.”',
        imageUrl: '/images/stories/james-john-4.webp',
        imageAlt: 'Jesus seated on a low stone beside all twelve disciples teaching gently in warm golden light',
        scriptureRefs: [{ label: 'Mark 10:42–45', chapterId: 'MRK-10', verseNumber: 45 }],
      },
      {
        id: 'jj-5',
        beatNumber: 5,
        title: 'Standing Near the Cross',
        narrative:
          'Through Jesus’ patience, thunder turned into tenderness. At the cross, when others fled, John stood faithfully beside Jesus’ mother Mary—and welcomed her into his own home.',
        imageUrl: '/images/stories/james-john-5.webp',
        imageAlt: 'John gently supporting Jesus’ mother Mary in quiet sorrow and courage beneath soft twilight clouds',
        scriptureRefs: [{ label: 'John 19:26–27', chapterId: 'JHN-19', verseNumber: 27 }],
      },
      {
        id: 'jj-6',
        beatNumber: 6,
        title: 'From Thunder to “Beloved, Let Us Love”',
        narrative:
          'James became the first apostle to give his life faithfully for Jesus, and elderly John wrote the words that still echo across the world: “Dear friends, let us love one another, for love comes from God.”',
        imageUrl: '/images/stories/james-john-6.webp',
        imageAlt: 'Elderly apostle John writing by warm oil lamplight with a peaceful smile on a wooden desk',
        scriptureRefs: [{ label: '1 John 4:7; Acts 12:2', chapterId: '1JN-4', verseNumber: 7 }],
      },
    ],
    lessonsLearned: [
      {
        title: 'Jesus doesn’t discard fiery personalities—He reshapes them',
        description:
          'Grace turned a Son of Thunder into the apostle of love without erasing his passion.',
        anchorRef: { label: 'Luke 9:54–55; 1 John 4:7', chapterId: '1JN-4', verseNumber: 7 },
      },
      {
        title: 'True greatness looks like serving',
        description:
          'In Jesus’ kingdom, significance is measured by who you lift up, not who sits below you.',
        anchorRef: { label: 'Mark 10:43–45', chapterId: 'MRK-10', verseNumber: 45 },
      },
    ],
    reflectionPrompt:
      'Where is Jesus inviting you to trade anger or ambition for gentle, servant-hearted love today?',
  },
  {
    id: 'story-matthew-table',
    slug: 'matthew-from-tax-booth-to-gospel',
    title: 'Matthew: Tax Booth to Gospel',
    subtitle: '“It Is Not the Healthy Who Need a Doctor”',
    testament: 'NT',
    category: 'Early Church & Courage',
    primarySection: "Jesus's Life",
    sections: ["Jesus's Life", 'Love & Kindness'],
    scriptureRange: 'Matthew 9:9–13; Luke 5:27–32',
    readingTimeMinutes: 4,
    coverImageUrl: '/images/stories/matthew-1.webp',
    primaryChapterId: 'MAT-9',
    summary:
      'Despised by his own people as a Roman tax collector, Levi (Matthew) hears two simple words from Jesus—“Follow Me”—leaves his coins behind, and throws a feast to introduce all his friends to grace.',
    beats: [
      {
        id: 'mat-1',
        beatNumber: 1,
        title: 'Sitting Alone at the Tax Booth',
        narrative:
          'By the busy road in Capernaum sat Matthew (also called Levi), counting coins at his wooden tax booth. Wealthy yet despised as a traitor by neighbors, he watched the world walk past him.',
        imageUrl: '/images/stories/matthew-1.webp',
        imageAlt: 'Matthew seated at a wooden tax booth counting silver coins beside ledgers while villagers walk past in sunlight',
        scriptureRefs: [{ label: 'Matthew 9:9', chapterId: 'MAT-9', verseNumber: 9 }],
      },
      {
        id: 'mat-2',
        beatNumber: 2,
        title: 'Two Words That Changed Everything',
        narrative:
          'Jesus stopped right in front of the tax booth, looked past Matthew’s reputation straight into his lonely heart, and said two words: “Follow Me.”',
        imageUrl: '/images/stories/matthew-2.webp',
        imageAlt: 'Jesus standing warmly in front of the tax booth extending a welcoming hand to startled Matthew',
        scriptureRefs: [{ label: 'Matthew 9:9', chapterId: 'MAT-9', verseNumber: 9 }],
      },
      {
        id: 'mat-3',
        beatNumber: 3,
        title: 'Leaving Every Coin Behind',
        narrative:
          'Unlike fishermen who could return to boats, walking away from a Roman tax post was final. Yet Matthew stood up, left everything behind, and followed Jesus.',
        imageUrl: '/images/stories/matthew-3.webp',
        imageAlt: 'Matthew stepping joyfully away from his wooden desk and coins into the sunlit street behind Jesus',
        scriptureRefs: [{ label: 'Luke 5:27–28', chapterId: 'LUK-5', verseNumber: 28 }],
      },
      {
        id: 'mat-4',
        beatNumber: 4,
        title: 'A Banquet for Outsiders',
        narrative:
          'So happy to be forgiven and wanted, Matthew threw a great banquet at his house—inviting his fellow tax collectors and outcast friends to meet Jesus.',
        imageUrl: '/images/stories/matthew-4.webp',
        imageAlt: 'Jesus smiling warmly at a lively courtyard dinner table filled with tax collectors and joyful guests',
        scriptureRefs: [{ label: 'Matthew 9:10; Luke 5:29', chapterId: 'MAT-9', verseNumber: 10 }],
      },
      {
        id: 'mat-5',
        beatNumber: 5,
        title: '“The Sick Need a Doctor”',
        narrative:
          'When Pharisees grumbled, “Why does your teacher eat with tax collectors and sinners?” Jesus answered: “It is not the healthy who need a doctor, but the sick. I have not come to call the righteous, but sinners.”',
        imageUrl: '/images/stories/matthew-5.webp',
        imageAlt: 'Jesus speaking gently at the doorway to skeptical religious leaders while dinner guests listen inside',
        scriptureRefs: [{ label: 'Matthew 9:11–13', chapterId: 'MAT-9', verseNumber: 12 }],
      },
      {
        id: 'mat-6',
        beatNumber: 6,
        title: 'Writing the Gospel of the King',
        narrative:
          'Years later, the former tax collector picked up his pen—not to tally taxes, but to write the Gospel of Matthew, preserving the Sermon on the Mount and the Great Commission for every generation.',
        imageUrl: '/images/stories/matthew-6.webp',
        imageAlt: 'Matthew writing carefully on a parchment scroll by warm morning window light with a peaceful smile',
        scriptureRefs: [{ label: 'Matthew 9:9; 28:18–20', chapterId: 'MAT-28', verseNumber: 19 }],
      },
    ],
    lessonsLearned: [
      {
        title: 'Jesus calls people others write off',
        description:
          'No reputation or past mistake disqualifies someone from hearing Jesus say, “Follow Me.”',
        anchorRef: { label: 'Matthew 9:9, 13', chapterId: 'MAT-9', verseNumber: 13 },
      },
      {
        title: 'Grace loves to throw a welcome table',
        description:
          'Matthew’s first instinct after meeting Jesus was to invite his messy friends to meet Him too.',
        anchorRef: { label: 'Luke 5:29', chapterId: 'LUK-5', verseNumber: 29 },
      },
    ],
    reflectionPrompt:
      'Have you ever felt too “disqualified” for Jesus—and how does Matthew’s story remind you He is a Doctor for the hurting?',
  },
  {
    id: 'story-philip-nathanael',
    slug: 'philip-and-nathanael-come-and-see',
    title: 'Philip & Nathanael: “Come and See”',
    subtitle: 'Honest Doubt Met With Personal Grace',
    testament: 'NT',
    category: 'Early Church & Courage',
    primarySection: "Jesus's Life",
    sections: ["Jesus's Life", 'Courage & Faith'],
    scriptureRange: 'John 1:43–51',
    readingTimeMinutes: 4,
    coverImageUrl: '/images/stories/philip-nathanael-1.webp',
    primaryChapterId: 'JHN-1',
    summary:
      'When skeptical Nathanael asks, “Can anything good come from Nazareth?” his friend Philip doesn’t argue—he simply says, “Come and see.” And Jesus meets Nathanael with astonishing knowledge of his heart.',
    beats: [
      {
        id: 'phn-1',
        beatNumber: 1,
        title: 'Philip Finds His Friend Under a Fig Tree',
        narrative:
          'After Jesus called Philip in Galilee, Philip hurried straight to find his friend Nathanael, resting and praying in the cool shade of a leafy fig tree.',
        imageUrl: '/images/stories/philip-nathanael-1.webp',
        imageAlt: 'Philip hurrying cheerfully toward Nathanael seated beneath a shady green fig tree in warm sunlight',
        scriptureRefs: [{ label: 'John 1:43–45', chapterId: 'JHN-1', verseNumber: 45 }],
      },
      {
        id: 'phn-2',
        beatNumber: 2,
        title: '“Can Anything Good Come From Nazareth?”',
        narrative:
          '“We have found the One Moses and the prophets wrote about—Jesus of Nazareth!” Philip announced.\n\nNathanael raised an eyebrow: “Nazareth? Can anything good come from there?”',
        imageUrl: '/images/stories/philip-nathanael-2.webp',
        imageAlt: 'Nathanael looking skeptical under the fig tree while excited Philip gestures down the sunlit path',
        scriptureRefs: [{ label: 'John 1:45–46', chapterId: 'JHN-1', verseNumber: 46 }],
      },
      {
        id: 'phn-3',
        beatNumber: 3,
        title: '“Come and See”',
        narrative:
          'Philip didn’t get defensive or start an argument. With a warm smile, he simply invited his friend: “Come and see!”',
        imageUrl: '/images/stories/philip-nathanael-3.webp',
        imageAlt: 'Philip and Nathanael walking side by side along a sunlit dusty path toward a small group ahead',
        scriptureRefs: [{ label: 'John 1:46', chapterId: 'JHN-1', verseNumber: 46 }],
      },
      {
        id: 'phn-4',
        beatNumber: 4,
        title: 'Known Before They Even Spoke',
        narrative:
          'As Nathanael approached, Jesus smiled: “Here truly is an Israelite in whom there is no deceit!”\n\nStunned, Nathanael asked: “How do You know me?”',
        imageUrl: '/images/stories/philip-nathanael-4.webp',
        imageAlt: 'Jesus greeting surprised Nathanael warmly on the hillside road with gentle knowing eyes',
        scriptureRefs: [{ label: 'John 1:47–48', chapterId: 'JHN-1', verseNumber: 48 }],
      },
      {
        id: 'phn-5',
        beatNumber: 5,
        title: '“I Saw You Under the Fig Tree”',
        narrative:
          '“I saw you while you were still under the fig tree before Philip called you,” Jesus answered. Instantly Nathanael realized Jesus knew his secret prayers—and declared: “Rabbi, You are the Son of God!”',
        imageUrl: '/images/stories/philip-nathanael-5.webp',
        imageAlt: 'Nathanael standing in awe with hands lifted slightly as golden light warms his face beside Jesus',
        scriptureRefs: [{ label: 'John 1:48–49', chapterId: 'JHN-1', verseNumber: 49 }],
      },
      {
        id: 'phn-6',
        beatNumber: 6,
        title: '“You Will See Greater Things Than That”',
        narrative:
          'Jesus promised Nathanael—and every honest seeker—that coming to see Him is only the beginning of seeing heaven open.',
        imageUrl: '/images/stories/philip-nathanael-6.webp',
        imageAlt: 'Jesus walking onward into bright sunlit Galilean hills with Philip, Nathanael, and the early disciples',
        scriptureRefs: [{ label: 'John 1:50–51', chapterId: 'JHN-1', verseNumber: 50 }],
      },
    ],
    lessonsLearned: [
      {
        title: '“Come and see” beats winning an argument',
        description:
          'Philip let an encounter with Jesus Himself answer his friend’s skepticism.',
        anchorRef: { label: 'John 1:46', chapterId: 'JHN-1', verseNumber: 46 },
      },
      {
        title: 'Jesus sees us in our quiet moments',
        description:
          'Even before anyone invites us, Christ already knows our hidden prayers under the fig tree.',
        anchorRef: { label: 'John 1:48', chapterId: 'JHN-1', verseNumber: 48 },
      },
    ],
    reflectionPrompt:
      'How can you offer a gentle “Come and see” invitation to someone who has honest doubts about faith?',
  },
  {
    id: 'story-simon-zealot-judas',
    slug: 'twelve-ordinary-disciples-called-together',
    title: 'Twelve Ordinary Friends Called',
    subtitle: 'From Rival Worlds to One Table',
    testament: 'NT',
    category: 'Early Church & Courage',
    primarySection: "Jesus's Life",
    sections: ["Jesus's Life", 'Courage & Faith'],
    scriptureRange: 'Luke 6:12–16; Acts 1:15–26',
    readingTimeMinutes: 5,
    coverImageUrl: '/images/stories/twelve-disciples-1.webp',
    primaryChapterId: 'LUK-6',
    summary:
      'After an entire night of prayer on a mountain, Jesus chooses twelve remarkably mismatched followers—fishermen, a Roman tax collector, a fiery Zealot, and even Matthias later—proving Christ unites what the world divides.',
    beats: [
      {
        id: 'twd-1',
        beatNumber: 1,
        title: 'An All-Night Prayer on the Mountain',
        narrative:
          'Before choosing His twelve apostles, Jesus climbed a quiet mountainside at dusk and spent the entire night praying to His Father under the stars.',
        imageUrl: '/images/stories/twelve-disciples-1.webp',
        imageAlt: 'Jesus praying alone on a rocky Galilean mountaintop beneath a vast starry night sky',
        scriptureRefs: [{ label: 'Luke 6:12', chapterId: 'LUK-6', verseNumber: 12 }],
      },
      {
        id: 'twd-2',
        beatNumber: 2,
        title: 'Calling Twelve by Name at Dawn',
        narrative:
          'When morning broke, Jesus called His disciples and named twelve apostles: Peter, Andrew, James, John, Philip, Bartholomew, Matthew, Thomas, James son of Alphaeus, Simon the Zealot, Judas son of James, and Judas Iscariot.',
        imageUrl: '/images/stories/twelve-disciples-2.webp',
        imageAlt: 'Twelve diverse followers gathering eagerly around Jesus on a sunlit hillside at golden dawn',
        scriptureRefs: [{ label: 'Luke 6:13–16', chapterId: 'LUK-6', verseNumber: 13 }],
      },
      {
        id: 'twd-3',
        beatNumber: 3,
        title: 'A Tax Collector and a Zealot Side by Side',
        narrative:
          'Amazingly, Jesus put Matthew (who collected taxes for Rome) right next to Simon the Zealot (who fiercely opposed Rome)! Only Jesus’ love could turn natural enemies into brothers.',
        imageUrl: '/images/stories/twelve-disciples-3.webp',
        imageAlt: 'Matthew and Simon the Zealot walking side by side in peaceful conversation behind Jesus on a dusty trail',
        scriptureRefs: [{ label: 'Luke 6:15', chapterId: 'LUK-6', verseNumber: 15 }],
      },
      {
        id: 'twd-4',
        beatNumber: 4,
        title: 'Sent Two by Two With Peace',
        narrative:
          'Jesus sent them out two by two to heal the sick, comfort the brokenhearted, and announce that God’s kingdom had come near—learning to depend on God for every meal.',
        imageUrl: '/images/stories/twelve-disciples-4.webp',
        imageAlt: 'Two disciples walking down a sunlit village lane together greeting villagers with warm smiles',
        scriptureRefs: [{ label: 'Mark 6:7–12', chapterId: 'MRK-6', verseNumber: 7 }],
      },
      {
        id: 'twd-5',
        beatNumber: 5,
        title: 'Heartbreak and Praying for Matthias',
        narrative:
          'Even among the twelve, Judas Iscariot’s betrayal broke their hearts. After Jesus’ resurrection, the eleven prayed together and chose faithful Matthias to restore the witness of the twelve.',
        imageUrl: '/images/stories/twelve-disciples-5.webp',
        imageAlt: 'The eleven apostles praying together in an upper room as faithful Matthias stands humbly among them',
        scriptureRefs: [{ label: 'Acts 1:21–26', chapterId: 'ACT-1', verseNumber: 24 }],
      },
      {
        id: 'twd-6',
        beatNumber: 6,
        title: 'Ordinary People Changed the World',
        narrative:
          'None of them were kings, scholars, or generals—just ordinary men who walked with Jesus. And through them, the good news reached every corner of the earth.',
        imageUrl: '/images/stories/twelve-disciples-6.webp',
        imageAlt: 'The apostles walking outward along sunlit roads from Jerusalem carrying hope into the wider world',
        scriptureRefs: [{ label: 'Acts 4:13', chapterId: 'ACT-4', verseNumber: 13 }],
      },
    ],
    lessonsLearned: [
      {
        title: 'Jesus unites people who seem opposites',
        description:
          'A tax collector and a Zealot shared one table because both belonged to Jesus.',
        anchorRef: { label: 'Luke 6:15', chapterId: 'LUK-6', verseNumber: 15 },
      },
      {
        title: 'Being with Jesus is what qualifies us',
        description:
          'Ordinary people become courageous witnesses simply by walking closely with Christ.',
        anchorRef: { label: 'Luke 6:12–13; Acts 4:13', chapterId: 'LUK-6', verseNumber: 13 },
      },
    ],
    reflectionPrompt:
      'What makes it encouraging that Jesus chose twelve ordinary, imperfect people—and prayed all night before calling them?',
  },
  {
    id: 'story-barnabas-encourager',
    slug: 'barnabas-son-of-encouragement',
    title: 'Barnabas: Son of Encouragement',
    subtitle: 'Opening Doors When Others Close Them',
    testament: 'NT',
    category: 'Early Church & Courage',
    primarySection: 'Love & Kindness',
    sections: ['Love & Kindness', 'Courage & Faith'],
    scriptureRange: 'Acts 4:36–37; 9:26–27; 11:22–26',
    readingTimeMinutes: 5,
    coverImageUrl: '/images/stories/barnabas-1.webp',
    primaryChapterId: 'ACT-9',
    summary:
      'Joseph from Cyprus earned the nickname Barnabas—“Son of Encouragement”—by selling land for the needy, vouching for former enemy Saul, and lifting up young Mark when everyone else gave up on him.',
    beats: [
      {
        id: 'bar-1',
        beatNumber: 1,
        title: 'A Generous Heart in Jerusalem',
        narrative:
          'In the early Jerusalem church, a Levite from Cyprus named Joseph sold a field he owned and laid the money at the apostles’ feet to care for poor believers. The apostles nicknamed him Barnabas—“Son of Encouragement.”',
        imageUrl: '/images/stories/barnabas-1.webp',
        imageAlt: 'Kind-faced Barnabas placing a cloth bag of coins gently before the apostles to share with needy families',
        scriptureRefs: [{ label: 'Acts 4:36–37', chapterId: 'ACT-4', verseNumber: 36 }],
      },
      {
        id: 'bar-2',
        beatNumber: 2,
        title: 'Standing Beside Former Enemy Saul',
        narrative:
          'When newly converted Saul came to Jerusalem, every disciple was terrified of him and refused to trust him. Only Barnabas stepped forward, listened to Saul’s story, and brought him to the apostles.',
        imageUrl: '/images/stories/barnabas-2.webp',
        imageAlt: 'Barnabas placing a warm reassuring hand on Saul’s shoulder while introducing him to cautious apostles in Jerusalem',
        scriptureRefs: [{ label: 'Acts 9:26–27', chapterId: 'ACT-9', verseNumber: 27 }],
      },
      {
        id: 'bar-3',
        beatNumber: 3,
        title: 'Rejoicing at God’s Grace in Antioch',
        narrative:
          'Sent north to Antioch where Gentiles were believing in Jesus, Barnabas saw God’s grace at work, rejoiced, and encouraged everyone to remain true to the Lord with all their hearts.',
        imageUrl: '/images/stories/barnabas-3.webp',
        imageAlt: 'Barnabas smiling warmly among a joyful multicultural crowd of new believers gathered in sunlit Antioch',
        scriptureRefs: [{ label: 'Acts 11:22–24', chapterId: 'ACT-11', verseNumber: 23 }],
      },
      {
        id: 'bar-4',
        beatNumber: 4,
        title: 'Going to Tarsus to Find Saul',
        narrative:
          'Realizing Antioch needed a great teacher, Barnabas didn’t hoard the spotlight—he traveled to Tarsus, found Saul, and brought him back as a partner to teach for a whole year.',
        imageUrl: '/images/stories/barnabas-4.webp',
        imageAlt: 'Barnabas and Paul walking together through stone arches in Antioch teaching eager students from open scrolls',
        scriptureRefs: [{ label: 'Acts 11:25–26', chapterId: 'ACT-11', verseNumber: 25 }],
      },
      {
        id: 'bar-5',
        beatNumber: 5,
        title: 'Giving Young Mark a Second Chance',
        narrative:
          'Years later, when young John Mark quit mid-journey and Paul wouldn’t take him again, Barnabas stood by the discouraged young man, mentored him, and gave him a second chance.',
        imageUrl: '/images/stories/barnabas-5.webp',
        imageAlt: 'Barnabas encouraging young John Mark beside a wooden harbor ship under warm golden sunlight',
        scriptureRefs: [{ label: 'Acts 15:36–39', chapterId: 'ACT-15', verseNumber: 39 }],
      },
      {
        id: 'bar-6',
        beatNumber: 6,
        title: 'The Ripple Effect of One Encourager',
        narrative:
          'Because Barnabas believed in Saul and Mark when others wouldn’t, the church gained Paul’s letters and the Gospel of Mark! Never underestimate what one encourager can unlock.',
        imageUrl: '/images/stories/barnabas-6.webp',
        imageAlt: 'Warm golden sunlight illuminating open scrolls of Paul and Mark resting peacefully on a wooden table',
        scriptureRefs: [{ label: '2 Timothy 4:11', chapterId: '2TI-4', verseNumber: 11 }],
      },
    ],
    lessonsLearned: [
      {
        title: 'Encouragement opens doors for others',
        description:
          'Barnabas stood up for Paul and John Mark when no one else was ready to trust them.',
        anchorRef: { label: 'Acts 9:27; 15:39', chapterId: 'ACT-9', verseNumber: 27 },
      },
      {
        title: 'Celebrate God’s work even when you aren’t at the center',
        description:
          'Barnabas gladly went looking for Saul so Antioch could flourish.',
        anchorRef: { label: 'Acts 11:23–26', chapterId: 'ACT-11', verseNumber: 23 },
      },
    ],
    reflectionPrompt:
      'Who around you feels sidelined or discouraged right now—and how can you be a “Barnabas” to them this week?',
  },
];
