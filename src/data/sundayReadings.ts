export interface LectionaryReading {
  partLabel: string; // e.g. 'First Reading', 'Responsorial Psalm', 'Second Reading', 'Gospel'
  reference: string;
  chapterId: string;
  verseStart: number;
  psalmRefrain?: string;
  summary: string;
}

export interface SundayReadingSet {
  id: string;
  seasonLabel: string;
  title: string;
  subtitle: string;
  readings: LectionaryReading[];
}

export const SUNDAY_LECTIONARY_SETS: SundayReadingSet[] = [
  {
    id: 'advent-hope',
    seasonLabel: 'Advent · Season of Hope',
    title: 'Watchful Hope & Light',
    subtitle: 'Waiting with expectation for the promised King and Light of the world',
    readings: [
      {
        partLabel: 'First Reading',
        reference: 'Isaiah 2:1–5',
        chapterId: 'ISA-2',
        verseStart: 1,
        summary: 'All nations stream toward the mountain of the Lord to walk in His light and peace.',
      },
      {
        partLabel: 'Responsorial Psalm',
        reference: 'Psalm 122:1–9',
        chapterId: 'PSA-122',
        verseStart: 1,
        psalmRefrain: 'Let us go rejoicing to the house of the Lord.',
        summary: 'A pilgrim song praying for peace within Jerusalem’s walls.',
      },
      {
        partLabel: 'Second Reading',
        reference: 'Romans 13:11–14',
        chapterId: 'ROM-13',
        verseStart: 11,
        summary: 'Put on the armor of light—the night is nearly over and the day is at hand.',
      },
      {
        partLabel: 'Gospel',
        reference: 'Matthew 24:37–44',
        chapterId: 'MAT-24',
        verseStart: 37,
        summary: 'Stay awake and ready—the Son of Man comes at an hour you do not expect.',
      },
    ],
  },
  {
    id: 'christmas-word',
    seasonLabel: 'Christmas · Incarnation',
    title: 'The Word Made Flesh',
    subtitle: 'Celebrating God stepping into our world with grace and truth',
    readings: [
      {
        partLabel: 'First Reading',
        reference: 'Isaiah 52:7–10',
        chapterId: 'ISA-52',
        verseStart: 7,
        summary: 'How beautiful on the mountains are the feet of those who bring good news of peace.',
      },
      {
        partLabel: 'Responsorial Psalm',
        reference: 'Psalm 98:1–6',
        chapterId: 'PSA-98',
        verseStart: 1,
        psalmRefrain: 'All the ends of the earth have seen the saving power of God.',
        summary: 'Creation joins in singing a new song to the Lord who remembers His mercy.',
      },
      {
        partLabel: 'Second Reading',
        reference: 'Hebrews 1:1–4',
        chapterId: 'HEB-1',
        verseStart: 1,
        summary: 'In these last days God has spoken to us by His Son, the radiance of His glory.',
      },
      {
        partLabel: 'Gospel',
        reference: 'John 1:1–14',
        chapterId: 'JHN-1',
        verseStart: 1,
        summary: 'The eternal Word became flesh and made His dwelling among us.',
      },
    ],
  },
  {
    id: 'lent-mercy',
    seasonLabel: 'Lent · Renewal',
    title: 'Mercy & Living Water',
    subtitle: 'Turning back to God with a humble heart and discovering living water',
    readings: [
      {
        partLabel: 'First Reading',
        reference: 'Exodus 17:3–7',
        chapterId: 'EXO-17',
        verseStart: 3,
        summary: 'God brings fresh water from the rock for a thirsty people in the wilderness.',
      },
      {
        partLabel: 'Responsorial Psalm',
        reference: 'Psalm 95:1–9',
        chapterId: 'PSA-95',
        verseStart: 1,
        psalmRefrain: 'If today you hear His voice, harden not your hearts.',
        summary: 'Come, let us bow down in worship before the Lord our Maker.',
      },
      {
        partLabel: 'Second Reading',
        reference: 'Romans 5:1–8',
        chapterId: 'ROM-5',
        verseStart: 1,
        summary: 'God proves His own love for us in that while we were still sinners, Christ died for us.',
      },
      {
        partLabel: 'Gospel',
        reference: 'John 4:5–15',
        chapterId: 'JHN-4',
        verseStart: 5,
        summary: 'At Jacob’s well, Jesus offers living water that springs up to eternal life.',
      },
    ],
  },
  {
    id: 'ordinary-shepherd',
    seasonLabel: 'Ordinary Time · Sunday Service',
    title: 'The Good Shepherd & Daily Bread',
    subtitle: 'Walking through the week sustained by God’s care and peace',
    readings: [
      {
        partLabel: 'First Reading',
        reference: 'Isaiah 55:1–3',
        chapterId: 'ISA-55',
        verseStart: 1,
        summary: 'Come, all who are thirsty, come to the waters without money and without cost.',
      },
      {
        partLabel: 'Responsorial Psalm',
        reference: 'Psalm 23:1–6',
        chapterId: 'PSA-23',
        verseStart: 1,
        psalmRefrain: 'The Lord is my shepherd; there is nothing I shall want.',
        summary: 'Even through the darkest valley, goodness and mercy follow us.',
      },
      {
        partLabel: 'Second Reading',
        reference: 'Philippians 4:4–9',
        chapterId: 'PHP-4',
        verseStart: 4,
        summary: 'Rejoice in the Lord always, and the peace of God will guard your hearts.',
      },
      {
        partLabel: 'Gospel',
        reference: 'John 10:11–16',
        chapterId: 'JHN-10',
        verseStart: 11,
        summary: 'I am the Good Shepherd; I know My sheep and My sheep know Me.',
      },
    ],
  },
];

export function getSeasonalDefaultReadingSet(): SundayReadingSet {
  const month = new Date().getMonth(); // 0-indexed
  if (month === 11) return SUNDAY_LECTIONARY_SETS[0]; // Dec -> Advent
  if (month === 0) return SUNDAY_LECTIONARY_SETS[1]; // Jan -> Christmas/Epiphany
  if (month === 2 || month === 3) return SUNDAY_LECTIONARY_SETS[2]; // Mar-Apr -> Lent
  return SUNDAY_LECTIONARY_SETS[3]; // Ordinary Time
}
