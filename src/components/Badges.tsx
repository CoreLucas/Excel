import React from 'react';
import type { OriginStatus } from '../types/course';

const originLabels: Record<OriginStatus, string> = {
  'original-adaptado': 'Original adaptado',
  'adaptacao-didatica': 'Adaptação didática',
  'complemento-criado': 'Complemento criado',
};

export const OriginBadge: React.FC<{ status: OriginStatus }> = ({ status }) => (
  <span className={`badge badge-origin badge-${status}`}>{originLabels[status]}</span>
);

export const Pill: React.FC<{
  children: React.ReactNode;
  tone?: 'green' | 'amber' | 'coral' | 'neutral' | 'outline';
  className?: string;
}> = ({ children, tone = 'neutral', className = '' }) => (
  <span className={`badge badge-${tone} ${className}`.trim()}>{children}</span>
);

export const StatusDot: React.FC<{ tone?: 'green' | 'amber' | 'coral' | 'muted' }> = ({
  tone = 'muted',
}) => <span className={`status-dot status-dot-${tone}`} aria-hidden />;