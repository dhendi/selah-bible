import type { BibleStory, ChapterData, EntityCard } from '../types/bible';
import { SEED_BOOKS } from './seedBooks';
import { SEED_ENTITIES } from './seedEntities';
import { enrichVerseLinks } from './wordLens';
import { getWordStudyForChapter } from './wordOfTheDay';

export interface ChapterOutlineStep {
  range: string;
  heading: string;
  summary: string;
}

export interface ChapterDeepDive {
  chapterId: string;
  authorAndSetting: string;
  historicalReliability?: string;
  gospelConnection?: string;
  outline: ChapterOutlineStep[];
  keyThemes: string[];
  discussionQuestions: string[];
  hardQuestions?: string[];
}

const CURATED_CHAPTER_DEEP_DIVES: Record<string, ChapterDeepDive> = {
  'GEN-1': {
    chapterId: 'GEN-1',
    authorAndSetting:
      'Traditionally attributed to Moses during Israel’s wilderness journey (~1446–1406 BC), Genesis 1–2 answers ancient Near Eastern creation myths by revealing one good, sovereign Creator who speaks order and life into being.',
    outline: [
      { range: 'vv. 1–2', heading: 'In the Beginning', summary: 'God creates the heavens and earth; the Spirit hovers over the deep waters.' },
      { range: 'vv. 3–13', heading: 'Days 1–3: Forming Realms', summary: 'Light, sky, dry land, and vegetation are separated into ordered spaces.' },
      { range: 'vv. 14–25', heading: 'Days 4–6a: Filling Realms', summary: 'Sun, moon, stars, sea creatures, birds, and land animals fill those realms.' },
      { range: 'vv. 26–31', heading: 'Days 6b: Humanity in God’s Image', summary: 'Male and female are crowned as God’s image-bearers and stewards over a "very good" world.' },
    ],
    keyThemes: ['Creation by God’s Word', 'Order out of Chaos', 'Imago Dei (Image of God)', 'Goodness of Creation'],
    discussionQuestions: [
      'Why does Genesis 1 repeat "and God saw that it was good" six times before calling creation "very good"?',
      'What changes in your daily view of people when you remember every person carries God’s image (v. 27)?',
    ],
  },
  'PSA-23': {
    chapterId: 'PSA-23',
    authorAndSetting:
      'Composed by David—who spent his youth guarding sheep in Judea’s rocky hills—Psalm 23 blends two intimate portraits of God: the faithful Shepherd in the pasture and the generous Host at the banquet table.',
    outline: [
      { range: 'vv. 1–3', heading: 'The Shepherd’s Provision', summary: 'Green pastures, still waters, and restored soul—God leads for His name’s sake.' },
      { range: 'v. 4', heading: 'Through the Darkest Valley', summary: 'The pronoun shifts from "He" to "You"—fear disappears because the Shepherd walks beside us.' },
      { range: 'vv. 5–6', heading: 'The Gracious Host', summary: 'Anointed head, overflowing cup, and goodness and mercy pursuing us all our days.' },
    ],
    keyThemes: ['Shepherd’s Presence', 'Fearless Trust', 'Covenant Mercy (Hesed)', 'Eternal Home'],
    discussionQuestions: [
      'Why do you think David switches from talking *about* God ("He leads me") in vv. 1–3 to talking *to* God ("You are with me") in v. 4?',
      'Which image speaks to your week more right now: "still waters" or "a table in the presence of enemies"?',
    ],
  },
  'PSA-91': {
    chapterId: 'PSA-91',
    authorAndSetting:
      'An anonymous temple psalm of trust (often paired with Moses’ Psalm 90), spoken as a blessing over anyone taking refuge in God’s sanctuary.',
    outline: [
      { range: 'vv. 1–4', heading: 'Shelter Under His Wings', summary: 'Dwelling in the Most High’s secret place like a young bird sheltered beneath protective wings.' },
      { range: 'vv. 5–13', heading: 'Peace Day & Night', summary: 'Freedom from terror at night and noon, with angels guarding the believer’s path.' },
      { range: 'vv. 14–16', heading: 'God’s Own Promise', summary: 'God Himself speaks in the first person: "Because he loves Me, I will rescue him."' },
    ],
    keyThemes: ['Refuge & Shelter', 'Spiritual Protection', 'Quiet Confidence'],
    discussionQuestions: [
      'What is the difference between visiting God’s shelter in an emergency versus "dwelling" there (v. 1)?',
      'How does God’s personal promise in vv. 14–16 encourage you when facing uncertainty?',
    ],
  },
  'MAT-5': {
    chapterId: 'MAT-5',
    authorAndSetting:
      'Spoken on a grassy Galilean hillside overlooking the lake (~AD 30), the Sermon on the Mount opens with the Beatitudes—redefining who is truly "blessed" in God’s upside-down Kingdom.',
    outline: [
      { range: 'vv. 1–12', heading: 'The Beatitudes', summary: 'Jesus blesses the poor in spirit, the mourning, the meek, and the peacemakers.' },
      { range: 'vv. 13–16', heading: 'Salt & Light', summary: 'Ordinary followers preserve goodness and shine quiet hope in the world.' },
      { range: 'vv. 17–48', heading: 'Heart-Deep Righteousness', summary: 'Jesus fulfills the Law—moving from outward rules to inward love, honesty, and enemy-love.' },
    ],
    keyThemes: ['Kingdom Values', 'Salt & Light', 'Heart Transformation', 'Love of Enemies'],
    discussionQuestions: [
      'Which Beatitude feels most surprising or counter-cultural to you today?',
      'What does being "salt and light" look like in your family, workplace, or neighborhood this week?',
    ],
  },
  'LUK-24': {
    chapterId: 'LUK-24',
    authorAndSetting:
      'Luke’s closing chapter spans Easter Sunday morning to the Ascension—moving from stunned disbelief at the empty tomb to burning hearts on the road to Emmaus.',
    outline: [
      { range: 'vv. 1–12', heading: 'The Empty Tomb', summary: 'Women find the stone rolled away and hear: "Why do you seek the living among the dead?"' },
      { range: 'vv. 13–35', heading: 'The Road to Emmaus', summary: 'Jesus walks beside two heartbroken friends, opens Scripture, and reveals Himself in breaking bread.' },
      { range: 'vv. 36–53', heading: 'Peace, Commission & Blessing', summary: 'The risen Christ eats with His disciples, opens their minds to Scripture, and ascends in blessing.' },
    ],
    keyThemes: ['Resurrection Hope', 'Scripture Pointing to Christ', 'Breaking of Bread', 'Joyful Witness'],
    discussionQuestions: [
      'Why do you think Jesus walked and listened to Cleopas’ grief before opening the Scriptures to him?',
      'When have you sensed God walking quietly beside you before you even realized it?',
    ],
  },
  'JHN-1': {
    chapterId: 'JHN-1',
    authorAndSetting:
      'Written late in the 1st century (~AD 85–95) by the apostle John, this prologue intentionally echoes Genesis 1:1 ("In the beginning") to unveil Jesus as the eternal Word (*Logos*) who stepped into human flesh.',
    outline: [
      { range: 'vv. 1–13', heading: 'The Eternal Word & Light', summary: 'The Word was with God and was God; He gives light and the right to become God’s children.' },
      { range: 'vv. 14–18', heading: 'Grace Upon Grace', summary: 'The Word pitched His tent ("dwelt") among us, making the unseen Father known.' },
      { range: 'vv. 19–34', heading: 'Behold the Lamb of God', summary: 'John the Baptist points away from himself directly to Jesus.' },
      { range: 'vv. 35–51', heading: 'Come and See', summary: 'Early disciples—Andrew, Peter, Philip, and Nathanael—encounter Jesus personally.' },
    ],
    keyThemes: ['Divinity of Christ', 'Incarnation', 'Grace & Truth', 'Invitation ("Come and see")'],
    discussionQuestions: [
      'Why did John begin Jesus’ story before time began ("In the beginning") instead of at Bethlehem?',
      'Notice how Andrew and Philip invite friends with three simple words: "Come and see." Who can you invite gently this week?',
    ],
  },
  'JHN-3': {
    chapterId: 'JHN-3',
    authorAndSetting:
      'At night in Jerusalem, a respected religious teacher named Nicodemus visits Jesus privately—sparking a life-changing conversation about being "born from above" and God’s love for the world.',
    outline: [
      { range: 'vv. 1–15', heading: 'Born of the Spirit', summary: 'Jesus tells Nicodemus that entering God’s Kingdom requires spiritual rebirth, not just rule-keeping.' },
      { range: 'vv. 16–21', heading: 'For God So Loved the World', summary: 'God sent His Son not to condemn the world, but to rescue everyone who trusts Him.' },
      { range: 'vv. 22–36', heading: 'He Must Increase', summary: 'John the Baptist rejoices as people flock to Jesus, like the bridegroom’s friend.' },
    ],
    keyThemes: ['New Birth', 'God’s Rescuing Love', 'Light vs. Darkness', 'Humility'],
    discussionQuestions: [
      'Why do you think Nicodemus came at night—and how does Jesus meet his honest curiosity?',
      'How do John 3:16 and 3:17 together reshape how you picture God’s posture toward you?',
    ],
  },
  'ROM-8': {
    chapterId: 'ROM-8',
    authorAndSetting:
      'Written by Paul from Corinth (~AD 57) to house churches in Rome, Romans 8 is the summit of the letter—moving from "no condemnation" in v. 1 to "no separation" in v. 39.',
    outline: [
      { range: 'vv. 1–17', heading: 'Life in the Spirit', summary: 'No condemnation in Christ; the Spirit adopts us to call God "Abba, Father."' },
      { range: 'vv. 18–30', heading: 'Groaning & Future Glory', summary: 'Present suffering cannot compare with coming glory; God weaves all things for good.' },
      { range: 'vv. 31–39', heading: 'More Than Conquerors', summary: 'Nothing in heaven, earth, life, or death can separate us from God’s love in Christ.' },
    ],
    keyThemes: ['No Condemnation', 'Adoption as Children', 'Spirit’s Help in Weakness', 'Unbreakable Love'],
    discussionQuestions: [
      'Which verse in Romans 8 gives you the deepest relief today: v. 1 ("no condemnation"), v. 26 ("the Spirit helps us"), or vv. 38–39 ("nothing can separate us")?',
      'How does knowing God is *for* us (v. 31) change how you face this week’s biggest challenge?',
    ],
  },
  'PHP-4': {
    chapterId: 'PHP-4',
    authorAndSetting:
      'Paul writes from Roman custody (~AD 61) to his beloved partner church in Philippi—showing that joy, peace, and contentment come from Christ’s presence, not comfortable circumstances.',
    outline: [
      { range: 'vv. 1–3', heading: 'Stand Firm & Reconcile', summary: 'Paul urges two faithful coworkers, Euodia and Syntyche, to live in harmony.' },
      { range: 'vv. 4–9', heading: 'Prayer Over Anxiety', summary: 'Trade worry for thankful prayer, and fix your mind on whatever is true, noble, and lovely.' },
      { range: 'vv. 10–23', heading: 'Contentment in Christ', summary: 'Whether in plenty or hunger, Paul has learned the secret of strength through Christ.' },
    ],
    keyThemes: ['Joy in Hardship', 'Peace Guarding the Heart', 'Christ’s Strength', 'Generous Partnership'],
    discussionQuestions: [
      'Notice v. 6 pairs prayer *with thanksgiving*. How does thanking God before the answer arrives calm an anxious mind?',
      'What are you feeding your mind on (v. 8) this week—and what one small shift would bring more peace?',
    ],
  },
  'GEN-3': {
    chapterId: 'GEN-3',
    authorAndSetting:
      'Set in the Garden of Eden immediately after Creation’s harmony, Genesis 3 traces how suspicion toward God’s goodness fractured trust—and how God responded with both honest consequences and the very first promise of redemption.',
    outline: [
      { range: 'vv. 1–7', heading: 'Temptation & Broken Trust', summary: 'The serpent twists God’s generous word into suspicion, and Adam and Eve hide in shame.' },
      { range: 'vv. 8–13', heading: '“Where Are You?”', summary: 'God walks into the garden looking for His hiding children, inviting confession rather than excuses.' },
      { range: 'vv. 14–24', heading: 'Mercy Amid Exile', summary: 'Even as pain enters the world, God promises a coming Deliverer (v. 15) and gently clothes them.' },
    ],
    keyThemes: ['Trust vs. Suspicion', 'Hiding & Shame', 'God’s Seeking Grace', 'First Gospel Promise'],
    discussionQuestions: [
      'Why do you think God’s very first question after the Fall is “Where are you?” rather than an angry accusation?',
      'Notice v. 21: God Himself makes garments to cover their shame. Where have you experienced God’s gentle covering after a mistake?',
    ],
  },
  'GEN-12': {
    chapterId: 'GEN-12',
    authorAndSetting:
      'In Mesopotamia (Ur and Haran), God calls 75-year-old Abram out of comfortable familiarity into an unnamed land—launching the covenant family through whom every nation on earth will be blessed.',
    outline: [
      { range: 'vv. 1–3', heading: 'Call & Sevenfold Blessing', summary: 'God calls Abram to leave and promises to make him a blessing to all families of the earth.' },
      { range: 'vv. 4–9', heading: 'Altars Along the Road', summary: 'Abram obeys in faith, building altars in Canaan even before owning a single acre.' },
      { range: 'vv. 10–20', heading: 'Famine & Flawed Faith in Egypt', summary: 'Fear leads Abram to deceive Pharaoh, yet God faithfully protects the promise anyway.' },
    ],
    keyThemes: ['Blessed to Be a Blessing', 'Pilgrim Faith', 'Worship Before Arrival', 'God’s Steadfast Promise'],
    discussionQuestions: [
      'God told Abram to go *before* showing him the destination (v. 1). What step of obedience is God asking you to take without seeing the whole map?',
      'How does Abram’s stumble in Egypt (vv. 10–20) encourage you about God’s patience with imperfect people?',
    ],
  },
  'EXO-3': {
    chapterId: 'EXO-3',
    authorAndSetting:
      'After forty years as an exiled shepherd in Midian, Moses encounters the living God at Mount Horeb (Sinai) in an unconsumed burning bush—receiving both Israel’s rescue mission and God’s covenant name, Yahweh (“I AM”).',
    outline: [
      { range: 'vv. 1–6', heading: 'Holy Ground in the Desert', summary: 'God calls Moses by name from a blazing acacia bush and asks him to remove his sandals.' },
      { range: 'vv. 7–12', heading: '“I Have Seen & I Will Be With You”', summary: 'God hears Israel’s cries and answers Moses’s “Who am I?” with “I will be with you.”' },
      { range: 'vv. 13–22', heading: 'The Name “I AM”', summary: 'God reveals His eternal, covenant-keeping name (Yahweh) and promises deliverance.' },
    ],
    keyThemes: ['Holy Ground', 'God Hears the Oppressed', 'I AM WHO I AM', 'Presence Over Adequacy'],
    discussionQuestions: [
      'Notice God didn’t tell Moses “You’re qualified”—He said “I will be with you” (v. 12). Where do you need that promise today?',
      'What ordinary place in your daily routine might actually be “holy ground” if you pause to notice God?',
    ],
  },
  'EXO-14': {
    chapterId: 'EXO-14',
    authorAndSetting:
      'Trapped between Pharaoh’s pursuing chariots and the deep waters of the Red Sea, newly freed Israel faces impossible odds—and learns that the Lord Himself fights for His people.',
    outline: [
      { range: 'vv. 1–14', heading: 'Trapped at the Sea', summary: 'Panic erupts as chariots close in, yet Moses cries: “Stand firm and see the salvation of the Lord!”' },
      { range: 'vv. 15–22', heading: 'A Path Through the Waters', summary: 'An east wind drives back the sea all night so Israel walks across on dry ground.' },
      { range: 'vv. 23–31', heading: 'Deliverance at Dawn', summary: 'The waters return over Egypt’s army, and Israel sees God’s mighty hand and trusts Him.' },
    ],
    keyThemes: ['The Lord Fights for You', 'Dry Ground in Deep Waters', 'Fear vs. Faith', 'Redemption'],
    discussionQuestions: [
      'Why does God sometimes lead His people into tight places where only He can make a way?',
      'Which word in v. 13–14 (“Do not be afraid,” “Stand firm,” “Be still”) speaks most directly to your current situation?',
    ],
  },
  'EXO-20': {
    chapterId: 'EXO-20',
    authorAndSetting:
      'Three months after leaving Egypt, Israel camps at the foot of Mount Sinai. Notice the order: God rescues them *first* (v. 2), and *then* gives the Ten Commandments as a blueprint for living as a free, loving community.',
    outline: [
      { range: 'vv. 1–11', heading: 'Loving God Wholeheartedly', summary: 'No rival gods, no carved idols, honoring God’s name, and keeping Sabbath rest.' },
      { range: 'vv. 12–17', heading: 'Loving Neighbor Faithfully', summary: 'Honoring parents and protecting life, marriage, property, truth, and contentment.' },
      { range: 'vv. 18–26', heading: 'Awe & Simple Altars', summary: 'Israel trembles at Sinai’s thunder, and Moses reminds them God’s awe keeps them from sin.' },
    ],
    keyThemes: ['Grace Before Law', 'Sabbath Rhythm', 'Honoring Neighbors', 'Whole-Life Worship'],
    discussionQuestions: [
      'Why does it matter that v. 2 (“I brought you out of slavery”) comes *before* any command?',
      'Which commandment—especially Sabbath rest or contentment—feels most countercultural in your week?',
    ],
  },
  'RUT-1': {
    chapterId: 'RUT-1',
    authorAndSetting:
      'During the dark, chaotic days of the Judges, famine drives Naomi’s family from Bethlehem to Moab. Bereaved of husband and sons, Naomi expects bitterness—until her Moabite daughter-in-law Ruth clings to her with extraordinary loyal love (chesed).',
    outline: [
      { range: 'vv. 1–7', heading: 'Famine & Threefold Loss', summary: 'Naomi loses her husband and two sons in Moab and sets out empty-handed for Judah.' },
      { range: 'vv. 8–18', heading: 'Ruth’s Unbreakable Vow', summary: 'Ruth refuses to turn back: “Where you go I will go… your people will be my people and your God my God.”' },
      { range: 'vv. 19–22', heading: 'Arrival at Barley Harvest', summary: 'Naomi names her grief (“Mara”), yet they arrive in Bethlehem just as the barley harvest begins.' },
    ],
    keyThemes: ['Covenant Loyalty (Chesed)', 'Grief & Honesty', 'Welcoming the Outsider', 'Quiet Providence'],
    discussionQuestions: [
      'What makes Ruth’s loyalty in vv. 16–17 so rare when she had nothing practical to gain from staying with Naomi?',
      'Notice the chapter ends with “the beginning of the barley harvest” (v. 22). How has God planted small seeds of hope during your hardest seasons?',
    ],
  },
  '1SA-17': {
    chapterId: '1SA-17',
    authorAndSetting:
      'In the Valley of Elah, Israel’s army freezes in terror before the nine-foot Philistine champion Goliath—until a young shepherd named David arrives carrying bread for his brothers and fierce confidence in the living God.',
    outline: [
      { range: 'vv. 1–11', heading: 'Forty Days of Fear', summary: 'Goliath taunts Israel morning and evening, and Saul’s army is paralyzed.' },
      { range: 'vv. 12–40', heading: 'Five Smooth Stones', summary: 'David refuses Saul’s heavy armor and steps forward with the shepherd’s sling God already proved with lion and bear.' },
      { range: 'vv. 41–58', heading: 'The Battle Is the Lord’s', summary: 'One stone brings Goliath down so all the earth may know there is a God in Israel.' },
    ],
    keyThemes: ['The Battle Is the Lord’s', 'Faith Over Armor', 'God Uses Ordinary Tools', 'Courage Rooted in Memory'],
    discussionQuestions: [
      'David remembered how God helped him with lions and bears before facing Goliath (v. 37). What past faithfulness can you remember today?',
      'Why was it important that David didn’t wear Saul’s armor (vv. 38–39)?',
    ],
  },
  '1KI-18': {
    chapterId: '1KI-18',
    authorAndSetting:
      'After three years of drought under King Ahab and Jezebel, the prophet Elijah summons 450 prophets of Baal to Mount Carmel to settle once and for all who is the true God of Israel.',
    outline: [
      { range: 'vv. 1–19', heading: 'Elijah Confronts Ahab', summary: 'Faithful Obadiah risks his life hiding prophets, and Elijah steps out to meet the king.' },
      { range: 'vv. 20–29', heading: 'The Prophets of Baal', summary: 'All day long Baal’s prophets shout and cut themselves—yet “there was no one to answer.”' },
      { range: 'vv. 30–46', heading: 'Fire From Heaven & Rain', summary: 'Elijah repairs the Lord’s altar, drenches it in water, prays simply, and God answers with fire—followed by rain.' },
    ],
    keyThemes: ['No Divided Loyalty', 'Simple Prayer vs. Spectacle', 'God Answers Fire & Rain', 'Courage Alone'],
    discussionQuestions: [
      'Elijah asks Israel: “How long will you waver between two opinions?” (v. 21). Where do we feel pulled between divided loyalties?',
      'Compare the frantic hours of Baal’s prophets with Elijah’s calm 60-second prayer (vv. 36–37). What does that teach us about prayer?',
    ],
  },
  'ISA-53': {
    chapterId: 'ISA-53',
    authorAndSetting:
      'Written by Isaiah centuries before Jesus’ earthly ministry, this fourth “Servant Song” paints an astonishingly clear portrait of a suffering Messiah who bears the grief, guilt, and healing of His people.',
    outline: [
      { range: 'vv. 1–3', heading: 'Despised & Acquainted With Grief', summary: 'The Servant comes without worldly glamour and carries our deepest sorrows.' },
      { range: 'vv. 4–6', heading: 'Pierced for Our Peace', summary: '“The punishment that brought us peace was on him, and by his wounds we are healed.”' },
      { range: 'vv. 7–12', heading: 'Silent Lamb & Risen Victor', summary: 'Led gently like a lamb, poured out for many, yet seeing light and justifying countless souls.' },
    ],
    keyThemes: ['Vicarious Suffering', 'Healing Through Wounds', 'Silence Before Accusers', 'Redeeming Love'],
    discussionQuestions: [
      'Which line in vv. 4–6 feels most personal to you right now—knowing Jesus carried your sorrows or brought your peace?',
      'How does reading Isaiah 53 deepen your gratitude when you read the Gospels’ account of the Cross?',
    ],
  },
  'DAN-3': {
    chapterId: 'DAN-3',
    authorAndSetting:
      'In exile in Babylon, King Nebuchadnezzar erects a 90-foot golden statue and commands every official to bow at the sound of music—forcing Shadrach, Meshach, and Abednego to choose between compromise and the fiery furnace.',
    outline: [
      { range: 'vv. 1–12', heading: 'The Golden Image', summary: 'Everyone bows across the plain of Dura—except three young Jewish exiles.' },
      { range: 'vv. 13–18', heading: '“Even If He Does Not”', summary: 'They declare God *can* rescue them—and even if He doesn’t, they still won’t bow to idols.' },
      { range: 'vv. 19–30', heading: 'A Fourth Figure in the Fire', summary: 'Thrown bound into the furnace, they walk unbound with a fourth figure like a son of the gods.' },
    ],
    keyThemes: ['“Even If Not” Faith', 'Courageous Nonconformity', 'God Inside the Fire', 'Unburned Integrity'],
    discussionQuestions: [
      'What makes “Even if He does not…” (v. 18) one of the bravest sentences in the whole Bible?',
      'Notice God didn’t keep them *out* of the furnace—He met them *inside* it (v. 25). When has God met you right in the middle of a trial?',
    ],
  },
  'DAN-6': {
    chapterId: 'DAN-6',
    authorAndSetting:
      'Now in his eighties under Persian King Darius, Daniel’s integrity sparks jealousy among rival officials, who trap him with a 30-day ban on praying to anyone except the king.',
    outline: [
      { range: 'vv. 1–9', heading: 'Integrity Attracts a Trap', summary: 'Rivals find zero corruption in Daniel’s work, so they target his faithful prayer life.' },
      { range: 'vv. 10–18', heading: 'Windows Open Toward Jerusalem', summary: 'Daniel calmly kneels three times a day as he had always done, and is cast into the lions’ den.' },
      { range: 'vv. 19–28', heading: 'Dawn at the Lions’ Den', summary: 'God’s angel shuts the lions’ mouths, and Darius proclaims the living God endures forever.' },
    ],
    keyThemes: ['Daily Prayer Habits', 'Quiet Integrity', 'Angel in the Den', 'God’s Enduring Kingdom'],
    discussionQuestions: [
      'Daniel didn’t start praying *because* of the crisis—he kept the rhythm he already practiced (v. 10). What daily anchor keeps your soul steady?',
      'How does integrity in ordinary work (v. 4) speak loudly about God?',
    ],
  },
  'JON-1': {
    chapterId: 'JON-1',
    authorAndSetting:
      'Commissioned to preach repentance to Assyria’s violent capital Nineveh, the prophet Jonah instead boards a ship heading the opposite direction toward Tarshish—only to discover God’s mercy pursues both runaway prophets and pagan sailors.',
    outline: [
      { range: 'vv. 1–3', heading: 'Running From Compassion', summary: 'God says “Go to Nineveh,” and Jonah buys a ticket in the opposite direction.' },
      { range: 'vv. 4–16', heading: 'Storm on the Sea', summary: 'A violent storm awakens the sailors to pray, and Jonah admits he is fleeing the Lord of sea and dry land.' },
      { range: 'v. 17', heading: 'Grace Beneath the Waves', summary: 'Even in Jonah’s rebellion, God appoints a great fish—not to destroy him, but to rescue him.' },
    ],
    keyThemes: ['Running From God’s Call', 'God’s Pursuing Mercy', 'Sailors’ Awakening', 'Rescue in the Deep'],
    discussionQuestions: [
      'Why is it tempting to run away when God asks us to love or forgive people we dislike?',
      'Notice the great fish in v. 17 is an act of *rescue*, not punishment. Where has God’s “interruption” actually protected you?',
    ],
  },
  'MAT-6': {
    chapterId: 'MAT-6',
    authorAndSetting:
      'At the heart of the Sermon on the Mount overlooking Galilee, Jesus contrasts performative religion with quiet intimacy before “your Father who sees in secret”—giving us the Lord’s Prayer and freedom from anxious hoarding.',
    outline: [
      { range: 'vv. 1–18', heading: 'Seen by Your Father in Secret', summary: 'Give, pray, and fast for God’s gaze rather than human applause—and pray “Our Father…”' },
      { range: 'vv. 19–24', heading: 'Where Your Treasure Is', summary: 'Store treasure in heaven, keep single-hearted vision, and serve God rather than money.' },
      { range: 'vv. 25–34', heading: 'Birds, Lilies & Today’s Grace', summary: 'Look at sparrows and wildflowers—seek God’s kingdom first, and let tomorrow worry about itself.' },
    ],
    keyThemes: ['Secret Integrity', 'The Lord’s Prayer', 'Treasure in Heaven', 'Freedom From Anxiety'],
    discussionQuestions: [
      'Which phrase of the Lord’s Prayer (vv. 9–13) do you need to pray slowly today?',
      'When Jesus says “Look at the birds… consider the lilies” (vv. 26, 28), what worry is He gently asking you to set down?',
    ],
  },
  'MAT-28': {
    chapterId: 'MAT-28',
    authorAndSetting:
      'From the dawn earthquake at the empty tomb in Jerusalem to a Galilean mountainside, Matthew’s Gospel closes with resurrection joy, worship (even amid lingering doubt), and the Great Commission.',
    outline: [
      { range: 'vv. 1–10', heading: '“Do Not Be Afraid—He Has Risen”', summary: 'An angel rolls back the stone, and the risen Jesus meets the women with “Greetings!”' },
      { range: 'vv. 11–15', heading: 'Truth vs. Rumor', summary: 'While guards are bribed to spread a cover story, the women carry eyewitness joy.' },
      { range: 'vv. 16–20', heading: 'The Great Commission', summary: 'With all authority in heaven and earth, Jesus sends His disciples to all nations: “I am with you always.”' },
    ],
    keyThemes: ['Resurrection Joy', 'All Authority', 'Making Disciples', '“I Am With You Always”'],
    discussionQuestions: [
      'Verse 17 says “they worshiped him, but some doubted”—and Jesus commissioned them anyway! How does that comfort you?',
      'How does “I am with you always” (v. 20) reframe the rest of your week?',
    ],
  },
  'MRK-4': {
    chapterId: 'MRK-4',
    authorAndSetting:
      'Teaching from a boat off the Sea of Galilee and then crossing the lake at dusk, Jesus reveals how God’s kingdom grows quietly like seeds—and proves His authority over a sudden, terrifying gale.',
    outline: [
      { range: 'vv. 1–20', heading: 'Four Soils of the Heart', summary: 'The Sower scatters seed generously; only receptive, persevering soil bears thirty, sixty, a hundredfold.' },
      { range: 'vv. 21–34', heading: 'Growing Seed & Mustard Seed', summary: 'God’s kingdom starts tiny and grows mysteriously while we sleep.' },
      { range: 'vv. 35–41', heading: '“Peace! Be Still!”', summary: 'Awakened in a sinking boat, Jesus calms wind and waves with a word: “Why are you so afraid?”' },
    ],
    keyThemes: ['Receptive Hearts', 'Hidden Growth', 'Authority Over Storms', 'Presence in the Boat'],
    discussionQuestions: [
      'Which of the four soils (path, rocky, thorny, good) best describes your heart’s bandwidth this month?',
      'In vv. 35–41, Jesus is *right there in the boat* during the storm. How do we confuse God’s quietness with indifference?',
    ],
  },
  'LUK-2': {
    chapterId: 'LUK-2',
    authorAndSetting:
      'Set under Caesar Augustus’s empire-wide census, Luke tells how heaven’s King arrived not in Rome’s palaces, but in a Bethlehem manger—announced first to night-shift shepherds and later recognized by Simeon and Anna in the Temple.',
    outline: [
      { range: 'vv. 1–7', heading: 'Wrapped in Cloths in a Manger', summary: 'Joseph and Mary travel to Bethlehem, where Jesus is born in humble simplicity.' },
      { range: 'vv. 8–20', heading: 'Good News to Shepherds', summary: 'Angels fill the night sky with “Glory to God in the highest,” and shepherds hurry to see.' },
      { range: 'vv. 21–52', heading: 'Simeon’s Song & Growing in Wisdom', summary: 'Elderly Simeon holds the child as “a light for revelation,” and young Jesus amazes Temple teachers.' },
    ],
    keyThemes: ['Humble Incarnation', 'Good News for the Lowly', 'Mary’s Treasured Memories', 'Light for All Nations'],
    discussionQuestions: [
      'Why do you think God sent the angel choir to ordinary night-shift shepherds first?',
      'Verse 19 says Mary “treasured up all these things and pondered them in her heart.” What quiet blessing do you want to treasure this week?',
    ],
  },
  'LUK-15': {
    chapterId: 'LUK-15',
    authorAndSetting:
      'When religious leaders grumble that Jesus welcomes tax collectors and sinners to dinner, Jesus responds with three escalating stories—a lost sheep, a lost coin, and two lost sons—to unveil the Father’s celebrating heart.',
    outline: [
      { range: 'vv. 1–7', heading: 'The Lost Sheep', summary: 'A shepherd leaves ninety-nine to carry one wandering sheep home on his shoulders.' },
      { range: 'vv. 8–10', heading: 'The Lost Coin', summary: 'A woman sweeps her house with a lamp and throws a party when one silver coin is found.' },
      { range: 'vv. 11–32', heading: 'The Prodigal Son & Elder Brother', summary: 'The Father runs to embrace the returning younger son—and gently pleads with the resentful older brother to join the feast.' },
    ],
    keyThemes: ['Heaven’s Joy Over Repentance', 'The Running Father', 'Grace for Both Brothers', 'Welcoming Table'],
    discussionQuestions: [
      'Do you relate more today to the reckless younger son or the duty-bound older brother (vv. 25–30)?',
      'What does the image of the Father *running* while his son was “still a long way off” (v. 20) reveal about God’s heart?',
    ],
  },
  'JHN-6': {
    chapterId: 'JHN-6',
    authorAndSetting:
      'Beside the Sea of Galilee near Passover, Jesus multiplies five barley loaves and two small fish for a massive crowd, walks across stormy midnight waves, and declares Himself “the Bread of Life.”',
    outline: [
      { range: 'vv. 1–15', heading: 'Five Loaves, Twelve Baskets', summary: 'A boy’s small lunch becomes more than enough in Jesus’ thankful hands.' },
      { range: 'vv. 16–24', heading: 'Walking on the Sea', summary: 'In the dark wind, Jesus steps across the waves: “It is I; do not be afraid.”' },
      { range: 'vv. 25–71', heading: 'The Bread of Life', summary: 'Jesus offers Himself—not just a free meal—as eternal nourishment, and Peter confesses: “You have the words of eternal life.”' },
    ],
    keyThemes: ['Abundance From Little', '“It Is I; Don’t Be Afraid”', 'Bread of Life', 'Words of Eternal Life'],
    discussionQuestions: [
      'Why does Jesus ask Philip where to buy bread when He already knew what He would do (vv. 5–6)?',
      'When others walk away in v. 68, Peter says, “Lord, to whom shall we go?” What keeps you anchored to Jesus?',
    ],
  },
  'JHN-14': {
    chapterId: 'JHN-14',
    authorAndSetting:
      'In the Upper Room on the night before the Cross, sensing His disciples’ panic at His coming departure, Jesus speaks tender reassurance—promising a prepared home, the Helper (Holy Spirit), and His own peace.',
    outline: [
      { range: 'vv. 1–14', heading: '“Do Not Let Your Hearts Be Troubled”', summary: 'Jesus is preparing a place for us—and is Himself “the way and the truth and the life.”' },
      { range: 'vv. 15–26', heading: 'The Promised Spirit (Paraclete)', summary: 'Jesus will not leave His friends as orphans; the Spirit will dwell within and remind them of His words.' },
      { range: 'vv. 27–31', heading: 'My Peace I Give You', summary: 'Not the fragile peace the world sells, but Christ’s steady peace in the face of trouble.' },
    ],
    keyThemes: ['Untroubled Hearts', 'The Way, Truth & Life', 'Indwelling Spirit', 'Christ’s Gift of Peace'],
    discussionQuestions: [
      'How is the peace Jesus gives (v. 27) different from simply having zero problems in life?',
      'What does it mean to you that Jesus promised not to leave His followers as “orphans” (v. 18)?',
    ],
  },
  'ACT-2': {
    chapterId: 'ACT-2',
    authorAndSetting:
      'Fifty days after Passover during the Jewish harvest festival of Pentecost in Jerusalem, 120 praying believers receive the promised Holy Spirit—launching a multi-lingual, generous, Spirit-empowered church.',
    outline: [
      { range: 'vv. 1–13', heading: 'Rushing Wind & Tongues of Fire', summary: 'The Spirit fills the house, and Galileans declare God’s wonders in every visitor’s native tongue.' },
      { range: 'vv. 14–41', heading: 'Peter’s Bold Sermon', summary: 'Quoting Joel and Psalms, Peter proclaims the risen Jesus, and 3,000 people are baptized.' },
      { range: 'vv. 42–47', heading: 'A Generous, Joyful Community', summary: 'Believers devote themselves to Scripture, fellowship, breaking bread, and sharing with anyone in need.' },
    ],
    keyThemes: ['Pentecost Power', 'Every Language Heard', 'Bold Witness', 'Shared-Table Community'],
    discussionQuestions: [
      'Notice the Spirit empowered people to speak so *others* could understand in their own language (vv. 6–11). How can our faith be more understandable and welcoming to neighbors?',
      'Which rhythm of the early church in v. 42 (teaching, fellowship, breaking bread, prayer) do you crave more of?',
    ],
  },
  'ACT-16': {
    chapterId: 'ACT-16',
    authorAndSetting:
      'Crossing into Europe for the first time in Philippi, Paul and Silas meet businesswoman Lydia by a riverside prayer spot—and soon end up bruised and shackled in an inner prison cell, singing hymns at midnight.',
    outline: [
      { range: 'vv. 1–15', heading: 'Macedonian Call & Lydia’s Open Heart', summary: 'The Lord opens Lydia’s heart by the river, and her home becomes Philippi’s first church.' },
      { range: 'vv. 16–24', heading: 'Beaten & Shackled', summary: 'Delivering an exploited servant girl provokes a riot, landing Paul and Silas in maximum-security stocks.' },
      { range: 'vv. 25–40', heading: 'Midnight Songs & A Jailer Saved', summary: 'At midnight they pray and sing; an earthquake opens every door, yet Paul stays to save the jailer’s life and family.' },
    ],
    keyThemes: ['Open Doors & Open Hearts', 'Midnight Praise', 'Integrity When Free', 'Whole-Household Grace'],
    discussionQuestions: [
      'Why do you think “the other prisoners were listening” (v. 25) to Paul and Silas singing in the dark?',
      'Even after the earthquake broke their chains, Paul stayed so the jailer wouldn’t lose his life (v. 28). How does love outshine mere escape?',
    ],
  },
  '1CO-13': {
    chapterId: '1CO-13',
    authorAndSetting:
      'Writing to a gifted but divided church in Corinth that prized flashy spiritual gifts, Paul places this poetic “Hymn to Love (Agape)” right in the middle of his teaching—proving love is the measure of everything.',
    outline: [
      { range: 'vv. 1–3', heading: 'Nothing Without Love', summary: 'Eloquent tongues, prophecy, and sacrifice ring hollow like a clanging gong without agape love.' },
      { range: 'vv. 4–7', heading: 'Portrait of Agape', summary: 'Love is patient, kind, humble, forgiving, truthful—never boasting, keeping score, or giving up.' },
      { range: 'vv. 8–13', heading: 'Love Never Ends', summary: 'Gifts are temporary scaffolding; faith, hope, and love remain—and the greatest is love.' },
    ],
    keyThemes: ['Agape Self-Giving Love', 'Patience & Kindness', 'No Scorekeeping', 'Eternal Permanence'],
    discussionQuestions: [
      'Read vv. 4–7 slowly and replace the word “love” with your own name. Which line challenges you most gently today?',
      'Why does Paul say love is even greater than faith and hope (v. 13)?',
    ],
  },
  'EPH-6': {
    chapterId: 'EPH-6',
    authorAndSetting:
      'Closing his letter from prison, Paul transforms everyday Roman soldier gear into a vivid picture of spiritual resilience—reminding believers our real struggle isn’t against people, and our strength is God’s own armor.',
    outline: [
      { range: 'vv. 1–9', heading: 'Christlike Homes & Workplaces', summary: 'Mutual respect between children, parents, workers, and leaders under one Master in heaven.' },
      { range: 'vv. 10–17', heading: 'The Whole Armor of God', summary: 'Belt of truth, breastplate of righteousness, shoes of peace, shield of faith, helmet of salvation, sword of the Spirit.' },
      { range: 'vv. 18–24', heading: 'Alert in All Prayer', summary: 'Pray at all times in the Spirit—and ask for bold words to share the gospel.' },
    ],
    keyThemes: ['Stand Firm in God’s Strength', 'Truth & Peace', 'Shield of Faith', 'Unceasing Prayer'],
    discussionQuestions: [
      'Notice the “shoes” are fitted with the *readiness of the gospel of peace* (v. 15). How do you carry peace into tense rooms?',
      'Which piece of armor (truth, righteousness, peace, faith, salvation, God’s Word) feels most needed in your week?',
    ],
  },
  'HEB-11': {
    chapterId: 'HEB-11',
    authorAndSetting:
      'Written to tired Jewish believers tempted to drift back under pressure, Hebrews 11 walks through Israel’s “Hall of Faith”—from Abel and Noah to Abraham, Moses, and Rahab—showing faith is steady trust in God’s unseen promise.',
    outline: [
      { range: 'vv. 1–7', heading: 'What Faith Is', summary: 'Conviction of things unseen; Abel, Enoch, and Noah trusted God before seeing a drop of rain.' },
      { range: 'vv. 8–22', heading: 'Pilgrims Seeking a Better Country', summary: 'Abraham and Sarah lived in tents, looking forward to a city whose architect is God.' },
      { range: 'vv. 23–40', heading: 'Courageous Endurance', summary: 'From Moses and Rahab to unnamed sufferers, the world was not worthy of them—and we finish the race together.' },
    ],
    keyThemes: ['Confidence in the Unseen', 'Pilgrim Perspective', 'Imperfect Heroes', 'Shared Finish Line'],
    discussionQuestions: [
      'Which flawed person in Hebrews 11 gives you the most encouragement that God honors real, imperfect faith?',
      'What does it look like to live as a “pilgrim” (vv. 13–16) with hope anchored beyond today’s headlines?',
    ],
  },
  'REV-21': {
    chapterId: 'REV-21',
    authorAndSetting:
      'Exiled on the rocky island of Patmos, the apostle John receives a culminating vision of the New Heaven and New Earth—not an escape to clouds, but God’s radiant city coming down to heal creation forever.',
    outline: [
      { range: 'vv. 1–8', heading: 'Every Tear Wiped Away', summary: '“Look! God’s dwelling place is now among the people”—no more death, mourning, crying, or pain.' },
      { range: 'vv. 9–21', heading: 'The Radiant New Jerusalem', summary: 'Twelve foundations and twelve open gates—a cube-shaped Holy of Holies large enough for the nations.' },
      { range: 'vv. 22–27', heading: 'No Temple, No Night', summary: 'The Lord God and the Lamb are its light; its gates never shut, and nothing broken remains.' },
    ],
    keyThemes: ['“I Am Making Everything New”', 'God Dwelling With Us', 'No More Tears', 'Gates Never Shut'],
    discussionQuestions: [
      'Notice in v. 3 that heaven isn’t us leaving earth—it’s *God’s home coming to dwell with humanity*. How does that change how you view creation and daily life?',
      'What part of v. 4 (“no more death or mourning or crying or pain”) brings your heart the deepest hope today?',
    ],
  },
  'PSA-1': {
    chapterId: 'PSA-1',
    authorAndSetting:
      'Placed deliberately as the doorway to the entire Book of Psalms, Psalm 1 contrasts two paths—the rooted, flourishing life nourished by God’s Word vs. weightless chaff blown away by the wind.',
    outline: [
      { range: 'vv. 1–2', heading: 'Delighting in God’s Word', summary: 'Blessedness starts not with perfection, but with refusing cynical drift and delighting day and night in God’s instruction.' },
      { range: 'v. 3', heading: 'Planted by Living Streams', summary: 'Like a tree fed by irrigation channels, a rooted soul bears fruit in season and stays green even in drought.' },
      { range: 'vv. 4–6', heading: 'Two Destinies', summary: 'Rootless evil blows away like chaff, while the Lord intimately watches over the way of the righteous.' },
    ],
    keyThemes: ['Rooted Tree vs. Chaff', 'Meditating Day & Night', 'Quiet Fruitfulness', 'God Knows Your Way'],
    discussionQuestions: [
      'Notice v. 2 says “delights in the law of the Lord”—not merely obeys out of duty. What helps Scripture feel like nourishment rather than homework?',
      'Where in your life right now do you feel “planted by streams of water” vs. scattered like chaff?',
    ],
  },
  'PSA-139': {
    chapterId: 'PSA-139',
    authorAndSetting:
      'David prays a deeply personal psalm of wonder—celebrating that God’s loving gaze knows every thought, reaches every dark corner, and lovingly wove us together before we were born.',
    outline: [
      { range: 'vv. 1–6', heading: 'Completely Known', summary: 'God knows when we sit and rise, our thoughts from afar, and hems us in with His gentle hand.' },
      { range: 'vv. 7–12', heading: 'Nowhere Outside His Presence', summary: 'From highest heaven to deepest night, even darkness is as bright as day to God.' },
      { range: 'vv. 13–24', heading: 'Fearfully & Wonderfully Made', summary: 'Woven in the womb with care; David closes by inviting God to search his heart and lead him home.' },
    ],
    keyThemes: ['Intimately Known & Loved', 'No Dark Place Hidden', 'Fearfully & Wonderfully Made', 'Search My Heart'],
    discussionQuestions: [
      'Does being completely known by God (vv. 1–4) make you feel exposed or deeply safe—and why?',
      'Try praying vv. 23–24 (“Search me, God…”) honestly about one anxious thought today.',
    ],
  },
  'PRO-3': {
    chapterId: 'PRO-3',
    authorAndSetting:
      'A father’s warm counsel in Proverbs invites the reader to trust God’s wisdom above self-reliance—promising straight paths, peaceful sleep, and humble strength.',
    outline: [
      { range: 'vv. 1–12', heading: 'Trust With All Your Heart', summary: 'Lean not on your own understanding; honor God with your best, and receive His loving correction.' },
      { range: 'vv. 13–26', heading: 'Wisdom: A Tree of Life', summary: 'Wisdom is worth more than silver or rubies—bringing peace, pleasant paths, and unafraid rest.' },
      { range: 'vv. 27–35', heading: 'Generous Neighborly Love', summary: 'Do not withhold good when it is in your power to act; God gives grace to the humble.' },
    ],
    keyThemes: ['Wholehearted Trust', 'Straightened Paths', 'Tree of Life', 'Grace to the Humble'],
    discussionQuestions: [
      'Where are you tempted to “lean on your own understanding” (v. 5) instead of acknowledging God first?',
      'Who is one neighbor you can do good for today rather than saying “come back tomorrow” (vv. 27–28)?',
    ],
  },
  'ISA-40': {
    chapterId: 'ISA-40',
    authorAndSetting:
      'After chapters of sober warning, Isaiah 40 opens the second half of the book with tender comfort for weary exiles in Babylon—announcing that the Creator who measures oceans in His palm also renews tired hearts.',
    outline: [
      { range: 'vv. 1–11', heading: 'Comfort & Gentle Shepherd', summary: 'Prepare a highway in the desert; the Sovereign Lord comes carrying lambs close to His heart.' },
      { range: 'vv. 12–26', heading: 'Incomparable Creator', summary: 'Nations are a drop in a bucket, yet God calls every single star by name.' },
      { range: 'vv. 27–31', heading: 'Soaring on Eagles’ Wings', summary: 'The Creator never grows weary—and those who hope in the Lord renew their strength.' },
    ],
    keyThemes: ['Comfort My People', 'Gentle Shepherd', 'He Calls Stars by Name', 'Renewed Strength'],
    discussionQuestions: [
      'How does holding together God’s vastness (vv. 12–26) and His tenderness carrying lambs (v. 11) steady your faith?',
      'What does “hoping/waiting on the Lord” (v. 31) look like in a season where you feel exhausted?',
    ],
  },
  'MAT-7': {
    chapterId: 'MAT-7',
    authorAndSetting:
      'Closing the Sermon on the Mount, Jesus moves from humble self-examination and persistent prayer to a final invitation: don’t just admire His words—build your life on them like bedrock.',
    outline: [
      { range: 'vv. 1–12', heading: 'Merciful Eyes & Ask, Seek, Knock', summary: 'Check the plank in your own eye before judging, ask your good Father boldly, and live the Golden Rule.' },
      { range: 'vv. 13–23', heading: 'Narrow Gate & Good Fruit', summary: 'True discipleship is known by quiet Christlike fruit, not noisy slogans.' },
      { range: 'vv. 24–29', heading: 'House Built on the Rock', summary: 'Storms hit both builders—only the house anchored in practicing Jesus’ words stands firm.' },
    ],
    keyThemes: ['Ask, Seek, Knock', 'The Golden Rule', 'Known by Fruit', 'Built on the Rock'],
    discussionQuestions: [
      'Why does Jesus pair “do not judge” (v. 1) with “ask, seek, knock” (v. 7)? How do both require humility?',
      'What is one teaching of Jesus you want to *put into practice* (v. 24) this week, not just agree with?',
    ],
  },
  'JHN-15': {
    chapterId: 'JHN-15',
    authorAndSetting:
      'Walking with His disciples toward Gethsemane after the Last Supper, Jesus gives the intimate image of the Vine and Branches—revealing that fruitfulness flows from remaining connected to His love.',
    outline: [
      { range: 'vv. 1–8', heading: 'Abide in the True Vine', summary: 'Apart from Jesus we can do nothing; remaining in Him brings lasting fruit and answered prayer.' },
      { range: 'vv. 9–17', heading: 'Friends Who Love Like Jesus', summary: '“I have called you friends”—Jesus shares His joy and asks us to love one another as He loved us.' },
      { range: 'vv. 18–27', heading: 'Faithful Witness', summary: 'Even when misunderstood by the world, the Spirit of truth testifies alongside us.' },
    ],
    keyThemes: ['Abiding in Christ', 'Complete Joy', 'Called Friends', 'Bearing Lasting Fruit'],
    discussionQuestions: [
      'What is the difference between striving to produce fruit on your own vs. “abiding” (vv. 4–5) in Jesus’ love?',
      'Jesus says He shared this so “my joy may be in you and your joy may be complete” (v. 11). Where do you sense His joy right now?',
    ],
  },
  'ROM-12': {
    chapterId: 'ROM-12',
    authorAndSetting:
      'After eleven chapters unfolding God’s sweeping mercy in the gospel, Paul turns to everyday life: “Therefore, in view of God’s mercy…”—showing what worship looks like in Monday morning relationships.',
    outline: [
      { range: 'vv. 1–2', heading: 'Living Sacrifices & Renewed Minds', summary: 'Offer your ordinary body and daily habits to God rather than squeezing into the world’s mold.' },
      { range: 'vv. 3–8', heading: 'One Body, Many Gifts', summary: 'Serve humbly with the grace God gave you—teaching, encouraging, giving, leading, or showing mercy.' },
      { range: 'vv. 9–21', heading: 'Sincere Love & Overcoming Evil', summary: 'Love sincerely, bless those who hurt you, weep with those who weep, and overcome evil with good.' },
    ],
    keyThemes: ['Everyday Worship', 'Renewed Mind', 'One Body Many Gifts', 'Overcome Evil With Good'],
    discussionQuestions: [
      'Which practical command in vv. 9–21 feels most needed in your family, workplace, or church right now?',
      'How does remembering “God’s mercy” (v. 1) keep service from turning into burnout?',
    ],
  },
  'GAL-5': {
    chapterId: 'GAL-5',
    authorAndSetting:
      'Writing urgently to Galatian churches tempted to trade gospel grace for rule-keeping, Paul champions true Christian freedom—freedom empowered by the Spirit to love rather than indulge selfishness.',
    outline: [
      { range: 'vv. 1–15', heading: 'Freedom That Serves in Love', summary: 'Christ set us free; faith expresses itself through love, fulfilling the whole law in “love your neighbor.”' },
      { range: 'vv. 16–21', heading: 'Walking by the Spirit', summary: 'Living by the Spirit keeps us from destructive self-centeredness and rivalry.' },
      { range: 'vv. 22–26', heading: 'The Fruit of the Spirit', summary: 'Love, joy, peace, patience, kindness, goodness, faithfulness, gentleness, and self-control.' },
    ],
    keyThemes: ['Freedom in Christ', 'Faith Working Through Love', 'Fruit of the Spirit', 'Keep in Step With the Spirit'],
    discussionQuestions: [
      'Notice “fruit” (v. 22) is singular—grown organically over time, not forced overnight. Which aspect of the Spirit’s fruit is God growing in you lately?',
      'How do we keep freedom in Christ from becoming either legalism or selfishness?',
    ],
  },
  'PHP-2': {
    chapterId: 'PHP-2',
    authorAndSetting:
      'From prison, Paul calls the Philippian church to humble unity—and grounds it in one of the earliest Christian hymns celebrating Jesus emptying Himself to take the form of a servant.',
    outline: [
      { range: 'vv. 1–4', heading: 'Same Mind, Humble Love', summary: 'Value others above yourselves and look not only to your own interests.' },
      { range: 'vv. 5–11', heading: 'The Christ Hymn (Kenosis)', summary: 'Though in very nature God, Jesus humbled Himself to death on a cross—and God exalted His name above every name.' },
      { range: 'vv. 12–30', heading: 'Shining Like Stars', summary: 'Live without grumbling, shining like stars in a dark world alongside servants like Timothy and Epaphroditus.' },
    ],
    keyThemes: ['Mind of Christ', 'Humble Service', 'Name Above Every Name', 'Shining Like Stars'],
    discussionQuestions: [
      'Where in your relationships could adopting “the same mindset as Christ Jesus” (v. 5) defuse tension this week?',
      'Paul links “do everything without grumbling” (v. 14) with “shining like stars” (v. 15). Why is gratitude such a bright witness?',
    ],
  },
  'COL-3': {
    chapterId: 'COL-3',
    authorAndSetting:
      'Writing to believers in Colossae, Paul urges them to set their hearts on things above—and then translates heavenly identity into clothing yourself with compassion, forgiveness, and grateful song.',
    outline: [
      { range: 'vv. 1–11', heading: 'Set Hearts Above & Shed Old Habits', summary: 'Your life is hidden with Christ in God; lay aside anger, malice, and dishonesty.' },
      { range: 'vv. 12–17', heading: 'Clothed in Compassion & Peace', summary: 'Put on kindness, humility, patience, forgiveness—tied together with love, peace, and thankful singing.' },
      { range: 'vv. 18–25', heading: 'Working Heartily for the Lord', summary: 'Whatever you do, work at it with all your heart as working for Christ.' },
    ],
    keyThemes: ['Hidden With Christ', 'Clothed in Compassion', 'Let Christ’s Peace Rule', 'Do All in Jesus’ Name'],
    discussionQuestions: [
      'What does it feel like to “forgive as the Lord forgave you” (v. 13) when a hurt still stings?',
      'How would your daily tasks change if you did them “as working for the Lord” (v. 23)?',
    ],
  },
  'JAS-1': {
    chapterId: 'JAS-1',
    authorAndSetting:
      'Written by James, the brother of Jesus, to scattered Jewish-Christian communities facing trials, this practical chapter opens with wisdom for tough seasons and a call to be “doers of the word.”',
    outline: [
      { range: 'vv. 1–11', heading: 'Joy & Wisdom in Trials', summary: 'Testing produces perseverance; if anyone lacks wisdom, ask God, who gives generously without finding fault.' },
      { range: 'vv. 12–18', heading: 'Every Good Gift From Above', summary: 'God never tempts anyone with evil—every good and perfect gift comes from the unchanging Father of lights.' },
      { range: 'vv. 19–27', heading: 'Quick to Listen, Doers of the Word', summary: 'Slow to speak and become angry; true religion cares for orphans and widows and lives out what it hears.' },
    ],
    keyThemes: ['Generous Wisdom', 'Father of Lights', 'Quick to Listen', 'Doers of the Word'],
    discussionQuestions: [
      'God gives wisdom “generously to all without finding fault” (v. 5). What decision do you need to ask Him about today?',
      'Which part of v. 19—“quick to listen, slow to speak, slow to become angry”—is hardest for you in tense conversations?',
    ],
  },
  '1JN-4': {
    chapterId: '1JN-4',
    authorAndSetting:
      'Near the end of his life, the apostle John writes to reassure believers of their belonging to God—anchoring everything in one unforgettable truth: “God is love.”',
    outline: [
      { range: 'vv. 1–6', heading: 'Testing the Spirits', summary: 'Recognize God’s Spirit by the confession of Jesus come in the flesh: “The one who is in you is greater.”' },
      { range: 'vv. 7–16', heading: 'God Is Love', summary: 'Love isn’t us first loving God, but God sending His Son—so if God loved us, we ought to love one another.' },
      { range: 'vv. 17–21', heading: 'Perfect Love Drives Out Fear', summary: 'We love because He first loved us; genuine love for God always overflows into loving our neighbor.' },
    ],
    keyThemes: ['God Is Love', 'He First Loved Us', 'Perfect Love Casts Out Fear', 'Loving Visible Neighbors'],
    discussionQuestions: [
      'Where in your life is fear whispering, and how does knowing “perfect love drives out fear” (v. 18) speak to it?',
      'What does it mean to you that “we love because He first loved us” (v. 19)?',
    ],
  },
};

