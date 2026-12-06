export type GospelBookId = 'MAT' | 'MRK' | 'LUK' | 'JHN';

export interface GospelParallelAccount {
  gospel: 'Matthew' | 'Mark' | 'Luke' | 'John';
  bookId: GospelBookId;
  chapterId: string;
  startVerse: number;
  endVerse: number;
  refLabel: string;
  uniqueDetail: string;
}

export interface GospelHarmonyEvent {
  id: string;
  title: string;
  era: string;
  synthesisNote: string;
  accounts: GospelParallelAccount[];
}

export const GOSPEL_HARMONY_EVENTS: GospelHarmonyEvent[] = [
  {
    id: 'baptism',
    title: 'The Baptism of Jesus',
    era: 'Early Ministry · Jordan River',
    synthesisNote:
      'All four Gospels anchor Jesus’ public ministry at the Jordan with John the Baptist—yet Matthew adds John’s hesitation, Luke notes Jesus was praying when heaven opened, and John records the Baptist’s testimony ("Behold, the Lamb of God!").',
    accounts: [
      {
        gospel: 'Matthew',
        bookId: 'MAT',
        chapterId: 'MAT-3',
        startVerse: 13,
        endVerse: 17,
        refLabel: 'Matthew 3:13–17',
        uniqueDetail: 'Records John objecting ("I need to be baptized by you") and Jesus answering to "fulfill all righteousness."',
      },
      {
        gospel: 'Mark',
        bookId: 'MRK',
        chapterId: 'MRK-1',
        startVerse: 9,
        endVerse: 11,
        refLabel: 'Mark 1:9–11',
        uniqueDetail: 'Uses the vivid verb "torn open" (schizomenous) for the heavens splitting apart—echoing Isaiah 64:1.',
      },
      {
        gospel: 'Luke',
        bookId: 'LUK',
        chapterId: 'LUK-3',
        startVerse: 21,
        endVerse: 22,
        refLabel: 'Luke 3:21–22',
        uniqueDetail: 'Uniquely notes that heaven opened while Jesus was praying.',
      },
      {
        gospel: 'John',
        bookId: 'JHN',
        chapterId: 'JHN-1',
        startVerse: 29,
        endVerse: 34,
        refLabel: 'John 1:29–34',
        uniqueDetail: 'Focuses on John the Baptist identifying Jesus as "the Lamb of God, who takes away the sin of the world."',
      },
    ],
  },
  {
    id: 'calming-storm',
    title: 'Calming the Storm on Galilee',
    era: 'Galilean Ministry · Sea of Galilee',
    synthesisNote:
      'Notice the eyewitness details across Matthew, Mark, and Luke: Mark alone preserves that Jesus was asleep on a cushion in the stern, and that other small boats sailed alongside them.',
    accounts: [
      {
        gospel: 'Matthew',
        bookId: 'MAT',
        chapterId: 'MAT-8',
        startVerse: 23,
        endVerse: 27,
        refLabel: 'Matthew 8:23–27',
        uniqueDetail: 'Uses "great earthquake/tempest" (seismos) to describe the sudden storm plunging over the boat.',
      },
      {
        gospel: 'Mark',
        bookId: 'MRK',
        chapterId: 'MRK-4',
        startVerse: 35,
        endVerse: 41,
        refLabel: 'Mark 4:35–41',
        uniqueDetail: 'Preserves Peter’s vivid memory of Jesus sleeping on a cushion in the stern and His exact command: "Peace! Be still!"',
      },
      {
        gospel: 'Luke',
        bookId: 'LUK',
        chapterId: 'LUK-8',
        startVerse: 22,
        endVerse: 25,
        refLabel: 'Luke 8:22–25',
        uniqueDetail: 'Notes the disciples crying "Master, Master, we are perishing!" as water swamped the boat.',
      },
    ],
  },
  {
    id: 'feeding-5000',
    title: 'Feeding the Five Thousand',
    era: 'Galilee · Northeast Shore near Bethsaida',
    synthesisNote:
      'Aside from the death and resurrection, this is the ONLY miracle recorded in all four Gospels. Together they show how eyewitness accounts dovetail cleanly: Mark mentions green spring grass and groups of 50/100; John names Philip, Andrew, and the boy’s five barley loaves.',
    accounts: [
      {
        gospel: 'Matthew',
        bookId: 'MAT',
        chapterId: 'MAT-14',
        startVerse: 13,
        endVerse: 21,
        refLabel: 'Matthew 14:13–21',
        uniqueDetail: 'Adds "besides women and children" when counting the five thousand men fed on the hillside.',
      },
      {
        gospel: 'Mark',
        bookId: 'MRK',
        chapterId: 'MRK-6',
        startVerse: 34,
        endVerse: 44,
        refLabel: 'Mark 6:34–44',
        uniqueDetail: 'Notices Jesus’ compassion for sheep without a shepherd, green spring grass, and organized groups of hundreds and fifties.',
      },
      {
        gospel: 'Luke',
        bookId: 'LUK',
        chapterId: 'LUK-9',
        startVerse: 12,
        endVerse: 17,
        refLabel: 'Luke 9:12–17',
        uniqueDetail: 'Locates the deserted hillside specifically near Bethsaida after the twelve returned from mission.',
      },
      {
        gospel: 'John',
        bookId: 'JHN',
        chapterId: 'JHN-6',
        startVerse: 5,
        endVerse: 14,
        refLabel: 'John 6:5–14',
        uniqueDetail: 'Names Philip testing the cost, Andrew spotting the boy’s five barley loaves & two fish, and ties it to Passover season.',
      },
    ],
  },
  {
    id: 'palm-sunday',
    title: 'The Triumphal Entry',
    era: 'Passion Week · Mount of Olives to Jerusalem',
    synthesisNote:
      'Four evangelists look at the exact same entry from complementary angles: Matthew quotes Zechariah 9:9 directly, Luke highlights Jesus weeping over Jerusalem ahead of AD 70, and John notes palm branches carried out from the Passover crowd that had seen Lazarus raised.',
    accounts: [
      {
        gospel: 'Matthew',
        bookId: 'MAT',
        chapterId: 'MAT-21',
        startVerse: 6,
        endVerse: 11,
        refLabel: 'Matthew 21:6–11',
        uniqueDetail: 'Quotes Zechariah 9:9 explicitly and describes the whole city asking, "Who is this?"',
      },
      {
        gospel: 'Mark',
        bookId: 'MRK',
        chapterId: 'MRK-11',
        startVerse: 7,
        endVerse: 11,
        refLabel: 'Mark 11:7–11',
        uniqueDetail: 'Ends quietly with Jesus entering the temple late in the afternoon, looking around everything before returning to Bethany.',
      },
      {
        gospel: 'Luke',
        bookId: 'LUK',
        chapterId: 'LUK-19',
        startVerse: 35,
        endVerse: 42,
        refLabel: 'Luke 19:35–42',
        uniqueDetail: 'Preserves Jesus saying "the stones would cry out" and weeping openly over Jerusalem as He crested Olivet.',
      },
      {
        gospel: 'John',
        bookId: 'JHN',
        chapterId: 'JHN-12',
        startVerse: 12,
        endVerse: 18,
        refLabel: 'John 12:12–18',
        uniqueDetail: 'Specifies palm branches and explains why the Passover crowd surged out—because they heard He raised Lazarus.',
      },
    ],
  },
  {
    id: 'last-supper',
    title: 'The Last Supper',
    era: 'Passion Week · Upper Room, Jerusalem',
    synthesisNote:
      'While Matthew, Mark, and Luke preserve the Passover bread and cup words of the New Covenant, John dedicates five chapters to Jesus washing His disciples’ dusty feet and speaking His Farewell Discourse.',
    accounts: [
      {
        gospel: 'Matthew',
        bookId: 'MAT',
        chapterId: 'MAT-26',
        startVerse: 26,
        endVerse: 30,
        refLabel: 'Matthew 26:26–30',
        uniqueDetail: 'Explicitly adds "for the forgiveness of sins" to the cup of the covenant poured out for many.',
      },
      {
        gospel: 'Mark',
        bookId: 'MRK',
        chapterId: 'MRK-14',
        startVerse: 22,
        endVerse: 26,
        refLabel: 'Mark 14:22–26',
        uniqueDetail: 'Notes "they all drank from it" and singing a Hallel psalm (Psalms 113–118) before walking to Olivet.',
      },
      {
        gospel: 'Luke',
        bookId: 'LUK',
        chapterId: 'LUK-22',
        startVerse: 14,
        endVerse: 20,
        refLabel: 'Luke 22:14–20',
        uniqueDetail: 'Records Jesus’ deep desire to eat this Passover with them and includes "Do this in remembrance of me."',
      },
      {
        gospel: 'John',
        bookId: 'JHN',
        chapterId: 'JHN-13',
        startVerse: 3,
        endVerse: 15,
        refLabel: 'John 13:3–15',
        uniqueDetail: 'Shows Jesus tying a towel around His waist to wash the disciples’ feet—acting out servant love.',
      },
    ],
  },
  {
    id: 'empty-tomb',
    title: 'The Empty Tomb & Resurrection Morning',
    era: 'Easter Morning · Outside Jerusalem',
    synthesisNote:
      'Like four witnesses recounting dawn from slightly different angles at a garden entrance, each Gospel highlights particular visitors—yet all four converge unmistakably on the rolled stone, empty tomb, angelic announcement, and risen Jesus.',
    accounts: [
      {
        gospel: 'Matthew',
        bookId: 'MAT',
        chapterId: 'MAT-28',
        startVerse: 1,
        endVerse: 9,
        refLabel: 'Matthew 28:1–9',
        uniqueDetail: 'Records the angel rolling away the stone (not to let Jesus out, but to let witnesses look in) and the stunned Roman guards.',
      },
      {
        gospel: 'Mark',
        bookId: 'MRK',
        chapterId: 'MRK-16',
        startVerse: 1,
        endVerse: 8,
        refLabel: 'Mark 16:1–8',
        uniqueDetail: 'Mentions Salome alongside Mary Magdalene and includes the gentle message: "Tell his disciples—and Peter."',
      },
      {
        gospel: 'Luke',
        bookId: 'LUK',
        chapterId: 'LUK-24',
        startVerse: 1,
        endVerse: 12,
        refLabel: 'Luke 24:1–12',
        uniqueDetail: 'Notes Peter running alone to stoop inside the tomb, marveling at the folded linen cloths.',
      },
      {
        gospel: 'John',
        bookId: 'JHN',
        chapterId: 'JHN-20',
        startVerse: 1,
        endVerse: 17,
        refLabel: 'John 20:1–17',
        uniqueDetail: 'Preserves the footrace between Peter and the beloved disciple, and Jesus calling Mary Magdalene gently by name.',
      },
    ],
  },
];
