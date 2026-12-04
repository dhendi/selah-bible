import type { BibleStory } from '../types/bible';

/**
 * Fully authored 6-beat stories staged and type-checked while waiting on
 * remaining image-generation quota:
 * - empty-tomb-1.webp is already saved in public/images/stories/
 * - empty-tomb-2..6.webp and pentecost-1..6.webp will be generated next.
 * Once all 12 WebPs exist, spread UPCOMING_BIBLE_STORIES into SEED_BIBLE_STORIES.
 */
export const UPCOMING_BIBLE_STORIES: BibleStory[] = [
  {
    id: 'story-empty-tomb',
    slug: 'the-empty-tomb',
    title: 'The Empty Tomb & Resurrection Morning',
    subtitle: 'Hope Breaks Open at Dawn',
    testament: 'NT',
    category: 'Miracles of Jesus',
    primarySection: 'Jesus & Miracles',
    sections: ['Jesus & Miracles', 'Courage & Faith'],
    scriptureRange: 'Matthew 28:1–10; John 20:1–18',
    readingTimeMinutes: 6,
    coverImageUrl: '/images/stories/empty-tomb-1.webp',
    primaryChapterId: 'MAT-28',
    summary:
      'At first light on Easter Sunday, grieving friends walk to a sealed tomb—only to find the stone rolled away, angels announcing life, and the risen Jesus calling Mary by name.',
    beats: [
      {
        id: 'tomb-1',
        beatNumber: 1,
        title: 'Early at Dawn',
        narrative:
          'While it was still dark before sunrise on the first day of the week, Mary Magdalene and her friends walked quietly along an olive-lined garden path carrying spices to honor Jesus’ body.\n\nTheir hearts were heavy with Friday’s grief, wondering aloud who could possibly roll away the massive stone.',
        imageUrl: '/images/stories/empty-tomb-1.webp',
        imageAlt: 'Mary Magdalene and two women carrying spice jars toward a hillside tomb at dawn',
        scriptureRefs: [
          { label: 'Matthew 28:1', chapterId: 'MAT-28', verseNumber: 1 },
          { label: 'John 20:1', chapterId: 'JHN-20', verseNumber: 1 },
        ],
      },
      {
        id: 'tomb-2',
        beatNumber: 2,
        title: 'The Stone Rolled Away',
        narrative:
          'As dawn broke over the garden, the earth trembled and an angel rolled the heavy round limestone aside—not to let Jesus out, but to let the world see in.\n\nGolden morning light spilled across the wildflowers as the women stopped in awe.',
        imageUrl: '/images/stories/empty-tomb-2.webp',
        imageAlt: 'The heavy round stone rolled aside from the garden tomb entrance as morning light pours out',
        scriptureRefs: [
          { label: 'Matthew 28:2–4', chapterId: 'MAT-28', verseNumber: 2 },
        ],
      },
      {
        id: 'tomb-3',
        beatNumber: 3,
        title: 'He Is Not Here, He Has Risen',
        narrative:
          'Seated calmly on the rolled-back stone, the messenger in gleaming white spoke gently: “Do not be afraid! You are looking for Jesus who was crucified. He is not here; He has risen, just as He said.”\n\nInside, only neatly folded linen cloths remained.',
        imageUrl: '/images/stories/empty-tomb-3.webp',
        imageAlt: 'An angel in gleaming white robes seated on the stone beside the empty tomb',
        scriptureRefs: [
          { label: 'Matthew 28:5–7', chapterId: 'MAT-28', verseNumber: 6 },
        ],
      },
      {
        id: 'tomb-4',
        beatNumber: 4,
        title: 'Peter and John Run to the Tomb',
        narrative:
          'Hearing Mary’s breathless report, Peter and John sprinted down the garden path together.\n\nStooping to look inside, they saw the linen strips lying peacefully—and began to believe that death itself had been undone.',
        imageUrl: '/images/stories/empty-tomb-4.webp',
        imageAlt: 'Peter and John hurrying down a sunlit garden path toward the open tomb',
        scriptureRefs: [
          { label: 'John 20:3–8', chapterId: 'JHN-20', verseNumber: 8 },
        ],
      },
      {
        id: 'tomb-5',
        beatNumber: 5,
        title: '“Mary!” — Recognized in the Garden',
        narrative:
          'Lingering outside the tomb in tears, Mary heard a gentle voice ask, “Why are you crying?” Thinking He was the gardener, she begged to know where Jesus lay.\n\nThen He spoke just one word—“Mary.” In a heartbeat she recognized her risen Shepherd.',
        imageUrl: '/images/stories/empty-tomb-5.webp',
        imageAlt: 'Jesus speaking gently to Mary Magdalene in the sunlit garden beside the open tomb',
        scriptureRefs: [
          { label: 'John 20:11–16', chapterId: 'JHN-20', verseNumber: 16 },
        ],
      },
      {
        id: 'tomb-6',
        beatNumber: 6,
        title: 'Good News to the Disciples',
        narrative:
          'Sent by Jesus as the very first Easter witness, Mary ran back to the locked room in Jerusalem.\n\nBursting through the doorway as morning sun flooded the room, she proclaimed: “I have seen the Lord!”',
        imageUrl: '/images/stories/empty-tomb-6.webp',
        imageAlt: 'Mary Magdalene joyfully sharing the news of the risen Jesus with the disciples',
        scriptureRefs: [
          { label: 'John 20:17–18', chapterId: 'JHN-20', verseNumber: 18 },
          { label: 'Matthew 28:8–10', chapterId: 'MAT-28', verseNumber: 9 },
        ],
      },
    ],
    lessonsLearned: [
      {
        title: 'Grief is never the final chapter',
        description:
          'The worst Friday in history turned into the brightest Sunday morning—God’s life is stronger than death.',
        anchorRef: { label: 'Matthew 28:6', chapterId: 'MAT-28', verseNumber: 6 },
      },
      {
        title: 'Jesus calls His friends by name',
        description:
          'Mary’s sorrow turned to joy the moment the Good Shepherd spoke her name personally.',
        anchorRef: { label: 'John 20:16', chapterId: 'JHN-20', verseNumber: 16 },
      },
    ],
    reflectionPrompt:
      'Where in your life do you need the reminder today that Jesus still rolls away impossible stones and calls you by name?',
  },
  {
    id: 'story-pentecost',
    slug: 'pentecost-wind-and-fire',
    title: 'Pentecost: Wind & Tongues of Fire',
    subtitle: 'The Promised Spirit Fills the Church',
    testament: 'NT',
    category: 'Early Church & Courage',
    primarySection: 'Courage & Faith',
    sections: ['Courage & Faith', 'Jesus & Miracles'],
    scriptureRange: 'Acts 2:1–47',
    readingTimeMinutes: 6,
    coverImageUrl: '/images/stories/pentecost-2.webp',
    primaryChapterId: 'ACT-2',
    summary:
      'Gathered in prayer fifty days after Easter, Jesus’ followers receive the Holy Spirit like rushing wind and tongues of fire—launching a joyful, multi-lingual church across Jerusalem.',
    beats: [
      {
        id: 'pen-1',
        beatNumber: 1,
        title: 'Praying Together in One Place',
        narrative:
          'Ten days after Jesus ascended, about 120 disciples—men, women, and Jesus’ own family—waited together in an upper room in Jerusalem, praying in unity for the promised Helper.',
        imageUrl: '/images/stories/pentecost-1.webp',
        imageAlt: 'Believers gathered peacefully in prayer inside a sunlit Jerusalem upper room',
        scriptureRefs: [
          { label: 'Acts 1:14; 2:1', chapterId: 'ACT-2', verseNumber: 1 },
        ],
      },
      {
        id: 'pen-2',
        beatNumber: 2,
        title: 'Sound of a Rushing Wind',
        narrative:
          'Suddenly, a sound like the blowing of a mighty wind filled the whole house where they were sitting, stirring shutters and lifting hearts with unmistakable awe.',
        imageUrl: '/images/stories/pentecost-2.webp',
        imageAlt: 'A warm breeze and radiant golden light sweeping through the upper room as believers look up in wonder',
        scriptureRefs: [
          { label: 'Acts 2:2', chapterId: 'ACT-2', verseNumber: 2 },
        ],
      },
      {
        id: 'pen-3',
        beatNumber: 3,
        title: 'Tongues of Fire',
        narrative:
          'What looked like flames of fire separated and came to rest gently above each person—never burning, only empowering every single believer with God’s own Spirit.',
        imageUrl: '/images/stories/pentecost-3.webp',
        imageAlt: 'Gentle golden flames resting above the heads of the praying disciples',
        scriptureRefs: [
          { label: 'Acts 2:3–4', chapterId: 'ACT-2', verseNumber: 3 },
        ],
      },
      {
        id: 'pen-4',
        beatNumber: 4,
        title: 'Every Language Understood',
        narrative:
          'Pilgrims from every nation under heaven crowded outside in amazement as Galileans declared the wonders of God in each visitor’s own native language.',
        imageUrl: '/images/stories/pentecost-4.webp',
        imageAlt: 'A diverse crowd of Jerusalem pilgrims listening in amazement in a sunlit courtyard',
        scriptureRefs: [
          { label: 'Acts 2:5–12', chapterId: 'ACT-2', verseNumber: 11 },
        ],
      },
      {
        id: 'pen-5',
        beatNumber: 5,
        title: 'Peter Preaches Boldly',
        narrative:
          'The same Peter who had once hidden in fear now stood up boldly with the eleven, explaining from Joel and the Psalms that Jesus is risen and alive—and that God’s grace is open to all who call on His name.',
        imageUrl: '/images/stories/pentecost-5.webp',
        imageAlt: 'Peter standing on stone steps speaking warmly and boldly to the gathered crowd',
        scriptureRefs: [
          { label: 'Acts 2:14–36', chapterId: 'ACT-2', verseNumber: 32 },
        ],
      },
      {
        id: 'pen-6',
        beatNumber: 6,
        title: 'Breaking Bread With Glad & Sincere Hearts',
        narrative:
          'Three thousand people welcomed the message and were baptized that day. Together they devoted themselves to Scripture, prayer, sharing with anyone in need, and breaking bread from house to house with glad hearts.',
        imageUrl: '/images/stories/pentecost-6.webp',
        imageAlt: 'Early believers sharing bread joyfully around a courtyard table in warm evening light',
        scriptureRefs: [
          { label: 'Acts 2:41–47', chapterId: 'ACT-2', verseNumber: 46 },
        ],
      },
    ],
    lessonsLearned: [
      {
        title: 'God’s Spirit is for every believer, not just a few',
        description:
          'The flames rested on *each* of them—young and old, men and women—empowering ordinary people to love and witness.',
        anchorRef: { label: 'Acts 2:3–4', chapterId: 'ACT-2', verseNumber: 4 },
      },
      {
        title: 'Real faith builds generous community',
        description:
          'Pentecost didn’t end in excitement alone—it overflowed into open tables, shared meals, and caring for neighbors.',
        anchorRef: { label: 'Acts 2:44–47', chapterId: 'ACT-2', verseNumber: 46 },
      },
    ],
    reflectionPrompt:
      'What ordinary table, conversation, or act of generosity could become a place where God’s Spirit shines through you this week?',
  },
];