function getChapterKey(chapter: ChapterData): string {
  return `${chapter.bookId}-${chapter.chapterNumber}`;
}

function buildFallbackBookNotes(bookId: string, label: string) {
  const bookMeta = SEED_BOOKS.find((b) => b.id === bookId);
  const eraText = bookMeta?.era ? `Era: ${bookMeta.era}.` : '';
  const genreText = bookMeta?.genreLabel ? `Genre: ${bookMeta.genreLabel}.` : '';
  const isNt = bookMeta?.testament === 'NT';

  const historicalReliability = isNt
    ? `${label} stands within the 1st-century Greco-Roman and Jewish world, backed by early New Testament manuscripts, geographic markers, and corroborating Roman/Jewish historical details.`
    : `${label} reflects real ancient Near Eastern customs, covenant treaties, geography, and Israelite history preserved carefully across the Dead Sea Scrolls and Masoretic textual tradition.`;

  const gospelConnection = isNt
    ? `Points directly to the person, finished work, or church-building Spirit of Jesus Christ.`
    : `Foreshadows God’s redeeming promise fulfilled in Jesus—the faithful King, Lamb, and Savior of the covenant.`;

  return {
    bookMeta,
    eraText,
    genreText,
    historicalReliability,
    gospelConnection,
  };
}

