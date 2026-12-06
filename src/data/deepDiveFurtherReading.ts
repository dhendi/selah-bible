import type { BibleStory } from '../types/bible';

export interface CompanionBookLink {
  bookTitle: string;
  refLabel: string;
  chapterId: string;
  verseNumber?: number;
  reason: string;
}

export interface ExternalReferenceBook {
  title: string;
  author: string;
  type: 'Primary Historical Source' | 'Archaeology & Ancient World' | 'Background & History';
  note: string;
}

export interface FurtherReadingBundle {
  companionBooks: CompanionBookLink[];
  goDeeperBooks: ExternalReferenceBook[];
}

const BOOK_COMPANIONS: Record<string, CompanionBookLink[]> = {
  GEN: [
    {
      bookTitle: 'John',
      refLabel: 'John 1:1–18',
      chapterId: 'JHN-1',
      verseNumber: 1,
      reason: 'Echoes "In the beginning" directly, showing how Jesus is the eternal Word through whom creation began.',
    },
    {
      bookTitle: 'Hebrews',
      refLabel: 'Hebrews 11:1–22',
      chapterId: 'HEB-11',
      verseNumber: 1,
      reason: 'Walks through Abraham, Isaac, Jacob, and Joseph to explain how their imperfect faith pointed forward.',
    },
    {
      bookTitle: 'Psalms',
      refLabel: 'Psalm 104',
      chapterId: 'PSA-104',
      verseNumber: 1,
      reason: 'A poetic meditation celebrating the same ordered creation days from Genesis 1.',
    },
  ],
  EXO: [
    {
      bookTitle: 'Hebrews',
      refLabel: 'Hebrews 9–10',
      chapterId: 'HEB-9',
      verseNumber: 1,
      reason: 'Explains how the Tabernacle, Passover lamb, and covenant blood in Exodus foreshadow Christ.',
    },
    {
      bookTitle: 'Luke',
      refLabel: 'Luke 22:7–20',
      chapterId: 'LUK-22',
      verseNumber: 7,
      reason: 'Shows Jesus transforming the Exodus Passover meal into the New Covenant Last Supper.',
    },
    {
      bookTitle: 'Deuteronomy',
      refLabel: 'Deuteronomy 5–6',
      chapterId: 'DEU-6',
      verseNumber: 1,
      reason: 'Retells the Ten Commandments and adds the Shema—"Love the LORD your God with all your heart."',
    },
  ],
  LEV: [
    {
      bookTitle: 'Hebrews',
      refLabel: 'Hebrews 7–10',
      chapterId: 'HEB-9',
      verseNumber: 11,
      reason: 'Line-by-line explanation of why Leviticus sacrifices and the Day of Atonement matter and how Jesus fulfills them.',
    },
    {
      bookTitle: 'Isaiah',
      refLabel: 'Isaiah 53',
      chapterId: 'ISA-53',
      verseNumber: 1,
      reason: 'Connects the Levitical guilt offering directly to God’s promised Suffering Servant.',
    },
    {
      bookTitle: '1 John',
      refLabel: '1 John 1–2',
      chapterId: '1JN-1',
      verseNumber: 7,
      reason: 'Shows how purity, confession, and atonement carry into life in the New Testament church.',
    },
  ],
  NUM: [
    {
      bookTitle: '1 Corinthians',
      refLabel: '1 Corinthians 10:1–13',
      chapterId: '1CO-10',
      verseNumber: 1,
      reason: 'Paul directly interprets Israel’s wilderness tests, the rock, and the manna as spiritual warnings for believers.',
    },
    {
      bookTitle: 'John',
      refLabel: 'John 3:14–16 & 6:31–35',
      chapterId: 'JHN-3',
      verseNumber: 14,
      reason: 'Jesus compares His own lifting up on the cross to Moses’ bronze serpent and calls Himself the true Bread from heaven.',
    },
    {
      bookTitle: 'Hebrews',
      refLabel: 'Hebrews 3–4',
      chapterId: 'HEB-3',
      verseNumber: 7,
      reason: 'Reflects on Israel failing to enter Canaan rest so readers guard their hearts in faith.',
    },
  ],
  DEU: [
    {
      bookTitle: 'Matthew',
      refLabel: 'Matthew 4:1–11',
      chapterId: 'MAT-4',
      verseNumber: 1,
      reason: 'Jesus answers every temptation in the wilderness by quoting directly from Deuteronomy 6 and 8.',
    },
    {
      bookTitle: 'Joshua',
      refLabel: 'Joshua 1',
      chapterId: 'JOS-1',
      verseNumber: 1,
      reason: 'Picks up immediately after Moses’ final speeches as Israel steps across the Jordan.',
    },
    {
      bookTitle: 'Romans',
      refLabel: 'Romans 10:5–13',
      chapterId: 'ROM-10',
      verseNumber: 6,
      reason: 'Quotes Deuteronomy 30 to show how God’s word of faith is near our mouths and hearts.',
    },
  ],
  JOS: [
    {
      bookTitle: 'Judges',
      refLabel: 'Judges 1–2',
      chapterId: 'JDG-2',
      verseNumber: 1,
      reason: 'Reveals what happened in the very next generation after Joshua—setting up the cycle of the Judges.',
    },
    {
      bookTitle: 'Hebrews',
      refLabel: 'Hebrews 4:1–11 & 11:30–31',
      chapterId: 'HEB-4',
      verseNumber: 1,
      reason: 'Highlights Rahab’s faith at Jericho and explains why Canaan pointed beyond itself to eternal rest.',
    },
    {
      bookTitle: 'Psalms',
      refLabel: 'Psalm 114',
      chapterId: 'PSA-114',
      verseNumber: 1,
      reason: 'Celebrates the Jordan River turning back just as the Red Sea once did.',
    },
  ],
  JDG: [
    {
      bookTitle: 'Ruth',
      refLabel: 'Ruth 1–4',
      chapterId: 'RUT-1',
      verseNumber: 1,
      reason: 'Takes place "in the days when the judges ruled," showing quiet faithfulness amidst national chaos.',
    },
    {
      bookTitle: '1 Samuel',
      refLabel: '1 Samuel 7–8',
      chapterId: '1SA-8',
      verseNumber: 1,
      reason: 'Covers Samuel—the final judge—and why Israel asked for a human king.',
    },
    {
      bookTitle: 'Psalms',
      refLabel: 'Psalm 106:34–46',
      chapterId: 'PSA-106',
      verseNumber: 34,
      reason: 'Looks back honestly at Israel’s repeated compromises and God’s repeated mercy during the Judges era.',
    },
  ],
  RUT: [
    {
      bookTitle: 'Judges',
      refLabel: 'Judges 17–21',
      chapterId: 'JDG-21',
      verseNumber: 25,
      reason: 'Shows the dark backdrop of Bethlehem and Israel right when Ruth’s story of loyalty unfolded.',
    },
    {
      bookTitle: 'Deuteronomy',
      refLabel: 'Deuteronomy 24:19–22 & 25:5–10',
      chapterId: 'DEU-24',
      verseNumber: 19,
      reason: 'Explains the Torah laws on gleaning for widows/foreigners and the kinsman-redeemer.',
    },
    {
      bookTitle: 'Matthew',
      refLabel: 'Matthew 1:1–6',
      chapterId: 'MAT-1',
      verseNumber: 1,
      reason: 'Lists Ruth by name as the great-grandmother of King David and ancestor of Jesus.',
    },
  ],
  KINGS_HISTORY: [
    {
      bookTitle: '1 & 2 Chronicles',
      refLabel: '1 Chronicles 17 / 2 Chronicles 7',
      chapterId: '1CH-17',
      verseNumber: 1,
      reason: 'Offers the temple-focused parallel history written after the exile to remind Israel of God’s covenant with David.',
    },
    {
      bookTitle: 'Psalms',
      refLabel: 'Psalm 51 & Psalm 89',
      chapterId: 'PSA-51',
      verseNumber: 1,
      reason: 'Lets you read David’s inner prayers alongside the outward events recorded in Samuel and Kings.',
    },
    {
      bookTitle: 'Luke',
      refLabel: 'Luke 1:31–33',
      chapterId: 'LUK-1',
      verseNumber: 31,
      reason: 'Shows how Gabriel’s announcement to Mary fulfills God’s promise of David’s eternal throne.',
    },
  ],
  EXILE_RETURN: [
    {
      bookTitle: 'Daniel',
      refLabel: 'Daniel 1 & 9',
      chapterId: 'DAN-9',
      verseNumber: 1,
      reason: 'Shows life inside Babylon and Persia during the exact years leading up to Ezra and Nehemiah’s return.',
    },
    {
      bookTitle: 'Haggai & Zechariah',
      refLabel: 'Haggai 1',
      chapterId: 'HAG-1',
      verseNumber: 1,
      reason: 'The contemporary prophets who preached right alongside Zerubbabel and Ezra to rebuild the Temple.',
    },
    {
      bookTitle: 'Psalms',
      refLabel: 'Psalm 126 & Psalm 137',
      chapterId: 'PSA-126',
      verseNumber: 1,
      reason: 'Captures the tears of Babylonian exile and the overwhelming joy when Cyrus’ decree allowed Jews home.',
    },
  ],
  WISDOM: [
    {
      bookTitle: 'James',
      refLabel: 'James 1 & 5:7–11',
      chapterId: 'JAS-1',
      verseNumber: 2,
      reason: 'Acts as the "Proverbs of the New Testament" and explicitly points to Job’s perseverance.',
    },
    {
      bookTitle: 'Colossians',
      refLabel: 'Colossians 2:2–3',
      chapterId: 'COL-2',
      verseNumber: 2,
      reason: 'Reveals Jesus as the one in whom all the treasures of Proverbs’ wisdom and knowledge are hidden.',
    },
    {
      bookTitle: 'Matthew',
      refLabel: 'Matthew 5–7',
      chapterId: 'MAT-5',
      verseNumber: 1,
      reason: 'Jesus teaches on blessing, speech, wealth, and building on rock in the tradition of Hebrew wisdom.',
    },
  ],
  MAJOR_PROPHETS: [
    {
      bookTitle: '2 Kings',
      refLabel: '2 Kings 18–25',
      chapterId: '2KI-18',
      verseNumber: 1,
      reason: 'Gives the real-time political history—Assyria, Hezekiah, Josiah, and Babylon—behind Isaiah and Jeremiah.',
    },
    {
      bookTitle: 'Luke',
      refLabel: 'Luke 4:16–21',
      chapterId: 'LUK-4',
      verseNumber: 16,
      reason: 'Jesus unrolls the Isaiah scroll in Nazareth and declares the prophetic promise fulfilled in Himself.',
    },
    {
      bookTitle: 'Romans',
      refLabel: 'Romans 9–11',
      chapterId: 'ROM-11',
      verseNumber: 1,
      reason: 'Paul wrestles with Israel’s exile and restoration promises using extensive quotes from Isaiah.',
    },
  ],
  MINOR_PROPHETS: [
    {
      bookTitle: '2 Kings & Ezra',
      refLabel: '2 Kings 17 / Ezra 5',
      chapterId: '2KI-17',
      verseNumber: 1,
      reason: 'Supplies the historical timeline of Assyria, Nineveh, Babylon, and post-exile Jerusalem.',
    },
    {
      bookTitle: 'Matthew',
      refLabel: 'Matthew 12:38–41 & 21:1–11',
      chapterId: 'MAT-12',
      verseNumber: 38,
      reason: 'Jesus cites Jonah’s three days and Zechariah’s humble king as signs of His mission.',
    },
    {
      bookTitle: 'Acts',
      refLabel: 'Acts 2:14–21',
      chapterId: 'ACT-2',
      verseNumber: 14,
      reason: 'Peter preaches Joel 2 at Pentecost, announcing that the promised Spirit has arrived.',
    },
  ],
  GOSPELS: [
    {
      bookTitle: 'Isaiah',
      refLabel: 'Isaiah 53 & Isaiah 61',
      chapterId: 'ISA-53',
      verseNumber: 1,
      reason: 'The foundational Old Testament prophecies explaining why the Messiah heals, suffers, and brings good news.',
    },
    {
      bookTitle: 'Acts',
      refLabel: 'Acts 1–2',
      chapterId: 'ACT-1',
      verseNumber: 1,
      reason: 'Luke’s direct sequel showing how the risen Jesus continued His work through the apostles.',
    },
    {
      bookTitle: 'Philippians',
      refLabel: 'Philippians 2:1–11',
      chapterId: 'PHP-2',
      verseNumber: 5,
      reason: 'One of the earliest Christian hymns summarizing Christ’s incarnation, servant cross, and exaltation.',
    },
  ],
  ACTS: [
    {
      bookTitle: 'Luke',
      refLabel: 'Luke 24:44–53',
      chapterId: 'LUK-24',
      verseNumber: 44,
      reason: 'Volume 1 by the exact same author (Luke), ending right where Acts 1 begins.',
    },
    {
      bookTitle: 'Galatians',
      refLabel: 'Galatians 1–2',
      chapterId: 'GAL-2',
      verseNumber: 1,
      reason: 'Gives Paul’s own firsthand account of his conversion, Antioch, and the Jerusalem Council.',
    },
    {
      bookTitle: 'Joel',
      refLabel: 'Joel 2:28–32',
      chapterId: 'JOL-2',
      verseNumber: 28,
      reason: 'The prophecy Peter quotes to explain the outpouring of the Holy Spirit on Pentecost.',
    },
  ],
  PAUL_LETTERS: [
    {
      bookTitle: 'Acts',
      refLabel: 'Acts 16–20',
      chapterId: 'ACT-17',
      verseNumber: 1,
      reason: 'Shows how Paul planted the churches in Philippi, Thessalonica, Corinth, Ephesus, and Athens.',
    },
    {
      bookTitle: 'Genesis',
      refLabel: 'Genesis 15:1–6',
      chapterId: 'GEN-15',
      verseNumber: 1,
      reason: 'The core covenant promise to Abraham that Paul cites repeatedly in Romans and Galatians.',
    },
    {
      bookTitle: 'Isaiah',
      refLabel: 'Isaiah 49–55',
      chapterId: 'ISA-55',
      verseNumber: 1,
      reason: 'Deeply shapes Paul’s theology of salvation going out to all nations ("light for the Gentiles").',
    },
  ],
  GENERAL_LETTERS: [
    {
      bookTitle: 'Leviticus',
      refLabel: 'Leviticus 16',
      chapterId: 'LEV-16',
      verseNumber: 1,
      reason: 'Essential Old Testament background on priesthood and atonement behind Hebrews and 1 Peter.',
    },
    {
      bookTitle: 'Proverbs',
      refLabel: 'Proverbs 3',
      chapterId: 'PRO-3',
      verseNumber: 1,
      reason: 'Closely parallels James and 1 Peter on wisdom, humility, and enduring God’s discipline.',
    },
    {
      bookTitle: 'John',
      refLabel: 'John 13–15',
      chapterId: 'JHN-15',
      verseNumber: 1,
      reason: 'Jesus’ Farewell Discourse—the direct source for 1 John’s teaching on abiding and love.',
    },
  ],
  REV: [
    {
      bookTitle: 'Daniel',
      refLabel: 'Daniel 7–12',
      chapterId: 'DAN-7',
      verseNumber: 1,
      reason: 'Supplies much of Revelation’s symbolic imagery—beasts, kingdoms, and the Son of Man coming in glory.',
    },
    {
      bookTitle: 'Ezekiel',
      refLabel: 'Ezekiel 1 & 47',
      chapterId: 'EZK-47',
      verseNumber: 1,
      reason: 'Source for the throne-room living creatures and the river of life in the New Jerusalem.',
    },
    {
      bookTitle: 'Genesis',
      refLabel: 'Genesis 1–3',
      chapterId: 'GEN-2',
      verseNumber: 8,
      reason: 'Revelation 21–22 deliberately mirrors Eden restored—with the tree of life and curse removed.',
    },
  ],
};

