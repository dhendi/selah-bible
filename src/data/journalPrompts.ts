export type JournalTemplateId = 'freeform' | 'soap' | 'prayer' | 'gratitude' | 'sermon';

export interface JournalTemplate {
  id: JournalTemplateId;
  label: string;
  tagLabel: string;
  subtitle: string;
  starterText: string;
  defaultPrayerLinked: boolean;
}

export const JOURNAL_TEMPLATES: JournalTemplate[] = [
  {
    id: 'soap',
    label: 'S.O.A.P. Study',
    tagLabel: 'S.O.A.P.',
    subtitle: 'Scripture · Observation · Application · Prayer',
    starterText:
      'Scripture:\n\nObservation (What stands out?):\n\nApplication (How will I live this today?):\n\nPrayer:\n',
    defaultPrayerLinked: true,
  },
  {
    id: 'prayer',
    label: 'Prayer Request',
    tagLabel: 'Prayer',
    subtitle: 'Bring a need or person before God',
    starterText:
      'Who or what I am praying for:\n\nWhat I am asking God to do:\n\nPromise I am holding onto:\n',
    defaultPrayerLinked: true,
  },
  {
    id: 'gratitude',
    label: 'Gratitude & Praise',
    tagLabel: 'Gratitude',
    subtitle: 'Three gifts to thank God for today',
    starterText:
      'Three things I thank God for today:\n1. \n2. \n3. \n\nOne attribute of God I praise Him for:\n',
    defaultPrayerLinked: false,
  },
  {
    id: 'sermon',
    label: 'Sermon / Teaching',
    tagLabel: 'Sermon Notes',
    subtitle: 'Speaker, key passage & takeaways',
    starterText:
      'Speaker / Teaching:\nKey Passage:\nMain Takeaway:\n\nOne step to practice this week:\n',
    defaultPrayerLinked: false,
  },
  {
    id: 'freeform',
    label: 'Free Reflection',
    tagLabel: 'Reflection',
    subtitle: 'Open notebook page',
    starterText: '',
    defaultPrayerLinked: true,
  },
];

export const HEART_POSTURE_TAGS = [
  'Peaceful',
  'Grateful',
  'Hopeful',
  'Seeking Guidance',
  'Heavy Heart',
  'Challenged',
  'Praise',
];

export const DAILY_JOURNAL_PROMPTS = [
  'What worry or weight do you want to place in God’s hands today?',
  'Which verse or phrase from your recent reading has stayed with you?',
  'Who is one person God has placed on your heart to pray for today?',
  'Where did you notice God’s quiet kindness or provision this week?',
  'What truth from Scripture do you need to remind your soul of tonight?',
  'Is there a relationship where God is inviting you to show extra grace?',
  'What prayer from the past has God already answered in an unexpected way?',
  'If you slowed down for five minutes right now, what would you thank God for?',
];

export function getTodaysJournalPrompt(): string {
  const now = new Date();
  const start = new Date(now.getFullYear(), 0, 0);
  const dayOfYear = Math.floor((now.getTime() - start.getTime()) / 86400000);
  return DAILY_JOURNAL_PROMPTS[dayOfYear % DAILY_JOURNAL_PROMPTS.length];
}
