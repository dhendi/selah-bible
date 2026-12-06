import type { BibleStory } from '../types/bible';

/**
 * 7 6-beat stories from Acts & the Early Church (plus Revelation's New Jerusalem).
 */
export const EARLY_CHURCH_STORIES: BibleStory[] = [
  {
    id: 'story-saul-damascus',
    slug: 'saul-on-the-road-to-damascus',
    title: 'Saul on the Road to Damascus',
    subtitle: 'Blinded by Light, Called by Grace',
    testament: 'NT',
    category: 'Early Church & Courage',
    primarySection: 'Courage & Faith',
    sections: ['Courage & Faith', 'Perseverance & Trials'],
    scriptureRange: 'Acts 9:1–20',
    readingTimeMinutes: 5,
    coverImageUrl: '/images/stories/saul-damascus-1.webp',
    primaryChapterId: 'ACT-9',
    summary:
      'Fierce persecutor Saul rides toward Damascus to arrest followers of Jesus—until a blinding light from heaven stops him in his tracks and turns an enemy into Christ’s fearless messenger.',
    beats: [
      {
        id: 'saul-1',
        beatNumber: 1,
        title: 'Marching Toward Damascus',
        narrative:
          'Breathing threats against the young church, Saul carried arrest letters from Jerusalem’s high priest toward the distant city of Damascus.\n\nHe was convinced he was defending God—yet his zeal was colliding straight with God’s own Son.',
        imageUrl: '/images/stories/saul-damascus-1.webp',
        imageAlt: 'Saul and companions walking along a dusty desert road toward the distant walls of Damascus under a bright midday sky',
        scriptureRefs: [{ label: 'Acts 9:1–2', chapterId: 'ACT-9', verseNumber: 2 }],
      },
      {
        id: 'saul-2',
        beatNumber: 2,
        title: 'A Light Brighter Than the Sun',
        narrative:
          'Suddenly, at noon, a blazing light from heaven flashed all around them. Saul fell to the ground, trembling as a voice spoke directly to him: “Saul, Saul, why do you persecute Me?”',
        imageUrl: '/images/stories/saul-damascus-2.webp',
        imageAlt: 'A radiant golden beam of heavenly light flashing down onto Saul fallen on the dusty road while companions shield their eyes',
        scriptureRefs: [{ label: 'Acts 9:3–4', chapterId: 'ACT-9', verseNumber: 4 }],
      },
      {
        id: 'saul-3',
        beatNumber: 3,
        title: '“I Am Jesus, Whom You Are Persecuting”',
        narrative:
          '“Who are You, Lord?” Saul whispered.\n\nThe answer shook his world: “I am Jesus, whom you are persecuting. Now get up and go into the city, and you will be told what you must do.”',
        imageUrl: '/images/stories/saul-damascus-3.webp',
        imageAlt: 'Saul kneeling humbly in the sand bathed in gentle golden light as he listens in awe',
        scriptureRefs: [{ label: 'Acts 9:5–6', chapterId: 'ACT-9', verseNumber: 5 }],
      },
      {
        id: 'saul-4',
        beatNumber: 4,
        title: 'Led by the Hand in Darkness',
        narrative:
          'When Saul opened his eyes, he could see nothing. The proud scholar who set out to capture believers had to be led by the hand into Damascus, where he spent three quiet days praying without food or water.',
        imageUrl: '/images/stories/saul-damascus-4.webp',
        imageAlt: 'Companions gently guiding blinded Saul by the hand through an arched stone street in Damascus',
        scriptureRefs: [{ label: 'Acts 9:8–9', chapterId: 'ACT-9', verseNumber: 8 }],
      },
      {
        id: 'saul-5',
        beatNumber: 5,
        title: 'Ananias Brings Healing and Brotherhood',
        narrative:
          'Though afraid at first, a believer named Ananias obeyed God’s call, walked into the house, and placed his hands on Saul: “Brother Saul, the Lord Jesus sent me so you may see again and be filled with the Holy Spirit.” Scales fell from Saul’s eyes.',
        imageUrl: '/images/stories/saul-damascus-5.webp',
        imageAlt: 'Ananias placing gentle hands on Saul in a warm sunlit room in Damascus as Saul’s sight is restored',
        scriptureRefs: [{ label: 'Acts 9:17–18', chapterId: 'ACT-9', verseNumber: 17 }],
      },
      {
        id: 'saul-6',
        beatNumber: 6,
        title: 'From Persecutor to Preacher',
        narrative:
          'Immediately Saul was baptized, ate, regained his strength, and began proclaiming in the synagogues that Jesus is the Son of God. No past is too far gone for grace to rewrite.',
        imageUrl: '/images/stories/saul-damascus-6.webp',
        imageAlt: 'Saul speaking boldly in a Damascus synagogue with open scrolls and astonished listeners',
        scriptureRefs: [{ label: 'Acts 9:19–20', chapterId: 'ACT-9', verseNumber: 20 }],
      },
    ],
    lessonsLearned: [
      {
        title: 'Grace can reach anyone',
        description:
          'No heart is too hardened or past too broken for Jesus to meet and transform.',
        anchorRef: { label: 'Acts 9:5–6', chapterId: 'ACT-9', verseNumber: 5 },
      },
      {
        title: 'Courageous welcome heals',
        description:
          'Ananias’s obedience to call his former enemy “Brother Saul” modeled the heart of the gospel.',
        anchorRef: { label: 'Acts 9:17', chapterId: 'ACT-9', verseNumber: 17 },
      },
    ],
    reflectionPrompt:
      'Is there someone in your life who feels “too far” from God—and how might God invite you to pray for them with Ananias’s courage?',
  },
  {
    id: 'story-philip-ethiopian',
    slug: 'philip-and-the-ethiopian-eunuch',
    title: 'Philip and the Ethiopian Official',
    subtitle: 'Good News on a Desert Road',
    testament: 'NT',
    category: 'Early Church & Courage',
    primarySection: 'Love & Kindness',
    sections: ['Love & Kindness', 'Courage & Faith'],
    scriptureRange: 'Acts 8:26–40',
    readingTimeMinutes: 5,
    coverImageUrl: '/images/stories/philip-ethiopian-1.webp',
    primaryChapterId: 'ACT-8',
    summary:
      'Guided by an angel onto a quiet desert highway, Philip meets a royal official from Ethiopia reading Isaiah in his chariot—and opens the Scriptures so he can be baptized in joyful faith.',
    beats: [
      {
        id: 'phil-1',
        beatNumber: 1,
        title: 'Sent to a Quiet Desert Road',
        narrative:
          'Even while crowds in Samaria were responding to his preaching, an angel told Philip: “Go south to the desert road leading from Jerusalem to Gaza.”\n\nWithout knowing why, Philip stepped out onto the lonely sun-baked trail.',
        imageUrl: '/images/stories/philip-ethiopian-1.webp',
        imageAlt: 'Philip walking alone along a peaceful sunlit desert road winding through gentle Judean hills',
        scriptureRefs: [{ label: 'Acts 8:26–27', chapterId: 'ACT-8', verseNumber: 26 }],
      },
      {
        id: 'phil-2',
        beatNumber: 2,
        title: 'A Chariot and an Open Scroll',
        narrative:
          'Coming down the road was an Ethiopian treasury official returning home from worshiping in Jerusalem. Sitting in his chariot, he was reading aloud from the prophet Isaiah.',
        imageUrl: '/images/stories/philip-ethiopian-2.webp',
        imageAlt: 'An Ethiopian royal official seated in a wooden horse-drawn chariot reading a Hebrew scroll aloud',
        scriptureRefs: [{ label: 'Acts 8:27–28', chapterId: 'ACT-8', verseNumber: 28 }],
      },
      {
        id: 'phil-3',
        beatNumber: 3,
        title: '“Do You Understand What You Are Reading?”',
        narrative:
          'Prompted by the Spirit, Philip ran alongside the chariot and asked gently, “Do you understand what you are reading?”\n\n“How can I,” the official replied humbly, “unless someone explains it to me?” And he invited Philip up beside him.',
        imageUrl: '/images/stories/philip-ethiopian-3.webp',
        imageAlt: 'Philip jogging beside the slowing chariot and speaking warmly with the Ethiopian official',
        scriptureRefs: [{ label: 'Acts 8:29–31', chapterId: 'ACT-8', verseNumber: 30 }],
      },
      {
        id: 'phil-4',
        beatNumber: 4,
        title: 'Jesus in the Book of Isaiah',
        narrative:
          'The official was reading Isaiah 53—about a gentle Lamb led silently to slaughter. Starting right from that passage, Philip told him the good news about Jesus, who bore our sins and rose again.',
        imageUrl: '/images/stories/philip-ethiopian-4.webp',
        imageAlt: 'Philip and the Ethiopian official sitting side by side in the chariot studying the open Isaiah scroll together',
        scriptureRefs: [{ label: 'Acts 8:32–35', chapterId: 'ACT-8', verseNumber: 35 }],
      },
      {
        id: 'phil-5',
        beatNumber: 5,
        title: '“Look, Here Is Water!”',
        narrative:
          'As they traveled on, they came to a desert stream. The official’s face lit up: “Look, here is water! What can stand in the way of my being baptized?” He ordered the chariot to stop.',
        imageUrl: '/images/stories/philip-ethiopian-5.webp',
        imageAlt: 'The chariot stopped beside a clear sparkling desert oasis stream lined with green reeds',
        scriptureRefs: [{ label: 'Acts 8:36–38', chapterId: 'ACT-8', verseNumber: 36 }],
      },
      {
        id: 'phil-6',
        beatNumber: 6,
        title: 'Going on His Way Rejoicing',
        narrative:
          'Both stepped down into the water, and Philip baptized him. When they came up, the Spirit led Philip onward to new towns, while the Ethiopian traveler rode home rejoicing with Jesus in his heart.',
        imageUrl: '/images/stories/philip-ethiopian-6.webp',
        imageAlt: 'Philip baptizing the joyful Ethiopian official in shallow sunlit water as ripples glow gold',
        scriptureRefs: [{ label: 'Acts 8:38–39', chapterId: 'ACT-8', verseNumber: 39 }],
      },
    ],
    lessonsLearned: [
      {
        title: 'God notices one searching heart',
        description:
          'God sent Philip away from crowds just to meet one sincere seeker on a desert road.',
        anchorRef: { label: 'Acts 8:26–29', chapterId: 'ACT-8', verseNumber: 26 },
      },
      {
        title: 'All Scripture points to Jesus',
        description:
          'Starting from Isaiah’s ancient prophecy, the whole Bible finds its heart in Christ.',
        anchorRef: { label: 'Acts 8:35', chapterId: 'ACT-8', verseNumber: 35 },
      },
    ],
    reflectionPrompt:
      'Who around you might be quietly searching for hope—and willing to listen if you simply walk beside them and share what Jesus means to you?',
  },
  {
    id: 'story-stephen-faith',
    slug: 'stephens-faith-and-courage',
    title: 'Stephen: Full of Grace and Courage',
    subtitle: 'Seeing Heaven Open in the Storm',
    testament: 'NT',
    category: 'Early Church & Courage',
    primarySection: 'Perseverance & Trials',
    sections: ['Perseverance & Trials', 'Courage & Faith'],
    scriptureRange: 'Acts 6:8–7:60',
    readingTimeMinutes: 5,
    coverImageUrl: '/images/stories/stephen-faith-1.webp',
    primaryChapterId: 'ACT-7',
    summary:
      'Chosen to serve widows in the Jerusalem church, Stephen speaks God’s truth with an angel-bright face, sees Jesus standing at God’s right hand, and forgives his attackers with his dying breath.',
    beats: [
      {
        id: 'steph-1',
        beatNumber: 1,
        title: 'Serving with Wisdom and Grace',
        narrative:
          'Stephen began by faithfully serving daily food to overlooked widows in Jerusalem. Full of God’s grace and power, he also performed great wonders and spoke wisdom no one could refute.',
        imageUrl: '/images/stories/stephen-faith-1.webp',
        imageAlt: 'Stephen warmly handing loaves of bread to grateful widows in a sunlit Jerusalem courtyard',
        scriptureRefs: [{ label: 'Acts 6:5–8', chapterId: 'ACT-6', verseNumber: 8 }],
      },
      {
        id: 'steph-2',
        beatNumber: 2,
        title: 'A Face Like an Angel',
        narrative:
          'False witnesses dragged Stephen before the ruling council. Yet as every hostile eye stared at him, they saw his face shining peacefully—like the face of an angel.',
        imageUrl: '/images/stories/stephen-faith-2.webp',
        imageAlt: 'Stephen standing calm and radiant before stern stone-faced elders in the Jerusalem council hall',
        scriptureRefs: [{ label: 'Acts 6:12–15', chapterId: 'ACT-6', verseNumber: 15 }],
      },
      {
        id: 'steph-3',
        beatNumber: 3,
        title: 'Telling the Story of God’s Faithfulness',
        narrative:
          'Fearlessly, Stephen traced Israel’s whole story—from Abraham, Joseph, and Moses to Jesus the Righteous One—showing that God has never been confined to stone walls, and always keeps His promises.',
        imageUrl: '/images/stories/stephen-faith-3.webp',
        imageAlt: 'Stephen speaking earnestly with open hands in the pillared hall as light streams through high windows',
        scriptureRefs: [{ label: 'Acts 7:2–53', chapterId: 'ACT-7', verseNumber: 51 }],
      },
      {
        id: 'steph-4',
        beatNumber: 4,
        title: 'Heaven Opened Above the Crowd',
        narrative:
          'Furious, the council members gnashed their teeth. But Stephen, full of the Holy Spirit, looked up to heaven and cried out: “Look! I see heaven open and the Son of Man standing at the right hand of God!”',
        imageUrl: '/images/stories/stephen-faith-4.webp',
        imageAlt: 'Stephen gazing upward in wonder as warm golden clouds part above Jerusalem’s walls',
        scriptureRefs: [{ label: 'Acts 7:55–56', chapterId: 'ACT-7', verseNumber: 56 }],
      },
      {
        id: 'steph-5',
        beatNumber: 5,
        title: 'Forgiving Like His Savior',
        narrative:
          'They rushed him outside the city gates. While stones flew, Stephen knelt down and echoed Jesus’ own prayer on the cross: “Lord Jesus, receive my spirit… Lord, do not hold this sin against them.”',
        imageUrl: '/images/stories/stephen-faith-5.webp',
        imageAlt: 'Stephen kneeling peacefully outside the city wall bathed in soft golden light as onlookers hold stones in shadow',
        scriptureRefs: [{ label: 'Acts 7:58–60', chapterId: 'ACT-7', verseNumber: 60 }],
      },
      {
        id: 'steph-6',
        beatNumber: 6,
        title: 'A Seed That Changed the World',
        narrative:
          'Standing nearby guarding the coats was a young Pharisee named Saul. Stephen’s forgiving death planted a witness Saul could never forget—and the scattered church carried the gospel to the ends of the earth.',
        imageUrl: '/images/stories/stephen-faith-6.webp',
        imageAlt: 'Soft dawn light spreading across winding roads out of Jerusalem as believers walk outward carrying hope',
        scriptureRefs: [{ label: 'Acts 7:58; 8:1–4', chapterId: 'ACT-8', verseNumber: 4 }],
      },
    ],
    lessonsLearned: [
      {
        title: 'Jesus stands with those who suffer for Him',
        description:
          'Even in our hardest hour, Christ is not distant—Stephen saw Him standing to welcome His faithful servant.',
        anchorRef: { label: 'Acts 7:55–56', chapterId: 'ACT-7', verseNumber: 56 },
      },
      {
        title: 'Forgiveness speaks louder than anger',
        description:
          'Stephen’s Christlike prayer of forgiveness left an unforgettable mark on those watching, including Saul.',
        anchorRef: { label: 'Acts 7:60', chapterId: 'ACT-7', verseNumber: 60 },
      },
    ],
    reflectionPrompt:
      'What gives you peace when people misunderstand your faith—and how can you respond with Stephen’s gentle, forgiving courage?',
  },
  {
    id: 'story-peter-cornelius',
    slug: 'peters-vision-and-cornelius',
    title: 'Peter’s Vision & Cornelius',
    subtitle: 'God Shows No Favoritism',
    testament: 'NT',
    category: 'Early Church & Courage',
    primarySection: 'Love & Kindness',
    sections: ['Love & Kindness', 'Courage & Faith'],
    scriptureRange: 'Acts 10:1–48',
    readingTimeMinutes: 5,
    coverImageUrl: '/images/stories/peter-cornelius-1.webp',
    primaryChapterId: 'ACT-10',
    summary:
      'While a devout Roman centurion prays in Caesarea and Peter prays on a Joppa rooftop, God brings two worlds together—proving the good news of Jesus belongs to every nation.',
    beats: [
      {
        id: 'corn-1',
        beatNumber: 1,
        title: 'A Praying Roman Officer',
        narrative:
          'In coastal Caesarea lived Cornelius, a Roman centurion who revered God and gave generously to the poor. One afternoon an angel appeared to him: “Your prayers and gifts have risen as a memorial offering before God. Send men to Joppa for Simon Peter.”',
        imageUrl: '/images/stories/peter-cornelius-1.webp',
        imageAlt: 'Cornelius praying in a stone Roman courtyard as a bright messenger of light stands before him',
        scriptureRefs: [{ label: 'Acts 10:1–5', chapterId: 'ACT-10', verseNumber: 4 }],
      },
      {
        id: 'corn-2',
        beatNumber: 2,
        title: 'A Rooftop Vision by the Sea',
        narrative:
          'The next day at noon, Peter climbed onto a flat rooftop in Joppa to pray. Hungry, he fell into a trance and saw heaven open—something like a large sheet being lowered by its four corners.',
        imageUrl: '/images/stories/peter-cornelius-2.webp',
        imageAlt: 'Peter kneeling in prayer on a sunlit seaside rooftop in Joppa overlooking the blue Mediterranean Sea',
        scriptureRefs: [{ label: 'Acts 10:9–11', chapterId: 'ACT-10', verseNumber: 11 }],
      },
      {
        id: 'corn-3',
        beatNumber: 3,
        title: '“Do Not Call Impure What God Has Made Clean”',
        narrative:
          'Three times a voice told Peter not to call unclean what God had cleansed. Before Peter could finish puzzling over the vision, Cornelius’s messengers knocked at the gate below.',
        imageUrl: '/images/stories/peter-cornelius-3.webp',
        imageAlt: 'Three travelers arriving at the wooden courtyard gate below while Peter looks down from the rooftop',
        scriptureRefs: [{ label: 'Acts 10:15–20', chapterId: 'ACT-10', verseNumber: 15 }],
      },
      {
        id: 'corn-4',
        beatNumber: 4,
        title: 'Crossing a Centuries-Old Wall',
        narrative:
          'Peter welcomed the Gentile messengers overnight and traveled to Caesarea. Stepping across Cornelius’s threshold—something his culture forbade—Peter said: “God has shown me not to call anyone impure or unclean.”',
        imageUrl: '/images/stories/peter-cornelius-4.webp',
        imageAlt: 'Peter warmly clasping hands with Cornelius at the doorway of a welcoming Roman home filled with family',
        scriptureRefs: [{ label: 'Acts 10:25–29', chapterId: 'ACT-10', verseNumber: 28 }],
      },
      {
        id: 'corn-5',
        beatNumber: 5,
        title: '“God Does Not Show Favoritism”',
        narrative:
          'Looking around at Cornelius’s gathered family and friends, Peter declared: “I now realize how true it is that God does not show favoritism, but accepts from every nation the one who fears Him and does what is right.” Then he told them all about Jesus.',
        imageUrl: '/images/stories/peter-cornelius-5.webp',
        imageAlt: 'Peter speaking to a room full of attentive Roman family members, soldiers, and neighbors gathered together',
        scriptureRefs: [{ label: 'Acts 10:34–43', chapterId: 'ACT-10', verseNumber: 34 }],
      },
      {
        id: 'corn-6',
        beatNumber: 6,
        title: 'The Holy Spirit Poured Out on All',
        narrative:
          'Even while Peter was still speaking, the Holy Spirit came upon everyone listening—just as at Pentecost! Overjoyed, Peter baptized Cornelius’s whole household into God’s worldwide family.',
        imageUrl: '/images/stories/peter-cornelius-6.webp',
        imageAlt: 'Warm golden light filling the room as Cornelius’s household rejoices and praises God together',
        scriptureRefs: [{ label: 'Acts 10:44–48', chapterId: 'ACT-10', verseNumber: 44 }],
      },
    ],
    lessonsLearned: [
      {
        title: 'Jesus breaks down dividing walls',
        description:
          'No culture, background, or border stands outside the welcoming love of God.',
        anchorRef: { label: 'Acts 10:34–35', chapterId: 'ACT-10', verseNumber: 34 },
      },
      {
        title: 'Prayer prepares both sides',
        description:
          'God was already speaking to Cornelius in Caesarea while preparing Peter on the rooftop in Joppa.',
        anchorRef: { label: 'Acts 10:19–20', chapterId: 'ACT-10', verseNumber: 19 },
      },
    ],
    reflectionPrompt:
      'Are there any barriers of background or habit that keep you from welcoming someone new with the love of Jesus?',
  },
  {
    id: 'story-peter-prison-escape',
    slug: 'peters-miraculous-escape-from-prison',
    title: 'Peter’s Escape from Prison',
    subtitle: 'An Angel, Open Gates, and a Praying Church',
    testament: 'NT',
    category: 'Early Church & Courage',
    primarySection: 'Stories for Kids',
    sections: ['Stories for Kids', 'Courage & Faith', 'Perseverance & Trials'],
    scriptureRange: 'Acts 12:1–17',
    readingTimeMinutes: 5,
    coverImageUrl: '/images/stories/peter-prison-1.webp',
    primaryChapterId: 'ACT-12',
    summary:
      'Chained between two guards on the night before his trial, Peter sleeps peacefully while the church prays earnestly—until an angel wakes him, drops his chains, and walks him past every locked gate.',
    beats: [
      {
        id: 'ppr-1',
        beatNumber: 1,
        title: 'Chained, Yet Fast Asleep',
        narrative:
          'King Herod arrested Peter and locked him in a maximum-security prison, guarded by sixteen soldiers. Bound with two iron chains between two guards, Peter didn’t panic—he trusted God and fell fast asleep.',
        imageUrl: '/images/stories/peter-prison-1.webp',
        imageAlt: 'Peter sleeping peacefully in a dim stone prison cell chained between two dozing Roman guards',
        scriptureRefs: [{ label: 'Acts 12:4–6', chapterId: 'ACT-12', verseNumber: 6 }],
      },
      {
        id: 'ppr-2',
        beatNumber: 2,
        title: 'A Church Praying Through the Night',
        narrative:
          'Meanwhile, across Jerusalem in Mary’s home, believers gathered tightly together, praying earnestly to God all night long for Peter’s rescue.',
        imageUrl: '/images/stories/peter-prison-2.webp',
        imageAlt: 'A small circle of believers praying earnestly by candlelight inside a warm stone room at night',
        scriptureRefs: [{ label: 'Acts 12:5, 12', chapterId: 'ACT-12', verseNumber: 5 }],
      },
      {
        id: 'ppr-3',
        beatNumber: 3,
        title: 'Light in the Cell & Falling Chains',
        narrative:
          'Suddenly a warm light filled the cell! An angel tapped Peter on the side: “Quick, get up!” The heavy iron chains fell straight off Peter’s wrists. “Put on your cloak and sandals and follow me.”',
        imageUrl: '/images/stories/peter-prison-3.webp',
        imageAlt: 'A glowing angel waking Peter in the stone cell as iron chains fall clattering to the floor',
        scriptureRefs: [{ label: 'Acts 12:7–8', chapterId: 'ACT-12', verseNumber: 7 }],
      },
      {
        id: 'ppr-4',
        beatNumber: 4,
        title: 'The Iron Gate Opens by Itself',
        narrative:
          'Thinking he might be dreaming, Peter followed the angel silently past the first and second guard posts. When they reached the massive iron gate leading to the city, it swung open all by itself!',
        imageUrl: '/images/stories/peter-prison-4.webp',
        imageAlt: 'The heavy iron prison gate swinging open silently onto a quiet moonlit street as the angel leads Peter out',
        scriptureRefs: [{ label: 'Acts 12:9–10', chapterId: 'ACT-12', verseNumber: 10 }],
      },
      {
        id: 'ppr-5',
        beatNumber: 5,
        title: 'Rhoda’s Joyful Surprise at the Door',
        narrative:
          'Standing alone in the cool night air, Peter realized it was real and hurried to Mary’s house. When a servant girl named Rhoda recognized Peter’s voice knocking, she was so overjoyed she ran back without opening the door!',
        imageUrl: '/images/stories/peter-prison-5.webp',
        imageAlt: 'Young Rhoda beaming with joyful amazement behind a wooden courtyard door while Peter waits outside by lantern light',
        scriptureRefs: [{ label: 'Acts 12:11–14', chapterId: 'ACT-12', verseNumber: 14 }],
      },
      {
        id: 'ppr-6',
        beatNumber: 6,
        title: '“Tell the Others!”',
        narrative:
          'When they finally opened the door and saw Peter standing there, astonishment turned into praise. Peter described how the Lord had brought him out of prison—and reminded them that prayer really moves God’s hand.',
        imageUrl: '/images/stories/peter-prison-6.webp',
        imageAlt: 'Peter smiling among amazed, rejoicing friends gathered in the warm lantern-lit courtyard',
        scriptureRefs: [{ label: 'Acts 12:15–17', chapterId: 'ACT-12', verseNumber: 17 }],
      },
    ],
    lessonsLearned: [
      {
        title: 'Peace is possible even in chains',
        description:
          'Peter could sleep soundly the night before his trial because his life was in God’s hands.',
        anchorRef: { label: 'Acts 12:6', chapterId: 'ACT-12', verseNumber: 6 },
      },
      {
        title: 'Never underestimate a praying church',
        description:
          'Even when believers were stunned by the answer, God answered their earnest night of prayer.',
        anchorRef: { label: 'Acts 12:5, 16', chapterId: 'ACT-12', verseNumber: 5 },
      },
    ],
    reflectionPrompt:
      'What impossible-looking lock or worry can you bring to God in prayer tonight, trusting Him for peace while you wait?',
  },
  {
    id: 'story-paul-shipwreck',
    slug: 'pauls-shipwreck-on-malta',
    title: 'Paul’s Shipwreck on Malta',
    subtitle: 'Safe Through the Storm to Shore',
    testament: 'NT',
    category: 'Early Church & Courage',
    primarySection: 'Perseverance & Trials',
    sections: ['Perseverance & Trials', 'Courage & Faith', 'Stories for Kids'],
    scriptureRange: 'Acts 27:13–28:10',
    readingTimeMinutes: 5,
    coverImageUrl: '/images/stories/paul-shipwreck-1.webp',
    primaryChapterId: 'ACT-27',
    summary:
      'Caught for fourteen dark days in a howling Mediterranean gale as a prisoner bound for Rome, Paul encourages 276 terrified travelers with God’s promise—and every single life reaches Malta safely.',
    beats: [
      {
        id: 'ship-1',
        beatNumber: 1,
        title: 'Trapped in a Hurricane Gale',
        narrative:
          'Sailing toward Rome as a prisoner, Paul’s grain ship was slammed by a ferocious hurricane called a Northeaster. For days neither sun nor stars appeared, and sailors threw cargo overboard just to stay afloat.',
        imageUrl: '/images/stories/paul-shipwreck-1.webp',
        imageAlt: 'A wooden Roman sailing ship tossing on towering dark blue Mediterranean waves under storm clouds',
        scriptureRefs: [{ label: 'Acts 27:14–20', chapterId: 'ACT-27', verseNumber: 20 }],
      },
      {
        id: 'ship-2',
        beatNumber: 2,
        title: '“Keep Up Your Courage!”',
        narrative:
          'When all hope of survival seemed lost, Paul stood calmly on deck: “Last night an angel of the God to whom I belong stood beside me and said, ‘Do not be afraid, Paul… God has graciously given you the lives of all who sail with you.’”',
        imageUrl: '/images/stories/paul-shipwreck-2.webp',
        imageAlt: 'Paul standing steadily on the wet wooden ship deck encouraging frightened sailors and Roman soldiers',
        scriptureRefs: [{ label: 'Acts 27:22–25', chapterId: 'ACT-27', verseNumber: 24 }],
      },
      {
        id: 'ship-3',
        beatNumber: 3,
        title: 'Breaking Bread Before Dawn',
        narrative:
          'After fourteen sleepless nights, just before dawn, Paul urged everyone to eat. Taking bread in front of all 276 people, he gave thanks to God, broke it, and began to eat—bringing calm to the whole ship.',
        imageUrl: '/images/stories/paul-shipwreck-3.webp',
        imageAlt: 'Paul lifting bread in prayerful thanks among tired sailors on deck as pale gray dawn breaks',
        scriptureRefs: [{ label: 'Acts 27:33–36', chapterId: 'ACT-27', verseNumber: 35 }],
      },
      {
        id: 'ship-4',
        beatNumber: 4,
        title: 'All 276 Safely Ashore',
        narrative:
          'At daylight they spotted a sandy bay and ran the ship aground. As huge waves broke the stern apart, soldiers and sailors swam or clung to wooden planks—and just as God promised, not a single person was lost.',
        imageUrl: '/images/stories/paul-shipwreck-4.webp',
        imageAlt: 'Survivors swimming and clinging to wooden ship planks toward a sandy shore at sunrise',
        scriptureRefs: [{ label: 'Acts 27:41–44', chapterId: 'ACT-27', verseNumber: 44 }],
      },
      {
        id: 'ship-5',
        beatNumber: 5,
        title: 'Warmth by a Fire on Malta',
        narrative:
          'The islanders of Malta welcomed the drenched survivors with unusual kindness and built a roaring bonfire against the cold rain. When a viper bit Paul’s hand by the fire, he shook it off unharmed.',
        imageUrl: '/images/stories/paul-shipwreck-5.webp',
        imageAlt: 'Friendly islanders and shipwrecked travelers warming their hands around a crackling beach bonfire under misty skies',
        scriptureRefs: [{ label: 'Acts 28:1–5', chapterId: 'ACT-28', verseNumber: 2 }],
      },
      {
        id: 'ship-6',
        beatNumber: 6,
        title: 'Healing and Gratitude on the Island',
        narrative:
          'Paul stayed to pray for and heal the island leader’s sick father and many others across Malta. Even a terrifying shipwreck became God’s doorway to bring healing and hope to a whole island.',
        imageUrl: '/images/stories/paul-shipwreck-6.webp',
        imageAlt: 'Paul praying gently over a sick elder inside a warm Malta stone house with grateful islanders looking on',
        scriptureRefs: [{ label: 'Acts 28:8–10', chapterId: 'ACT-28', verseNumber: 8 }],
      },
    ],
    lessonsLearned: [
      {
        title: 'God’s presence anchors us in any storm',
        description:
          'Even when sun and stars vanish, God’s promise holds steady and brings calm to others through us.',
        anchorRef: { label: 'Acts 27:23–25', chapterId: 'ACT-27', verseNumber: 25 },
      },
      {
        title: 'Detours can become ministry',
        description:
          'A shipwreck off course led directly to healing and kindness on the island of Malta.',
        anchorRef: { label: 'Acts 28:8–9', chapterId: 'ACT-28', verseNumber: 8 },
      },
    ],
    reflectionPrompt:
      'When your plans feel “shipwrecked,” how can you look for the people God is placing right beside you to encourage and serve?',
  },
  {
    id: 'story-new-jerusalem',
    slug: 'new-heaven-and-new-earth',
    title: 'New Heaven & New Earth',
    subtitle: 'Every Tear Wiped Away Forever',
    testament: 'NT',
    category: 'Early Church & Courage',
    primarySection: 'Courage & Faith',
    sections: ['Courage & Faith', 'Love & Kindness'],
    scriptureRange: 'Revelation 21:1–22:5',
    readingTimeMinutes: 5,
    coverImageUrl: '/images/stories/new-jerusalem-1.webp',
    primaryChapterId: 'REV-21',
    summary:
      'Exiled on the island of Patmos, the apostle John sees the breathtaking finale of Scripture—a renewed creation where God dwells with His people, wipes every tear away, and makes all things new.',
    beats: [
      {
        id: 'njer-1',
        beatNumber: 1,
        title: 'A Vision on the Island of Patmos',
        narrative:
          'Elderly and exiled on the rocky island of Patmos for his faith, John was given a sweeping vision of the future—so suffering churches everywhere would never lose hope.',
        imageUrl: '/images/stories/new-jerusalem-1.webp',
        imageAlt: 'Elderly apostle John standing on rocky Patmos cliffs looking out over a calm sunlit sea as golden clouds open',
        scriptureRefs: [{ label: 'Revelation 1:9; 21:1', chapterId: 'REV-21', verseNumber: 1 }],
      },
      {
        id: 'njer-2',
        beatNumber: 2,
        title: 'A New Heaven and a New Earth',
        narrative:
          '“Then I saw a new heaven and a new earth,” John wrote, “for the first heaven and the first earth had passed away.” Descending from heaven came the radiant Holy City, prepared like a bride.',
        imageUrl: '/images/stories/new-jerusalem-2.webp',
        imageAlt: 'A luminous golden-walled city descending gently from radiant clouds over a peaceful renewed green earth',
        scriptureRefs: [{ label: 'Revelation 21:1–2', chapterId: 'REV-21', verseNumber: 2 }],
      },
      {
        id: 'njer-3',
        beatNumber: 3,
        title: 'God Dwelling With His People',
        narrative:
          'A loud voice from the throne proclaimed the heartbeat of eternity: “Look! God’s dwelling place is now among the people, and He will dwell with them. They will be His people, and God Himself will be with them and be their God.”',
        imageUrl: '/images/stories/new-jerusalem-3.webp',
        imageAlt: 'Warm golden light radiating from a welcoming open pearl gate toward joyful people of every nation walking together',
        scriptureRefs: [{ label: 'Revelation 21:3', chapterId: 'REV-21', verseNumber: 3 }],
      },
      {
        id: 'njer-4',
        beatNumber: 4,
        title: 'Every Tear Wiped Away',
        narrative:
          '“He will wipe every tear from their eyes. There will be no more death or mourning or crying or pain, for the old order of things has passed away.” And the One seated on the throne promised: “I am making everything new!”',
        imageUrl: '/images/stories/new-jerusalem-4.webp',
        imageAlt: 'Gentle golden sunrise light warming peaceful faces filled with relief, peace, and joyful wonder',
        scriptureRefs: [{ label: 'Revelation 21:4–5', chapterId: 'REV-21', verseNumber: 4 }],
      },
      {
        id: 'njer-5',
        beatNumber: 5,
        title: 'A City Lit by the Lamb',
        narrative:
          'The city needed no sun or moon to shine on it, for the glory of God gave it light, and the Lamb was its lamp. Its gates of pearl stood open wide, never to be shut again.',
        imageUrl: '/images/stories/new-jerusalem-5.webp',
        imageAlt: 'Luminous streets of pure gold glowing softly without shadow beneath open pearl gates',
        scriptureRefs: [{ label: 'Revelation 21:21–25', chapterId: 'REV-21', verseNumber: 23 }],
      },
      {
        id: 'njer-6',
        beatNumber: 6,
        title: 'The River and Tree of Life',
        narrative:
          'Flowing down the middle of the great street was the crystal-clear river of the water of life, lined on both sides by the tree of life bearing fruit every month—and its leaves were for the healing of the nations.',
        imageUrl: '/images/stories/new-jerusalem-6.webp',
        imageAlt: 'A crystal-clear sparkling river flowing beside lush fruit-bearing trees of life in golden eternal light',
        scriptureRefs: [{ label: 'Revelation 22:1–5', chapterId: 'REV-22', verseNumber: 2 }],
      },
    ],
    lessonsLearned: [
      {
        title: 'Hope is anchored in God’s promise',
        description:
          'The Bible ends not in defeat, but with God dwelling forever with His redeemed family in a renewed creation.',
        anchorRef: { label: 'Revelation 21:3–5', chapterId: 'REV-21', verseNumber: 5 },
      },
      {
        title: 'Every sorrow has an expiration date',
        description:
          'One day God Himself will gently wipe away every tear, and pain and death will be no more.',
        anchorRef: { label: 'Revelation 21:4', chapterId: 'REV-21', verseNumber: 4 },
      },
    ],
    reflectionPrompt:
      'How does knowing the joyful ending of God’s story—where every tear is wiped away—give you strength for today?',
  },
];