const REFERENCE_LIBRARY: Record<string, ExternalReferenceBook[]> = {
  TORAH: [
    {
      title: 'The IVP Bible Background Commentary: Old Testament',
      author: 'John H. Walton, Victor H. Matthews & Mark W. Chavalas',
      type: 'Archaeology & Ancient World',
      note: 'Explains ancient Near Eastern treaties, family customs, tabernacle parallels, and daily life behind Genesis through Deuteronomy.',
    },
    {
      title: 'On the Reliability of the Old Testament',
      author: 'Kenneth A. Kitchen',
      type: 'Background & History',
      note: 'Compares Old Testament narratives, covenant forms, and Egyptian/Mesopotamian records with archaeological evidence.',
    },
  ],
  OT_HISTORY: [
    {
      title: 'Ancient Israel: What Do We Know and How Do We Know It?',
      author: 'Lester L. Grabbe',
      type: 'Background & History',
      note: 'Surveys extra-biblical inscriptions (like the Tel Dan "House of David" stele and Mesha Stele) alongside Israelite history.',
    },
    {
      title: 'The IVP Bible Background Commentary: Old Testament',
      author: 'John H. Walton, Victor H. Matthews & Mark W. Chavalas',
      type: 'Archaeology & Ancient World',
      note: 'Illuminates warfare, kingship, harvest customs, and royal chronicles across Judges, Samuel, Kings, and Chronicles.',
    },
  ],
  OT_POETRY_PROPHETS: [
    {
      title: 'How to Read the Bible for All Its Worth',
      author: 'Gordon D. Fee & Douglas Stuart',
      type: 'Background & History',
      note: 'Classic guide to reading Hebrew poetry, wisdom literature, and prophetic oracles in their historical setting without taking verses out of context.',
    },
    {
      title: 'The Jewish Study Bible (Historical Essays & Notes)',
      author: 'Adele Berlin & Marc Zvi Brettler (Eds.)',
      type: 'Background & History',
      note: 'Rich historical-literary insight into Hebrew grammar, temple liturgy, and ancient Near Eastern prophetic backgrounds.',
    },
  ],
  GOSPELS_ACTS: [
    {
      title: 'Antiquities of the Jews & The Jewish War',
      author: 'Flavius Josephus (c. AD 75–94)',
      type: 'Primary Historical Source',
      note: 'Essential 1st-century Jewish history corroborating Herod the Great, Pontius Pilate, John the Baptist, Caiaphas, and the world of Judea.',
    },
    {
      title: 'Jesus Through Middle Eastern Eyes',
      author: 'Kenneth E. Bailey',
      type: 'Archaeology & Ancient World',
      note: 'Draws on Middle Eastern village customs and ancient Syriac/Arabic commentary to unpack Jesus’ parables, nativity, and meals.',
    },
  ],
  EPISTLES_REV: [
    {
      title: 'The IVP Bible Background Commentary: New Testament',
      author: 'Craig S. Keener',
      type: 'Archaeology & Ancient World',
      note: 'Details Greco-Roman cities (Corinth, Ephesus, Rome, Philippi), Roman law, synagogue life, and household codes verse by verse.',
    },
    {
      title: 'The New Testament Documents: Are They Reliable?',
      author: 'F. F. Bruce',
      type: 'Background & History',
      note: 'Examines early manuscript evidence, Roman historians (Tacitus, Pliny, Suetonius), and why Acts and the epistles stand up historically.',
    },
  ],
  ARCHIVES_MSS: [
    {
      title: 'The Complete Dead Sea Scrolls in English',
      author: 'Geza Vermes (Trans.)',
      type: 'Primary Historical Source',
      note: 'Shows the Qumran library (~2nd century BC – AD 68), which pushed surviving Old Testament manuscripts back ~1,000 years earlier.',
    },
    {
      title: 'The Text of the New Testament: Its Transmission, Corruption, and Restoration',
      author: 'Bruce M. Metzger & Bart D. Ehrman',
      type: 'Background & History',
      note: 'Explains how New Testament manuscripts were copied, preserved, and verified across thousands of Greek papyri and codices.',
    },
  ],
};

