import React from 'react';
import { materialById } from '../content/materials';
import { withBase } from '../content';
import { DownloadSheetIcon } from './Icons';

const kindLabels = {
  original: 'Com gabarito',
  practice: 'Para praticar',
  complement: 'Apoio extra',
} as const;

export const MaterialLinks: React.FC<{ ids: string[]; compact?: boolean }> = ({
  ids,
  compact = false,
}) => {
  const items = ids
    .map((id) => materialById(id))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  if (items.length === 0) return null;

  return (
    <ul className={`material-links ${compact ? 'material-links-compact' : ''}`}>
      {items.map((item) => (
        <li key={item.id} className="material-link-item">
          <a
            href={withBase(item.href)}
            className="material-link"
            target="_blank"
            rel="noreferrer"
            download
          >
            <span className={`material-kind material-kind-${item.kind}`}>{kindLabels[item.kind]}</span>
            <span className="material-title">{item.title}</span>
            <DownloadSheetIcon size={15} />
          </a>
          {!compact && <p className="material-description">{item.description}</p>}
        </li>
      ))}
    </ul>
  );
};
