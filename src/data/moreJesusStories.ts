import type { BibleStory } from '../types/bible';

/**
 * 11 additional 6-beat stories from Jesus's ministry, miracles, and post-resurrection appearances.
 */
export const MORE_JESUS_STORIES: BibleStory[] = [
  {
    id: 'story-nicodemus',
    slug: 'nicodemus-by-night',
    title: 'Nicodemus by Night: Born Again',
    subtitle: 'God So Loved the World',
    testament: 'NT',
    category: 'Miracles of Jesus',
    primarySection: "Jesus's Life",
    sections: ["Jesus's Life", 'Love & Kindness'],
    scriptureRange: 'John 3:1–21',
    readingTimeMinutes: 5,
    coverImageUrl: '/images/stories/nicodemus-1.webp',
    primaryChapterId: 'JHN-3',
    summary:
      'Under cover of Jerusalem’s night, a respected Jewish teacher named Nicodemus slips onto a quiet rooftop to ask Jesus honest questions—and hears the unforgettable promise of John 3:16.',
    beats: [
      {
        id: 'nic-1',
        beatNumber: 1,
        title: 'A Visitor Under Starlight',
        narrative:
          'Long after Jerusalem’s noisy streets grew still, a Pharisee and council member named Nicodemus climbed stone steps to a quiet rooftop terrace.\n\nAfraid of what his peers might say, he came by night—yet his heart was genuinely searching for truth.',
        imageUrl: '/images/stories/nicodemus-1.webp',
        imageAlt: 'Nicodemus walking up quiet stone steps by lantern light toward a rooftop in Jerusalem at night',
        scriptureRefs: [{ label: 'John 3:1–2', chapterId: 'JHN-3', verseNumber: 2 }],
      },
      {
        id: 'nic-2',
        beatNumber: 2,
        title: '“You Must Be Born Again”',
        narrative:
          '“Rabbi, we know You are a teacher come from God,” Nicodemus began.\n\nJesus looked warmly past his polite greeting straight to his soul: “Very truly I tell you, no one can see the kingdom of God unless they are born again.”',
        imageUrl: '/images/stories/nicodemus-2.webp',
        imageAlt: 'Jesus seated beside a warm oil lamp on a Jerusalem rooftop speaking gently to an attentive Nicodemus',
        scriptureRefs: [{ label: 'John 3:3', chapterId: 'JHN-3', verseNumber: 3 }],
      },
      {
        id: 'nic-3',
        beatNumber: 3,
        title: 'Wind Blowing Where It Pleases',
        narrative:
          'Puzzled, Nicodemus asked how someone old could be born a second time.\n\nJesus pointed to the cool night breeze stirring the olive leaves: “The wind blows wherever it pleases. You hear its sound, but cannot tell where it comes from or where it is going. So it is with everyone born of the Spirit.”',
        imageUrl: '/images/stories/nicodemus-3.webp',
        imageAlt: 'Night wind rustling olive branches under a deep starry sky above Jesus and Nicodemus',
        scriptureRefs: [{ label: 'John 3:4–8', chapterId: 'JHN-3', verseNumber: 8 }],
      },
      {
        id: 'nic-4',
        beatNumber: 4,
        title: 'The Bronze Serpent Lifted High',
        narrative:
          'Reminding the scholar of Moses lifting a bronze serpent in the desert so bitten Israelites could look and live, Jesus foretold His own cross: “So the Son of Man must be lifted up, that everyone who believes may have eternal life in Him.”',
        imageUrl: '/images/stories/nicodemus-4.webp',
        imageAlt: 'Warm lantern light illuminating Jesus as He teaches Nicodemus from the Torah scrolls',
        scriptureRefs: [{ label: 'John 3:14–15', chapterId: 'JHN-3', verseNumber: 14 }],
      },
      {
        id: 'nic-5',
        beatNumber: 5,
        title: '“For God So Loved the World”',
        narrative:
          'In the stillness of that Jerusalem night, Jesus spoke the most famous sentence ever heard: “For God so loved the world that He gave His one and only Son, that whoever believes in Him shall not perish but have eternal life.”',
        imageUrl: '/images/stories/nicodemus-5.webp',
        imageAlt: 'A soft golden glow around Jesus and Nicodemus seated together in deep wonder beneath the night sky',
        scriptureRefs: [{ label: 'John 3:16–17', chapterId: 'JHN-3', verseNumber: 16 }],
      },
      {
        id: 'nic-6',
        beatNumber: 6,
        title: 'Stepping Into the Light',
        narrative:
          'Nicodemus walked home quietly into the dawn—never the same. Later he defended Jesus before the council, and on Good Friday he stepped openly into the daylight bringing spices to honor his Savior.',
        imageUrl: '/images/stories/nicodemus-6.webp',
        imageAlt: 'Nicodemus walking down stone steps as first golden dawn light breaks over Jerusalem',
        scriptureRefs: [{ label: 'John 3:21; 19:39', chapterId: 'JHN-19', verseNumber: 39 }],
      },
    ],
    lessonsLearned: [
      {
        title: 'Religion cannot replace new birth by the Spirit',
        description:
          'Even a moral, learned teacher like Nicodemus needed a brand-new heart from God.',
        anchorRef: { label: 'John 3:3–8', chapterId: 'JHN-3', verseNumber: 3 },
      },
      {
        title: 'God’s heart is rescue, not condemnation',
        description:
          'Jesus came into the world not to condemn us, but so the world might be saved through Him.',
        anchorRef: { label: 'John 3:16–17', chapterId: 'JHN-3', verseNumber: 17 },
      },
    ],
    reflectionPrompt:
      'What honest question would you bring to Jesus tonight if you knew He would meet you with the warmth of John 3:16?',
  },
  {
    id: 'story-woman-well',
    slug: 'the-woman-at-the-well',
    title: 'The Woman at the Well',
    subtitle: 'Living Water for a Thirsty Heart',
    testament: 'NT',
    category: 'Miracles of Jesus',
    primarySection: "Jesus's Life",
    sections: ["Jesus's Life", 'Love & Kindness', 'Stories for Kids'],
    scriptureRange: 'John 4:1–42',
    readingTimeMinutes: 6,
    coverImageUrl: '/images/stories/woman-well-1.webp',
    primaryChapterId: 'JHN-4',
    summary:
      'At noon beside Jacob’s well in Samaria, a weary Jesus breaks every social barrier to offer an outcast woman “living water”—turning her shame into a town-wide testimony.',
    beats: [
      {
        id: 'well-1',
        beatNumber: 1,
        title: 'Noon at Jacob’s Well',
        narrative:
          'While His disciples walked into Sychar to buy food, a dusty, tired Jesus sat down beside Jacob’s ancient stone well under the bright midday sun.',
        imageUrl: '/images/stories/woman-well-1.webp',
        imageAlt: 'Jesus resting beside a weathered stone well beneath an olive tree in sunlit Samaria',
        scriptureRefs: [{ label: 'John 4:5–6', chapterId: 'JHN-4', verseNumber: 6 }],
      },
      {
        id: 'well-2',
        beatNumber: 2,
        title: '“Will You Give Me a Drink?”',
        narrative:
          'Carrying a heavy clay water jar alone at noon to avoid neighborhood whispers, a Samaritan woman arrived. Astonishing her, Jesus asked gently: “Will you give Me a drink?”',
        imageUrl: '/images/stories/woman-well-2.webp',
        imageAlt: 'A Samaritan woman holding a clay water jar looking surprised as Jesus speaks to her at the well',
        scriptureRefs: [{ label: 'John 4:7–9', chapterId: 'JHN-4', verseNumber: 7 }],
      },
      {
        id: 'well-3',
        beatNumber: 3,
        title: 'A Spring of Living Water',
        narrative:
          '“Everyone who drinks this water will be thirsty again,” Jesus told her. “But whoever drinks the water I give them will never thirst—indeed, it becomes in them a spring of water welling up to eternal life.”',
        imageUrl: '/images/stories/woman-well-3.webp',
        imageAlt: 'Clear sparkling water drawn from the stone well as Jesus gestures warmly toward the woman',
        scriptureRefs: [{ label: 'John 4:13–14', chapterId: 'JHN-4', verseNumber: 14 }],
      },
      {
        id: 'well-4',
        beatNumber: 4,
        title: 'Known Completely, Loved Completely',
        narrative:
          'Gently naming the five broken marriages and hidden ache of her past without condemning her, Jesus revealed Himself clearly: “I, the one speaking to you—I am He.”',
        imageUrl: '/images/stories/woman-well-4.webp',
        imageAlt: 'The Samaritan woman listening in deep awe and relief as Jesus reveals He is the Messiah',
        scriptureRefs: [{ label: 'John 4:16–26', chapterId: 'JHN-4', verseNumber: 26 }],
      },
      {
        id: 'well-5',
        beatNumber: 5,
        title: 'Leaving Her Water Jar Behind',
        narrative:
          'Forgetting the heavy clay jar she had carried to the well, the woman sprinted back into town calling to everyone: “Come, see a man who told me everything I ever did! Could this be the Messiah?”',
        imageUrl: '/images/stories/woman-well-5.webp',
        imageAlt: 'The clay water jar resting beside the well as the joyful woman hurries toward the sunlit town',
        scriptureRefs: [{ label: 'John 4:28–30', chapterId: 'JHN-4', verseNumber: 29 }],
      },
      {
        id: 'well-6',
        beatNumber: 6,
        title: 'A Whole Town Welcomes Jesus',
        narrative:
          'Streams of Samaritans walked out across the fields to meet Jesus, inviting Him to stay two days—and declaring: “We know that this man really is the Savior of the world.”',
        imageUrl: '/images/stories/woman-well-6.webp',
        imageAlt: 'Townspeople from Sychar gathering joyfully around Jesus along a sunlit hillside path',
        scriptureRefs: [{ label: 'John 4:39–42', chapterId: 'JHN-4', verseNumber: 42 }],
      },
    ],
    lessonsLearned: [
      {
        title: 'Jesus goes out of His way for overlooked people',
        description:
          'He chose the road through Samaria specifically to meet one hurting woman at noon.',
        anchorRef: { label: 'John 4:4–7', chapterId: 'JHN-4', verseNumber: 4 },
      },
      {
        title: 'Grace turns past shame into bold testimony',
        description:
          'The very town she had avoided at noon became the town she ran back to tell about Jesus.',
        anchorRef: { label: 'John 4:28–39', chapterId: 'JHN-4', verseNumber: 39 },
      },
    ],
    reflectionPrompt:
      'What “empty well” have you been returning to for satisfaction that only Jesus’ living water can truly fill?',
  },
  {
    id: 'story-paralytic-roof',
    slug: 'lowered-through-the-roof',
    title: 'Lowered Through the Roof',
    subtitle: 'Four Faithful Friends & Forgiven Sins',
    testament: 'NT',
    category: 'Miracles of Jesus',
    primarySection: "Jesus's Life",
    sections: ["Jesus's Life", 'Jesus & Miracles', 'Stories for Kids'],
    scriptureRange: 'Mark 2:1–12',
    readingTimeMinutes: 5,
    coverImageUrl: '/images/stories/paralytic-roof-1.webp',
    primaryChapterId: 'MRK-2',
    summary:
      'When a packed house in Capernaum blocks the doorway, four determined friends climb onto the roof, dig an opening, and lower their paralyzed friend right to Jesus’ feet.',
    beats: [
      {
        id: 'roof-1',
        beatNumber: 1,
        title: 'No Room Even at the Door',
        narrative:
          'Word spread across Capernaum that Jesus was home. So many neighbors and teachers squeezed inside the stone house that people spilled out into the courtyard—blocking every inch of the doorway.',
        imageUrl: '/images/stories/paralytic-roof-1.webp',
        imageAlt: 'Crowds packed tightly around the doorway and courtyard of a stone house in Capernaum',
        scriptureRefs: [{ label: 'Mark 2:1–2', chapterId: 'MRK-2', verseNumber: 2 }],
      },
      {
        id: 'roof-2',
        beatNumber: 2,
        title: 'Four Friends Refuse to Quit',
        narrative:
          'Carrying a paralyzed friend on a woven mat, four men couldn’t get anywhere near the door. Instead of turning home defeated, they spotted the outside stone staircase leading up to the flat roof.',
        imageUrl: '/images/stories/paralytic-roof-2.webp',
        imageAlt: 'Four friends carefully carrying a man on a woven mat up an outside stone staircase to the roof',
        scriptureRefs: [{ label: 'Mark 2:3–4', chapterId: 'MRK-2', verseNumber: 3 }],
      },
      {
        id: 'roof-3',
        beatNumber: 3,
        title: 'Digging Through the Roof',
        narrative:
          'Bits of dried clay and thatch began drifting down inside the room as the four friends carefully opened a wide gap right above where Jesus was teaching—and lowered the mat with ropes.',
        imageUrl: '/images/stories/paralytic-roof-3.webp',
        imageAlt: 'Warm sunlight streaming through an opening in the roof as four friends lower the mat toward Jesus',
        scriptureRefs: [{ label: 'Mark 2:4', chapterId: 'MRK-2', verseNumber: 4 }],
      },
      {
        id: 'roof-4',
        beatNumber: 4,
        title: '“Son, Your Sins Are Forgiven”',
        narrative:
          'Looking up with a smile at the dust and at their stubborn faith, Jesus spoke first to the man’s deepest need: “Son, your sins are forgiven.”',
        imageUrl: '/images/stories/paralytic-roof-4.webp',
        imageAlt: 'Jesus looking tenderly at the man on the mat in golden light as the crowded room watches',
        scriptureRefs: [{ label: 'Mark 2:5', chapterId: 'MRK-2', verseNumber: 5 }],
      },
      {
        id: 'roof-5',
        beatNumber: 5,
        title: '“Get Up, Pick Up Your Mat, and Walk”',
        narrative:
          'To prove He had authority on earth to forgive sins, Jesus spoke clearly: “I tell you, get up, take your mat, and go home!”\n\nInstantly strength surged into lifeless legs.',
        imageUrl: '/images/stories/paralytic-roof-5.webp',
        imageAlt: 'The healed man standing up joyfully, lifting his rolled woven mat as neighbors gasp in amazement',
        scriptureRefs: [{ label: 'Mark 2:10–12', chapterId: 'MRK-2', verseNumber: 11 }],
      },
      {
        id: 'roof-6',
        beatNumber: 6,
        title: '“We Have Never Seen Anything Like This!”',
        narrative:
          'Walking out through the parted crowd carrying the very mat that had carried him, the healed man praised God alongside his four beaming friends.',
        imageUrl: '/images/stories/paralytic-roof-6.webp',
        imageAlt: 'The healed man walking joyfully out into the sunlit street with his four celebrating friends',
        scriptureRefs: [{ label: 'Mark 2:12', chapterId: 'MRK-2', verseNumber: 12 }],
      },
    ],
    lessonsLearned: [
      {
        title: 'Faithful friends carry others to Jesus',
        description:
          'Jesus saw *their* faith—sometimes our prayers and persistence carry someone who cannot walk on their own.',
        anchorRef: { label: 'Mark 2:5', chapterId: 'MRK-2', verseNumber: 5 },
      },
      {
        title: 'Forgiveness is our deepest healing',
        description:
          'Before healing his legs, Jesus healed his heart with the words “Your sins are forgiven.”',
        anchorRef: { label: 'Mark 2:5–11', chapterId: 'MRK-2', verseNumber: 10 },
      },
    ],
    reflectionPrompt:
      'Who is someone in your life right now whom you can “carry to Jesus” through persistent prayer and kindness?',
  },
  {
    id: 'story-jairus-daughter',
    slug: 'jairus-daughter-and-bleeding-woman',
    title: 'Jairus’s Daughter & the Bleeding Woman',
    subtitle: '“Don’t Be Afraid; Only Believe”',
    testament: 'NT',
    category: 'Miracles of Jesus',
    primarySection: "Jesus's Life",
    sections: ["Jesus's Life", 'Jesus & Miracles', 'Love & Kindness'],
    scriptureRange: 'Mark 5:21–43',
    readingTimeMinutes: 6,
    coverImageUrl: '/images/stories/jairus-daughter-1.webp',
    primaryChapterId: 'MRK-5',
    summary:
      'On His urgent walk to heal a twelve-year-old girl, Jesus pauses in a pressing crowd for a trembling woman who touches His cloak—then raises Jairus’s daughter from sleep.',
    beats: [
      {
        id: 'jair-1',
        beatNumber: 1,
        title: 'A Desperate Father’s Plea',
        narrative:
          'Falling at Jesus’ feet by the lakeshore, a synagogue leader named Jairus begged: “My little daughter is dying. Please come and put Your hands on her so that she will be healed and live.”',
        imageUrl: '/images/stories/jairus-daughter-1.webp',
        imageAlt: 'Jairus kneeling urgently before Jesus by the Sea of Galilee as a large crowd gathers',
        scriptureRefs: [{ label: 'Mark 5:22–24', chapterId: 'MRK-5', verseNumber: 23 }],
      },
      {
        id: 'jair-2',
        beatNumber: 2,
        title: 'A Quiet Touch in the Crowd',
        narrative:
          'As crowds jostled Jesus along the narrow street, a woman who had suffered twelve years of illness reached trembling fingers from behind just to touch the edge of His cloak—and felt instantly healed.',
        imageUrl: '/images/stories/jairus-daughter-2.webp',
        imageAlt: 'A woman reaching gently through a dense crowd to touch the hem of Jesus’ woven cloak',
        scriptureRefs: [{ label: 'Mark 5:25–29', chapterId: 'MRK-5', verseNumber: 27 }],
      },
      {
        id: 'jair-3',
        beatNumber: 3,
        title: '“Daughter, Your Faith Has Healed You”',
        narrative:
          'Stopping everything to look into her eyes, Jesus called her “Daughter” and sent her home in peace—even while Jairus waited anxiously beside Him.',
        imageUrl: '/images/stories/jairus-daughter-3.webp',
        imageAlt: 'Jesus turning warmly toward the kneeling woman in the sunlit street as onlookers watch',
        scriptureRefs: [{ label: 'Mark 5:30–34', chapterId: 'MRK-5', verseNumber: 34 }],
      },
      {
        id: 'jair-4',
        beatNumber: 4,
        title: '“Don’t Be Afraid; Only Believe”',
        narrative:
          'Just then messengers arrived from Jairus’s house: “Your daughter is dead. Why bother the teacher anymore?”\n\nHearing it, Jesus turned straight to the shattered father: “Don’t be afraid; just believe.”',
        imageUrl: '/images/stories/jairus-daughter-4.webp',
        imageAlt: 'Jesus placing a reassuring hand on Jairus’s shoulder as somber messengers stand nearby',
        scriptureRefs: [{ label: 'Mark 5:35–36', chapterId: 'MRK-5', verseNumber: 36 }],
      },
      {
        id: 'jair-5',
        beatNumber: 5,
        title: '“Talitha Koum — Little Girl, Get Up!”',
        narrative:
          'Stepping quietly into the upstairs room with only her parents and Peter, James, and John, Jesus took the child’s cold hand and spoke softly: “Little girl, I say to you, get up!”',
        imageUrl: '/images/stories/jairus-daughter-5.webp',
        imageAlt: 'Jesus gently holding the young girl’s hand beside her bed as warm light fills the quiet room',
        scriptureRefs: [{ label: 'Mark 5:37–42', chapterId: 'MRK-5', verseNumber: 41 }],
      },
      {
        id: 'jair-6',
        beatNumber: 6,
        title: 'Joyful Life & Something to Eat',
        narrative:
          'Immediately the twelve-year-old girl stood up and walked around the room—and while her parents stood speechless with joy, thoughtful Jesus reminded them to give her something to eat.',
        imageUrl: '/images/stories/jairus-daughter-6.webp',
        imageAlt: 'Jairus and his wife embracing their smiling daughter in sunlit joy while Jesus watches warmly',
        scriptureRefs: [{ label: 'Mark 5:42–43', chapterId: 'MRK-5', verseNumber: 43 }],
      },
    ],
    lessonsLearned: [
      {
        title: 'Jesus’ interruptions are never wasted time',
        description:
          'He paused for an unnamed hurting woman without ever being too late for Jairus’s daughter.',
        anchorRef: { label: 'Mark 5:34–36', chapterId: 'MRK-5', verseNumber: 36 },
      },
      {
        title: 'Jesus cares about small details too',
        description:
          'After raising a girl from the dead, He noticed she was hungry and told them to feed her.',
        anchorRef: { label: 'Mark 5:43', chapterId: 'MRK-5', verseNumber: 43 },
      },
    ],
    reflectionPrompt:
      'Where do you need Jesus’ gentle whisper today: “Don’t be afraid; only believe”?',
  },
  {
    id: 'story-centurion-faith',
    slug: 'the-centurions-faith',
    title: 'The Centurion’s Faith',
    subtitle: '“Just Say the Word, and My Servant Will Be Healed”',
    testament: 'NT',
    category: 'Miracles of Jesus',
    primarySection: "Jesus's Life",
    sections: ["Jesus's Life", 'Jesus & Miracles', 'Courage & Faith'],
    scriptureRange: 'Matthew 8:5–13; Luke 7:1–10',
    readingTimeMinutes: 5,
    coverImageUrl: '/images/stories/centurion-faith-1.webp',
    primaryChapterId: 'MAT-8',
    summary:
      'A Roman army commander in Capernaum humbles himself before Jesus for his sick servant—showing faith so extraordinary that Jesus marvels aloud before the crowd.',
    beats: [
      {
        id: 'cent-1',
        beatNumber: 1,
        title: 'A Commander’s Compassion',
        narrative:
          'In Capernaum, a Roman centurion’s valued young servant lay paralyzed and suffering at home. Though a Gentile officer, the centurion loved Israel’s people and hurried to seek Jesus’ help.',
        imageUrl: '/images/stories/centurion-faith-1.webp',
        imageAlt: 'A Roman centurion looking concerned beside his ailing young servant inside a sunlit stone home',
        scriptureRefs: [{ label: 'Luke 7:2–3', chapterId: 'LUK-7', verseNumber: 2 }],
      },
      {
        id: 'cent-2',
        beatNumber: 2,
        title: 'Meeting Jesus in the Street',
        narrative:
          'As Jesus walked toward his house to heal the servant, the centurion sent friends—and came out himself—saying warmly: “Lord, do not trouble Yourself, for I do not deserve to have You come under my roof.”',
        imageUrl: '/images/stories/centurion-faith-2.webp',
        imageAlt: 'The Roman officer bowing respectfully before Jesus along a sunlit street in Capernaum',
        scriptureRefs: [{ label: 'Luke 7:6–7', chapterId: 'LUK-7', verseNumber: 6 }],
      },
      {
        id: 'cent-3',
        beatNumber: 3,
        title: '“Only Say the Word”',
        narrative:
          '“For I myself am a man under authority, with soldiers under me,” he explained. “I tell this one, ‘Go,’ and he goes. But just say the word, and my servant will be healed.”',
        imageUrl: '/images/stories/centurion-faith-3.webp',
        imageAlt: 'Jesus listening attentively as the Roman centurion speaks with humble confidence',
        scriptureRefs: [{ label: 'Matthew 8:8–9', chapterId: 'MAT-8', verseNumber: 8 }],
      },
      {
        id: 'cent-4',
        beatNumber: 4,
        title: 'Jesus Marvels Aloud',
        narrative:
          'Amazed, Jesus turned to the crowd following Him: “Truly I tell you, I have not found anyone in Israel with such great faith!”',
        imageUrl: '/images/stories/centurion-faith-4.webp',
        imageAlt: 'Jesus turning toward the astonished disciples and townspeople in warm sunlight',
        scriptureRefs: [{ label: 'Matthew 8:10', chapterId: 'MAT-8', verseNumber: 10 }],
      },
      {
        id: 'cent-5',
        beatNumber: 5,
        title: '“Let It Be Done Just as You Believed”',
        narrative:
          'Then Jesus spoke softly to the officer: “Go! Let it be done just as you believed it would.” Distance was no obstacle to the Creator of the universe.',
        imageUrl: '/images/stories/centurion-faith-5.webp',
        imageAlt: 'Jesus speaking calmly with outstretched hand as morning light shines across the courtyard',
        scriptureRefs: [{ label: 'Matthew 8:13', chapterId: 'MAT-8', verseNumber: 13 }],
      },
      {
        id: 'cent-6',
        beatNumber: 6,
        title: 'Healed at That Very Hour',
        narrative:
          'Returning home, the messengers found the servant sitting up completely well—healed at the exact moment Jesus spoke the word.',
        imageUrl: '/images/stories/centurion-faith-6.webp',
        imageAlt: 'The healed young servant sitting up joyfully in warm sunlight as friends enter the room',
        scriptureRefs: [{ label: 'Luke 7:10; Matthew 8:13', chapterId: 'LUK-7', verseNumber: 10 }],
      },
    ],
    lessonsLearned: [
      {
        title: 'True humility and great faith walk together',
        description:
          'The centurion claimed zero entitlement (“I am not worthy”) yet trusted Jesus’ word completely.',
        anchorRef: { label: 'Matthew 8:8–10', chapterId: 'MAT-8', verseNumber: 8 },
      },
      {
        title: 'Jesus’ authority has no distance limit',
        description:
          'He didn’t need to enter the room—His spoken word healed across town at that very hour.',
        anchorRef: { label: 'Matthew 8:13', chapterId: 'MAT-8', verseNumber: 13 },
      },
    ],
    reflectionPrompt:
      'What impossible-looking situation are you trusting Jesus to speak His word over today?',
  },
  {
    id: 'story-clears-temple',
    slug: 'jesus-clears-the-temple',
    title: 'Jesus Clears the Temple Courts',
    subtitle: '“My House Shall Be Called a House of Prayer”',
    testament: 'NT',
    category: 'Miracles of Jesus',
    primarySection: "Jesus's Life",
    sections: ["Jesus's Life", 'Courage & Faith'],
    scriptureRange: 'Matthew 21:12–16; John 2:13–17',
    readingTimeMinutes: 5,
    coverImageUrl: '/images/stories/clears-temple-1.webp',
    primaryChapterId: 'MAT-21',
    summary:
      'Walking into Jerusalem’s outer Court of the Gentiles—meant as a quiet place of prayer for every nation—Jesus overturns greedy money-changing tables and welcomes the blind, lame, and children.',
    beats: [
      {
        id: 'temp-1',
        beatNumber: 1,
        title: 'A Courtyard Turned Market',
        narrative:
          'Stepping into the sunlit outer court of the Jerusalem temple, Jesus heard bleating sheep, clinking coins, and loud haggling drowning out the space meant for seekers from every nation to pray.',
        imageUrl: '/images/stories/clears-temple-1.webp',
        imageAlt: 'Jesus entering the busy Jerusalem temple courtyard filled with merchant tables and cages',
        scriptureRefs: [{ label: 'Matthew 21:12', chapterId: 'MAT-21', verseNumber: 12 }],
      },
      {
        id: 'temp-2',
        beatNumber: 2,
        title: 'Overturning the Tables',
        narrative:
          'With righteous zeal for His Father’s house, Jesus drove out those buying and selling, overturned the money-changers’ tables, and cleared the courtyard of greedy exploitation.',
        imageUrl: '/images/stories/clears-temple-2.webp',
        imageAlt: 'Jesus overturning merchant tables in the sunlit stone temple colonnade as coins scatter',
        scriptureRefs: [{ label: 'Matthew 21:12; John 2:15', chapterId: 'JHN-2', verseNumber: 15 }],
      },
      {
        id: 'temp-3',
        beatNumber: 3,
        title: '“A House of Prayer for All Nations”',
        narrative:
          'Quoting Isaiah and Jeremiah across the quieted courtyard, Jesus declared: “It is written: ‘My house will be called a house of prayer,’ but you are making it ‘a den of robbers.’”',
        imageUrl: '/images/stories/clears-temple-3.webp',
        imageAlt: 'Jesus standing firmly beneath tall limestone temple pillars speaking clearly to onlookers',
        scriptureRefs: [{ label: 'Matthew 21:13', chapterId: 'MAT-21', verseNumber: 13 }],
      },
      {
        id: 'temp-4',
        beatNumber: 4,
        title: 'Welcoming the Blind and the Lame',
        narrative:
          'Once the noisy markets cleared, the blind and the lame—who had been pushed aside—came straight to Jesus right inside the temple, and He gently healed them.',
        imageUrl: '/images/stories/clears-temple-4.webp',
        imageAlt: 'Jesus healing blind and lame pilgrims tenderly inside the peaceful sunlit temple courtyard',
        scriptureRefs: [{ label: 'Matthew 21:14', chapterId: 'MAT-21', verseNumber: 14 }],
      },
      {
        id: 'temp-5',
        beatNumber: 5,
        title: 'Children Singing “Hosanna!”',
        narrative:
          'Seeing the wonderful things He did, children ran across the stone flagstones singing: “Hosanna to the Son of David!”\n\nWhen angry leaders objected, Jesus smiled and quoted Psalm 8: “From the lips of children and infants You have ordained praise.”',
        imageUrl: '/images/stories/clears-temple-5.webp',
        imageAlt: 'Joyful children singing near Jesus in the sunlit temple courtyard while elders look on',
        scriptureRefs: [{ label: 'Matthew 21:15–16', chapterId: 'MAT-21', verseNumber: 16 }],
      },
      {
        id: 'temp-6',
        beatNumber: 6,
        title: 'Evening Peace at Bethany',
        narrative:
          'As golden evening settled over Jerusalem, Jesus left the city gates quietly with His twelve disciples to rest in nearby Bethany.',
        imageUrl: '/images/stories/clears-temple-6.webp',
        imageAlt: 'Jesus and His disciples walking peacefully down an olive path toward Bethany at sunset',
        scriptureRefs: [{ label: 'Matthew 21:17', chapterId: 'MAT-21', verseNumber: 17 }],
      },
    ],
    lessonsLearned: [
      {
        title: 'God’s house is meant to welcome every nation and hurting person',
        description:
          'Jesus cleared away greed specifically so outsiders, the hurting, and children could draw near.',
        anchorRef: { label: 'Matthew 21:13–14', chapterId: 'MAT-21', verseNumber: 14 },
      },
      {
        title: 'Jesus values childlike praise',
        description:
          'While scholars criticized, Jesus defended the joyful worship of children.',
        anchorRef: { label: 'Matthew 21:16', chapterId: 'MAT-21', verseNumber: 16 },
      },
    ],
    reflectionPrompt:
      'What clutter or distraction in your own heart or schedule needs clearing so prayer and welcome have room again?',
  },
  {
    id: 'story-mary-martha',
    slug: 'mary-and-martha',
    title: 'Mary & Martha: The One Thing Needed',
    subtitle: 'Choosing Presence Over Distracted Worry',
    testament: 'NT',
    category: 'Miracles of Jesus',
    primarySection: "Jesus's Life",
    sections: ["Jesus's Life", 'Love & Kindness', 'Stories for Kids'],
    scriptureRange: 'Luke 10:38–42',
    readingTimeMinutes: 5,
    coverImageUrl: '/images/stories/mary-martha-1.webp',
    primaryChapterId: 'LUK-10',
    summary:
      'When Jesus visits Bethany, Martha works anxiously in the kitchen while Mary sits quietly at His feet—leading to Jesus’ gentle invitation to choose what truly lasts.',
    beats: [
      {
        id: 'mm-1',
        beatNumber: 1,
        title: 'Welcome to Bethany',
        narrative:
          'On the dusty road from Jericho, Jesus entered the quiet village of Bethany, where Martha warmly opened her home to welcome Him as an honored guest.',
        imageUrl: '/images/stories/mary-martha-1.webp',
        imageAlt: 'Martha welcoming Jesus at the open stone doorway of her sunlit home in Bethany',
        scriptureRefs: [{ label: 'Luke 10:38', chapterId: 'LUK-10', verseNumber: 38 }],
      },
      {
        id: 'mm-2',
        beatNumber: 2,
        title: 'Sitting at Jesus’ Feet',
        narrative:
          'While pots simmered nearby, Martha’s sister Mary sat down quietly right at Jesus’ feet, drinking in every word He spoke.',
        imageUrl: '/images/stories/mary-martha-2.webp',
        imageAlt: 'Mary sitting peacefully on a woven mat at Jesus’ feet listening intently as He teaches',
        scriptureRefs: [{ label: 'Luke 10:39', chapterId: 'LUK-10', verseNumber: 39 }],
      },
      {
        id: 'mm-3',
        beatNumber: 3,
        title: 'Distracted by Many Preparations',
        narrative:
          'Meanwhile, Martha grew flustered trying to prepare an elaborate meal alone—rushing between hearth and table with rising frustration.',
        imageUrl: '/images/stories/mary-martha-3.webp',
        imageAlt: 'Martha looking stressed beside clay pots and bread dough in the adjacent kitchen alcove',
        scriptureRefs: [{ label: 'Luke 10:40', chapterId: 'LUK-10', verseNumber: 40 }],
      },
      {
        id: 'mm-4',
        beatNumber: 4,
        title: '“Lord, Don’t You Care?”',
        narrative:
          'Stepping into the doorway, Martha interrupted: “Lord, don’t You care that my sister has left me to do the work by myself? Tell her to help me!”',
        imageUrl: '/images/stories/mary-martha-4.webp',
        imageAlt: 'Martha speaking earnestly from the kitchen doorway while Mary looks up from Jesus’ feet',
        scriptureRefs: [{ label: 'Luke 10:40', chapterId: 'LUK-10', verseNumber: 40 }],
      },
      {
        id: 'mm-5',
        beatNumber: 5,
        title: '“Martha, Martha…”',
        narrative:
          'Repeating her name twice with deep affection, Jesus answered gently: “Martha, Martha, you are worried and upset about many things, but few things are needed—or indeed only one.”',
        imageUrl: '/images/stories/mary-martha-5.webp',
        imageAlt: 'Jesus smiling tenderly toward Martha with gentle, reassuring hands',
        scriptureRefs: [{ label: 'Luke 10:41–42', chapterId: 'LUK-10', verseNumber: 41 }],
      },
      {
        id: 'mm-6',
        beatNumber: 6,
        title: 'What Will Not Be Taken Away',
        narrative:
          '“Mary has chosen what is better,” Jesus told her warmly, “and it will not be taken away from her.” Simple bread and unhurried presence mattered more than an anxious feast.',
        imageUrl: '/images/stories/mary-martha-6.webp',
        imageAlt: 'Martha sitting down calmly beside Mary at Jesus’ feet in warm afternoon light',
        scriptureRefs: [{ label: 'Luke 10:42', chapterId: 'LUK-10', verseNumber: 42 }],
      },
    ],
    lessonsLearned: [
      {
        title: 'Service without rest turns into resentment',
        description:
          'Martha’s problem wasn’t serving—it was letting anxious hurry steal her joy.',
        anchorRef: { label: 'Luke 10:40–41', chapterId: 'LUK-10', verseNumber: 41 },
      },
      {
        title: 'Presence with Jesus is the one thing needed',
        description:
          'Nothing on your to-do list today matters more than unhurried time at His feet.',
        anchorRef: { label: 'Luke 10:42', chapterId: 'LUK-10', verseNumber: 42 },
      },
    ],
    reflectionPrompt:
      'Where are you feeling “worried and upset about many things” today—and how can you sit quietly with Jesus for ten minutes?',
  },
  {
    id: 'story-ten-lepers',
    slug: 'the-ten-lepers',
    title: 'The Ten Lepers: Only One Returned',
    subtitle: 'Healed Along the Way, Made Whole by Gratitude',
    testament: 'NT',
    category: 'Miracles of Jesus',
    primarySection: "Jesus's Life",
    sections: ["Jesus's Life", 'Jesus & Miracles', 'Stories for Kids', 'Love & Kindness'],
    scriptureRange: 'Luke 17:11–19',
    readingTimeMinutes: 5,
    coverImageUrl: '/images/stories/ten-lepers-1.webp',
    primaryChapterId: 'LUK-17',
    summary:
      'Ten isolated men with leprosy cry out to Jesus for mercy and are healed as they obey—yet only one Samaritan turns back to fall at Jesus’ feet in thankful worship.',
    beats: [
      {
        id: 'lep-1',
        beatNumber: 1,
        title: 'Standing at a Distance',
        narrative:
          'Traveling along the border between Samaria and Galilee, Jesus entered a quiet village where ten men with leprosy stood far off by the roadside—forbidden to come near healthy neighbors.',
        imageUrl: '/images/stories/ten-lepers-1.webp',
        imageAlt: 'Ten men in worn cloaks standing along a dusty hillside road waving toward Jesus in the distance',
        scriptureRefs: [{ label: 'Luke 17:11–12', chapterId: 'LUK-17', verseNumber: 12 }],
      },
      {
        id: 'lep-2',
        beatNumber: 2,
        title: '“Jesus, Master, Have Pity on Us!”',
        narrative:
          'Lifting their voices across the dusty wind, all ten cried out together: “Jesus, Master, have pity on us!”',
        imageUrl: '/images/stories/ten-lepers-2.webp',
        imageAlt: 'Jesus pausing in the road and looking compassionately toward the ten calling men',
        scriptureRefs: [{ label: 'Luke 17:13', chapterId: 'LUK-17', verseNumber: 13 }],
      },
      {
        id: 'lep-3',
        beatNumber: 3,
        title: 'Cleansed as They Went',
        narrative:
          '“Go, show yourselves to the priests,” Jesus told them. Even before a single spot vanished, all ten turned in faith and began walking—and as they went, their skin became completely clean!',
        imageUrl: '/images/stories/ten-lepers-3.webp',
        imageAlt: 'The men looking down at their healed hands in astonishment as they walk down the sunlit path',
        scriptureRefs: [{ label: 'Luke 17:14', chapterId: 'LUK-17', verseNumber: 14 }],
      },
      {
        id: 'lep-4',
        beatNumber: 4,
        title: 'One Samaritan Turns Back',
        narrative:
          'Nine kept hurrying toward their families and the priests. Only one—a Samaritan outsider—stopped in his tracks, turned around, and ran back praising God in a loud voice.',
        imageUrl: '/images/stories/ten-lepers-4.webp',
        imageAlt: 'One joyful Samaritan man turning back alone along the olive-lined road praising God',
        scriptureRefs: [{ label: 'Luke 17:15', chapterId: 'LUK-17', verseNumber: 15 }],
      },
      {
        id: 'lep-5',
        beatNumber: 5,
        title: '“Where Are the Other Nine?”',
        narrative:
          'Throwing himself at Jesus’ feet in the dust, he thanked Him deeply. Jesus asked gently: “Were not all ten cleansed? Where are the other nine? Has no one returned to give praise to God except this foreigner?”',
        imageUrl: '/images/stories/ten-lepers-5.webp',
        imageAlt: 'The healed Samaritan kneeling gratefully at Jesus’ feet on the sunlit road',
        scriptureRefs: [{ label: 'Luke 17:16–18', chapterId: 'LUK-17', verseNumber: 17 }],
      },
      {
        id: 'lep-6',
        beatNumber: 6,
        title: '“Rise and Go; Your Faith Has Made You Well”',
        narrative:
          'Lifting him up with a blessing deeper than physical healing, Jesus told him: “Rise and go; your faith has made you whole.”',
        imageUrl: '/images/stories/ten-lepers-6.webp',
        imageAlt: 'Jesus gently lifting the smiling Samaritan to his feet in warm golden light',
        scriptureRefs: [{ label: 'Luke 17:19', chapterId: 'LUK-17', verseNumber: 19 }],
      },
    ],
    lessonsLearned: [
      {
        title: 'Healing often happens while obeying',
        description:
          'As they walked toward the priests on Jesus’ word, their bodies were cleansed along the road.',
        anchorRef: { label: 'Luke 17:14', chapterId: 'LUK-17', verseNumber: 14 },
      },
      {
        title: 'Gratitude deepens a miracle into wholeness',
        description:
          'Ten received health, but the one who returned in thanks met Jesus face to face.',
        anchorRef: { label: 'Luke 17:15–19', chapterId: 'LUK-17', verseNumber: 19 },
      },
    ],
    reflectionPrompt:
      'What answered prayer from recent months have you enjoyed without pausing yet to turn back and thank Jesus?',
  },
  {
    id: 'story-blind-bartimaeus',
    slug: 'jesus-heals-blind-bartimaeus',
    title: 'Jesus Heals Blind Bartimaeus',
    subtitle: '“What Do You Want Me to Do for You?”',
    testament: 'NT',
    category: 'Miracles of Jesus',
    primarySection: "Jesus's Life",
    sections: ["Jesus's Life", 'Jesus & Miracles', 'Courage & Faith', 'Stories for Kids'],
    scriptureRange: 'Mark 10:46–52',
    readingTimeMinutes: 5,
    coverImageUrl: '/images/stories/bartimaeus-1.webp',
    primaryChapterId: 'MRK-10',
    summary:
      'Sitting beside the dusty Jericho road, blind Bartimaeus refuses to be hushed by the crowd—shouting louder until Jesus stops, restores his sight, and gains a joyful follower.',
    beats: [
      {
        id: 'bart-1',
        beatNumber: 1,
        title: 'Begging Outside Jericho',
        narrative:
          'Wrapped in his worn cloak beside the palm-lined road outside Jericho, a blind beggar named Bartimaeus heard the rumble of a massive crowd walking toward Jerusalem.',
        imageUrl: '/images/stories/bartimaeus-1.webp',
        imageAlt: 'Blind Bartimaeus seated in a worn cloak beside the dusty road outside Jericho under palm trees',
        scriptureRefs: [{ label: 'Mark 10:46', chapterId: 'MRK-10', verseNumber: 46 }],
      },
      {
        id: 'bart-2',
        beatNumber: 2,
        title: 'Shouting Louder Above the Crowd',
        narrative:
          'Hearing it was Jesus of Nazareth, Bartimaeus shouted: “Jesus, Son of David, have mercy on me!”\n\nWhen people around him told him to be quiet, he only shouted all the louder!',
        imageUrl: '/images/stories/bartimaeus-2.webp',
        imageAlt: 'Bartimaeus cupping his hands and calling out earnestly while bystanders urge him to hush',
        scriptureRefs: [{ label: 'Mark 10:47–48', chapterId: 'MRK-10', verseNumber: 48 }],
      },
      {
        id: 'bart-3',
        beatNumber: 3,
        title: 'Jesus Stops and Calls Him',
        narrative:
          'Hearing that desperate cry above the noise, Jesus stopped in His tracks and said: “Call him.”\n\nSuddenly the crowd’s tone changed: “Cheer up! On your feet! He’s calling you.”',
        imageUrl: '/images/stories/bartimaeus-3.webp',
        imageAlt: 'Jesus stopping in the road and gesturing warmly toward Bartimaeus as the crowd parts',
        scriptureRefs: [{ label: 'Mark 10:49', chapterId: 'MRK-10', verseNumber: 49 }],
      },
      {
        id: 'bart-4',
        beatNumber: 4,
        title: 'Throwing His Cloak Aside',
        narrative:
          'Tossing his beggar’s cloak aside in blind trust, Bartimaeus jumped to his feet and stumbled straight toward the voice of Jesus.',
        imageUrl: '/images/stories/bartimaeus-4.webp',
        imageAlt: 'Bartimaeus springing up eagerly, leaving his cloak on the ground as he approaches Jesus',
        scriptureRefs: [{ label: 'Mark 10:50', chapterId: 'MRK-10', verseNumber: 50 }],
      },
      {
        id: 'bart-5',
        beatNumber: 5,
        title: '“Rabbi, I Want to See!”',
        narrative:
          '“What do you want Me to do for you?” Jesus asked tenderly.\n\n“Rabbi, I want to see,” Bartimaeus replied. And Jesus smiled: “Go, your faith has healed you.”',
        imageUrl: '/images/stories/bartimaeus-5.webp',
        imageAlt: 'Jesus touching Bartimaeus’s eyes gently in warm golden sunlight as the crowd watches in hush',
        scriptureRefs: [{ label: 'Mark 10:51–52', chapterId: 'MRK-10', verseNumber: 52 }],
      },
      {
        id: 'bart-6',
        beatNumber: 6,
        title: 'Following Jesus Along the Road',
        narrative:
          'Immediately his eyes opened to see the smiling face of Jesus first of all—and Bartimaeus followed Him joyfully up the road toward Jerusalem.',
        imageUrl: '/images/stories/bartimaeus-6.webp',
        imageAlt: 'Bartimaeus beaming with restored sight as he walks joyfully beside Jesus and the disciples',
        scriptureRefs: [{ label: 'Mark 10:52', chapterId: 'MRK-10', verseNumber: 52 }],
      },
    ],
    lessonsLearned: [
      {
        title: 'Never let the crowd silence your prayer',
        description:
          'When people told Bartimaeus to be quiet, he cried out all the louder—and Jesus stopped for him.',
        anchorRef: { label: 'Mark 10:48–49', chapterId: 'MRK-10', verseNumber: 48 },
      },
      {
        title: 'Jesus invites honest, specific requests',
        description:
          'Even knowing everything, Jesus asked “What do you want Me to do for you?”',
        anchorRef: { label: 'Mark 10:51', chapterId: 'MRK-10', verseNumber: 51 },
      },
    ],
    reflectionPrompt:
      'If Jesus asked you today, “What do you want Me to do for you?”, what would you answer honestly?',
  },
  {
    id: 'story-peter-restored',
    slug: 'peters-denial-and-restoration',
    title: 'Peter’s Denial & Restoration by the Sea',
    subtitle: 'Three Denials, Three Questions, Breakfast on the Shore',
    testament: 'NT',
    category: 'Miracles of Jesus',
    primarySection: "Jesus's Life",
    sections: ["Jesus's Life", 'Love & Kindness', 'Perseverance & Trials'],
    scriptureRange: 'John 18:15–27; John 21:1–19',
    readingTimeMinutes: 6,
    coverImageUrl: '/images/stories/peter-restored-1.webp',
    primaryChapterId: 'JHN-21',
    summary:
      'After denying Jesus three times beside a courtyard fire, brokenhearted Peter goes back to fishing—until the risen Jesus cooks breakfast on the beach and restores him with grace.',
    beats: [
      {
        id: 'petr-1',
        beatNumber: 1,
        title: 'Beside the Courtyard Fire',
        narrative:
          'On the cold night of Jesus’ trial, Simon Peter warmed his hands beside a charcoal fire in the courtyard—and three times, terrified when questioned, insisted: “I do not know Him!”',
        imageUrl: '/images/stories/peter-restored-1.webp',
        imageAlt: 'Peter warming his hands beside a dark courtyard charcoal fire in Jerusalem at night',
        scriptureRefs: [{ label: 'John 18:18, 25–27', chapterId: 'JHN-18', verseNumber: 27 }],
      },
      {
        id: 'petr-2',
        beatNumber: 2,
        title: 'Weeping Bitterly at Dawn',
        narrative:
          'As the rooster crowed and Jesus glanced gently across the courtyard, Peter stumbled outside into the shadows and wept bitterly—convinced he had ruined everything forever.',
        imageUrl: '/images/stories/peter-restored-2.webp',
        imageAlt: 'Peter sitting alone on stone steps weeping in pre-dawn blue light',
        scriptureRefs: [{ label: 'Luke 22:60–62', chapterId: 'LUK-22', verseNumber: 62 }],
      },
      {
        id: 'petr-3',
        beatNumber: 3,
        title: '“It Is the Lord!”',
        narrative:
          'Weeks later by the Sea of Galilee, after another fruitless night of fishing, a figure on the misty shore called out to cast on the right side—and nets burst with 153 large fish.\n\n“It is the Lord!” John cried, and Peter leaped straight into the water to swim to Him.',
        imageUrl: '/images/stories/peter-restored-3.webp',
        imageAlt: 'Peter wading ashore through shallow morning waves toward Jesus standing by a beach fire',
        scriptureRefs: [{ label: 'John 21:4–8', chapterId: 'JHN-21', verseNumber: 7 }],
      },
      {
        id: 'petr-4',
        beatNumber: 4,
        title: 'Breakfast by Another Charcoal Fire',
        narrative:
          'Waiting on the shingle beach beside a glowing charcoal fire—the very same kind of fire from that painful night—Jesus had bread and grilled fish ready: “Come and have breakfast.”',
        imageUrl: '/images/stories/peter-restored-4.webp',
        imageAlt: 'Jesus serving warm bread and fish around a glowing charcoal fire on the peaceful shore at sunrise',
        scriptureRefs: [{ label: 'John 21:9–13', chapterId: 'JHN-21', verseNumber: 12 }],
      },
      {
        id: 'petr-5',
        beatNumber: 5,
        title: '“Simon, Do You Love Me?”',
        narrative:
          'After breakfast, Jesus gently asked Peter three times—matching his three denials—“Simon son of John, do you love Me?”\n\nGrieved yet honest, Peter answered: “Lord, You know all things; You know that I love You.”',
        imageUrl: '/images/stories/peter-restored-5.webp',
        imageAlt: 'Jesus walking and speaking tenderly with Simon Peter along the sunlit shoreline',
        scriptureRefs: [{ label: 'John 21:15–17', chapterId: 'JHN-21', verseNumber: 17 }],
      },
      {
        id: 'petr-6',
        beatNumber: 6,
        title: '“Feed My Sheep — Follow Me!”',
        narrative:
          'Three times Jesus trusted him again: “Feed My lambs… Take care of My sheep… Follow Me!” Restored by grace, Peter became the bold shepherd of Pentecost.',
        imageUrl: '/images/stories/peter-restored-6.webp',
        imageAlt: 'Jesus and a comforted, smiling Peter walking together along the sunlit Sea of Galilee',
        scriptureRefs: [{ label: 'John 21:15–19', chapterId: 'JHN-21', verseNumber: 19 }],
      },
    ],
    lessonsLearned: [
      {
        title: 'Your worst failure is never the end with Jesus',
        description:
          'Jesus met Peter right beside a charcoal fire to heal the very memory of his worst night.',
        anchorRef: { label: 'John 21:9–17', chapterId: 'JHN-21', verseNumber: 17 },
      },
      {
        title: 'Grace restores us to purpose, not probation',
        description:
          'Jesus didn’t sideline Peter—He trusted him again to feed His sheep.',
        anchorRef: { label: 'John 21:15–19', chapterId: 'JHN-21', verseNumber: 19 },
      },
    ],
    reflectionPrompt:
      'Where do you need to accept Jesus’ gentle “Come and have breakfast” grace after a stumble?',
  },
  {
    id: 'story-doubting-thomas',
    slug: 'doubting-thomas',
    title: 'Doubting Thomas: “My Lord and My God!”',
    subtitle: 'Honest Questions Met by Scarred Hands',
    testament: 'NT',
    category: 'Miracles of Jesus',
    primarySection: "Jesus's Life",
    sections: ["Jesus's Life", 'Courage & Faith', 'Jesus & Miracles'],
    scriptureRange: 'John 20:19–31',
    readingTimeMinutes: 5,
    coverImageUrl: '/images/stories/doubting-thomas-1.webp',
    primaryChapterId: 'JHN-20',
    summary:
      'Absent on Easter evening, Thomas refuses to pretend he believes without seeing Jesus’ scars—until a week later, the risen Lord steps into the locked room just for him.',
    beats: [
      {
        id: 'thom-1',
        beatNumber: 1,
        title: 'Locked Doors on Easter Night',
        narrative:
          'On the evening of Resurrection Sunday, the disciples huddled behind locked doors in Jerusalem for fear—until Jesus suddenly stood among them saying, “Peace be with you!” But Thomas wasn’t there.',
        imageUrl: '/images/stories/doubting-thomas-1.webp',
        imageAlt: 'The disciples gathered in a candlelit locked upper room as Jesus appears peacefully among them',
        scriptureRefs: [{ label: 'John 20:19–24', chapterId: 'JHN-20', verseNumber: 19 }],
      },
      {
        id: 'thom-2',
        beatNumber: 2,
        title: '“Unless I See the Nail Marks…”',
        narrative:
          'When his joyful friends told him, “We have seen the Lord!”, heartbroken Thomas refused to pretend: “Unless I see the nail marks in His hands and put my hand into His side, I will not believe.”',
        imageUrl: '/images/stories/doubting-thomas-2.webp',
        imageAlt: 'Thomas sitting thoughtfully apart as the other disciples eagerly share their news',
        scriptureRefs: [{ label: 'John 20:25', chapterId: 'JHN-20', verseNumber: 25 }],
      },
      {
        id: 'thom-3',
        beatNumber: 3,
        title: 'A Week Later, Thomas Returns',
        narrative:
          'For seven long days, Thomas stayed close to his friends despite his doubts. A week later, the doors were locked again—and this time Thomas was in the room.',
        imageUrl: '/images/stories/doubting-thomas-3.webp',
        imageAlt: 'Thomas sitting together with the disciples inside the quiet candlelit room a week later',
        scriptureRefs: [{ label: 'John 20:26', chapterId: 'JHN-20', verseNumber: 26 }],
      },
      {
        id: 'thom-4',
        beatNumber: 4,
        title: '“Put Your Finger Here; See My Hands”',
        narrative:
          'Standing among them with “Peace be with you!”, Jesus turned straight to Thomas—repeating his exact words with tenderness: “Put your finger here; see My hands. Stop doubting and believe.”',
        imageUrl: '/images/stories/doubting-thomas-4.webp',
        imageAlt: 'The risen Jesus gently showing His scarred hands to an astonished Thomas in warm golden light',
        scriptureRefs: [{ label: 'John 20:27', chapterId: 'JHN-20', verseNumber: 27 }],
      },
      {
        id: 'thom-5',
        beatNumber: 5,
        title: '“My Lord and My God!”',
        narrative:
          'Overwhelmed that Jesus knew his exact struggle and came back specifically for him, Thomas bowed in awe and worshiped: “My Lord and my God!”',
        imageUrl: '/images/stories/doubting-thomas-5.webp',
        imageAlt: 'Thomas kneeling in joyful awe before the risen Jesus as the other disciples look on warmly',
        scriptureRefs: [{ label: 'John 20:28', chapterId: 'JHN-20', verseNumber: 28 }],
      },
      {
        id: 'thom-6',
        beatNumber: 6,
        title: '“Blessed Are Those Who Have Not Seen”',
        narrative:
          'Smiling across the centuries toward every future believer, Jesus added: “Because you have seen Me, you have believed; blessed are those who have not seen and yet have believed.”',
        imageUrl: '/images/stories/doubting-thomas-6.webp',
        imageAlt: 'Warm golden light filling the room as Jesus blesses the disciples together',
        scriptureRefs: [{ label: 'John 20:29–31', chapterId: 'JHN-20', verseNumber: 29 }],
      },
    ],
    lessonsLearned: [
      {
        title: 'Jesus is patient with honest doubt',
        description:
          'He didn’t scold Thomas—He showed him His scarred hands with peace.',
        anchorRef: { label: 'John 20:27', chapterId: 'JHN-20', verseNumber: 27 },
      },
      {
        title: 'Stay with the community even while wrestling',
        description:
          'Thomas missed Jesus the first Sunday when he was away, and met Him the next week when he stayed with the group.',
        anchorRef: { label: 'John 20:24–26', chapterId: 'JHN-20', verseNumber: 26 },
      },
    ],
    reflectionPrompt:
      'What honest doubt can you bring to Jesus today, trusting He meets questions with peace rather than anger?',
  },
];