export function getChapterDeepDive(chapter: ChapterData): ChapterDeepDive {
  const chapterKey = getChapterKey(chapter);
  const curated = CURATED_CHAPTER_DEEP_DIVES[chapterKey];
  const fallbackNotes = buildFallbackBookNotes(chapter.bookId, `${chapter.bookName} ${chapter.chapterNumber}`);
  if (curated) {
    return {
      ...curated,
      historicalReliability: curated.historicalReliability || fallbackNotes.historicalReliability,
      gospelConnection: curated.gospelConnection || fallbackNotes.gospelConnection,
    };
  }

  const { bookMeta, eraText, genreText, historicalReliability, gospelConnection } = fallbackNotes;
  const totalVerses = chapter.verses.length;
  const mid = Math.max(1, Math.floor(totalVerses / 2));

  return {
    chapterId: chapterKey,
    authorAndSetting: [
      bookMeta?.bigPictureText ||
        `${chapter.bookName} ${chapter.chapterNumber} unfolds part of Scripture’s unified story of God’s faithfulness and human response.`,
      eraText,
      genreText,
    ]
      .filter(Boolean)
      .join(' '),
    historicalReliability,
    gospelConnection,
    outline: [
      {
        range: `vv. 1–${mid}`,
        heading: 'Opening Scene & Context',
        summary: chapter.subtitle || `Sets the stage for ${chapter.bookName} ${chapter.chapterNumber}.`,
      },
      {
        range: `vv. ${Math.min(totalVerses, mid + 1)}–${totalVerses}`,
        heading: 'Resolution & Takeaway',
        summary:
          chapter.bigPictureText ||
          `Brings forward the central promise and practical lesson of ${chapter.bookName} ${chapter.chapterNumber}.`,
      },
    ],
    keyThemes: bookMeta?.keyThemes?.length
      ? bookMeta.keyThemes.slice(0, 4)
      : [chapter.bookName, 'God’s Faithfulness', 'Practical Wisdom'],
    discussionQuestions: [
      `What stands out most to you about God’s character or human trust in ${chapter.bookName} ${chapter.chapterNumber}?`,
      `What is one practical way you can carry a truth from this chapter into your conversations or prayers this week?`,
    ],
  };
}

