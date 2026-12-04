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
  {
    id: 'easter-emmaus',
    seasonLabel: 'Easter · Resurrection Joy',
    title: 'Hearts Burning on the Road',
    subtitle: 'Discovering the risen Jesus walking beside us in Scripture and broken bread',
    readings: [
      {
        partLabel: 'First Reading',
        reference: 'Acts 2:14–28',
        chapterId: 'ACT-2',
        verseStart: 14,
        summary: 'Peter proclaims that God raised Jesus from death, fulfilling David’s psalm of hope.',
      },
      {
        partLabel: 'Responsorial Psalm',
        reference: 'Psalm 16:1–11',
        chapterId: 'PSA-16',
        verseStart: 1,
        psalmRefrain: 'Lord, You will show us the path of life.',
        summary: 'In Your presence there is fullness of joy forevermore.',
      },
      {
        partLabel: 'Second Reading',
        reference: '1 Peter 1:17–21',
        chapterId: '1PE-1',
        verseStart: 17,
        summary: 'Our faith and hope are anchored in God who raised Christ from the dead.',
      },
      {
        partLabel: 'Gospel',
        reference: 'Luke 24:13–35',
        chapterId: 'LUK-24',
        verseStart: 13,
        summary: 'Two discouraged friends recognize the risen Jesus in the breaking of bread at Emmaus.',
      },
    ],
  },
  {
    id: 'pentecost-spirit',
    seasonLabel: 'Pentecost · Wind & Fire',
    title: 'Come, Holy Spirit',
    subtitle: 'Celebrating the Spirit who gives courage, unity, and peace to the Church',
    readings: [
      {
        partLabel: 'First Reading',
        reference: 'Acts 2:1–11',
        chapterId: 'ACT-2',
        verseStart: 1,
        summary: 'A rushing wind and tongues of fire fill the disciples to speak of God’s wonders in every language.',
      },
      {
        partLabel: 'Responsorial Psalm',
        reference: 'Psalm 104:24–34',
        chapterId: 'PSA-104',
        verseStart: 24,
        psalmRefrain: 'Lord, send out Your Spirit, and renew the face of the earth.',
        summary: 'All creation depends on the life-giving breath of God.',
      },
      {
        partLabel: 'Second Reading',
        reference: '1 Corinthians 12:3–13',
        chapterId: '1CO-12',
        verseStart: 3,
        summary: 'There are different gifts, but the same Spirit uniting us as one body.',
      },
      {
        partLabel: 'Gospel',
        reference: 'John 20:19–23',
        chapterId: 'JHN-20',
        verseStart: 19,
        summary: 'Jesus breathes on the disciples and speaks His gift of peace: “Peace be with you.”',
      },
    ],
  },
];

export function getSeasonalDefaultReadingSet(): SundayReadingSet {
  const month = new Date().getMonth(); // 0-indexed
  if (month === 11) return SUNDAY_LECTIONARY_SETS[0]; // Dec -> Advent
  if (month === 0) return SUNDAY_LECTIONARY_SETS[1]; // Jan -> Christmas/Epiphany
  if (month === 2 || month === 3) return SUNDAY_LECTIONARY_SETS[2]; // Mar-Apr -> Lent
  if (month === 4) return SUNDAY_LECTIONARY_SETS[4]; // May -> Eastertide
  return SUNDAY_LECTIONARY_SETS[3]; // Ordinary Time
}
