import type { CrossReferenceLink } from '../types/bible';

export interface VerseDeepContext {
  historicalContext?: string;
  crossReferences: CrossReferenceLink[];
}

const VERSE_DEEP_CONTEXT: Record<string, VerseDeepContext> = {
  'GEN-1:1': {
    historicalContext:
      'Ancient Near Eastern creation myths (like the Babylonian Enuma Elish) portrayed the world as the accidental byproduct of violent battles among gods. Genesis 1:1 deliberately contrasts that: one sovereign Creator speaks an orderly, good cosmos into being.',
    crossReferences: [
      {
        verseId: 'JHN-1:1',
        verseRef: 'John 1:1–3',
        connectionNote: 'Deliberately echoes "In the beginning"—identifying Jesus as the eternal Word through whom all things were made.',
      },
      {
        verseId: 'PSA-33:6',
        verseRef: 'Psalm 33:6',
        connectionNote: 'Celebrates how the heavens were made by the word and breath (ruach) of the Lord.',
      },
      {
        verseId: 'HEB-11:3',
        verseRef: 'Hebrews 11:3',
        connectionNote: 'Points back to Genesis 1 to explain faith: what is seen was made from what is not visible.',
      },
    ],
  },
  'GEN-1:2': {
    historicalContext:
      'The Hebrew verb for "hovering" (rachaph) is used in Deuteronomy 32:11 for an eagle fluttering protectively over its young—picturing God’s Spirit brooding over unformed creation with tender care.',
    crossReferences: [
      {
        verseId: 'DEU-32:11',
        verseRef: 'Deuteronomy 32:11',
        connectionNote: 'Uses the same rare Hebrew verb (hovering/fluttering) to describe God sheltering Israel like an eagle.',
      },
      {
        verseId: 'MAT-3:16',
        verseRef: 'Matthew 3:16',
        connectionNote: 'Just as the Spirit hovered over creation’s waters, the Spirit descends like a dove over Jesus at the Jordan.',
      },
    ],
  },
  'GEN-1:26': {
    historicalContext:
      'In ancient Egypt and Mesopotamia, only the king was called the "image" (tselem) of a god. Genesis radically democratizes royal dignity: every man and woman bears God’s image as His stewards on earth.',
    crossReferences: [
      {
        verseId: 'PSA-8:4',
        verseRef: 'Psalm 8:4–6',
        connectionNote: 'Marvels that God crowned ordinary humanity with glory and honor over creation.',
      },
      {
        verseId: 'COL-1:15',
        verseRef: 'Colossians 1:15',
        connectionNote: 'Reveals Jesus as the visible image of the invisible God, restoring what humanity lost.',
      },
    ],
  },
  'EXO-16:15': {
    historicalContext:
      'In Hebrew, "Manna" sounds like "Man hu?" ("What is it?"). Daily gathering—with no hoarding overnight—taught newly freed Israelites to trust God one day at a time rather than living in Egypt’s scarcity mindset.',
    crossReferences: [
      {
        verseId: 'JHN-6:35',
        verseRef: 'John 6:31–35',
        connectionNote: 'Jesus declares Himself the true "Bread of Life," fulfilling the manna sign in the wilderness.',
      },
      {
        verseId: 'MAT-6:11',
        verseRef: 'Matthew 6:11',
        connectionNote: '"Give us this day our daily bread" echoes Israel’s daily dependence on manna.',
      },
    ],
  },
  'PSA-23:1': {
    historicalContext:
      'Ancient Near Eastern kings routinely called themselves "shepherds" of their people. David, who actually grew up guarding sheep in Judea’s rocky hills, applies that royal and tender title directly to Yahweh.',
    crossReferences: [
      {
        verseId: 'JHN-10:11',
        verseRef: 'John 10:11',
        connectionNote: 'Jesus claims Psalm 23’s title directly: "I am the good shepherd," who lays down His life for the sheep.',
      },
      {
        verseId: 'EZE-34:11',
        verseRef: 'Ezekiel 34:11–16',
        connectionNote: 'God promises to personally search for and shepherd His scattered flock.',
      },
      {
        verseId: 'REV-7:17',
        verseRef: 'Revelation 7:17',
        connectionNote: 'The Lamb becomes the Shepherd who leads His people to springs of living water.',
      },
    ],
  },
  'PSA-119:105': {
    historicalContext:
      'First-century and ancient oil lamps were small clay bowls that only illuminated a single step ahead on dark rocky paths—teaching daily, step-by-step trust rather than seeing the whole road at once.',
    crossReferences: [
      {
        verseId: 'PRO-6:23',
        verseRef: 'Proverbs 6:23',
        connectionNote: 'Calls God’s commandment a lamp and His teaching a light on the path of life.',
      },
      {
        verseId: 'JHN-8:12',
        verseRef: 'John 8:12',
        connectionNote: 'Jesus fulfills the imagery: "I am the light of the world; whoever follows me will never walk in darkness."',
      },
    ],
  },
  'PRO-3:5': {
    historicalContext:
      'In biblical Hebrew, the "heart" (lev) is not merely emotion—it is the seat of mind, will, and moral decision-making. Trusting with "all your heart" means surrendering your whole reasoning and direction to God.',
    crossReferences: [
      {
        verseId: 'JER-17:7',
        verseRef: 'Jeremiah 17:7–8',
        connectionNote: 'Contrasts trusting human strength with the blessing of one who trusts the Lord like a tree by water.',
      },
      {
        verseId: 'MAT-6:33',
        verseRef: 'Matthew 6:33',
        connectionNote: 'Jesus echoes the same promise: seek God’s kingdom first, and your path will be provided for.',
      },
    ],
  },
  'ISA-53:5': {
    historicalContext:
      'Written centuries before Roman crucifixion existed, Isaiah 53 astonished early Christians with its vivid portrait of a pierced, silent Servant whose suffering brings healing (shalom) to others.',
    crossReferences: [
      {
        verseId: '1PE-2:24',
        verseRef: '1 Peter 2:24',
        connectionNote: 'Quotes Isaiah 53 directly: "By his wounds you have been healed."',
      },
      {
        verseId: 'ACT-8:32',
        verseRef: 'Acts 8:32–35',
        connectionNote: 'Philip explains this exact passage to the Ethiopian official, beginning from Isaiah 53 to preach Jesus.',
      },
    ],
  },
  'MAT-5:3': {
    historicalContext:
      'Seated on a Galilean hillside like a rabbi teaching disciples, Jesus opens the Sermon on the Mount by blessing the "poor in spirit"—people with no status or self-righteousness to lean on.',
    crossReferences: [
      {
        verseId: 'ISA-61:1',
        verseRef: 'Isaiah 61:1',
        connectionNote: 'Fulfills Isaiah’s promise of good news proclaimed to the poor and brokenhearted.',
      },
      {
        verseId: 'JAS-2:5',
        verseRef: 'James 2:5',
        connectionNote: 'Reminds believers that God chose those who are poor in the world to be rich in faith and heirs of the kingdom.',
      },
    ],
  },
  'JHN-1:1': {
    historicalContext:
      'John bridges two worlds with one Greek word—Logos ("Word"): to Jewish readers it echoed God’s creative speech in Genesis 1; to Greek readers it meant the divine reason holding the cosmos together.',
    crossReferences: [
      {
        verseId: 'GEN-1:1',
        verseRef: 'Genesis 1:1',
        connectionNote: 'The opening words mirror Genesis 1:1 word-for-word, announcing a new creation in Christ.',
      },
      {
        verseId: '1JN-1:1',
        verseRef: '1 John 1:1–2',
        connectionNote: 'John’s letter repeats the same testimony about "the Word of life" seen and touched.',
      },
    ],
  },
  'JHN-3:16': {
    historicalContext:
      'Spoken at night to Nicodemus, a respected Pharisee who expected Messiah to judge outsiders, Jesus shocks him: God’s love is for the entire kosmos (world), not just one nation.',
    crossReferences: [
      {
        verseId: 'ROM-5:8',
        verseRef: 'Romans 5:8',
        connectionNote: 'Explains how God proved that love: Christ died for us while we were still sinners.',
      },
      {
        verseId: '1JN-4:9',
        verseRef: '1 John 4:9–10',
        connectionNote: 'Defines love not as our affection for God, but His sending His Son as an atoning sacrifice.',
      },
    ],
  },
  'ROM-8:28': {
    historicalContext:
      'Written to house churches in Nero’s Rome facing social pressure and suffering, Paul does not claim every event is good—he promises God weaves even broken threads together for the good of His people.',
    crossReferences: [
      {
        verseId: 'GEN-50:20',
        verseRef: 'Genesis 50:20',
        connectionNote: 'Joseph’s story illustrates Romans 8:28: "You meant evil against me, but God meant it for good."',
      },
      {
        verseId: 'PHP-1:6',
        verseRef: 'Philippians 1:6',
        connectionNote: 'Assures believers that He who began a good work in you will carry it on to completion.',
      },
    ],
  },
  'PHP-4:6': {
    historicalContext:
      'Paul wrote Philippians while chained under Roman guard awaiting trial—making his call to "not be anxious, but in everything by prayer and thanksgiving" forged in real hardship, not armchair comfort.',
    crossReferences: [
      {
        verseId: '1PE-5:7',
        verseRef: '1 Peter 5:7',
        connectionNote: '"Cast all your anxiety on him, because he cares for you."',
      },
      {
        verseId: 'MAT-6:25',
        verseRef: 'Matthew 6:25–34',
        connectionNote: 'Jesus’ teaching on birds and lilies: your heavenly Father already knows what you need.',
      },
    ],
  },
  'PSA-23:4': {
    historicalContext:
      'Judean shepherds carried both a heavy wooden rod (to fend off wolves and robbers) and a long curved staff (to guide and rescue straying sheep out of rocky ravines).',
    crossReferences: [
      { verseId: 'ISA-43:2', verseRef: 'Isaiah 43:2', connectionNote: '"When you pass through the waters, I will be with you."' },
      { verseId: 'JHN-10:11', verseRef: 'John 10:11–14', connectionNote: 'Jesus claims the Shepherd’s role, laying down His life for His sheep.' },
    ],
  },
  'PSA-91:1': {
    historicalContext:
      'In ancient Near Eastern poetry, "under the shadow of His wings" evokes both a mother bird shielding her young and the golden cherubim wings stretching over the Ark in the Holy of Holies.',
    crossReferences: [
      { verseId: 'PSA-27:5', verseRef: 'Psalm 27:5', connectionNote: '"In the day of trouble He will keep me safe in His dwelling."' },
      { verseId: 'MAT-23:37', verseRef: 'Matthew 23:37', connectionNote: 'Jesus longs to gather Jerusalem like a hen gathers her chicks under her wings.' },
    ],
  },
  'MAT-6:9': {
    historicalContext:
      'Addressing God directly as "Our Father" (Aramaic *Abba*) in daily prayer was startlingly intimate—inviting ordinary followers into the family closeness Jesus Himself shared with the Father.',
    crossReferences: [
      { verseId: 'ROM-8:15', verseRef: 'Romans 8:15', connectionNote: 'The Spirit enables believers to cry out "Abba, Father!"' },
      { verseId: 'LUK-11:2', verseRef: 'Luke 11:2–4', connectionNote: 'Luke’s companion account when the disciples asked, "Lord, teach us to pray."' },
    ],
  },
  'MAT-11:28': {
    historicalContext:
      'Rabbis called their body of legal rules a "yoke." Unlike exhausting human expectations, Jesus offers an "easy" (well-fitting) wooden yoke because He walks alongside us bearing the weight.',
    crossReferences: [
      { verseId: 'JER-6:16', verseRef: 'Jeremiah 6:16', connectionNote: '"Walk in the good way, and you will find rest for your souls."' },
      { verseId: '1PE-5:7', verseRef: '1 Peter 5:7', connectionNote: 'Cast every burden onto Him because He cares for you.' },
    ],
  },
  'LUK-2:10': {
    historicalContext:
      'Roman emperors used the Greek word *euangelion* ("good news") for royal birthdays and military victories. Angels announced that true *euangelion* to lowly night-shift shepherds outside Bethlehem.',
    crossReferences: [
      { verseId: 'ISA-9:6', verseRef: 'Isaiah 9:6', connectionNote: 'Prophesies the Child born as Wonderful Counselor and Prince of Peace.' },
      { verseId: 'JHN-1:14', verseRef: 'John 1:14', connectionNote: 'The Word became flesh and dwelt among us, full of grace and truth.' },
    ],
  },
  'LUK-24:32': {
    historicalContext:
      'Sharing bread in a 1st-century Jewish home began with the host taking the loaf, speaking a blessing, breaking it, and handing it out—the exact gesture Jesus used at the Last Supper.',
    crossReferences: [
      { verseId: 'LUK-22:19', verseRef: 'Luke 22:19', connectionNote: 'Jesus took bread, gave thanks, and broke it at the Last Supper.' },
      { verseId: 'ACT-2:42', verseRef: 'Acts 2:42', connectionNote: 'The early church devoted itself to Scripture and the breaking of bread.' },
    ],
  },
  'JHN-14:6': {
    historicalContext:
      'Spoken on Passover eve in the upper room, Jesus answered Thomas’ honest question ("we don’t know where you are going") not with a map, but with Himself.',
    crossReferences: [
      { verseId: 'JHN-10:9', verseRef: 'John 10:9', connectionNote: '"I am the door; whoever enters through Me will be saved."' },
      { verseId: 'HEB-10:19', verseRef: 'Hebrews 10:19–20', connectionNote: 'We have confidence to enter God’s presence by the new and living way.' },
    ],
  },
  'ROM-8:1': {
    historicalContext:
      'In Roman law, "condemnation" (*katakrima*) was the final guilty verdict carried out at sentencing. Paul declares that for anyone united to Christ, that gavel has already been permanently lifted.',
    crossReferences: [
      { verseId: 'JHN-3:17', verseRef: 'John 3:17–18', connectionNote: 'God sent His Son not to condemn the world, but to save it.' },
      { verseId: '2CO-5:17', verseRef: '2 Corinthians 5:17', connectionNote: 'In Christ, the old has gone and the new creation has come.' },
    ],
  },
  'ROM-8:38': {
    historicalContext:
      'Paul lists the greatest terrors of the ancient Mediterranean world—persecution, famine, sword, spiritual powers, even death—and insists none can sever God’s love.',
    crossReferences: [
      { verseId: 'JHN-10:28', verseRef: 'John 10:28–29', connectionNote: '"No one can snatch them out of My Father’s hand."' },
      { verseId: '1JN-4:18', verseRef: '1 John 4:18', connectionNote: 'Perfect love drives out fear.' },
    ],
  },
  'ISA-40:31': {
    historicalContext:
      'Written to exhausted exiles who felt forgotten in Babylon, Isaiah contrasts human stamina (even young athletes stumble) with the limitless renewal given to those who wait on the Lord.',
    crossReferences: [
      { verseId: '2CO-12:9', verseRef: '2 Corinthians 12:9', connectionNote: '"My grace is sufficient for you, for My power is made perfect in weakness."' },
      { verseId: 'PHP-4:13', verseRef: 'Philippians 4:13', connectionNote: 'I can do all things through Him who strengthens me.' },
    ],
  },
};