function getCompanionPool(bookId: string): CompanionBookLink[] {
  if (BOOK_COMPANIONS[bookId]) return BOOK_COMPANIONS[bookId];
  if (['1SA', '2SA', '1KI', '2KI', '1CH', '2CH'].includes(bookId)) {
    return BOOK_COMPANIONS.KINGS_HISTORY;
  }
  if (['EZR', 'NEH', 'EST'].includes(bookId)) {
    return BOOK_COMPANIONS.EXILE_RETURN;
  }
  if (['JOB', 'PSA', 'PRO', 'ECC', 'SNG'].includes(bookId)) {
    return BOOK_COMPANIONS.WISDOM;
  }
  if (['ISA', 'JER', 'LAM', 'EZK', 'DAN'].includes(bookId)) {
    return BOOK_COMPANIONS.MAJOR_PROPHETS;
  }
  if (
    ['HOS', 'JOL', 'AMO', 'OBA', 'JON', 'MIC', 'NAM', 'HAB', 'ZEP', 'HAG', 'ZEC', 'MAL'].includes(
      bookId
    )
  ) {
    return BOOK_COMPANIONS.MINOR_PROPHETS;
  }
  if (['MAT', 'MRK', 'LUK', 'JHN'].includes(bookId)) {
    return BOOK_COMPANIONS.GOSPELS;
  }
  if (
    ['ROM', '1CO', '2CO', 'GAL', 'EPH', 'PHP', 'COL', '1TH', '2TH', '1TI', '2TI', 'TIT', 'PHM'].includes(
      bookId
    )
  ) {
    return BOOK_COMPANIONS.PAUL_LETTERS;
  }
  if (['HEB', 'JAS', '1PE', '2PE', '1JN', '2JN', '3JN', 'JUD'].includes(bookId)) {
    return BOOK_COMPANIONS.GENERAL_LETTERS;
  }
  return BOOK_COMPANIONS.GOSPELS;
}

