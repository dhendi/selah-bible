export type TriviaCategory =
  | 'People'
  | 'Parables'
  | 'History & Maps'
  | 'Prophecies'
  | 'Original Words';

export interface BibleTriviaItem {
  id: string;
  category: TriviaCategory;
  difficulty: 'Explorer' | 'Scholar';
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  reference: string;
}

export interface MemoryChallengeVerse {
  id: string;
  verseRef: string;
  text: string;
  hint: string;
}

export const BIBLE_TRIVIA_BANK: BibleTriviaItem[] = [
  {
    id: 'triv-1',
    category: 'People',
    difficulty: 'Explorer',
    question: 'Which Moabite widow told Naomi, “Where you go, I will go; your people will be my people”?',
    options: ['Esther', 'Ruth', 'Hannah', 'Rahab'],
    correctIndex: 1,
    explanation: 'Ruth remained loyal to Naomi during famine and widowhood, becoming King David’s great-grandmother.',
    reference: 'Ruth 1:16',
  },
  {
    id: 'triv-2',
    category: 'Parables',
    difficulty: 'Explorer',
    question: 'In Jesus’ parable of the Good Samaritan, who stopped to bandage and care for the wounded traveler?',
    options: ['A Levite', 'A Roman centurion', 'A Samaritan traveler', 'A synagogue leader'],
    correctIndex: 2,
    explanation: 'Though a priest and Levite passed by, a Samaritan—traditionally despised by Judeans—showed costly neighborly mercy.',
    reference: 'Luke 10:30–37',
  },
  {
    id: 'triv-3',
    category: 'History & Maps',
    difficulty: 'Explorer',
    question: 'Beside which river did John baptize crowds and Jesus begin His public ministry?',
    options: ['The Nile', 'The Euphrates', 'The Jordan', 'The Tigris'],
    correctIndex: 2,
    explanation: 'Israel crossed the Jordan to enter Canaan, Naaman washed there, and Jesus was baptized in its waters.',
    reference: 'Matthew 3:13',
  },
  {
    id: 'triv-4',
    category: 'Original Words',
    difficulty: 'Scholar',
    question: 'What Hebrew word in Genesis 1:2 means “wind,” “breath,” or “Spirit” hovering over the waters?',
    options: ['Ruach', 'Shalom', 'Chesed', 'Koinonia'],
    correctIndex: 0,
    explanation: 'Hebrew Ruach (רוּחַ) conveys wind, breath, and God’s life-giving Spirit hovering protectively over creation.',
    reference: 'Genesis 1:2',
  },
  {
    id: 'triv-5',
    category: 'Prophecies',
    difficulty: 'Scholar',
    question: 'Which Old Testament prophet foretold centuries earlier that Israel’s ruler would be born in Bethlehem Ephrathah?',
    options: ['Micah', 'Amos', 'Obadiah', 'Nahum'],
    correctIndex: 0,
    explanation: 'Micah 5:2 pinpointed little Bethlehem Ephrathah in Judah as the birthplace of the eternal Shepherd-King.',
    reference: 'Micah 5:2',
  },
  {
    id: 'triv-6',
    category: 'People',
    difficulty: 'Explorer',
    question: 'Which short tax collector in Jericho climbed a sycamore tree so he could see Jesus over the crowd?',
    options: ['Matthew', 'Zacchaeus', 'Barnabas', 'Nicodemus'],
    correctIndex: 1,
    explanation: 'Zacchaeus welcomed Jesus joyfully and voluntarily repaid anyone he had cheated fourfold.',
    reference: 'Luke 19:1–10',
  },
  {
    id: 'triv-7',
    category: 'Parables',
    difficulty: 'Explorer',
    question: 'In the Parable of the Lost Sheep, how many sheep did the shepherd leave safely while searching for the one missing?',
    options: ['Twelve', 'Fifty', 'Seventy', 'Ninety-nine'],
    correctIndex: 3,
    explanation: 'The shepherd left the ninety-nine to pursue the one lost sheep until he found it and carried it home rejoicing.',
    reference: 'Luke 15:4',
  },
  {
    id: 'triv-8',
    category: 'History & Maps',
    difficulty: 'Scholar',
    question: 'On what island did Paul and 275 passengers swim safely ashore after a two-week Mediterranean storm?',
    options: ['Crete', 'Cyprus', 'Malta', 'Patmos'],
    correctIndex: 2,
    explanation: 'Acts 28 identifies the island as Melita (modern Malta), where islanders welcomed them warmly around a fire.',
    reference: 'Acts 28:1',
  },
  {
    id: 'triv-9',
    category: 'Original Words',
    difficulty: 'Scholar',
    question: 'Which Greek word in the Gospels means patient, self-giving “love” rooted in deliberate choice rather than passing emotion?',
    options: ['Logos', 'Agape', 'Eirene', 'Pistis'],
    correctIndex: 1,
    explanation: 'Agape (ἀγάπη) describes unconditional, covenantal love demonstrated clearest at the cross.',
    reference: '1 Corinthians 13:4',
  },
  {
    id: 'triv-10',
    category: 'Prophecies',
    difficulty: 'Scholar',
    question: 'In Daniel 2, what struck the towering statue of gold, silver, bronze, iron, and clay and grew to fill the whole earth?',
    options: ['A roaring lion', 'A stone cut out without hands', 'A chariot of fire', 'A cedar branch'],
    correctIndex: 1,
    explanation: 'Daniel interpreted the stone as God’s everlasting kingdom that outlasts every earthly empire.',
    reference: 'Daniel 2:34–44',
  },
  {
    id: 'triv-11',
    category: 'People',
    difficulty: 'Explorer',
    question: 'Which two friends prayed and sang hymns at midnight inside a Philippian prison before an earthquake opened the doors?',
    options: ['Peter and John', 'Paul and Silas', 'Paul and Barnabas', 'Philip and Timothy'],
    correctIndex: 1,
    explanation: 'Rather than escaping in the dark, Paul and Silas stayed and shared the gospel with the startled jailer and his household.',
    reference: 'Acts 16:25–34',
  },
  {
    id: 'triv-12',
    category: 'Parables',
    difficulty: 'Scholar',
    question: 'In the Parable of the Pharisee and the Tax Collector, what simple prayer did the tax collector pray?',
    options: [
      '“Make me ruler over five cities”',
      '“God, be merciful to me, a sinner!”',
      '“Let fire fall from heaven”',
      '“Remember how often I fast”',
    ],
    correctIndex: 1,
    explanation: 'Jesus declared that the humble tax collector—not the boasting Pharisee—walked home justified before God.',
    reference: 'Luke 18:13',
  },
  {
    id: 'triv-13',
    category: 'History & Maps',
    difficulty: 'Scholar',
    question: 'In which city were followers of Jesus first called “Christians”?',
    options: ['Jerusalem', 'Damascus', 'Antioch', 'Ephesus'],
    correctIndex: 2,
    explanation: 'Acts 11:26 records that Barnabas and Saul taught a large diverse church in Antioch, where believers were first named Christians.',
    reference: 'Acts 11:26',
  },
  {
    id: 'triv-14',
    category: 'Original Words',
    difficulty: 'Scholar',
    question: 'What Hebrew word describes God’s “steadfast covenant lovingkindness” celebrated throughout Psalm 136?',
    options: ['Chesed', 'Selah', 'Torah', 'Hosanna'],
    correctIndex: 0,
    explanation: 'Chesed (חֶסֶד) captures loyal, unfailing, promise-keeping love and mercy.',
    reference: 'Psalm 136:1',
  },
  {
    id: 'triv-15',
    category: 'People',
    difficulty: 'Explorer',
    question: 'What was Queen Esther’s courageous resolve before approaching King Ahasuerus uninvited to plead for her people?',
    options: [
      '“The battle is the Lord’s”',
      '“Speak, Lord, for your servant hears”',
      '“If I perish, I perish”',
      '“Here I am, send me”',
    ],
    correctIndex: 2,
    explanation: 'After three days of fasting with the Jewish community in Susa, Esther risked her crown to save her people.',
    reference: 'Esther 4:16',
  },
  {
    id: 'triv-16',
    category: 'Prophecies',
    difficulty: 'Scholar',
    question: 'Which Old Testament book’s scroll was found near Qumran practically word-for-word matching Isaiah 53 (“pierced for our transgressions”)?',
    options: ['Great Isaiah Scroll (Dead Sea Scrolls)', 'Code of Hammurabi', 'Cyrus Cylinder', 'Rosetta Stone'],
    correctIndex: 0,
    explanation: 'The Great Isaiah Scroll (1QIsaa), copied ~125 BC before Jesus’ birth, preserves Isaiah 53 in full.',
    reference: 'Isaiah 53:5',
  },
  {
    id: 'triv-17',
    category: 'Parables',
    difficulty: 'Explorer',
    question: 'In Jesus’ Parable of the Wise and Foolish Builders, what foundation stood firm when rain, floods, and wind struck the house?',
    options: ['Packed clay', 'Solid rock', 'Riverbed sand', 'Cedar beams'],
    correctIndex: 1,
    explanation: 'Jesus compared hearing AND putting His words into practice to building a house anchored on solid bedrock.',
    reference: 'Matthew 7:24–25',
  },
  {
    id: 'triv-18',
    category: 'History & Maps',
    difficulty: 'Explorer',
    question: 'Which Roman governor presided over the census decree in Luke 2 that brought Joseph and Mary to Bethlehem?',
    options: ['Caesar Augustus', 'Pontius Pilate', 'Julius Caesar', 'Nero'],
    correctIndex: 0,
    explanation: 'Luke anchors Jesus’ birth historically in the reign of Emperor Caesar Augustus, bringing David’s descendant back to Bethlehem.',
    reference: 'Luke 2:1',
  },
  {
    id: 'triv-19',
    category: 'Original Words',
    difficulty: 'Explorer',
    question: 'What familiar Aramaic prayer word did Jesus use—preserving a child’s warm term for “Father”?',
    options: ['Abba', 'Maranatha', 'Raca', 'Ephphatha'],
    correctIndex: 0,
    explanation: 'Mark 14:36, Romans 8:15, and Galatians 4:6 preserve Aramaic “Abba” to show intimate trust in God as Father.',
    reference: 'Romans 8:15',
  },
  {
    id: 'triv-20',
    category: 'People',
    difficulty: 'Scholar',
    question: 'Which tentmaking couple mentored eloquent Apollos in Ephesus and hosted a church in their home?',
    options: ['Ananias and Sapphira', 'Priscilla and Aquila', 'Zechariah and Elizabeth', 'Mary and Cleopas'],
    correctIndex: 1,
    explanation: 'Priscilla and Aquila traveled with Paul, worked in leather/tentmaking, and explained the way of God accurately to Apollos.',
    reference: 'Acts 18:24–26',
  },
];

