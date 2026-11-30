import React from 'react';

interface PageHeaderProps {
  eyebrow?: string;
  title: string;
  lead?: string;
  actions?: React.ReactNode;
  compact?: boolean;
}

export const PageHeader: React.FC<PageHeaderProps> = ({
  eyebrow,
  title,
  lead,
  actions,
  compact = false,
}) => (
  <header className={`page-header ${compact ? 'page-header-compact' : ''}`}>
    <div className="page-header-text">
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h1>{title}</h1>
      {lead && <p className="page-lead">{lead}</p>}
    </div>
    {actions && <div className="page-header-actions">{actions}</div>}
  </header>
);