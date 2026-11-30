import React from 'react';
import { withBase } from '../content';
import type { LessonPrint as LessonPrintData } from '../content/prints';
import { EyeIcon } from './Icons';

interface LessonPrintProps {
  print: LessonPrintData;
  compact?: boolean;
}

export const LessonPrint: React.FC<LessonPrintProps> = ({ print, compact = false }) => {
  const href = withBase(print.src);

  return (
    <figure className={`lesson-print ${compact ? 'is-compact' : ''}`}>
      <a
        className="lesson-print-frame"
        href={href}
        target="_blank"
        rel="noreferrer"
        aria-label={`Ampliar print: ${print.caption}`}
      >
        <img src={href} alt={print.alt} loading="lazy" decoding="async" />
        <span className="lesson-print-open">
          <EyeIcon size={15} /> Ampliar
        </span>
      </a>
      <figcaption>
        <span className="lesson-print-label">{print.label}</span>
        <span className="lesson-print-caption">{print.caption}</span>
      </figcaption>
    </figure>
  );
};