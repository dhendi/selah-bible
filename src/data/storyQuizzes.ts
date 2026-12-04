import type { BibleStory } from '../types/bible';

export interface StoryQuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

const CURATED_STORY_QUIZZES: Record<string, StoryQuizQuestion[]> = {
  'story-noah-flood': [
    {
      id: 'noah-q1',
      question: 'What kind of wood did God tell Noah to use to build the ark?',
      options: ['Cedar of Lebanon', 'Gopher (cypress) wood', 'Acacia wood', 'Olive wood'],
      correctIndex: 1,
      explanation: 'Genesis 6:14 specifies gopher (cypress) wood, sealed inside and out with pitch.',
    },
    {
      id: 'noah-q2',
      question: 'What did the dove bring back in its beak to show the waters had receded?',
      options: ['A fig leaf', 'A sprig of wheat', 'A freshly plucked olive leaf', 'A pebble'],
      correctIndex: 2,
      explanation: 'In Genesis 8:11, the dove returned at evening with a fresh olive leaf—a sign of new life.',
    },
    {
      id: 'noah-q3',
      question: 'What sign did God place in the clouds as a covenant promise?',
      options: ['A pillar of cloud', 'A rainbow', 'A bright star', 'A silver moon'],
      correctIndex: 1,
      explanation: 'God set His rainbow in the clouds (Genesis 9:13) as a lasting sign of His faithfulness.',
    },
  ],
  'story-david-goliath': [
    {
      id: 'david-q1',
      question: 'Why did David refuse to wear King Saul’s bronze armor?',
      options: [
        'It was too bright',
        'He wasn’t used to it and trusted God instead',
        'Goliath had already broken it',
        'His brothers forbade him',
      ],
      correctIndex: 1,
      explanation: 'David hadn’t tested Saul’s heavy armor (1 Samuel 17:39) and trusted the Lord who rescued him from lions and bears.',
    },
    {
      id: 'david-q2',
      question: 'How many smooth stones did David pick up from the stream?',
      options: ['One', 'Three', 'Five', 'Seven'],
      correctIndex: 2,
      explanation: 'David chose five smooth stones from the brook (1 Samuel 17:40), though he only needed one!',
    },
    {
      id: 'david-q3',
      question: 'Who did David say the battle truly belonged to?',
      options: ['King Saul', 'The tribe of Judah', 'The Lord', 'Israel’s archers'],
      correctIndex: 2,
      explanation: 'David declared in 1 Samuel 17:47, “The battle is the Lord’s!”',
    },
  ],
  'story-creation-eden': [
    {
      id: 'cre-q1',
      question: 'What were God’s very first spoken words in Creation?',
      options: ['“Let there be stars”', '“Let there be light”', '“Let the seas part”', '“Let us make a garden”'],
      correctIndex: 1,
      explanation: 'In Genesis 1:3, God spoke “Let there be light,” and light broke over the deep.',
    },
    {
      id: 'cre-q2',
      question: 'What did God say after creating humanity in His image on day six?',
      options: ['“It is finished”', '“It is very good”', '“It is enough”', '“It is peaceful”'],
      correctIndex: 1,
      explanation: 'Genesis 1:31 records that God saw all He had made, and it was “very good.”',
    },
    {
      id: 'cre-q3',
      question: 'What did God do on the seventh day?',
      options: ['Created more mountains', 'Rested and blessed the day', 'Built a stone altar', 'Sent rain on the earth'],
      correctIndex: 1,
      explanation: 'On the seventh day God rested and made it holy (Genesis 2:2–3), inviting us into Sabbath peace.',
    },
  ],
  'story-burning-bush': [
    {
      id: 'bush-q1',
      question: 'What made the burning bush on Mount Horeb so unusual?',
      options: [
        'It had blue smoke',
        'It burned with fire without being consumed',
        'It floated above the ground',
        'It grew in the middle of a river',
      ],
      correctIndex: 1,
      explanation: 'Exodus 3:2 notes the bush was on fire yet did not burn up.',
    },
    {
      id: 'bush-q2',
      question: 'What did God ask Moses to do because he was standing on holy ground?',
      options: ['Kneel on his cloak', 'Take off his sandals', 'Wash his hands', 'Build a wall of stones'],
      correctIndex: 1,
      explanation: 'God told Moses in Exodus 3:5, “Take off your sandals, for the place where you are standing is holy ground.”',
    },
    {
      id: 'bush-q3',
      question: 'How did God answer Moses’s worry, “Who am I?”',
      options: [
        '“You are a prince of Egypt”',
        '“I will be with you”',
        '“Bring an army with you”',
        '“Wait ten more years”',
      ],
      correctIndex: 1,
      explanation: 'In Exodus 3:12, God anchored Moses’s calling in His own presence: “I will be with you.”',
    },
  ],
  'story-good-samaritan': [
    {
      id: 'sam-q1',
      question: 'Why did Jesus tell the parable of the Good Samaritan?',
      options: [
        'To answer “Who is my neighbor?”',
        'To explain Roman taxes',
        'To teach how to travel safely',
        'To describe Jerusalem’s walls',
      ],
      correctIndex: 0,
      explanation: 'A legal expert asked Jesus “And who is my neighbor?” in Luke 10:29.',
    },
    {
      id: 'sam-q2',
      question: 'Who stopped to care for the wounded traveler on the Jericho road?',
      options: ['A priest', 'A Levite', 'A Samaritan', 'A Roman soldier'],
      correctIndex: 2,
      explanation: 'The Samaritan had compassion, bandaged his wounds, and paid for his care (Luke 10:33–35).',
    },
    {
      id: 'sam-q3',
      question: 'What were Jesus’ closing words after telling the story?',
      options: ['“Remember this law”', '“Go and do likewise”', '“Avoid the Jericho road”', '“Give twice as much”'],
      correctIndex: 1,
      explanation: 'Jesus concluded in Luke 10:37, “Go and do likewise.”',
    },
  ],
};

