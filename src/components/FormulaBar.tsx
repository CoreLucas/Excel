import React from 'react';

interface FormulaBarProps {
  address?: string;
  value: React.ReactNode;
  label?: string;
  tone?: 'dark' | 'light';
}

export const FormulaBar: React.FC<FormulaBarProps> = ({
  address = 'A1',
  value,
  label,
  tone = 'dark',
}) => (
  <div className={`formula-bar formula-bar-${tone}`}>
    <span className="formula-name">{address}</span>
    <span className="formula-divider" aria-hidden />
    <span className="formula-fx" aria-hidden>
      fx
    </span>
    <code className="formula-value">{value}</code>
    {label && <span className="formula-label">{label}</span>}
  </div>
);