function getReferencePool(bookId: string): ExternalReferenceBook[] {
  if (['GEN', 'EXO', 'LEV', 'NUM', 'DEU'].includes(bookId)) {
    return [...REFERENCE_LIBRARY.TORAH, REFERENCE_LIBRARY.ARCHIVES_MSS[0]];
  }
  if (['JOS', 'JDG', 'RUT', '1SA', '2SA', '1KI', '2KI', '1CH', '2CH', 'EZR', 'NEH', 'EST'].includes(bookId)) {
    return [...REFERENCE_LIBRARY.OT_HISTORY, REFERENCE_LIBRARY.ARCHIVES_MSS[0]];
  }
  if (['JOB', 'PSA', 'PRO', 'ECC', 'SNG', 'ISA', 'JER', 'LAM', 'EZK', 'DAN', 'HOS', 'JOL', 'AMO', 'OBA', 'JON', 'MIC', 'NAM', 'HAB', 'ZEP', 'HAG', 'ZEC', 'MAL'].includes(bookId)) {
    return [...REFERENCE_LIBRARY.OT_POETRY_PROPHETS, REFERENCE_LIBRARY.ARCHIVES_MSS[0]];
  }
  if (['MAT', 'MRK', 'LUK', 'JHN', 'ACT'].includes(bookId)) {
    return [...REFERENCE_LIBRARY.GOSPELS_ACTS, REFERENCE_LIBRARY.EPISTLES_REV[1]];
  }
  return [...REFERENCE_LIBRARY.EPISTLES_REV, REFERENCE_LIBRARY.ARCHIVES_MSS[1]];
}