export function getStoryDeepDive(story: BibleStory): ChapterDeepDive {
  const bookId = story.primaryChapterId.split('-')[0] || 'GEN';
  const notes = buildFallbackBookNotes(bookId, story.scriptureRange);
  const curated = CURATED_CHAPTER_DEEP_DIVES[story.primaryChapterId];

  const outline: ChapterOutlineStep[] = story.beats.map((beat) => ({
    range: beat.scriptureRefs[0]?.label || `Scene ${beat.beatNumber}`,
    heading: beat.title,
    summary: beat.narrative,
  }));

  const lessonsAsQuestions = story.lessonsLearned.map(
    (lesson) => `${lesson.title}: ${lesson.description}`
  );

  return {
    chapterId: story.primaryChapterId,
    authorAndSetting: [
      story.summary,
      curated?.authorAndSetting || notes.bookMeta?.bigPictureText,
      notes.eraText,
    ]
      .filter(Boolean)
      .join(' '),
    historicalReliability: curated?.historicalReliability || notes.historicalReliability,
    gospelConnection: curated?.gospelConnection || notes.gospelConnection,
    outline: outline.length > 0 ? outline : curated?.outline || [],
    keyThemes: [
      story.category,
      ...(story.sections?.slice(0, 2) || []),
      ...(notes.bookMeta?.keyThemes?.slice(0, 2) || []),
    ].filter((v, idx, arr) => Boolean(v) && arr.indexOf(v) === idx),
    discussionQuestions: [story.reflectionPrompt, ...lessonsAsQuestions].slice(0, 4),
  };
}

