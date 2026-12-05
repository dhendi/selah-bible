export function getNextSaturdayService(now: Date = new Date()): {
  start: Date;
  end: Date;
  countdownLabel: string;
} {
  const start = new Date(now);
  const day = start.getDay(); // 6 = Saturday
  let daysUntil = (6 - day + 7) % 7;
  start.setHours(9, 30, 0, 0);
  if (daysUntil === 0 && now.getTime() > start.getTime() + 3 * 60 * 60 * 1000) {
    daysUntil = 7;
  }
  start.setDate(start.getDate() + daysUntil);

  const end = new Date(start);
  end.setHours(12, 30, 0, 0);

  const diffMs = start.getTime() - now.getTime();
  let countdownLabel = 'Today · 9:30 AM';
  if (diffMs > 0) {
    const totalHours = Math.floor(diffMs / (1000 * 60 * 60));
    const d = Math.floor(totalHours / 24);
    const h = totalHours % 24;
    countdownLabel =
      d > 0 ? `Sat 9:30 AM · in ${d}d ${h}h` : `Today 9:30 AM · in ${Math.max(1, h)}h`;
  }

  return { start, end, countdownLabel };
}

function toIcsUtc(date: Date): string {
  return date.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z');
}

function escapeIcsText(val: string): string {
  return val.replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/,/g, '\\,').replace(/;/g, '\\;');
}

export function downloadSabbathIcs(options: {
  title: string;
  description: string;
  location: string;
  start: Date;
  end: Date;
  filename?: string;
}): void {
  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Selah Bible//Sabbath Gathering//EN',
    'BEGIN:VEVENT',
    `UID:selah-sabbath-${options.start.getTime()}@selahbible`,
    `DTSTAMP:${toIcsUtc(new Date())}`,
    `DTSTART:${toIcsUtc(options.start)}`,
    `DTEND:${toIcsUtc(options.end)}`,
    `SUMMARY:${escapeIcsText(options.title)}`,
    `DESCRIPTION:${escapeIcsText(options.description)}`,
    `LOCATION:${escapeIcsText(options.location)}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = options.filename || 'faith-filipino-adventist-sabbath.ics';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