const BOOK_DEFAULT_CONTEXT: Record<string, VerseDeepContext> = {
  GEN: {
    historicalContext: 'Genesis ("Beginnings") anchors Israel’s story in creation, covenant promise, and God’s faithfulness across generations.',
    crossReferences: [
      { verseId: 'JHN-1:1', verseRef: 'John 1:1', connectionNote: 'Connects the beginning of creation to the eternal Word made flesh.' },
      { verseId: 'HEB-11:8', verseRef: 'Hebrews 11:8–10', connectionNote: 'Looks back at the patriarchs as models of trusting God’s promises.' },
    ],
  },
  EXO: {
    historicalContext: 'Exodus recounts Israel’s deliverance from Egyptian slavery, the Passover, and covenant life at Mount Sinai.',
    crossReferences: [
      { verseId: '1CO-10:1', verseRef: '1 Corinthians 10:1–4', connectionNote: 'Shows how the Red Sea, cloud, and manna pointed forward to Christ.' },
      { verseId: 'JHN-6:35', verseRef: 'John 6:35', connectionNote: 'Jesus reveals Himself as the true Bread from heaven.' },
    ],
  },
  PSA: {
    historicalContext: 'Psalms was ancient Israel’s songbook and prayer book—used in temple worship, pilgrimages, and personal lament.',
    crossReferences: [
      { verseId: 'LUK-24:44', verseRef: 'Luke 24:44', connectionNote: 'Jesus teaches that the Psalms speak directly of His suffering and resurrection.' },
      { verseId: 'COL-3:16', verseRef: 'Colossians 3:16', connectionNote: 'Encourages the church to sing psalms, hymns, and spiritual songs together.' },
    ],
  },
  PRO: {
    historicalContext: 'Proverbs gathers short, memorable sayings from Israel’s sages to train young and old in "the fear of the Lord"—practical, reverent wisdom.',
    crossReferences: [
      { verseId: 'JAS-1:5', verseRef: 'James 1:5', connectionNote: 'Promises that anyone lacking wisdom can ask God directly.' },
      { verseId: '1CO-1:30', verseRef: '1 Corinthians 1:30', connectionNote: 'Names Christ Jesus as the wisdom from God for believers.' },
    ],
  },
  ISA: {
    historicalContext: 'Isaiah prophesied in Jerusalem during Assyrian and Babylonian crises, calling Judah to trust God alone and promising a coming Servant-King.',
    crossReferences: [
      { verseId: 'LUK-4:18', verseRef: 'Luke 4:18–21', connectionNote: 'Jesus opens His ministry by reading Isaiah and saying, "Today this Scripture is fulfilled."' },
      { verseId: '1PE-2:24', verseRef: '1 Peter 2:24', connectionNote: 'Applies Isaiah’s Suffering Servant directly to Christ on the cross.' },
    ],
  },
  MAT: {
    historicalContext: 'Matthew presents Jesus to Jewish and Gentile readers as the promised Son of David and Son of Abraham who fulfills the Law and Prophets.',
    crossReferences: [
      { verseId: 'ISA-7:14', verseRef: 'Isaiah 7:14', connectionNote: 'Fulfills the "Immanuel — God with us" promise.' },
      { verseId: 'DEU-18:15', verseRef: 'Deuteronomy 18:15', connectionNote: 'Echoes Moses’ promise of a greater Prophet to come.' },
    ],
  },
  JHN: {
    historicalContext: 'John’s Gospel selects seven signs and intimate conversations so readers "may believe that Jesus is the Christ, the Son of God."',
    crossReferences: [
      { verseId: 'GEN-1:1', verseRef: 'Genesis 1:1', connectionNote: 'Frames Jesus’ ministry as God’s New Creation.' },
      { verseId: 'ISA-55:1', verseRef: 'Isaiah 55:1–3', connectionNote: 'Background to Jesus’ invitation to living water and true bread.' },
    ],
  },
  ROM: {
    historicalContext: 'Romans is Paul’s clearest, most systematic explanation of the gospel—showing how grace reconciles Jew and Gentile alike.',
    crossReferences: [
      { verseId: 'GEN-15:6', verseRef: 'Genesis 15:6', connectionNote: 'Abraham’s faith-righteousness is Paul’s foundational Old Testament example.' },
      { verseId: 'HAB-2:4', verseRef: 'Habakkuk 2:4', connectionNote: '"The righteous shall live by faith"—the theme verse of Romans.' },
    ],
  },
};