export function getChapterWordStudies(chapter: ChapterData): EntityCard[] {
  const chapterKey = getChapterKey(chapter);
  const seen = new Set<string>();
  const matched: EntityCard[] = [];
  const isNt =
    SEED_BOOKS.find((b) => b.id === chapter.bookId)?.testament === 'NT';

  // Priority 1: Featured word for this book/chapter
  const featured = getWordStudyForChapter(chapterKey, isNt);
  if (featured.entityId && SEED_ENTITIES[featured.entityId]) {
    seen.add(featured.entityId);
    matched.push(SEED_ENTITIES[featured.entityId]);
  }

  // Priority 2: Terms & entities actually linked in the chapter's verses
  for (const v of chapter.verses) {
    const segments = enrichVerseLinks(v.text, v.linkedEntities, chapter.bookId);
    for (const seg of segments) {
      if (!seg.entityId || seen.has(seg.entityId)) continue;
      const entity = SEED_ENTITIES[seg.entityId];
      if (!entity) continue;
      // Prefer original-language terms first, then people/places
      if (entity.type === 'term' || entity.originalLanguageTerm) {
        seen.add(seg.entityId);
        matched.push(entity);
      }
      if (matched.length >= 6) return matched;
    }
  }

  // Fill up to 6 with any remaining entities in the chapter
  if (matched.length < 6) {
    for (const v of chapter.verses) {
      const segments = enrichVerseLinks(v.text, v.linkedEntities, chapter.bookId);
      for (const seg of segments) {
        if (!seg.entityId || seen.has(seg.entityId)) continue;
        const entity = SEED_ENTITIES[seg.entityId];
        if (!entity) continue;
        seen.add(seg.entityId);
        matched.push(entity);
        if (matched.length >= 6) return matched;
      }
    }
  }

  // Priority 4: Book- & testament-matched original-language terms so Words tab is never empty
  if (matched.length < 3) {
    const bookTitle = SEED_BOOKS.find((b) => b.id === chapter.bookId)?.title || chapter.bookName;
    const bookLower = bookTitle.toLowerCase();
    const langPrefix = isNt ? 'G' : 'H';
    const langLabel = isNt ? 'greek' : 'hebrew';
    const allEntities = Object.values(SEED_ENTITIES);

    const bookTermsFirst = allEntities.filter(
      (e) =>
        !seen.has(e.id) &&
        (e.type === 'term' || Boolean(e.originalLanguageTerm)) &&
        e.relatedVerseRefs?.some((ref) => ref.toLowerCase().startsWith(`${bookLower} `))
    );
    for (const entity of bookTermsFirst) {
      seen.add(entity.id);
      matched.push(entity);
      if (matched.length >= 4) return matched;
    }

    const testamentTerms = allEntities.filter(
      (e) =>
        !seen.has(e.id) &&
        (e.type === 'term' || Boolean(e.originalLanguageTerm)) &&
        (e.strongsNumber?.startsWith(langPrefix) ||
          e.originalLanguageTerm?.toLowerCase().includes(langLabel))
    );
    for (const entity of testamentTerms) {
      seen.add(entity.id);
      matched.push(entity);
      if (matched.length >= 4) return matched;
    }
  }

  return matched;
}
