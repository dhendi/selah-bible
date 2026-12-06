import React from 'react';
import {
  BookOpen,
  Compass,
  HelpCircle,
  Landmark,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { parseDeepDiveSections, type DeepDiveSection } from '../../services/deepDiveApi';

function renderInlineFormatting(text: string): React.ReactNode[] {
  const parts: React.ReactNode[] = [];
  const regex = /(\*\*[^*]+\*\*|\*[^*]+\*)/g;
  let lastIdx = 0;
  let match: RegExpExecArray | null;
  let keyIdx = 0;

  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIdx) {
      parts.push(text.slice(lastIdx, match.index));
    }
    const token = match[0];
    if (token.startsWith('**') && token.endsWith('**')) {
      parts.push(
        <strong key={keyIdx++} className="font-semibold text-[#24221E]">
          {token.slice(2, -2)}
        </strong>
      );
    } else if (token.startsWith('*') && token.endsWith('*')) {
      parts.push(
        <em key={keyIdx++} className="italic text-[#3B3935]">
          {token.slice(1, -1)}
        </em>
      );
    }
    lastIdx = regex.lastIndex;
  }

  if (lastIdx < text.length) {
    parts.push(text.slice(lastIdx));
  }
  return parts;
}

function renderSectionBody(body: string, compact: boolean): React.ReactNode {
  const blocks = body.split(/\n{2,}/);
  const textSize = compact ? 'text-[13px]' : 'text-[15px]';

  return (
    <div className="space-y-2.5">
      {blocks.map((rawBlock, bIdx) => {
        const block = rawBlock.trim();
        if (!block) return null;

        const lines = block.split('\n').map((l) => l.trim()).filter(Boolean);
        const isBulletList =
          lines.length > 0 && lines.every((l) => /^([-*•]|\d+\.)\s+/.test(l));

        if (isBulletList) {
          return (
            <ul key={bIdx} className={`space-y-1.5 pl-4 ${textSize} text-[#3B3935] leading-relaxed`}>
              {lines.map((line, lIdx) => {
                const cleaned = line.replace(/^([-*•]|\d+\.)\s+/, '');
                return (
                  <li key={lIdx} className="list-disc marker:text-[#8B3A2B]">
                    {renderInlineFormatting(cleaned)}
                  </li>
                );
              })}
            </ul>
          );
        }

        return (
          <p key={bIdx} className={`${textSize} text-[#3B3935] leading-[1.72]`}>
            {renderInlineFormatting(lines.join(' '))}
          </p>
        );
      })}
    </div>
  );
}

function getSectionMeta(heading: string) {
  const lower = heading.toLowerCase();
  if (lower.includes('accuracy') || lower.includes('archaeolog')) {
    return {
      icon: ShieldCheck,
      accentBorder: 'border-l-4 border-l-[#285842]',
      badgeColor: 'text-[#285842]',
    };
  }
  if (lower.includes('historical') || lower.includes('context') || lower.includes('setting')) {
    return {
      icon: Landmark,
      accentBorder: 'border-l-4 border-l-[#B8863B]',
      badgeColor: 'text-[#8B6224]',
    };
  }
  if (lower.includes('walk-through') || lower.includes('explanation')) {
    return {
      icon: BookOpen,
      accentBorder: 'border-l-4 border-l-[#24221E]/75',
      badgeColor: 'text-[#24221E]',
    };
  }
  if (lower.includes('christ') || lower.includes('means') || lower.includes('theolog')) {
    return {
      icon: Sparkles,
      accentBorder: 'border-l-4 border-l-[#8B3A2B]',
      badgeColor: 'text-[#8B3A2B]',
    };
  }
  if (lower.includes('misunderstanding') || lower.includes('hard question')) {
    return {
      icon: HelpCircle,
      accentBorder: 'border-l-4 border-l-[#6B4E71]',
      badgeColor: 'text-[#6B4E71]',
    };
  }
  return {
    icon: Compass,
    accentBorder: 'border-l-4 border-l-[#5A7D63]',
    badgeColor: 'text-[#285842]',
  };
}

export const DeepDiveMarkdown: React.FC<{
  markdown: string;
  compact?: boolean;
}> = ({ markdown, compact = false }) => {
  const sections: DeepDiveSection[] = parseDeepDiveSections(markdown);

  if (sections.length === 0) {
    return null;
  }

  return (
    <div className={compact ? 'space-y-3' : 'space-y-4'}>
      {sections.map((section) => {
        const meta = getSectionMeta(section.heading);
        const Icon = meta.icon;
        return (
          <section
            key={section.id}
            className={`artisan-card ${compact ? 'p-3.5' : 'p-4 sm:p-5'} space-y-2.5 ${meta.accentBorder}`}
          >
            <h3
              className={`inline-flex items-center gap-1.5 text-[0.6875rem] font-bold uppercase tracking-[0.14em] ${meta.badgeColor}`}
            >
              <Icon className="w-3.5 h-3.5 shrink-0" />
              <span>{section.heading}</span>
            </h3>
            {renderSectionBody(section.body, compact)}
          </section>
        );
      })}
    </div>
  );
};