export const CORE_MEMORY_VERSES: MemoryChallengeVerse[] = [
  {
    id: 'mem-jhn-3-16',
    verseRef: 'John 3:16',
    text: 'For God so loved the world, that he gave his one and only Son, that whoever believes in him should not perish, but have eternal life.',
    hint: 'Gospel summary spoken to Nicodemus',
  },
  {
    id: 'mem-pro-3-5',
    verseRef: 'Proverbs 3:5–6',
    text: 'Trust in Yahweh with all your heart, and don’t lean on your own understanding. In all your ways acknowledge him, and he will make your paths straight.',
    hint: 'Solomon on guidance and decisions',
  },
  {
    id: 'mem-psa-23-1',
    verseRef: 'Psalm 23:1–2',
    text: 'Yahweh is my shepherd: I shall lack nothing. He makes me lie down in green pastures. He leads me beside still waters.',
    hint: 'David’s shepherd song',
  },
  {
    id: 'mem-php-4-6',
    verseRef: 'Philippians 4:6–7',
    text: 'In nothing be anxious, but in everything, by prayer and petition with thanksgiving, let your requests be made known to God.',
    hint: 'Paul’s antidote for worry from prison',
  },
  {
    id: 'mem-jos-1-9',
    verseRef: 'Joshua 1:9',
    text: 'Be strong and courageous. Don’t be afraid. Don’t be dismayed, for Yahweh your God is with you wherever you go.',
    hint: 'Spoken before crossing the Jordan River',
  },
  {
    id: 'mem-mic-6-8',
    verseRef: 'Micah 6:8',
    text: 'What does Yahweh require of you, but to act justly, to love mercy, and to walk humbly with your God?',
    hint: 'Prophetic call to justice, mercy, and humility',
  },
];

export function getTriviaRound(
  difficulty: 'all' | 'Explorer' | 'Scholar',
  roundOffset = 0
): BibleTriviaItem[] {
  const pool =
    difficulty === 'all'
      ? BIBLE_TRIVIA_BANK
      : BIBLE_TRIVIA_BANK.filter((q) => q.difficulty === difficulty);
  const now = new Date();
  const daySeed = now.getFullYear() * 372 + (now.getMonth() + 1) * 31 + now.getDate() + roundOffset * 7;

  // Deterministic seeded shuffle so today's daily 5 stays consistent until Replay
  const indexed = pool.map((item, idx) => ({
    item,
    weight: ((daySeed * 31 + idx * 97 + item.id.charCodeAt(item.id.length - 1) * 13) % 997),
  }));
  indexed.sort((a, b) => a.weight - b.weight);
  return indexed.slice(0, Math.min(5, indexed.length)).map((x) => x.item);
}
