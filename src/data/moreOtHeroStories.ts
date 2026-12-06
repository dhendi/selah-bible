import type { BibleStory } from '../types/bible';

/**
 * Batch 2: 6 6-beat Old Testament Hero & Classic stories.
 */
export const MORE_OT_HERO_STORIES: BibleStory[] = [
  {
    id: 'story-tower-babel',
    slug: 'the-tower-of-babel',
    title: 'The Tower of Babel',
    subtitle: 'God’s Purpose Over Human Pride',
    testament: 'OT',
    category: 'Old Testament Classics',
    primarySection: 'Stories for Kids',
    sections: ['Stories for Kids', 'Courage & Faith'],
    scriptureRange: 'Genesis 11:1–9',
    readingTimeMinutes: 4,
    coverImageUrl: '/images/stories/tower-babel-1.webp',
    primaryChapterId: 'GEN-11',
    summary:
      'Instead of filling the whole earth as God commanded, the people of Shinar decide to build a sky-scraping brick tower to make a name for themselves—until God gently scatters them in new languages across the world.',
    beats: [
      {
        id: 'bab-1',
        beatNumber: 1,
        title: 'One Language on the Plain of Shinar',
        narrative:
          'Long after Noah’s ark, everyone on earth spoke one single language. Traveling eastward, families settled together on a wide, flat plain in the land of Shinar.',
        imageUrl: '/images/stories/tower-babel-1.webp',
        imageAlt: 'Early travelers and families settling on a vast sunlit river plain in Shinar with tents and brick kilns',
        scriptureRefs: [{ label: 'Genesis 11:1–2', chapterId: 'GEN-11', verseNumber: 2 }],
      },
      {
        id: 'bab-2',
        beatNumber: 2,
        title: '“Let Us Make a Name for Ourselves”',
        narrative:
          'Instead of spreading out to fill God’s wide earth, the people said: “Come, let us build a city with a tower that reaches to the heavens, so we may make a name for ourselves and not be scattered!”',
        imageUrl: '/images/stories/tower-babel-2.webp',
        imageAlt: 'Builders stacking baked mud bricks and tar mortar around a massive rising circular tower base',
        scriptureRefs: [{ label: 'Genesis 11:3–4', chapterId: 'GEN-11', verseNumber: 4 }],
      },
      {
        id: 'bab-3',
        beatNumber: 3,
        title: 'Climbing Higher in Pride',
        narrative:
          'Day after day the brick tower spiraled higher into the clouds—built not to honor God, but to prove humans didn’t need Him.',
        imageUrl: '/images/stories/tower-babel-3.webp',
        imageAlt: 'A towering spiraled mud-brick ziggurat rising high toward sunlit clouds with tiny workers along ramps',
        scriptureRefs: [{ label: 'Genesis 11:4', chapterId: 'GEN-11', verseNumber: 4 }],
      },
      {
        id: 'bab-4',
        beatNumber: 4,
        title: 'The Lord Comes Down to See',
        narrative:
          'Even the tallest human tower looked tiny from heaven! The Lord came down to see the city and realized prideful unity without God would only lead them into deeper harm.',
        imageUrl: '/images/stories/tower-babel-4.webp',
        imageAlt: 'Soft golden heavenly clouds drifting gently around the top of the unfinished brick tower',
        scriptureRefs: [{ label: 'Genesis 11:5–6', chapterId: 'GEN-11', verseNumber: 5 }],
      },
      {
        id: 'bab-5',
        beatNumber: 5,
        title: 'A Sudden Confusion of Languages',
        narrative:
          'Suddenly, one worker asked for bricks and his partner heard strange unfamiliar words! Voices rippled across the ramps in dozens of brand-new languages. Nobody could understand each other, so the building stopped.',
        imageUrl: '/images/stories/tower-babel-5.webp',
        imageAlt: 'Puzzled builders gesturing kindly and confusedly on stone scaffolding as they hear different languages',
        scriptureRefs: [{ label: 'Genesis 11:7–8', chapterId: 'GEN-11', verseNumber: 7 }],
      },
      {
        id: 'bab-6',
        beatNumber: 6,
        title: 'Filling the Earth at Last',
        narrative:
          'Named Babel (“confusion”), the tower stood unfinished as families spread out across mountains, valleys, and coastlines—and centuries later at Pentecost, God’s Spirit united every language again in Jesus.',
        imageUrl: '/images/stories/tower-babel-6.webp',
        imageAlt: 'Families journeying peacefully outward across green hills, rivers, and sunlit valleys toward distant horizons',
        scriptureRefs: [{ label: 'Genesis 11:8–9; Acts 2:6', chapterId: 'GEN-11', verseNumber: 9 }],
      },
    ],
    lessonsLearned: [
      {
        title: 'True greatness comes from honoring God, not chasing our own name',
        description:
          'When we build life around pride instead of God, it eventually stalls.',
        anchorRef: { label: 'Genesis 11:4, 8', chapterId: 'GEN-11', verseNumber: 4 },
      },
      {
        title: 'God’s Spirit later reversed Babel at Pentecost',
        description:
          'In Jesus, people of every language and nation are welcomed into one family.',
        anchorRef: { label: 'Genesis 11:7; Acts 2:6–11', chapterId: 'GEN-11', verseNumber: 9 },
      },
    ],
    reflectionPrompt:
      'Are you building anything right now just to “make a name for yourself,” or to honor God and bless others?',
  },
  {
    id: 'story-samson-strength',
    slug: 'samson-strength-in-weakness',
    title: 'Samson: Strength & Second Chance',
    subtitle: 'Remembered by God in His Darkest Hour',
    testament: 'OT',
    category: 'Old Testament Classics',
    primarySection: 'Courage & Faith',
    sections: ['Courage & Faith', 'Perseverance & Trials'],
    scriptureRange: 'Judges 13:1–5; 16:15–30',
    readingTimeMinutes: 5,
    coverImageUrl: '/images/stories/samson-1.webp',
    primaryChapterId: 'JDG-16',
    summary:
      'Set apart before birth with extraordinary strength from God’s Spirit, Samson wastes his gift through pride and compromise—until, blind and chained in a dark prison, he prays humbly and God restores his strength one final time.',
    beats: [
      {
        id: 'samn-1',
        beatNumber: 1,
        title: 'Promised Before Birth',
        narrative:
          'An angel appeared to Manoah and his wife with joyful news: their son Samson would be dedicated to God from birth as a Nazirite—never cutting his hair—and would begin rescuing Israel.',
        imageUrl: '/images/stories/samson-1.webp',
        imageAlt: 'An angel standing in warm golden light before Manoah and his wife beside a peaceful sunlit field',
        scriptureRefs: [{ label: 'Judges 13:2–5', chapterId: 'JDG-13', verseNumber: 5 }],
      },
      {
        id: 'samn-2',
        beatNumber: 2,
        title: 'Mighty Strength When the Spirit Came',
        narrative:
          'As Samson grew, the Spirit of the Lord gave him astonishing strength—bare-handedly defeating a roaring lion and breaking free from thick ropes.',
        imageUrl: '/images/stories/samson-2.webp',
        imageAlt: 'Strong long-haired Samson standing bravely on rocky hills in golden sunlight as ropes snap off his arms',
        scriptureRefs: [{ label: 'Judges 14:5–6; 15:14', chapterId: 'JDG-15', verseNumber: 14 }],
      },
      {
        id: 'samn-3',
        beatNumber: 3,
        title: 'Careless Choices and Lost Strength',
        narrative:
          'Yet Samson relied on his own impulses instead of wisdom. Pressured by Delilah in the valley of Sorek, he revealed the secret of his Nazirite vow—and woke shorn and powerless.',
        imageUrl: '/images/stories/samson-3.webp',
        imageAlt: 'Samson waking in dim shadow inside a stone chamber realizing his strength has left him',
        scriptureRefs: [{ label: 'Judges 16:17–20', chapterId: 'JDG-16', verseNumber: 20 }],
      },
      {
        id: 'samn-4',
        beatNumber: 4,
        title: 'Blinded, Grinding Grain in Prison',
        narrative:
          'Captured and blinded by the Philistines, Samson was chained to a heavy millstone in Gaza’s dungeon. In the quiet dark, his hair began to grow back—and his proud heart finally turned back to God.',
        imageUrl: '/images/stories/samson-4.webp',
        imageAlt: 'Blind Samson bowed humbly beside a heavy stone mill in a dimly lit prison cell praying silently',
        scriptureRefs: [{ label: 'Judges 16:21–22', chapterId: 'JDG-16', verseNumber: 22 }],
      },
      {
        id: 'samn-5',
        beatNumber: 5,
        title: '“Sovereign Lord, Remember Me!”',
        narrative:
          'Brought out between two massive stone pillars in a crowded Philistine temple, Samson placed his hands on the pillars and whispered his humblest prayer: “Sovereign Lord, remember me. Please strengthen me just once more.”',
        imageUrl: '/images/stories/samson-5.webp',
        imageAlt: 'Samson standing between two massive carved stone temple pillars praying earnestly upward as warm light falls on him',
        scriptureRefs: [{ label: 'Judges 16:28–29', chapterId: 'JDG-16', verseNumber: 28 }],
      },
      {
        id: 'samn-6',
        beatNumber: 6,
        title: 'Grace That Never Gives Up',
        narrative:
          'God answered that broken prayer, bringing down the temple and freeing Israel from its oppressors. Hebrews 11 still lists Samson among the heroes of faith—proving failure doesn’t have to be our final chapter.',
        imageUrl: '/images/stories/samson-6.webp',
        imageAlt: 'Warm golden morning sunlight breaking over peaceful green Judean hills after the storm',
        scriptureRefs: [{ label: 'Judges 16:30; Hebrews 11:32', chapterId: 'HEB-11', verseNumber: 32 }],
      },
    ],
    lessonsLearned: [
      {
        title: 'Gifts without wisdom can leave us vulnerable',
        description:
          'Samson’s strength was a gift from God’s Spirit, not a license to ignore God’s boundaries.',
        anchorRef: { label: 'Judges 16:20', chapterId: 'JDG-16', verseNumber: 20 },
      },
      {
        title: 'God still hears “Remember me” after our worst failures',
        description:
          'Even in prison after squandering his gift, Samson’s humble prayer was answered by God.',
        anchorRef: { label: 'Judges 16:28', chapterId: 'JDG-16', verseNumber: 28 },
      },
    ],
    reflectionPrompt:
      'Where do you need to pray Samson’s humble words today—“Lord, remember me and strengthen me once more”?',
  },
  {
    id: 'story-david-jonathan',
    slug: 'david-and-jonathan-loyal-friendship',
    title: 'David & Jonathan: True Friends',
    subtitle: 'A Covenant of Loyalty Above a Crown',
    testament: 'OT',
    category: 'Old Testament Classics',
    primarySection: 'Love & Kindness',
    sections: ['Love & Kindness', 'Courage & Faith'],
    scriptureRange: '1 Samuel 18:1–4; 20:1–42',
    readingTimeMinutes: 5,
    coverImageUrl: '/images/stories/david-jonathan-1.webp',
    primaryChapterId: '1SA-20',
    summary:
      'Though Prince Jonathan stood next in line for Israel’s throne, he loved David like his own soul—protecting his friend from King Saul’s jealousy and making a lifelong covenant of kindness.',
    beats: [
      {
        id: 'djo-1',
        beatNumber: 1,
        title: 'Hearts Knit Together in Friendship',
        narrative:
          'Right after David defeated Goliath, Crown Prince Jonathan looked at the young shepherd and recognized a kindred spirit who trusted God. Jonathan’s heart was knit to David in deep, loyal friendship.',
        imageUrl: '/images/stories/david-jonathan-1.webp',
        imageAlt: 'Prince Jonathan smiling warmly as he clasps hands with young David in a sunlit courtyard',
        scriptureRefs: [{ label: '1 Samuel 18:1–3', chapterId: '1SA-18', verseNumber: 1 }],
      },
      {
        id: 'djo-2',
        beatNumber: 2,
        title: 'Giving His Royal Robe and Sword',
        narrative:
          'Even though Jonathan was the king’s own son, he took off his royal robe, tunic, sword, bow, and belt and gave them to David—gladly honoring God’s call on his friend without a shred of envy.',
        imageUrl: '/images/stories/david-jonathan-2.webp',
        imageAlt: 'Jonathan generously placing his royal cloak and bow into David’s hands in warm afternoon light',
        scriptureRefs: [{ label: '1 Samuel 18:4', chapterId: '1SA-18', verseNumber: 4 }],
      },
      {
        id: 'djo-3',
        beatNumber: 3,
        title: 'Jealousy in King Saul’s Palace',
        narrative:
          'Soon King Saul grew fiercely jealous of David’s popularity and sought to kill him. Caught between his father’s fury and his best friend’s safety, Jonathan risked everything to warn David.',
        imageUrl: '/images/stories/david-jonathan-3.webp',
        imageAlt: 'Jonathan speaking urgently and quietly with David beside a stone garden wall in twilight shadow',
        scriptureRefs: [{ label: '1 Samuel 20:1–4', chapterId: '1SA-20', verseNumber: 4 }],
      },
      {
        id: 'djo-4',
        beatNumber: 4,
        title: 'The Secret Signal With Three Arrows',
        narrative:
          'To keep David safe, they agreed on a secret sign in an open field: Jonathan would shoot three arrows near a hiding rock and call to his boy—“Look, the arrows are beyond you!” if David must flee.',
        imageUrl: '/images/stories/david-jonathan-4.webp',
        imageAlt: 'Jonathan drawing his wooden bow in an open sunlit field while David hides quietly behind a large boulder',
        scriptureRefs: [{ label: '1 Samuel 20:18–22, 35–38', chapterId: '1SA-20', verseNumber: 37 }],
      },
      {
        id: 'djo-5',
        beatNumber: 5,
        title: 'Tears and a Promise in the Field',
        narrative:
          'After sending the boy back to town, Jonathan and David stepped out from behind the rock, embraced, and wept together—renewing their promise before God to look after each other’s families forever.',
        imageUrl: '/images/stories/david-jonathan-5.webp',
        imageAlt: 'David and Jonathan embracing in tearful loyal farewell beside the large boulder in soft golden light',
        scriptureRefs: [{ label: '1 Samuel 20:41–42', chapterId: '1SA-20', verseNumber: 42 }],
      },
      {
        id: 'djo-6',
        beatNumber: 6,
        title: 'Keeping Faith to Mephibosheth',
        narrative:
          'Years later, when David became king and Jonathan had died in battle, David never forgot his covenant—welcoming Jonathan’s crippled son Mephibosheth to dine at the king’s table for life.',
        imageUrl: '/images/stories/david-jonathan-6.webp',
        imageAlt: 'King David warmly welcoming Jonathan’s son Mephibosheth to a sunlit royal banquet table',
        scriptureRefs: [{ label: '2 Samuel 9:1–7', chapterId: '2SA-9', verseNumber: 7 }],
      },
    ],
    lessonsLearned: [
      {
        title: 'Real friends celebrate God’s blessing in each other',
        description:
          'Jonathan didn’t guard his crown with jealousy; he loved David selflessly.',
        anchorRef: { label: '1 Samuel 18:1–4', chapterId: '1SA-18', verseNumber: 4 },
      },
      {
        title: 'Loyal promises outlast hard seasons',
        description:
          'David honored his friendship with Jonathan even years later by caring for Mephibosheth.',
        anchorRef: { label: '1 Samuel 20:42; 2 Samuel 9:7', chapterId: '1SA-20', verseNumber: 42 },
      },
    ],
    reflectionPrompt:
      'Who has been a loyal “Jonathan” in your life—and how can you encourage or keep a promise to a friend this week?',
  },
  {
    id: 'story-elisha-widow-oil',
    slug: 'elisha-and-the-widows-jar-of-oil',
    title: 'Elisha & the Widow’s Oil',
    subtitle: 'God Multiplies What Little Is Left',
    testament: 'OT',
    category: 'Old Testament Classics',
    primarySection: 'Stories for Kids',
    sections: ['Stories for Kids', 'Perseverance & Trials', 'Love & Kindness'],
    scriptureRange: '2 Kings 4:1–7',
    readingTimeMinutes: 4,
    coverImageUrl: '/images/stories/widow-oil-1.webp',
    primaryChapterId: '2KI-4',
    summary:
      'Facing debt collectors ready to take her two sons, a weeping widow has nothing left in her house except one small jar of olive oil—until prophet Elisha asks her to borrow empty jars from every neighbor and watch God fill them all.',
    beats: [
      {
        id: 'oil-1',
        beatNumber: 1,
        title: 'One Small Jar Left in the House',
        narrative:
          'Her husband had died leaving heavy debts, and now a creditor was coming to take her two boys as slaves! Desperate, the widow cried out to prophet Elisha: “Your servant has nothing in the house except a small jar of olive oil!”',
        imageUrl: '/images/stories/widow-oil-1.webp',
        imageAlt: 'A worried widow holding a single tiny clay jar of olive oil as she speaks earnestly with prophet Elisha outside her home',
        scriptureRefs: [{ label: '2 Kings 4:1–2', chapterId: '2KI-4', verseNumber: 2 }],
      },
      {
        id: 'oil-2',
        beatNumber: 2,
        title: '“Ask All Your Neighbors for Empty Jars!”',
        narrative:
          'Elisha gave her an unexpected instruction: “Go around and ask all your neighbors for empty jars. Don’t ask for just a few! Then go inside, shut the door, and pour oil into all of them.”',
        imageUrl: '/images/stories/widow-oil-2.webp',
        imageAlt: 'Elisha speaking gently with open hands to the widow and her two young sons in warm sunlit courtyard',
        scriptureRefs: [{ label: '2 Kings 4:3–4', chapterId: '2KI-4', verseNumber: 3 }],
      },
      {
        id: 'oil-3',
        beatNumber: 3,
        title: 'Borrowing Pots From Every Door',
        narrative:
          'Stepping out in faith, the widow and her two boys knocked on doors up and down the village lane, carrying back big jugs, small bowls, tall pitchers—every empty vessel they could gather.',
        imageUrl: '/images/stories/widow-oil-3.webp',
        imageAlt: 'Two eager young boys and their mother carrying armfuls of empty clay pots and pitchers from smiling neighbors',
        scriptureRefs: [{ label: '2 Kings 4:3–4', chapterId: '2KI-4', verseNumber: 4 }],
      },
      {
        id: 'oil-4',
        beatNumber: 4,
        title: 'Pouring Without Stopping',
        narrative:
          'Shutting the wooden door behind them, she tipped her little flask over the first big jar. Golden oil streamed out—filling it to the brim! Her little jar still felt full. “Bring me another one!” she gasped.',
        imageUrl: '/images/stories/widow-oil-4.webp',
        imageAlt: 'Golden olive oil streaming endlessly from a tiny flask into a large clay jar inside a warm sunlit room as her sons watch in awe',
        scriptureRefs: [{ label: '2 Kings 4:5', chapterId: '2KI-4', verseNumber: 5 }],
      },
      {
        id: 'oil-5',
        beatNumber: 5,
        title: 'Every Single Jar Filled to the Brim',
        narrative:
          'Jar after jar filled with shimmering golden oil until every corner of the room was lined with full vessels! “Bring me another!” she called—and her son replied, “There is not a jar left.” Only then did the oil stop.',
        imageUrl: '/images/stories/widow-oil-5.webp',
        imageAlt: 'Dozens of clay jars and pitchers glistening full of golden olive oil across the room floor as mother and sons rejoice',
        scriptureRefs: [{ label: '2 Kings 4:6', chapterId: '2KI-4', verseNumber: 6 }],
      },
      {
        id: 'oil-6',
        beatNumber: 6,
        title: 'Debts Paid and Family Safe',
        narrative:
          '“Go, sell the oil and pay your debts,” Elisha smiled, “and you and your sons can live on what is left!” God specializes in multiplying the little we place in His hands.',
        imageUrl: '/images/stories/widow-oil-6.webp',
        imageAlt: 'The relieved widow smiling with her two joyful sons in a bright sunlit courtyard',
        scriptureRefs: [{ label: '2 Kings 4:7', chapterId: '2KI-4', verseNumber: 7 }],
      },
    ],
    lessonsLearned: [
      {
        title: 'God starts with what you already have',
        description:
          'Even one small jar of oil becomes abundant when offered in faith.',
        anchorRef: { label: '2 Kings 4:2, 5', chapterId: '2KI-4', verseNumber: 2 },
      },
      {
        title: 'Make room for God’s provision',
        description:
          'The oil only stopped when there were no empty jars left—trust God boldly!',
        anchorRef: { label: '2 Kings 4:3, 6', chapterId: '2KI-4', verseNumber: 6 },
      },
    ],
    reflectionPrompt:
      'What “one small jar” do you have left today that feels too tiny for your problem—and how can you trust God to multiply it?',
  },
  {
    id: 'story-king-josiah-scroll',
    slug: 'young-king-josiah-finds-gods-book',
    title: 'King Josiah Finds God’s Book',
    subtitle: 'A Young Heart Awakened by Scripture',
    testament: 'OT',
    category: 'Old Testament Classics',
    primarySection: 'Courage & Faith',
    sections: ['Courage & Faith', 'Stories for Kids'],
    scriptureRange: '2 Kings 22:1–13; 23:1–3, 21–25',
    readingTimeMinutes: 5,
    coverImageUrl: '/images/stories/josiah-1.webp',
    primaryChapterId: '2KI-22',
    summary:
      'Crowned king of Judah at just eight years old, Josiah orders repairs on God’s neglected temple—where workers discover the forgotten Book of the Law, sparking a joyful nationwide return to God.',
    beats: [
      {
        id: 'jos-1',
        beatNumber: 1,
        title: 'Crowned King at Eight Years Old',
        narrative:
          'When Josiah was only eight years old, the royal crown was placed on his head. Unlike the wicked kings before him, young Josiah loved the Lord and walked faithfully in David’s ways.',
        imageUrl: '/images/stories/josiah-1.webp',
        imageAlt: 'Young eight-year-old boy king Josiah wearing a modest golden crown standing thoughtfully in a sunlit temple courtyard',
        scriptureRefs: [{ label: '2 Kings 22:1–2', chapterId: '2KI-22', verseNumber: 2 }],
      },
      {
        id: 'jos-2',
        beatNumber: 2,
        title: 'Repairing God’s Forgotten Temple',
        narrative:
          'At twenty-six, King Josiah sent carpenters and stonemasons to repair the neglected, crumbling temple of the Lord in Jerusalem—sweeping away years of dust and neglect.',
        imageUrl: '/images/stories/josiah-2.webp',
        imageAlt: 'Stonemasons and carpenters cheerfully repairing sunlit carved limestone pillars inside the Jerusalem temple',
        scriptureRefs: [{ label: '2 Kings 22:3–7', chapterId: '2KI-22', verseNumber: 5 }],
      },
      {
        id: 'jos-3',
        beatNumber: 3,
        title: 'Treasure Found in the Dust',
        narrative:
          'While clearing out an inner chamber, High Priest Hilkiah gasped! Tucked away and forgotten for decades lay the sacred Book of the Law—God’s own written Word!',
        imageUrl: '/images/stories/josiah-3.webp',
        imageAlt: 'High Priest Hilkiah gently lifting an ancient dust-covered parchment scroll glowing in a shaft of temple sunlight',
        scriptureRefs: [{ label: '2 Kings 22:8', chapterId: '2KI-22', verseNumber: 8 }],
      },
      {
        id: 'jos-4',
        beatNumber: 4,
        title: 'A Tender Heart Cut by God’s Word',
        narrative:
          'When secretary Shaphan read the scroll aloud in the palace, Josiah listened intently—and tore his royal robes in humble sorrow, realizing how far the nation had drifted from God’s promises.',
        imageUrl: '/images/stories/josiah-4.webp',
        imageAlt: 'King Josiah leaning forward from his throne listening deeply as Shaphan reads the ancient scroll aloud',
        scriptureRefs: [{ label: '2 Kings 22:10–13', chapterId: '2KI-22', verseNumber: 11 }],
      },
      {
        id: 'jos-5',
        beatNumber: 5,
        title: 'Reading Scripture to the Whole Nation',
        narrative:
          'Josiah gathered elders, priests, prophets, and ordinary families—great and small—at the temple, and stood by a pillar reading every word of God’s book aloud so everyone could hear.',
        imageUrl: '/images/stories/josiah-5.webp',
        imageAlt: 'King Josiah standing beside a sunlit temple pillar reading the open scroll to a vast attentive crowd of families',
        scriptureRefs: [{ label: '2 Kings 23:1–3', chapterId: '2KI-23', verseNumber: 2 }],
      },
      {
        id: 'jos-6',
        beatNumber: 6,
        title: 'Renewing the Covenant Together',
        narrative:
          'Touched by God’s Word, the whole nation pledged to follow the Lord with all their heart and soul, celebrating the greatest Passover in generations.',
        imageUrl: '/images/stories/josiah-6.webp',
        imageAlt: 'Joyful families celebrating Passover together under warm lantern light and golden evening sky in Jerusalem',
        scriptureRefs: [{ label: '2 Kings 23:3, 21–25', chapterId: '2KI-23', verseNumber: 25 }],
      },
    ],
    lessonsLearned: [
      {
        title: 'You are never too young to love God wholeheartedly',
        description:
          'Josiah began seeking God as a child and led an entire nation back to Scripture.',
        anchorRef: { label: '2 Kings 22:1–2', chapterId: '2KI-22', verseNumber: 2 },
      },
      {
        title: 'Dusting off God’s Word brings fresh life',
        description:
          'When we actually open and listen to Scripture with humble hearts, God renews us.',
        anchorRef: { label: '2 Kings 22:11; 23:3', chapterId: '2KI-23', verseNumber: 3 },
      },
    ],
    reflectionPrompt:
      'Is there a part of God’s Word waiting to be “dusted off” in your daily life so it can renew your heart?',
  },
  {
    id: 'story-shadrach-prayer-hezekiah',
    slug: 'hezekiahs-prayer-and-isaiahs-promise',
    title: 'Hezekiah’s Prayer Before God',
    subtitle: 'Spreading Our Fears Wide Open in the Temple',
    testament: 'OT',
    category: 'Old Testament Classics',
    primarySection: 'Perseverance & Trials',
    sections: ['Perseverance & Trials', 'Courage & Faith'],
    scriptureRange: '2 Kings 19:1–35',
    readingTimeMinutes: 5,
    coverImageUrl: '/images/stories/hezekiah-1.webp',
    primaryChapterId: '2KI-19',
    summary:
      'When a terrifying Assyrian army surrounds Jerusalem and delivers a threatening letter, King Hezekiah walks straight into the temple, spreads the letter out before God—and watches the Lord deliver the city overnight.',
    beats: [
      {
        id: 'hez-1',
        beatNumber: 1,
        title: 'A Threatening Letter at the Gate',
        narrative:
          'Assyrian armies had conquered every neighboring kingdom, and now their messengers handed King Hezekiah a mocking letter threatening Jerusalem: “Do not let your God deceive you! No god has ever stopped us!”',
        imageUrl: '/images/stories/hezekiah-1.webp',
        imageAlt: 'King Hezekiah holding an unrolled threatening parchment letter on a stone balcony overlooking distant campfires',
        scriptureRefs: [{ label: '2 Kings 19:9–14', chapterId: '2KI-19', verseNumber: 14 }],
      },
      {
        id: 'hez-2',
        beatNumber: 2,
        title: 'Spreading the Letter Before the Lord',
        narrative:
          'Hezekiah didn’t pace his war room in panic. Instead, he walked straight up to the temple of the Lord, unrolled the frightening letter flat on the stone floor before God, and knelt down.',
        imageUrl: '/images/stories/hezekiah-2.webp',
        imageAlt: 'King Hezekiah kneeling humbly inside the quiet sunlit temple spreading the threatening scroll wide open before the altar',
        scriptureRefs: [{ label: '2 Kings 19:14–15', chapterId: '2KI-19', verseNumber: 14 }],
      },
      {
        id: 'hez-3',
        beatNumber: 3,
        title: '“Give Ear, Lord, and Hear!”',
        narrative:
          'Pointing at the letter, Hezekiah prayed simply: “Lord, You alone are God over all the kingdoms of the earth. Open Your eyes and see! Deliver us so that all kingdoms may know that You alone are God.”',
        imageUrl: '/images/stories/hezekiah-3.webp',
        imageAlt: 'Hezekiah lifting his hands in earnest, peaceful prayer as warm golden temple light shines over the open scroll',
        scriptureRefs: [{ label: '2 Kings 19:15–19', chapterId: '2KI-19', verseNumber: 19 }],
      },
      {
        id: 'hez-4',
        beatNumber: 4,
        title: 'Isaiah Brings God’s Answer',
        narrative:
          'Right away, prophet Isaiah sent word to the praying king: “This is what the Lord says: Because you have prayed to Me, I have heard you! Not one arrow will be shot into this city.”',
        imageUrl: '/images/stories/hezekiah-4.webp',
        imageAlt: 'Prophet Isaiah speaking reassuringly to grateful King Hezekiah in a sunlit palace courtyard',
        scriptureRefs: [{ label: '2 Kings 19:20, 32–34', chapterId: '2KI-19', verseNumber: 20 }],
      },
      {
        id: 'hez-5',
        beatNumber: 5,
        title: 'Silent Deliverance in the Night',
        narrative:
          'That very night, while Jerusalem slept behind locked gates, the angel of the Lord went through the Assyrian camp—stopping the invasion completely without a single soldier in Jerusalem lifting a sword.',
        imageUrl: '/images/stories/hezekiah-5.webp',
        imageAlt: 'Silent starlight shining peacefully over Jerusalem’s unharmed stone walls while distant enemy campfires fade',
        scriptureRefs: [{ label: '2 Kings 19:35', chapterId: '2KI-19', verseNumber: 35 }],
      },
      {
        id: 'hez-6',
        beatNumber: 6,
        title: 'Waking Up to Peace',
        narrative:
          'At sunrise the enemy army retreated home, and Jerusalem burst into thanksgiving. Whenever bad news arrives on paper or screen, we can spread it straight before God just like Hezekiah.',
        imageUrl: '/images/stories/hezekiah-6.webp',
        imageAlt: 'Golden sunrise breaking over safe Jerusalem walls as relieved citizens praise God together',
        scriptureRefs: [{ label: '2 Kings 19:36; Psalm 46:1', chapterId: '2KI-19', verseNumber: 36 }],
      },
    ],
    lessonsLearned: [
      {
        title: 'Spread bad news directly before God',
        description:
          'Hezekiah literally laid the threatening letter out in prayer instead of carrying it alone.',
        anchorRef: { label: '2 Kings 19:14–15', chapterId: '2KI-19', verseNumber: 14 },
      },
      {
        title: 'God hears and fights for those who trust Him',
        description:
          '“Because you have prayed to Me, I have heard you” is God’s steady assurance.',
        anchorRef: { label: '2 Kings 19:20, 34', chapterId: '2KI-19', verseNumber: 20 },
      },
    ],
    reflectionPrompt:
      'What worrying message, bill, or situation can you figuratively “spread out before the Lord” in prayer right now?',
  },
];
