import type { BibleStory } from '../types/bible';
import { getStoryQuiz } from '../data/storyQuizzes';
import { assetUrl } from './assetUrl';

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function absoluteAssetUrl(relPath: string): string {
  const resolved = assetUrl(relPath);
  if (typeof window === 'undefined') return resolved;
  try {
    return new URL(resolved, window.location.href).href;
  } catch {
    return resolved;
  }
}

export function buildPrintableStoryHtml(story: BibleStory): string {
  const quiz = getStoryQuiz(story);
  const fallbackImg = absoluteAssetUrl('/images/stories/creation-eden-1.webp');
  const letters = ['A', 'B', 'C', 'D'];

  const beatsHtml = story.beats
    .map((beat) => {
      const imgUrl = absoluteAssetUrl(beat.imageUrl);
      const refs = beat.scriptureRefs.map((r) => escapeHtml(r.label)).join(' · ');
      const paragraphs = beat.narrative
        .split(/\n+/)
        .map((p) => `<p>${escapeHtml(p.trim())}</p>`)
        .join('');
      return `
        <article class="beat-card">
          <div class="beat-img-wrap">
            <img src="${escapeHtml(imgUrl)}" alt="${escapeHtml(beat.imageAlt)}" onerror="this.onerror=null;this.src='${escapeHtml(fallbackImg)}';" />
          </div>
          <div class="beat-body">
            <div class="beat-meta">Scene ${beat.beatNumber}${refs ? ` · ${refs}` : ''}</div>
            <h3>${escapeHtml(beat.title)}</h3>
            ${paragraphs}
          </div>
        </article>
      `;
    })
    .join('');

  const lessonsHtml = story.lessonsLearned
    .map(
      (lesson, idx) => `
      <li>
        <strong>${idx + 1}. ${escapeHtml(lesson.title)}</strong>
        ${lesson.anchorRef ? `<span class="ref">(${escapeHtml(lesson.anchorRef.label)})</span>` : ''}
        <p>${escapeHtml(lesson.description)}</p>
      </li>`
    )
    .join('');

  const quizHtml = quiz
    .map(
      (q, qi) => `
      <div class="quiz-q">
        <div class="q-title">${qi + 1}. ${escapeHtml(q.question)}</div>
        <div class="options-grid">
          ${q.options
            .map(
              (opt, oi) =>
                `<div class="opt"><span class="box">&#9633;</span> <strong>${letters[oi] || ''}.</strong> ${escapeHtml(opt)}</div>`
            )
            .join('')}
        </div>
      </div>`
    )
    .join('');

  const answerKeyHtml = quiz
    .map(
      (q, qi) =>
        `<span><strong>Q${qi + 1}:</strong> ${letters[q.correctIndex] || ''} — ${escapeHtml(q.explanation)}</span>`
    )
    .join(' &nbsp;|&nbsp; ');

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <title>${escapeHtml(story.title)} — Bituin Family & Sunday School Sheet</title>
  <style>
    @page { size: letter; margin: 0.55in; }
    * { box-sizing: border-box; }
    body {
      font-family: Georgia, 'Times New Roman', serif;
      color: #24221E;
      background: #FAF7F2;
      margin: 0;
      padding: 20px;
      line-height: 1.48;
    }
    .print-toolbar {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 10px 14px;
      margin-bottom: 18px;
      background: #F3E9D2;
      border: 1px solid #D6CCBA;
      border-radius: 10px;
      font-family: system-ui, -apple-system, sans-serif;
      font-size: 13px;
    }
    .print-btn {
      background: #8B3A2B;
      color: #fff;
      border: none;
      padding: 8px 16px;
      border-radius: 999px;
      font-weight: 600;
      cursor: pointer;
    }
    .sheet {
      max-width: 820px;
      margin: 0 auto;
      background: #FFFFFF;
      border: 1px solid #DDD3C1;
      border-radius: 12px;
      padding: 28px 30px;
    }
    header {
      border-bottom: 2px solid #8B3A2B;
      padding-bottom: 14px;
      margin-bottom: 18px;
    }
    .eyebrow {
      font-family: system-ui, -apple-system, sans-serif;
      font-size: 11px;
      font-weight: 700;
      letter-spacing: 0.14em;
      text-transform: uppercase;
      color: #8B3A2B;
    }
    h1 {
      margin: 6px 0 4px;
      font-size: 26px;
      line-height: 1.15;
    }
    .subtitle {
      font-style: italic;
      color: #666158;
      margin: 0 0 8px;
      font-size: 15px;
    }
    .summary {
      background: #FAF7F2;
      border-left: 3px solid #7A9A82;
      padding: 10px 14px;
      font-size: 13.5px;
      margin: 0;
    }
    .beats-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 14px;
      margin-bottom: 20px;
    }
    .beat-card {
      border: 1px solid #E5DFD5;
      border-radius: 10px;
      overflow: hidden;
      background: #FFFEFC;
      break-inside: avoid;
      page-break-inside: avoid;
    }
    .beat-img-wrap img {
      width: 100%;
      height: 148px;
      object-fit: cover;
      display: block;
      background: #F3EFE6;
    }
    .beat-body {
      padding: 10px 12px;
    }
    .beat-meta {
      font-family: system-ui, -apple-system, sans-serif;
      font-size: 10px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      color: #8B3A2B;
    }
    .beat-body h3 {
      margin: 3px 0 6px;
      font-size: 14px;
    }
    .beat-body p {
      margin: 0 0 6px;
      font-size: 12px;
      color: #3D3B37;
    }
    .beat-body p:last-child { margin-bottom: 0; }
    .study-page {
      break-before: page;
      page-break-before: always;
      padding-top: 8px;
    }
    h2 {
      font-size: 17px;
      border-bottom: 1px solid #E5DFD5;
      padding-bottom: 5px;
      margin: 0 0 10px;
      color: #24221E;
    }
    .lessons-list {
      margin: 0 0 18px;
      padding-left: 0;
      list-style: none;
    }
    .lessons-list li {
      margin-bottom: 10px;
      padding: 8px 12px;
      background: #FAF7F2;
      border: 1px solid #E5DFD5;
      border-radius: 8px;
    }
    .lessons-list .ref {
      font-size: 12px;
      color: #285842;
      font-weight: 600;
    }
    .lessons-list p {
      margin: 3px 0 0;
      font-size: 12.5px;
      color: #484642;
    }
    .reflection-box {
      border: 1px dashed #B07456;
      border-radius: 10px;
      padding: 12px 14px;
      background: #FFFDF9;
      margin-bottom: 18px;
    }
    .write-line {
      border-bottom: 1px solid #D6CCBA;
      height: 22px;
      margin-top: 6px;
    }
    .quiz-q {
      margin-bottom: 12px;
      break-inside: avoid;
      page-break-inside: avoid;
    }
    .q-title {
      font-weight: 700;
      font-size: 13px;
      margin-bottom: 5px;
    }
    .options-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 4px 12px;
      font-size: 12px;
    }
    .box { font-size: 14px; }
    .answer-key {
      margin-top: 22px;
      padding-top: 10px;
      border-top: 1px dashed #D6CCBA;
      font-size: 10.5px;
      color: #666158;
      font-family: system-ui, -apple-system, sans-serif;
    }
    @media print {
      body { background: #fff; padding: 0; }
      .print-toolbar { display: none !important; }
      .sheet { border: none; padding: 0; max-width: none; }
    }
  </style>
</head>
<body>
  <div class="print-toolbar">
    <span><strong>Bituin Family &amp; Sunday School Packet</strong> · Choose &ldquo;Save as PDF&rdquo; or print</span>
    <button class="print-btn" onclick="window.print()">Print / Save PDF</button>
  </div>
  <div class="sheet">
    <header>
      <div class="eyebrow">Bituin Illustrated Bible · ${escapeHtml(story.testament)} · ${escapeHtml(story.scriptureRange)} · ${story.readingTimeMinutes} min read</div>
      <h1>${escapeHtml(story.title)}</h1>
      <p class="subtitle">${escapeHtml(story.subtitle)}</p>
      <p class="summary">${escapeHtml(story.summary)}</p>
    </header>

    <section class="beats-grid">
      ${beatsHtml}
    </section>

    <section class="study-page">
      <h2>Lessons Learned</h2>
      <ul class="lessons-list">
        ${lessonsHtml}
      </ul>

      <h2>Table &amp; Class Discussion</h2>
      <div class="reflection-box">
        <strong>Reflect together:</strong> &ldquo;${escapeHtml(story.reflectionPrompt)}&rdquo;
        <div class="write-line"></div>
        <div class="write-line"></div>
        <div class="write-line"></div>
      </div>

      <h2>Family &amp; Sunday School Quiz</h2>
      ${quizHtml}

      <div class="answer-key">
        <strong>Leader / Parent Answer Key:</strong> ${answerKeyHtml}
      </div>
    </section>
  </div>
</body>
</html>`;
}

export function exportPrintableStoryPdf(story: BibleStory): { ok: boolean; mode: 'print' | 'download' } {
  const html = buildPrintableStoryHtml(story);
  const printWin = window.open('', '_blank', 'width=940,height=780');
  if (printWin) {
    printWin.document.open();
    printWin.document.write(html);
    printWin.document.close();
    printWin.focus();
    setTimeout(() => {
      try {
        printWin.print();
      } catch {
        // User can click the Print / Save PDF button inside the window
      }
    }, 450);
    return { ok: true, mode: 'print' };
  }

  // Fallback for strict popup blockers or embedded WebViews: download ready-to-print HTML packet
  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `selah-${story.slug}-family-sheet.html`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  return { ok: true, mode: 'download' };
}