export function getDeepContextForVerse(verseId: string): VerseDeepContext {
  if (VERSE_DEEP_CONTEXT[verseId]) {
    return VERSE_DEEP_CONTEXT[verseId];
  }

  const chapPart = verseId.split(':')[0] || '';
  const bookId = chapPart.includes('-') ? chapPart.split('-')[0] : chapPart;

  if (BOOK_DEFAULT_CONTEXT[bookId]) {
    return BOOK_DEFAULT_CONTEXT[bookId];
  }

  // Testament-level thoughtful fallback
  const isNewTestament = /^(MAT|MRK|LUK|JHN|ACT|ROM|1CO|2CO|GAL|EPH|PHP|COL|1TH|2TH|1TI|2TI|TIT|PHM|HEB|JAS|1PE|2PE|1JN|2JN|3JN|JUD|REV)$/.test(
    bookId
  );

  if (isNewTestament) {
    return {
      crossReferences: [
        { verseId: 'ISA-53:5', verseRef: 'Isaiah 53:5', connectionNote: 'Old Testament foundation for Christ’s redeeming grace.' },
        { verseId: 'JHN-3:16', verseRef: 'John 3:16', connectionNote: 'Central summary of the gospel message across the New Testament.' },
      ],
    };
  }

  return {
    crossReferences: [
      { verseId: 'PSA-119:105', verseRef: 'Psalm 119:105', connectionNote: 'Scripture as daily light guiding God’s people.' },
      { verseId: 'LUK-24:27', verseRef: 'Luke 24:27', connectionNote: 'Jesus shows how the Law and Prophets point to Him.' },
    ],
  };
}