export function getStoryQuiz(story: BibleStory): StoryQuizQuestion[] {
  if (CURATED_STORY_QUIZZES[story.id]) {
    return CURATED_STORY_QUIZZES[story.id];
  }

  const firstBeat = story.beats[0];
  const lastBeat = story.beats[story.beats.length - 1];
  const firstLesson = story.lessonsLearned[0];
  const otherCategory =
    story.testament === 'OT' ? 'New Testament Letters' : 'Old Testament Law';

  return [
    {
      id: `${story.id}-auto-1`,
      question: `Where in Scripture is "${story.title}" found?`,
      options: [story.scriptureRange, 'Psalm 119:1–8', 'Proverbs 31:10–15', 'Revelation 1:1–3'],
      correctIndex: 0,
      explanation: `This story follows ${story.scriptureRange}.`,
    },
    {
      id: `${story.id}-auto-2`,
      question: `How does "${story.title}" conclude in its final scene?`,
      options: [
        lastBeat?.title ?? story.subtitle,
        'The people return to sleep without speaking',
        `A scene from ${otherCategory}`,
        'The scroll is hidden away',
      ],
      correctIndex: 0,
      explanation: lastBeat
        ? `${lastBeat.title}: ${lastBeat.narrative.split('\n')[0]}`
        : story.summary,
    },
    {
      id: `${story.id}-auto-3`,
      question: 'Which key takeaway comes from this story?',
      options: [
        firstLesson?.title ?? story.subtitle,
        'Always rely only on your own strength',
        'Avoid asking God for help in trouble',
        firstBeat ? `Only ${firstBeat.title} matters` : 'Skip prayer when busy',
      ],
      correctIndex: 0,
      explanation: firstLesson?.description ?? story.summary,
    },
  ];
}
