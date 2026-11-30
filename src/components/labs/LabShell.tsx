import React from 'react';

interface LabShellProps {
  title: string;
  intro: string;
  children: React.ReactNode;
  note?: string;
  aside?: React.ReactNode;
}

export const LabShell: React.FC<LabShellProps> = ({ title, intro, children, note, aside }) => (
  <section className="lab" aria-label={`Laboratório: ${title}`}>
    <header className="lab-head">
      <p className="eyebrow">Simulador interativo</p>
      <h3>{title}</h3>
      <p className="lab-intro">{intro}</p>
    </header>
    <div className={`lab-body ${aside ? 'lab-body-split' : ''}`}>
      <div className="lab-main">{children}</div>
      {aside && <aside className="lab-aside">{aside}</aside>}
    </div>
    {note && <p className="lab-note">{note}</p>}
  </section>
);