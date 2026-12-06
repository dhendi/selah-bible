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
  'story-daniel-lions': [
    {
      id: 'dan-q1',
      question: 'Why did King Darius’s jealous officials try to trap Daniel?',
      options: [
        'He refused to pay taxes',
        'They found zero corruption in his work, so they targeted his prayer life',
        'He broke the palace gates',
        'He wanted to become king',
      ],
      correctIndex: 1,
      explanation: 'In Daniel 6:4–5, Daniel was so trustworthy his rivals could only trap him over his devotion to God.',
    },
    {
      id: 'dan-q2',
      question: 'How did Daniel respond when the 30-day ban on prayer was signed?',
      options: [
        'He prayed only at midnight in secret',
        'He stopped praying for a month',
        'He knelt by his open window three times a day as always',
        'He fled to Babylon',
      ],
      correctIndex: 2,
      explanation: 'Daniel 6:10 records that Daniel went home and prayed three times a day with windows open toward Jerusalem.',
    },
    {
      id: 'dan-q3',
      question: 'What did Daniel tell the king the next morning from inside the den?',
      options: [
        '“My guards protected me”',
        '“My God sent His angel and shut the mouths of the lions”',
        '“The lions were asleep”',
        '“I climbed out of reach”',
      ],
      correctIndex: 1,
      explanation: 'Daniel testified in Daniel 6:22 that God sent His angel to shut the lions’ mouths.',
    },
  ],
  'story-prodigal-son': [
    {
      id: 'prod-q1',
      question: 'What job did the younger son end up doing after wasting his inheritance?',
      options: ['Building stone walls', 'Feeding pigs in a distant country', 'Rowing fishing boats', 'Guarding city gates'],
      correctIndex: 1,
      explanation: 'In Luke 15:15–16, a famine hit and he was hired to feed pigs, longing even for their pods.',
    },
    {
      id: 'prod-q2',
      question: 'What did the father do while his son was still a long way off?',
      options: [
        'Waited inside with arms crossed',
        'Sent a servant to question him',
        'Ran to meet him, threw his arms around him, and kissed him',
        'Asked him to repay the money first',
      ],
      correctIndex: 2,
      explanation: 'Luke 15:20 shows the father filled with compassion, running to embrace and kiss his returning son.',
    },
    {
      id: 'prod-q3',
      question: 'Who refused to come inside and join the welcome feast?',
      options: ['The servants', 'The older brother', 'The neighbors', 'The younger son’s friend'],
      correctIndex: 1,
      explanation: 'The older brother grew angry (Luke 15:28), and the father gently went out to invite him into grace too.',
    },
  ],
  'story-red-sea': [
    {
      id: 'red-q1',
      question: 'What led Israel through the wilderness by day and by night?',
      options: [
        'A bronze compass',
        'A pillar of cloud by day and a pillar of fire by night',
        'A flock of white doves',
        'A silver trumpet',
      ],
      correctIndex: 1,
      explanation: 'Exodus 13:21 tells how the Lord went ahead in a pillar of cloud by day and fire by night.',
    },
    {
      id: 'red-q2',
      question: 'What did Moses tell the terrified people trapped at the edge of the sea?',
      options: [
        '“Swim across as fast as you can”',
        '“Do not be afraid. Stand firm and see the salvation of the Lord!”',
        '“Build rafts from acacia wood”',
        '“Hide behind the dunes”',
      ],
      correctIndex: 1,
      explanation: 'In Exodus 14:13, Moses urged Israel to stand firm and watch the Lord fight for them.',
    },
    {
      id: 'red-q3',
      question: 'What kind of ground did Israel walk across through the parted sea?',
      options: ['Deep mud', 'Dry ground', 'Floating stones', 'Shallow reeds'],
      correctIndex: 1,
      explanation: 'Exodus 14:22 says the Israelites went through the sea on dry ground with a wall of water on right and left.',
    },
  ],
  'story-jonah-fish': [
    {
      id: 'jon-q1',
      question: 'Instead of going to Nineveh as God commanded, where did Jonah try to sail?',
      options: ['Jerusalem', 'Tarshish', 'Damascus', 'Egypt'],
      correctIndex: 1,
      explanation: 'Jonah boarded a ship at Joppa heading for Tarshish—the opposite direction (Jonah 1:3).',
    },
    {
      id: 'jon-q2',
      question: 'How long was Jonah inside the belly of the great fish?',
      options: ['One night', 'Three days and three nights', 'Seven days', 'Forty days'],
      correctIndex: 1,
      explanation: 'Jonah 1:17 records he was in the belly of the fish three days and three nights.',
    },
    {
      id: 'jon-q3',
      question: 'How did the people of Nineveh respond when Jonah preached God’s warning?',
      options: [
        'They laughed and ignored him',
        'They put him in prison',
        'They believed God, fasted, and turned from evil',
        'They chased him back to the sea',
      ],
      correctIndex: 2,
      explanation: 'From the king to the people, Nineveh repented (Jonah 3:5–10), and God relented in mercy.',
    },
  ],
  'story-queen-esther': [
    {
      id: 'est-q1',
      question: 'Who raised Esther and encouraged her to speak up for her people?',
      options: ['Daniel', 'Mordecai', 'Nehemiah', 'Ezra'],
      correctIndex: 1,
      explanation: 'Her cousin Mordecai raised her and asked: “Who knows whether you have come to the kingdom for such a time as this?” (Esther 4:14).',
    },
    {
      id: 'est-q2',
      question: 'What did Esther ask the Jewish people in Susa to do for three days before she approached the king?',
      options: ['Build hidden tunnels', 'Fast and pray with her', 'Write letters to Greece', 'Leave the city'],
      correctIndex: 1,
      explanation: 'Esther 4:16 records Esther asking everyone to fast for three days and nights before she risked going to the king.',
    },
    {
      id: 'est-q3',
      question: 'How did King Xerxes respond when Esther stepped into the inner court uninvited?',
      options: [
        'He sent her away',
        'He extended his golden scepter to spare her life',
        'He called the guards',
        'He refused to listen',
      ],
      correctIndex: 1,
      explanation: 'The king held out the golden scepter in Esther 5:2, welcoming her request.',
    },
  ],
  'story-feeding-5000': [
    {
      id: 'feed-q1',
      question: 'What small lunch did a boy bring to share with the huge crowd?',
      options: [
        'Three loaves and honey',
        'Five barley loaves and two small fish',
        'Seven figs and water',
        'Two loaves and dried grapes',
      ],
      correctIndex: 1,
      explanation: 'Andrew pointed out a boy with five barley loaves and two small fish (John 6:9).',
    },
    {
      id: 'feed-q2',
      question: 'What did Jesus do before breaking and distributing the bread?',
      options: [
        'Asked the crowd to form lines by age',
        'Looked up to heaven and gave thanks',
        'Sent Peter to buy more',
        'Waited until midnight',
      ],
      correctIndex: 1,
      explanation: 'Jesus took the loaves, gave thanks to God, and distributed them (John 6:11).',
    },
    {
      id: 'feed-q3',
      question: 'How many baskets of leftovers were gathered afterward?',
      options: ['Two', 'Five', 'Seven', 'Twelve'],
      correctIndex: 3,
      explanation: 'The disciples filled twelve baskets with leftover pieces (John 6:13)—more than they started with!',
    },
  ],
  'story-parable-sower': [
    {
      id: 'sow-q1',
      question: 'In Jesus’ parable, what does the seed represent?',
      options: ['Silver coins', 'The Word of God', 'Raindrops', 'Mustard leaves'],
      correctIndex: 1,
      explanation: 'Luke 8:11 explains clearly: “The seed is the word of God.”',
    },
    {
      id: 'sow-q2',
      question: 'What choked the seed that fell among thorns?',
      options: [
        'Hungry birds',
        'Worries, riches, and pleasures of life',
        'Summer snow',
        'Shallow rocks',
      ],
      correctIndex: 1,
      explanation: 'Jesus explained in Matthew 13:22 / Luke 8:14 that life’s worries and wealth choke out growth.',
    },
    {
      id: 'sow-q3',
      question: 'How much harvest did the seed on good soil produce?',
      options: ['Double', 'Fivefold', 'Thirty, sixty, or a hundred times what was sown', 'Just enough for one loaf'],
      correctIndex: 2,
      explanation: 'Mark 4:20 celebrates good soil yielding thirty, sixty, and a hundredfold.',
    },
  ],
  'story-joseph-coat': [
    {
      id: 'jos-q1',
      question: 'What special gift did Jacob give Joseph that sparked his brothers’ jealousy?',
      options: ['A silver harp', 'A richly ornamented robe of many colors', 'A cedar chariot', 'A golden ring'],
      correctIndex: 1,
      explanation: 'Genesis 37:3 tells how Jacob made Joseph an ornate, colorful coat.',
    },
    {
      id: 'jos-q2',
      question: 'What gift did God give Joseph while he was imprisoned in Egypt?',
      options: ['Escaping through a secret gate', 'Interpreting Pharaoh’s dreams', 'Leading an army', 'Building pyramids'],
      correctIndex: 1,
      explanation: 'God enabled Joseph to interpret Pharaoh’s dreams of seven plenty years and seven famine years (Genesis 41).',
    },
    {
      id: 'jos-q3',
      question: 'What did Joseph say to his brothers when he forgave them years later?',
      options: [
        '“Never return to Egypt”',
        '“You intended to harm me, but God intended it for good”',
        '“Pay me back twice”',
        '“I forgot who you are”',
      ],
      correctIndex: 1,
      explanation: 'Genesis 50:20 captures Joseph’s grace: “God intended it for good, to save many lives.”',
    },
  ],
  'story-ruth-naomi': [
    {
      id: 'ruth-q1',
      question: 'What did Ruth promise Naomi on the road back to Bethlehem?',
      options: [
        '“I will visit you next harvest”',
        '“Where you go I will go; your people will be my people and your God my God”',
        '“Wait for me in Moab”',
        '“Send word when you arrive”',
      ],
      correctIndex: 1,
      explanation: 'Ruth 1:16–17 records Ruth’s unforgettable vow of loyal love (chesed).',
    },
    {
      id: 'ruth-q2',
      question: 'Whose barley field did Ruth happen to glean in?',
      options: ['Gideon’s', 'Boaz’s', 'Saul’s', 'Jesse’s'],
      correctIndex: 1,
      explanation: 'Ruth gleaned in the field of Boaz, a kind relative who protected and provided for her (Ruth 2).',
    },
    {
      id: 'ruth-q3',
      question: 'Which famous Israelite king was Ruth’s great-grandson?',
      options: ['King Saul', 'King David', 'King Josiah', 'King Hezekiah'],
      correctIndex: 1,
      explanation: 'Ruth and Boaz’s son Obed was the grandfather of King David (Ruth 4:17)—and part of Jesus’ family tree!',
    },
  ],
  'story-walks-water': [
    {
      id: 'walk-q1',
      question: 'What time of night did Jesus walk across the stormy Sea of Galilee?',
      options: [
        'Just after sunset',
        'Shortly before dawn (the fourth watch)',
        'At noon',
        'Right before dinner',
      ],
      correctIndex: 1,
      explanation: 'Matthew 14:25 notes it was the fourth watch of the night—around 3 to 6 a.m.',
    },
    {
      id: 'walk-q2',
      question: 'When Peter started sinking in the waves, what did he cry out?',
      options: ['“Row faster!”', '“Lord, save me!”', '“Throw me a rope!”', '“Wait for morning!”'],
      correctIndex: 1,
      explanation: 'Peter cried “Lord, save me!” and immediately Jesus reached out His hand and caught him (Matthew 14:30–31).',
    },
    {
      id: 'walk-q3',
      question: 'What happened as soon as Jesus and Peter climbed into the boat?',
      options: [
        'Another wave hit',
        'The wind died down and the disciples worshiped Him',
        'The sails tore',
        'They saw a lighthouse',
      ],
      correctIndex: 1,
      explanation: 'Matthew 14:32–33 says the wind died down and they worshiped Jesus: “Truly you are the Son of God.”',
    },
  ],
  'story-lost-sheep': [
    {
      id: 'sheep-q1',
      question: 'How many sheep did the shepherd leave safely while searching for the one lost sheep?',
      options: ['Ten', 'Fifty', 'Ninety-nine', 'Twelve'],
      correctIndex: 2,
      explanation: 'In Luke 15:4, the shepherd leaves the ninety-nine to search until he finds the one lost sheep.',
    },
    {
      id: 'sheep-q2',
      question: 'How did the shepherd carry the found sheep home?',
      options: [
        'Pulled it by a rope',
        'Joyfully put it on his own shoulders',
        'Made it walk behind him',
        'Put it in a wooden cart',
      ],
      correctIndex: 1,
      explanation: 'Luke 15:5 pictures the shepherd joyfully lifting the sheep onto his shoulders.',
    },
    {
      id: 'sheep-q3',
      question: 'What does Jesus say happens in heaven when one person turns back to God?',
      options: [
        'Quiet silence',
        'More rejoicing in heaven than over ninety-nine who need no repentance',
        'A long waiting period',
        'A trumpet blast only',
      ],
      correctIndex: 1,
      explanation: 'Luke 15:7 celebrates heaven’s overflowing joy over even one repentant heart.',
    },
  ],
  'story-first-christmas': [
    {
      id: 'xmas-q1',
      question: 'Why did Joseph and Mary travel from Nazareth to Bethlehem?',
      options: [
        'To visit cousins',
        'For Caesar Augustus’s census',
        'To sell olive oil',
        'For Passover harvest',
      ],
      correctIndex: 1,
      explanation: 'Luke 2:1–4 explains they traveled to Bethlehem, David’s town, for the Roman census.',
    },
    {
      id: 'xmas-q2',
      question: 'Who were the very first people the angels told about Jesus’ birth?',
      options: [
        'Palace scribes',
        'Shepherds watching flocks in the fields at night',
        'Roman governors',
        'Merchants in Jerusalem',
      ],
      correctIndex: 1,
      explanation: 'An angel choir announced the Savior’s birth to night-shift shepherds (Luke 2:8–14).',
    },
    {
      id: 'xmas-q3',
      question: 'What three gifts did the wise men (Magi) bring to Jesus?',
      options: [
        'Silver, olive oil, and linen',
        'Gold, frankincense, and myrrh',
        'Bread, wine, and spices',
        'Cedar, pearls, and salt',
      ],
      correctIndex: 1,
      explanation: 'Matthew 2:11 records their gifts of gold, frankincense, and myrrh.',
    },
  ],
  'story-fiery-furnace': [
    {
      id: 'fire-q1',
      question: 'Why were Shadrach, Meshach, and Abednego thrown into the fiery furnace?',
      options: [
        'They refused to bow to King Nebuchadnezzar’s golden statue',
        'They spoke against Babylon’s laws',
        'They broke a temple gate',
        'They arrived late to work',
      ],
      correctIndex: 0,
      explanation: 'They refused to worship the 90-foot golden idol (Daniel 3:12–18), trusting God “even if He does not.”',
    },
    {
      id: 'fire-q2',
      question: 'How many figures did King Nebuchadnezzar see walking inside the flames?',
      options: ['Two', 'Three', 'Four', 'Seven'],
      correctIndex: 2,
      explanation: 'Nebuchadnezzar gasped in Daniel 3:25: “Look! I see four men walking around in the fire, unbound and unharmed!”',
    },
    {
      id: 'fire-q3',
      question: 'When they walked out of the furnace, what did everyone notice about their clothes?',
      options: [
        'Only their sleeves were singed',
        'Not even a smell of fire or smoke was on them',
        'Their cloaks turned white',
        'Their sandals melted',
      ],
      correctIndex: 1,
      explanation: 'Daniel 3:27 notes not a hair was singed and there wasn’t even the smell of fire on them.',
    },
  ],
  'story-zacchaeus': [
    {
      id: 'zac-q1',
      question: 'Why did Zacchaeus climb a sycamore-fig tree in Jericho?',
      options: [
        'To pick fresh figs',
        'Because he was short and wanted to see Jesus over the crowd',
        'To hide from Roman soldiers',
        'To get a better breeze',
      ],
      correctIndex: 1,
      explanation: 'Luke 19:3–4 says Zacchaeus was short in stature, so he ran ahead and climbed a sycamore tree.',
    },
    {
      id: 'zac-q2',
      question: 'What did Jesus say when He looked up into the tree?',
      options: [
        '“Wait until tonight”',
        '“Zacchaeus, come down immediately. I must stay at your house today”',
        '“Give away your coat”',
        '“Follow the crowd”',
      ],
      correctIndex: 1,
      explanation: 'Jesus called Zacchaeus by name and invited Himself to dinner (Luke 19:5).',
    },
    {
      id: 'zac-q3',
      question: 'How did Zacchaeus show his heart had changed after meeting Jesus?',
      options: [
        'He moved to Galilee',
        'He gave half his possessions to the poor and repaid anyone he cheated fourfold',
        'He closed his house',
        'He built a stone fountain',
      ],
      correctIndex: 1,
      explanation: 'In Luke 19:8, Zacchaeus joyfully promised radical generosity and fourfold restitution.',
    },
  ],
  'story-paul-silas': [
    {
      id: 'ps-q1',
      question: 'What were Paul and Silas doing at midnight inside the Philippian prison?',
      options: [
        'Arguing with the guards',
        'Praying and singing hymns to God',
        'Digging beneath the wall',
        'Sleeping quietly',
      ],
      correctIndex: 1,
      explanation: 'Acts 16:25 says around midnight Paul and Silas were praying and singing hymns while the other prisoners listened.',
    },
    {
      id: 'ps-q2',
      question: 'What happened after the sudden earthquake opened all the prison doors?',
      options: [
        'Everyone ran into the dark streets',
        'Paul called out to the panicked jailer: “Don’t harm yourself! We are all here!”',
        'The jailer locked the outer gate',
        'The city wall collapsed',
      ],
      correctIndex: 1,
      explanation: 'Paul stayed to save the jailer’s life (Acts 16:28), leading to the jailer’s whole household trusting Jesus.',
    },
    {
      id: 'ps-q3',
      question: 'What did the jailer do for Paul and Silas that same night?',
      options: [
        'Put them back in chains',
        'Washed their wounds, was baptized, and served them a meal',
        'Asked them to leave before dawn',
        'Gave them a chariot',
      ],
      correctIndex: 1,
      explanation: 'Acts 16:33–34 tells how the jailer washed their wounds and rejoiced around a shared table.',
    },
  ],
  'story-wedding-cana': [
    {
      id: 'cana-q1',
      question: 'What crisis happened during the wedding feast in Cana?',
      options: [
        'A roof collapsed',
        'They ran out of wine',
        'The musicians left early',
        'Rain flooded the courtyard',
      ],
      correctIndex: 1,
      explanation: 'Mary told Jesus “They have no more wine” (John 2:3), which would have deeply embarrassed the host family.',
    },
    {
      id: 'cana-q2',
      question: 'What did Jesus ask the servants to fill the six stone jars with?',
      options: ['Olive oil', 'Water to the brim', 'Grape juice', 'Clean sand'],
      correctIndex: 1,
      explanation: 'Jesus told the servants to fill the ceremonial stone jars with water (John 2:7).',
    },
    {
      id: 'cana-q3',
      question: 'What did the master of the banquet say when he tasted it?',
      options: [
        '“It tastes like spring water”',
        '“You have saved the best wine until now!”',
        '“Bring the older jars”',
        '“This is too sweet”',
      ],
      correctIndex: 1,
      explanation: 'John 2:10 records his amazement that the best wine was saved for last—Jesus’ very first sign!',
    },
  ],
  'story-jericho-walls': [
    {
      id: 'jer-q1',
      question: 'How many times did Israel march around Jericho on the seventh day?',
      options: ['Once', 'Three times', 'Seven times', 'Twelve times'],
      correctIndex: 2,
      explanation: 'Joshua 6:15 records marching around the city seven times on the seventh day.',
    },
    {
      id: 'jer-q2',
      question: 'What did the people do when the priests blew the trumpets on the seventh lap?',
      options: [
        'Built ladders',
        'Gave a loud shout, and the walls collapsed',
        'Threw stones',
        'Waited until sunset',
      ],
      correctIndex: 1,
      explanation: 'When the trumpets sounded and the people shouted, Jericho’s walls fell flat (Joshua 6:20).',
    },
    {
      id: 'jer-q3',
      question: 'Whose family was rescued because of the scarlet cord in her window?',
      options: ['Deborah’s', 'Rahab’s', 'Miriam’s', 'Hannah’s'],
      correctIndex: 1,
      explanation: 'Joshua 6:22–25 honors Rahab and her family, who were safely brought out because of her faith.',
    },
  ],
  'story-solomon-wisdom': [
    {
      id: 'sol-q1',
      question: 'When God offered young King Solomon anything he wanted in a dream, what did he ask for?',
      options: [
        'Long life and great wealth',
        'A discerning heart to govern and tell right from wrong',
        'Victory over every neighboring army',
        'A palace of cedar and gold',
      ],
      correctIndex: 1,
      explanation: 'In 1 Kings 3:9, Solomon humbly asked for a listening, discerning heart to serve God’s people well.',
    },
    {
      id: 'sol-q2',
      question: 'How did Solomon discover which woman was the true mother of the living baby?',
      options: [
        'He asked the neighbors',
        'He proposed dividing the child, knowing the real mother would rather give him up than see him harmed',
        'He checked the baby’s blanket',
        'He waited a week',
      ],
      correctIndex: 1,
      explanation: 'The true mother cried out to spare the child’s life even if the other woman kept him (1 Kings 3:26–27).',
    },
    {
      id: 'sol-q3',
      question: 'Because Solomon asked for wisdom instead of selfish things, what else did God give him?',
      options: [
        'Only a quiet garden',
        'Both riches and honor unmatched among kings',
        'A fleet of Roman ships',
        'Silence from all nations',
      ],
      correctIndex: 1,
      explanation: 'God was so pleased He granted Solomon wisdom *plus* wealth and honor (1 Kings 3:13).',
    },
  ],
  'story-elijah-carmel': [
    {
      id: 'eli-q1',
      question: 'Why did Elijah pour twelve jars of water over his altar on Mount Carmel?',
      options: [
        'To cool the stones down',
        'To make clear that only the true God could light a drenched altar',
        'Because it started raining',
        'To wash the wood',
      ],
      correctIndex: 1,
      explanation: 'Elijah soaked the wood and trench (1 Kings 18:33–35) so no one could mistake God’s fire for a trick.',
    },
    {
      id: 'eli-q2',
      question: 'What happened after Elijah prayed a simple, faithful prayer?',
      options: [
        'Nothing until midnight',
        'Fire from the Lord fell and consumed the offering, wood, stones, and water',
        'The prophets of Baal ran to help',
        'A gust of wind blew the altar away',
      ],
      correctIndex: 1,
      explanation: '1 Kings 18:38 describes the Lord’s fire consuming everything—even licking up the water in the trench!',
    },
    {
      id: 'eli-q3',
      question: 'What small sign did Elijah’s servant spot over the sea after the drought?',
      options: [
        'A flock of sea birds',
        'A cloud as small as a human hand',
        'A silver rainbow',
        'Three fishing boats',
      ],
      correctIndex: 1,
      explanation: 'In 1 Kings 18:44, a cloud the size of a man’s hand grew into a heavy rainstorm ending the 3-year drought.',
    },
  ],
  'story-abraham-stars': [
    {
      id: 'abr-q1',
      question: 'What did God ask Abraham to look up and try to count at night?',
      options: ['Olive trees', 'The stars in the sky', 'Sand dunes', 'Mountain peaks'],
      correctIndex: 1,
      explanation: 'God led Abraham outside (Genesis 15:5) and promised his descendants would outnumber the stars.',
    },
    {
      id: 'abr-q2',
      question: 'What does Genesis 15:6 say about Abraham’s response to God’s promise?',
      options: [
        'He asked for a written scroll',
        'He believed the Lord, and it was credited to him as righteousness',
        'He waited for a sign',
        'He built a tower',
      ],
      correctIndex: 1,
      explanation: 'Genesis 15:6 is one of the Bible’s foundational verses on faith: Abraham trusted God’s word.',
    },
    {
      id: 'abr-q3',
      question: 'What did Abraham and Sarah name their long-awaited son (meaning “laughter”)?',
      options: ['Jacob', 'Isaac', 'Samuel', 'Joseph'],
      correctIndex: 1,
      explanation: 'They named him Isaac (Genesis 21:3–6), celebrating how God turned years of waiting into joyful laughter.',
    },
  ],
  'story-road-emmaus': [
    {
      id: 'emm-q1',
      question: 'Who quietly joined the two discouraged friends walking to Emmaus?',
      options: ['Peter', 'The risen Jesus Himself', 'Nicodemus', 'Barnabas'],
      correctIndex: 1,
      explanation: 'Luke 24:15–16 records Jesus Himself falling into step beside them, though they didn’t recognize Him yet.',
    },
    {
      id: 'emm-q2',
      question: 'In what ordinary moment did the two friends suddenly recognize Jesus?',
      options: [
        'When He stepped into sunlight',
        'When He took bread, gave thanks, broke it, and gave it to them',
        'When they reached Jerusalem',
        'When He showed His sandals',
      ],
      correctIndex: 1,
      explanation: 'Luke 24:30–31 tells how their eyes were opened in the breaking of bread.',
    },
    {
      id: 'emm-q3',
      question: 'What did the two friends do right after recognizing Jesus?',
      options: [
        'Went to sleep until morning',
        'Hurried seven miles back to Jerusalem that very night to share the news',
        'Stayed in Emmaus for a week',
        'Kept it a secret',
      ],
      correctIndex: 1,
      explanation: 'With burning hearts, they got up at once and returned to Jerusalem (Luke 24:33).',
    },
  ],
  'story-empty-tomb': [
    {
      id: 'tomb-q1',
      question: 'Why did the angel roll the heavy stone away from the tomb?',
      options: [
        'To help Jesus escape',
        'So the women and disciples could see inside that Jesus had already risen',
        'To let the guards sleep',
        'To plant olive trees',
      ],
      correctIndex: 1,
      explanation: 'The angel rolled the stone back (Matthew 28:2–6) to reveal the empty tomb and announce “He has risen!”',
    },
    {
      id: 'tomb-q2',
      question: 'How did Mary Magdalene finally recognize Jesus in the garden?',
      options: [
        'By His sandals',
        'When He spoke her name: “Mary”',
        'By the garden gate',
        'When Peter arrived',
      ],
      correctIndex: 1,
      explanation: 'In John 20:16, Jesus spoke her name, and Mary immediately knew her Good Shepherd.',
    },
    {
      id: 'tomb-q3',
      question: 'Who did Jesus send to tell the disciples “I have seen the Lord”?',
      options: ['Caiaphas', 'Mary Magdalene', 'Pilate’s guard', 'Thomas'],
      correctIndex: 1,
      explanation: 'Jesus entrusted Mary Magdalene with the very first announcement of His resurrection (John 20:17–18).',
    },
  ],
  'story-pentecost': [
    {
      id: 'pen-q1',
      question: 'What two signs accompanied the Holy Spirit’s arrival at Pentecost?',
      options: [
        'Thunder and snow',
        'Sound of a mighty rushing wind and tongues of fire',
        'A rainbow and a dove',
        'A silver trumpet and rain',
      ],
      correctIndex: 1,
      explanation: 'Acts 2:2–3 describes a rushing wind filling the house and tongues of fire resting on each believer.',
    },
    {
      id: 'pen-q2',
      question: 'What amazed the international crowd in Jerusalem when the disciples spoke?',
      options: [
        'They spoke in whispers',
        'Everyone heard God’s wonders declared in their own native language',
        'They read from golden scrolls',
        'Only priests could understand',
      ],
      correctIndex: 1,
      explanation: 'Acts 2:6–11 celebrates every pilgrim hearing God’s mighty works in their own tongue.',
    },
    {
      id: 'pen-q3',
      question: 'How did the brand-new 3,000-person church live together afterward?',
      options: [
        'Everyone stayed alone',
        'They shared meals, Scripture, prayer, and generously cared for anyone in need',
        'They built a high stone wall',
        'They left Jerusalem immediately',
      ],
      correctIndex: 1,
      explanation: 'Acts 2:42–47 paints a joyful community breaking bread from house to house with sincere hearts.',
    },
  ],
  'story-mount-sinai': [
    {
      id: 'sinai-q1',
      question: 'What did God remind Israel of right before speaking the Ten Commandments?',
      options: [
        'That they had to earn their freedom first',
        'That He had already rescued them from slavery in Egypt',
        'That they should build a palace',
        'That only priests could pray',
      ],
      correctIndex: 1,
      explanation: 'Exodus 20:2 begins with grace: "I am the Lord your God, who brought you out of the land of Egypt, out of the house of slavery."',
    },
    {
      id: 'sinai-q2',
      question: 'Where were the stone tablets of the covenant placed inside the tabernacle?',
      options: [
        'Under the outer gate',
        'Inside the golden Ark of the Covenant',
        'On top of the altar',
        'In Moses’s personal tent',
      ],
      correctIndex: 1,
      explanation: 'In Exodus 25:16 and 40:20, the tablets were placed inside the Ark of the Covenant at the center of the camp.',
    },
    {
      id: 'sinai-q3',
      question: 'Why did Moses build an altar with twelve pillars at the foot of Mount Sinai?',
      options: [
        'To mark the border of Egypt',
        'To represent all twelve tribes of Israel entering the covenant together',
        'To count the days of the month',
        'To hold water jars',
      ],
      correctIndex: 1,
      explanation: 'Exodus 24:4–7 shows Moses building an altar with twelve pillars for the twelve tribes as the covenant was read aloud.',
    },
  ],
  'story-lazarus-raised': [
    {
      id: 'laz-q1',
      question: 'How long had Lazarus been in the tomb when Jesus arrived in Bethany?',
      options: ['One night', 'Two days', 'Four days', 'Seven days'],
      correctIndex: 2,
      explanation: 'John 11:17 records that Lazarus had already been in the tomb four days when Jesus arrived.',
    },
    {
      id: 'laz-q2',
      question: 'What did Jesus do when He saw Mary and her friends weeping outside the tomb?',
      options: [
        'He told them not to cry and walked away',
        'He wept with them',
        'He waited until the next morning',
        'He stayed in Jerusalem',
      ],
      correctIndex: 1,
      explanation: 'John 11:35 records the shortest and one of the tenderest verses in Scripture: "Jesus wept."',
    },
    {
      id: 'laz-q3',
      question: 'What promise did Jesus speak to Martha before raising Lazarus?',
      options: [
        '"I am the resurrection and the life"',
        '"Build a monument in Bethany"',
        '"Wait until the harvest"',
        '"Return to Galilee tomorrow"',
      ],
      correctIndex: 0,
      explanation: 'In John 11:25, Jesus told Martha, "I am the resurrection and the life."',
    },
  ],
  'story-sermon-mount': [
    {
      id: 'sm-q1',
      question: 'According to Jesus in the Beatitudes, who will be called children of God?',
      options: ['The loudest speakers', 'The peacemakers', 'The wealthiest builders', 'The fastest runners'],
      correctIndex: 1,
      explanation: 'Matthew 5:9 says, "Blessed are the peacemakers, for they will be called children of God."',
    },
    {
      id: 'sm-q2',
      question: 'What did Jesus point to in Matthew 6 to remind people not to worry?',
      options: [
        'Royal palaces and golden crowns',
        'Ships crossing the sea',
        'Wild lilies of the field and birds of the sky',
        'High stone towers',
      ],
      correctIndex: 2,
      explanation: 'In Matthew 6:26–30, Jesus pointed to birds and wildflowers cared for by our heavenly Father.',
    },
    {
      id: 'sm-q3',
      question: 'Who is the wise builder at the end of the Sermon on the Mount?',
      options: [
        'Someone who hears Jesus’ words and puts them into practice',
        'Someone who builds as fast as possible on sand',
        'Someone who hides a lamp under a basket',
        'Someone who never goes outside in rain',
      ],
      correctIndex: 0,
      explanation: 'Matthew 7:24 compares anyone who hears and practices Jesus’ words to a wise builder on solid rock.',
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