export function getFurtherReadingContext(opts: {
  bookId: string;
  chapterId?: string;
  story?: BibleStory;
}): FurtherReadingBundle {
  const { bookId, chapterId, story } = opts;

  let companions = getCompanionPool(bookId);

  // Story-specific high-signal refinements
  if (story) {
    const slug = `${story.slug} ${story.title}`.toLowerCase();
    if (slug.includes('birth') || slug.includes('nativity') || slug.includes('magi')) {
      companions = [
        {
          bookTitle: 'Micah',
          refLabel: 'Micah 5:2–5',
          chapterId: 'MIC-5',
          verseNumber: 2,
          reason: 'Prophesied ~700 years earlier that Israel’s coming Shepherd-King would be born in humble Bethlehem.',
        },
        {
          bookTitle: 'Isaiah',
          refLabel: 'Isaiah 9:1–7',
          chapterId: 'ISA-9',
          verseNumber: 6,
          reason: 'The royal promise of "Wonderful Counselor, Mighty God, Prince of Peace" fulfilled in Bethlehem.',
        },
        {
          bookTitle: 'Galatians',
          refLabel: 'Galatians 4:4–7',
          chapterId: 'GAL-4',
          verseNumber: 4,
          reason: 'Explains why God sent His Son at the exact right moment in Roman & Jewish history.',
        },
      ];
    } else if (story.category === 'Parables of Jesus') {
      companions = [
        {
          bookTitle: 'Matthew',
          refLabel: 'Matthew 13:10–17',
          chapterId: 'MAT-13',
          verseNumber: 10,
          reason: 'Jesus explains in His own words why He speaks in parables—to soften open hearts and challenge closed ones.',
        },
        {
          bookTitle: '2 Samuel',
          refLabel: '2 Samuel 12:1–7',
          chapterId: '2SA-12',
          verseNumber: 1,
          reason: 'Nathan’s parable to David shows how Hebrew prophets used stories to pierce royal pride.',
        },
        {
          bookTitle: 'Isaiah',
          refLabel: 'Isaiah 6:9–10',
          chapterId: 'ISA-6',
          verseNumber: 9,
          reason: 'The exact prophetic text Jesus quotes when explaining how parables test spiritual hearing.',
        },
      ];
    } else if (slug.includes('cross') || slug.includes('crucif') || slug.includes('tomb') || slug.includes('resurrect')) {
      companions = [
        {
          bookTitle: 'Psalms',
          refLabel: 'Psalm 22',
          chapterId: 'PSA-22',
          verseNumber: 1,
          reason: '"My God, my God, why have you forsaken me?"—the psalm Jesus quoted from the cross.',
        },
        {
          bookTitle: 'Isaiah',
          refLabel: 'Isaiah 53',
          chapterId: 'ISA-53',
          verseNumber: 1,
          reason: 'Written centuries before Roman crucifixion, portraying the righteous Servant bearing others’ sins.',
        },
        {
          bookTitle: '1 Corinthians',
          refLabel: '1 Corinthians 15:1–20',
          chapterId: '1CO-15',
          verseNumber: 3,
          reason: 'The earliest written summary of the resurrection appearances, preserved within years of Easter.',
        },
      ];
    }
  }

  // Avoid recommending the exact chapter currently open
  const filteredCompanions = companions
    .filter((item) => !chapterId || item.chapterId !== chapterId)
    .slice(0, 3);

  const goDeeperBooks = getReferencePool(bookId).slice(0, 3);

  return {
    companionBooks: filteredCompanions,
    goDeeperBooks,
  };
}
